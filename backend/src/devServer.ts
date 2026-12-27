import http from 'http';
import type { APIGatewayProxyEventV2 } from 'aws-lambda';
import { handler as pgLambdaHandler } from './handler';
import { handleLocalMemoryApi } from './memoryStore';

const PORT = Number(process.env.PORT || 4000);
const usePostgres = Boolean(process.env.DATABASE_URL || process.env.DB_SECRET_ARN);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const bodyStr = Buffer.concat(chunks).toString('utf8');

  const queryParams: Record<string, string> = {};
  url.searchParams.forEach((v, k) => {
    queryParams[k] = v;
  });

  const headers: Record<string, string> = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (typeof v === 'string') headers[k.toLowerCase()] = v;
  }

  const event: APIGatewayProxyEventV2 = {
    version: '2.0',
    routeKey: '$default',
    rawPath: url.pathname,
    rawQueryString: url.search.slice(1),
    headers,
    queryStringParameters: queryParams,
    body: bodyStr || undefined,
    isBase64Encoded: false,
    requestContext: {
      accountId: 'local',
      apiId: 'local',
      domainName: 'localhost',
      domainPrefix: 'localhost',
      http: {
        method: req.method || 'GET',
        path: url.pathname,
        protocol: 'HTTP/1.1',
        sourceIp: '127.0.0.1',
        userAgent: req.headers['user-agent'] || 'local',
      },
      requestId: `${Date.now()}`,
      routeKey: '$default',
      stage: '$default',
      time: new Date().toISOString(),
      timeEpoch: Date.now(),
    },
  };

  const result = usePostgres ? await pgLambdaHandler(event) : await handleLocalMemoryApi(event);
  res.writeHead(result.statusCode || 200, (result.headers as Record<string, string>) || {});
  res.end(result.body || '');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(
    `[YGD Backend API] Running on http://127.0.0.1:${PORT} (${usePostgres ? 'PostgreSQL/Aurora' : 'local-in-memory'})`
  );
});
