import { Pool, PoolClient } from 'pg';
import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

interface DbSecret {
  username: string;
  password: string;
  host?: string;
  port?: number;
  dbname?: string;
}

let cachedPool: Pool | null = null;
const secretsClient = new SecretsManagerClient({});

async function resolveConnectionConfig() {
  // Local / CI / custom connection string takes precedence
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false },
    };
  }

  // Production AWS path: credentials fetched from Secrets Manager & cached across warm Lambda invocations
  const secretArn = process.env.DB_SECRET_ARN;
  if (!secretArn) {
    throw new Error('Missing DATABASE_URL or DB_SECRET_ARN environment variable');
  }

  const secretResp = await secretsClient.send(new GetSecretValueCommand({ SecretId: secretArn }));
  if (!secretResp.SecretString) {
    throw new Error('Database secret returned empty SecretString');
  }
  const secret = JSON.parse(secretResp.SecretString) as DbSecret;

  // Prefer RDS Proxy endpoint (DB_PROXY_ENDPOINT) to avoid exhausting Aurora/RDS connections under Lambda concurrency
  const host = process.env.DB_PROXY_ENDPOINT || process.env.DB_HOST || secret.host;
  const port = Number(process.env.DB_PORT || secret.port || 5432);
  const database = process.env.DB_NAME || secret.dbname || 'yadagirigutta';

  if (!host) {
    throw new Error('Missing DB_PROXY_ENDPOINT / DB_HOST for Aurora/RDS connection');
  }

  return {
    host,
    port,
    database,
    user: secret.username,
    password: secret.password,
    ssl: { rejectUnauthorized: true },
  };
}

export async function getPool(): Promise<Pool> {
  if (cachedPool) return cachedPool;
  const config = await resolveConnectionConfig();
  cachedPool = new Pool({
    ...config,
    // Keep pool tiny per Lambda container — RDS Proxy multiplexes across warm instances
    max: Number(process.env.DB_POOL_MAX || 2),
    idleTimeoutMillis: 15000,
    connectionTimeoutMillis: 8000,
  });
  return cachedPool;
}

export async function query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]> {
  const pool = await getPool();
  const res = await pool.query(text, params);
  return res.rows as T[];
}

export async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const pool = await getPool();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
