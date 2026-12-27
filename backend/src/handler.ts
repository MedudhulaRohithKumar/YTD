import type { APIGatewayProxyEventV2, APIGatewayProxyStructuredResultV2 } from 'aws-lambda';
import crypto from 'crypto';
import { query, withTransaction } from './db';
import { hashOtp, hashPassword, signToken, verifyPassword, verifyToken } from './auth';

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const LADDU_PRICE_INR = 30;
const ALLOW_DEMO_OTP = process.env.ALLOW_DEMO_OTP !== 'false';

function json(statusCode: number, body: unknown): APIGatewayProxyStructuredResultV2 {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': ALLOWED_ORIGIN,
      'access-control-allow-methods': 'GET,POST,OPTIONS',
      'access-control-allow-headers': 'content-type,authorization',
    },
    body: JSON.stringify(body),
  };
}

function parseBody<T>(event: APIGatewayProxyEventV2): T {
  if (!event.body) return {} as T;
  const raw = event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : event.body;
  return JSON.parse(raw) as T;
}

function makeRefId(type: string): string {
  const prefix =
    type === 'Darshan' ? 'DRN' : type === 'Seva' ? 'SEV' : type === 'Accommodation' ? 'ACC' : 'HND';
  return `YGD-${prefix}-${crypto.randomInt(10000, 99999)}`;
}

interface BookingInput {
  type: 'Darshan' | 'Seva' | 'Accommodation' | 'e-Hundi';
  serviceId?: string;
  title?: string;
  date: string;
  slot?: string;
  persons?: number;
  nights?: number;
  roomTier?: 'AC' | 'Non-AC';
  extraLaddus?: number;
  amount?: number; // Used ONLY for e-Hundi donations (never trusted for ticket prices)
  devoteeName: string;
  phone?: string;
  email?: string;
  gotram?: string;
  nakshatram?: string;
  idType?: string;
  idLast4?: string;
  anonymous?: boolean;
}

export async function handler(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyStructuredResultV2> {
  const method = event.requestContext.http.method.toUpperCase();
  const path = event.rawPath.replace(/\/+$/, '') || '/';

  if (method === 'OPTIONS') {
    return json(204, '');
  }

  try {
    // Health check (verifies Lambda + Aurora/RDS PostgreSQL connectivity)
    if (method === 'GET' && path === '/health') {
      const [row] = await query<{ ok: number; db_time: string }>('SELECT 1 AS ok, NOW()::text AS db_time');
      return json(200, { status: 'ok', service: 'yadagirigutta-lambda-api', database: row });
    }

    // Daily ritual timings
    if (method === 'GET' && path === '/api/timings') {
      const rows = await query('SELECT * FROM ritual_timings ORDER BY sort_order ASC');
      return json(200, { timings: rows });
    }

    // Darshan tiers
    if (method === 'GET' && path === '/api/darshan-types') {
      const rows = await query('SELECT * FROM darshan_types WHERE is_active = TRUE ORDER BY price_inr ASC');
      return json(200, { darshanTypes: rows });
    }

    // Arjitha Sevas catalog (filterable)
    if (method === 'GET' && path === '/api/sevas') {
      const category = event.queryStringParameters?.category;
      const q = event.queryStringParameters?.q;
      const conditions: string[] = ['is_active = TRUE'];
      const params: unknown[] = [];

      if (category && category !== 'All') {
        params.push(category);
        conditions.push(`category = $${params.length}`);
      }
      if (q?.trim()) {
        params.push(`%${q.trim()}%`);
        conditions.push(`(name ILIKE $${params.length} OR description ILIKE $${params.length})`);
      }

      const rows = await query(
        `SELECT * FROM sevas WHERE ${conditions.join(' AND ')} ORDER BY featured DESC, price_inr ASC`,
        params
      );
      return json(200, { sevas: rows });
    }

    // Accommodation blocks
    if (method === 'GET' && path === '/api/accommodation') {
      const location = event.queryStringParameters?.location;
      const rows =
        location && location !== 'All'
          ? await query('SELECT * FROM accommodation_blocks WHERE location = $1 ORDER BY price_min_inr ASC', [location])
          : await query('SELECT * FROM accommodation_blocks ORDER BY location DESC, price_min_inr ASC');
      return json(200, { blocks: rows });
    }

    // Tenders & Notifications
    if (method === 'GET' && path === '/api/tenders') {
      const category = event.queryStringParameters?.category;
      const q = event.queryStringParameters?.q;
      const conditions: string[] = ['1=1'];
      const params: unknown[] = [];

      if (category && category !== 'All') {
        params.push(category);
        conditions.push(`category = $${params.length}`);
      }
      if (q?.trim()) {
        params.push(`%${q.trim()}%`);
        conditions.push(`(title ILIKE $${params.length} OR ref_no ILIKE $${params.length})`);
      }

      const rows = await query(
        `SELECT * FROM tenders_notifications WHERE ${conditions.join(' AND ')} ORDER BY published_date DESC`,
        params
      );
      return json(200, { tenders: rows });
    }

    // Auth: Register new devotee with scrypt password hash & optional family members
    if (method === 'POST' && path === '/api/auth/register') {
      const body = parseBody<any>(event);
      const phone = String(body.phone || '').trim();
      const name = String(body.name || '').trim();
      const password = String(body.password || '');
      if (!name || phone.length < 8) return json(400, { error: 'Full name and valid mobile number are required.' });
      if (password.length < 6) return json(400, { error: 'Password must be at least 6 characters.' });

      const existing = await query('SELECT id FROM devotees WHERE phone = $1', [phone]);
      if (existing.length > 0) {
        return json(409, { error: 'An account with this mobile number already exists.' });
      }
      const pwHash = hashPassword(password);
      const userOut = await withTransaction(async (client) => {
        const res = await client.query<{
          id: string;
          full_name: string;
          phone: string;
          email: string | null;
          gotram: string | null;
          nakshatram: string | null;
          id_last4: string | null;
        }>(
          `INSERT INTO devotees (full_name, phone, email, password_hash, dob, city, state, gotram, nakshatram, id_type, id_last4)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
           RETURNING id, full_name, phone, email, gotram, nakshatram, id_last4`,
          [
            name,
            phone,
            body.email || null,
            pwHash,
            body.dob || null,
            body.city || null,
            body.state || null,
            body.gotram || null,
            body.nakshatram || null,
            body.idType || 'Aadhaar Card',
            body.idLast4 ? String(body.idLast4).slice(-4) : null,
          ]
        );
        const d = res.rows[0];
        if (Array.isArray(body.familyMembers)) {
          for (const fm of body.familyMembers) {
            if (fm?.name?.trim()) {
              await client.query(
                'INSERT INTO family_members (devotee_id, full_name, relation, age) VALUES ($1,$2,$3,$4)',
                [d.id, String(fm.name).trim(), String(fm.relation || 'Member'), Number(fm.age || 0)]
              );
            }
          }
        }
        return d;
      });
      const token = signToken({ sub: userOut.id, phone: userOut.phone, name: userOut.full_name });
      return json(201, {
        token,
        user: {
          name: userOut.full_name,
          phone: userOut.phone,
          email: userOut.email || '',
          gotram: userOut.gotram || '',
          nakshatram: userOut.nakshatram || '',
          idLast4: userOut.id_last4 || '0000',
        },
      });
    }

    // Auth: Password Login
    if (method === 'POST' && path === '/api/auth/login') {
      const body = parseBody<{ phone?: string; password?: string }>(event);
      const phone = String(body.phone || '').trim();
      const [d] = await query<{
        id: string;
        full_name: string;
        phone: string;
        email: string | null;
        password_hash: string | null;
        gotram: string | null;
        nakshatram: string | null;
        id_last4: string | null;
      }>(
        'SELECT id, full_name, phone, email, password_hash, gotram, nakshatram, id_last4 FROM devotees WHERE phone = $1',
        [phone]
      );
      if (!d || !verifyPassword(String(body.password || ''), d.password_hash)) {
        return json(401, { error: 'Invalid mobile number or password.' });
      }
      const token = signToken({ sub: d.id, phone: d.phone, name: d.full_name });
      return json(200, {
        token,
        user: {
          name: d.full_name,
          phone: d.phone,
          email: d.email || '',
          gotram: d.gotram || '',
          nakshatram: d.nakshatram || '',
          idLast4: d.id_last4 || '0000',
        },
      });
    }

    // Auth: Request OTP challenge
    if (method === 'POST' && path === '/api/auth/request-otp') {
      const body = parseBody<{ phone?: string }>(event);
      const phone = (body.phone || '').trim();
      if (phone.length < 8) {
        return json(400, { error: 'Please provide a valid mobile number.' });
      }
      const code = String(crypto.randomInt(1000, 9999));
      const hash = hashOtp(phone, code);
      await query(
        `INSERT INTO otp_challenges (phone, code_hash, expires_at, attempts)
         VALUES ($1, $2, NOW() + INTERVAL '10 minutes', 0)
         ON CONFLICT (phone) DO UPDATE SET code_hash = EXCLUDED.code_hash, expires_at = EXCLUDED.expires_at, attempts = 0`,
        [phone, hash]
      );
      // Production: dispatch via Amazon SNS SMS instead of returning demoOtp
      return json(200, {
        sent: true,
        expiresInSeconds: 600,
        ...(ALLOW_DEMO_OTP ? { demoOtp: code } : {}),
      });
    }

    // Auth: Verify OTP & issue JWT
    if (method === 'POST' && path === '/api/auth/verify-otp') {
      const body = parseBody<{
        phone?: string;
        code?: string;
        name?: string;
        email?: string;
        gotram?: string;
        nakshatram?: string;
      }>(event);
      const phone = (body.phone || '').trim();
      const code = (body.code || '').trim();
      if (!phone || !code) {
        return json(400, { error: 'Phone number and OTP code are required.' });
      }

      const [challenge] = await query<{ code_hash: string; expires_at: string; attempts: number }>(
        'SELECT code_hash, expires_at, attempts FROM otp_challenges WHERE phone = $1',
        [phone]
      );
      if (!challenge || new Date(challenge.expires_at).getTime() < Date.now()) {
        return json(401, { error: 'OTP expired or not found. Request a new code.' });
      }
      if (challenge.attempts >= 5) {
        return json(429, { error: 'Too many invalid attempts. Request a new OTP.' });
      }

      const valid = challenge.code_hash === hashOtp(phone, code);
      if (!valid) {
        await query('UPDATE otp_challenges SET attempts = attempts + 1 WHERE phone = $1', [phone]);
        return json(401, { error: 'Invalid OTP code.' });
      }

      await query('DELETE FROM otp_challenges WHERE phone = $1', [phone]);

      const [devotee] = await query<{
        id: string;
        full_name: string;
        phone: string;
        email: string | null;
        gotram: string | null;
        nakshatram: string | null;
        id_last4: string | null;
      }>(
        `INSERT INTO devotees (full_name, phone, email, gotram, nakshatram)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (phone) DO UPDATE SET
           full_name = COALESCE(NULLIF(EXCLUDED.full_name, ''), devotees.full_name),
           email = COALESCE(EXCLUDED.email, devotees.email),
           gotram = COALESCE(EXCLUDED.gotram, devotees.gotram),
           nakshatram = COALESCE(EXCLUDED.nakshatram, devotees.nakshatram)
         RETURNING id, full_name, phone, email, gotram, nakshatram, id_last4`,
        [body.name?.trim() || 'Devotee', phone, body.email || null, body.gotram || null, body.nakshatram || null]
      );

      const token = signToken({ sub: devotee.id, phone: devotee.phone, name: devotee.full_name });
      return json(200, {
        token,
        user: {
          name: devotee.full_name,
          phone: devotee.phone,
          email: devotee.email || '',
          gotram: devotee.gotram || '',
          nakshatram: devotee.nakshatram || '',
          idLast4: devotee.id_last4 || '0000',
        },
      });
    }

    // List bookings (authenticated via Bearer JWT)
    if (method === 'GET' && path === '/api/bookings') {
      const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
      if (!claims) {
        return json(401, { error: 'Authorization Bearer token required.' });
      }
      const rows = await query(
        `SELECT id, booking_type AS type, title, booking_date::text AS date, slot, persons, amount_inr AS amount,
                devotee_name AS "devoteeName", gotram, created_at::date::text AS "createdAt", status
         FROM bookings
         WHERE devotee_id = $1 OR phone = $2
         ORDER BY created_at DESC
         LIMIT 50`,
        [claims.sub, claims.phone]
      );
      return json(200, { bookings: rows });
    }

    // Create booking / e-Hundi offering (transactional + server-side price calculation)
    if (method === 'POST' && path === '/api/bookings') {
      const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
      const input = parseBody<BookingInput>(event);

      if (!input.type || !input.date) {
        return json(400, { error: 'Missing required booking fields (type, date).' });
      }
      if (!input.anonymous && !input.devoteeName?.trim()) {
        return json(400, { error: 'Devotee name is required.' });
      }

      const refId = makeRefId(input.type);

      const created = await withTransaction(async (client) => {
        let verifiedAmount = 0;
        let verifiedTitle = input.title || input.type;
        let persons = Math.max(1, Math.min(20, Number(input.persons || 1)));
        const extraLaddus = Math.max(0, Math.min(20, Number(input.extraLaddus || 0)));

        if (input.type === 'Darshan') {
          const dtId = input.serviceId || 'seeghra';
          const dtRes = await client.query<{ name: string; price_inr: number; daily_quota: number }>(
            'SELECT name, price_inr, daily_quota FROM darshan_types WHERE id = $1 AND is_active = TRUE',
            [dtId]
          );
          if (dtRes.rowCount === 0) throw new Error('BAD_REQUEST:Invalid darshan type');
          const dt = dtRes.rows[0];
          verifiedTitle = dt.name;
          verifiedAmount = dt.price_inr * persons + extraLaddus * LADDU_PRICE_INR;

          // Transactional slot capacity lock prevents overbooking during concurrent bursts
          const slotLabel = input.slot || 'General';
          await client.query(
            `INSERT INTO darshan_slot_inventory (darshan_type_id, slot_date, slot_label, booked_count, quota_limit)
             VALUES ($1, $2, $3, 0, $4)
             ON CONFLICT (darshan_type_id, slot_date, slot_label) DO NOTHING`,
            [dtId, input.date, slotLabel, Math.ceil(dt.daily_quota / 4)]
          );
          const inv = await client.query<{ booked_count: number; quota_limit: number }>(
            `SELECT booked_count, quota_limit FROM darshan_slot_inventory
             WHERE darshan_type_id = $1 AND slot_date = $2 AND slot_label = $3 FOR UPDATE`,
            [dtId, input.date, slotLabel]
          );
          const row = inv.rows[0];
          if (row.booked_count + persons > row.quota_limit) {
            throw new Error('CONFLICT:Selected darshan slot is full. Please choose another time.');
          }
          await client.query(
            `UPDATE darshan_slot_inventory SET booked_count = booked_count + $4
             WHERE darshan_type_id = $1 AND slot_date = $2 AND slot_label = $3`,
            [dtId, input.date, slotLabel, persons]
          );
        } else if (input.type === 'Seva') {
          if (!input.serviceId) throw new Error('BAD_REQUEST:serviceId required for Seva');
          const sRes = await client.query<{ name: string; price_inr: number; persons_allowed: number }>(
            'SELECT name, price_inr, persons_allowed FROM sevas WHERE id = $1 AND is_active = TRUE',
            [input.serviceId]
          );
          if (sRes.rowCount === 0) throw new Error('BAD_REQUEST:Invalid seva selected');
          verifiedTitle = sRes.rows[0].name;
          verifiedAmount = sRes.rows[0].price_inr;
          persons = sRes.rows[0].persons_allowed;
        } else if (input.type === 'Accommodation') {
          if (!input.serviceId) throw new Error('BAD_REQUEST:serviceId required for Accommodation');
          const aRes = await client.query<{ name: string; price_min_inr: number; price_max_inr: number; capacity: number }>(
            'SELECT name, price_min_inr, price_max_inr, capacity FROM accommodation_blocks WHERE id = $1',
            [input.serviceId]
          );
          if (aRes.rowCount === 0) throw new Error('BAD_REQUEST:Invalid accommodation block');
          const nights = Math.max(1, Math.min(7, Number(input.nights || 1)));
          const rate = input.roomTier === 'AC' ? aRes.rows[0].price_max_inr : aRes.rows[0].price_min_inr;
          verifiedTitle = `${aRes.rows[0].name} (${input.roomTier || 'Non-AC'})`;
          verifiedAmount = rate * nights;
          persons = aRes.rows[0].capacity;
        } else if (input.type === 'e-Hundi') {
          const amt = Math.round(Number(input.amount || 0));
          if (amt < 11) throw new Error('BAD_REQUEST:Minimum offering amount is ₹11');
          verifiedAmount = amt;
          verifiedTitle = input.title || 'Srivari e-Hundi';
        } else {
          throw new Error('BAD_REQUEST:Unsupported booking type');
        }

        const finalStatus = input.type === 'e-Hundi' ? 'Completed' : 'Confirmed';
        const paymentStatus = verifiedAmount === 0 ? 'FREE' : 'PAID';

        const insertRes = await client.query(
          `INSERT INTO bookings (
             id, devotee_id, booking_type, service_ref_id, title, booking_date, slot,
             persons, nights, extra_laddus, amount_inr, devotee_name, phone, email,
             gotram, nakshatram, id_type, id_last4, is_anonymous, payment_status, status
           ) VALUES (
             $1, $2, $3, $4, $5, $6, $7,
             $8, $9, $10, $11, $12, $13, $14,
             $15, $16, $17, $18, $19, $20, $21
           )
           RETURNING id, booking_type AS type, title, booking_date::text AS date, slot, persons,
                     amount_inr AS amount, devotee_name AS "devoteeName", gotram,
                     created_at::date::text AS "createdAt", status`,
          [
            refId,
            claims?.sub || null,
            input.type,
            input.serviceId || null,
            verifiedTitle,
            input.date,
            input.slot || null,
            input.type === 'e-Hundi' ? null : persons,
            input.type === 'Accommodation' ? Math.max(1, Number(input.nights || 1)) : null,
            extraLaddus,
            verifiedAmount,
            input.anonymous ? 'Anonymous Devotee' : input.devoteeName.trim(),
            input.phone || claims?.phone || null,
            input.email || null,
            input.gotram || null,
            input.nakshatram || null,
            input.idType || null,
            input.idLast4 ? String(input.idLast4).slice(-4) : null,
            Boolean(input.anonymous),
            paymentStatus,
            finalStatus,
          ]
        );
        return insertRes.rows[0];
      });

      return json(201, { booking: created });
    }

    // Lookup single pass by reference ID
    if (method === 'GET' && path.startsWith('/api/bookings/')) {
      const refId = decodeURIComponent(path.slice('/api/bookings/'.length));
      const [row] = await query(
        `SELECT id, booking_type AS type, title, booking_date::text AS date, slot, persons, amount_inr AS amount,
                devotee_name AS "devoteeName", gotram, created_at::date::text AS "createdAt", status
         FROM bookings WHERE id = $1`,
        [refId]
      );
      if (!row) return json(404, { error: 'Booking reference not found.' });
      return json(200, { booking: row });
    }

    return json(404, { error: `Route not found: ${method} ${path}` });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Internal server error';
    if (msg.startsWith('BAD_REQUEST:')) return json(400, { error: msg.slice(12) });
    if (msg.startsWith('CONFLICT:')) return json(409, { error: msg.slice(9) });
    console.error('[YGD Lambda Error]', err);
    return json(500, { error: 'Internal server error. Please try again.' });
  }
}
