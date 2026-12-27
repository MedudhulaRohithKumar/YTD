import crypto from 'crypto';
import type { APIGatewayProxyEventV2, APIGatewayProxyStructuredResultV2 } from 'aws-lambda';
import { hashOtp, hashPassword, signToken, verifyPassword, verifyToken } from './auth';

/**
 * Full in-memory REST API router used when running locally without PostgreSQL/Aurora.
 * Implements every endpoint identically to backend/src/handler.ts so registration,
 * login, family members, bookings, and cancellation work end-to-end out of the box.
 */
interface DevoteeRec {
  id: string;
  name: string;
  phone: string;
  email: string;
  passwordHash: string;
  dob: string;
  city: string;
  state: string;
  gotram: string;
  nakshatram: string;
  idType: string;
  idLast4: string;
  familyMembers: { id: string; name: string; relation: string; age: number }[];
}

interface BookingRec {
  id: string;
  devoteeId: string | null;
  phone: string;
  type: 'Darshan' | 'Seva' | 'Accommodation' | 'e-Hundi';
  title: string;
  date: string;
  slot?: string;
  persons?: number;
  amount: number;
  devoteeName: string;
  gotram?: string;
  createdAt: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

const devotees = new Map<string, DevoteeRec>();
const otpMap = new Map<string, { codeHash: string; expiresAt: number }>();
const bookings: BookingRec[] = [
  {
    id: 'YGD-DRN-88412',
    devoteeId: 'demo-user-1',
    phone: '+91 98765 43210',
    type: 'Darshan',
    title: 'VIP Break Darshan',
    date: '2026-12-28',
    slot: '09:00 AM – 10:00 AM',
    persons: 2,
    amount: 600,
    devoteeName: 'Ramesh Sharma',
    createdAt: '2026-12-24',
    status: 'Confirmed',
  },
  {
    id: 'YGD-HND-30419',
    devoteeId: 'demo-user-1',
    phone: '+91 98765 43210',
    type: 'e-Hundi',
    title: 'Nitya Annadanam Offering',
    date: '2026-12-20',
    amount: 1116,
    devoteeName: 'Ramesh Sharma',
    gotram: 'Bharadwaja',
    createdAt: '2026-12-20',
    status: 'Completed',
  },
];

// Seed one demo account (password: yadadri123)
devotees.set('+91 98765 43210', {
  id: 'demo-user-1',
  name: 'Ramesh Sharma',
  phone: '+91 98765 43210',
  email: 'devotee@example.com',
  passwordHash: hashPassword('yadadri123'),
  dob: '1988-05-14',
  city: 'Hyderabad',
  state: 'Telangana',
  gotram: 'Bharadwaja',
  nakshatram: 'Swathi',
  idType: 'Aadhaar Card',
  idLast4: '4821',
  familyMembers: [{ id: 'fam-1', name: 'Lakshmi Sharma', relation: 'Spouse', age: 35 }],
});

const DARSHAN_PRICES: Record<string, { name: string; price: number }> = {
  sarva: { name: 'Sarva Darshan', price: 0 },
  'athi-seeghra': { name: 'Athi Seeghra Darshan', price: 100 },
  seeghra: { name: 'Seeghra Darshan', price: 150 },
  'vip-break': { name: 'VIP Break Darshan', price: 300 },
};

function sanitizeUser(u: DevoteeRec) {
  return {
    name: u.name,
    phone: u.phone,
    email: u.email,
    dob: u.dob,
    city: u.city,
    state: u.state,
    gotram: u.gotram,
    nakshatram: u.nakshatram,
    idType: u.idType,
    idLast4: u.idLast4,
    familyMembers: u.familyMembers,
  };
}

function json(statusCode: number, body: unknown): APIGatewayProxyStructuredResultV2 {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET,POST,PUT,DELETE,OPTIONS',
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

export async function handleLocalMemoryApi(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyStructuredResultV2> {
  const method = event.requestContext.http.method.toUpperCase();
  const path = event.rawPath.replace(/\/+$/, '') || '/';
  if (method === 'OPTIONS') return json(204, '');

  if (method === 'GET' && path === '/health') {
    return json(200, { status: 'ok', mode: 'local-in-memory', devotees: devotees.size, bookings: bookings.length });
  }

  // Register new devotee account
  if (method === 'POST' && path === '/api/auth/register') {
    const body = parseBody<any>(event);
    const phone = String(body.phone || '').trim();
    const password = String(body.password || '');
    if (!body.name?.trim() || phone.length < 8) {
      return json(400, { error: 'Full name and valid mobile number are required.' });
    }
    if (password.length < 6) {
      return json(400, { error: 'Password must be at least 6 characters.' });
    }
    if (devotees.has(phone)) {
      return json(409, { error: 'An account with this mobile number already exists. Please sign in.' });
    }
    const rec: DevoteeRec = {
      id: `dev-${crypto.randomUUID().slice(0, 8)}`,
      name: String(body.name).trim(),
      phone,
      email: String(body.email || '').trim(),
      passwordHash: hashPassword(password),
      dob: String(body.dob || ''),
      city: String(body.city || 'Hyderabad'),
      state: String(body.state || 'Telangana'),
      gotram: String(body.gotram || ''),
      nakshatram: String(body.nakshatram || 'Swathi'),
      idType: String(body.idType || 'Aadhaar Card'),
      idLast4: String(body.idLast4 || '0000').slice(-4),
      familyMembers: Array.isArray(body.familyMembers)
        ? body.familyMembers.map((f: any, i: number) => ({
            id: `fam-${Date.now()}-${i}`,
            name: String(f.name || '').trim(),
            relation: String(f.relation || 'Member'),
            age: Number(f.age || 0),
          }))
        : [],
    };
    devotees.set(phone, rec);
    const token = signToken({ sub: rec.id, phone: rec.phone, name: rec.name });
    return json(201, { token, user: sanitizeUser(rec) });
  }

  // Password login
  if (method === 'POST' && path === '/api/auth/login') {
    const body = parseBody<{ phone?: string; password?: string }>(event);
    const phone = String(body.phone || '').trim();
    const rec = devotees.get(phone);
    if (!rec || !verifyPassword(String(body.password || ''), rec.passwordHash)) {
      return json(401, { error: 'Invalid mobile number or password.' });
    }
    const token = signToken({ sub: rec.id, phone: rec.phone, name: rec.name });
    return json(200, { token, user: sanitizeUser(rec) });
  }

  // Request OTP
  if (method === 'POST' && path === '/api/auth/request-otp') {
    const body = parseBody<{ phone?: string }>(event);
    const phone = String(body.phone || '').trim();
    if (phone.length < 8) return json(400, { error: 'Valid mobile number required.' });
    const code = String(crypto.randomInt(1000, 9999));
    otpMap.set(phone, { codeHash: hashOtp(phone, code), expiresAt: Date.now() + 600_000 });
    return json(200, { sent: true, expiresInSeconds: 600, demoOtp: code });
  }

  // Verify OTP
  if (method === 'POST' && path === '/api/auth/verify-otp') {
    const body = parseBody<any>(event);
    const phone = String(body.phone || '').trim();
    const chal = otpMap.get(phone);
    if (!chal || chal.expiresAt < Date.now() || chal.codeHash !== hashOtp(phone, String(body.code || '').trim())) {
      return json(401, { error: 'Invalid or expired OTP code.' });
    }
    otpMap.delete(phone);
    let rec = devotees.get(phone);
    if (!rec) {
      rec = {
        id: `dev-${crypto.randomUUID().slice(0, 8)}`,
        name: String(body.name || 'Devotee').trim(),
        phone,
        email: String(body.email || ''),
        passwordHash: '',
        dob: '',
        city: 'Hyderabad',
        state: 'Telangana',
        gotram: String(body.gotram || ''),
        nakshatram: String(body.nakshatram || 'Swathi'),
        idType: 'Aadhaar Card',
        idLast4: '0000',
        familyMembers: [],
      };
      devotees.set(phone, rec);
    }
    const token = signToken({ sub: rec.id, phone: rec.phone, name: rec.name });
    return json(200, { token, user: sanitizeUser(rec) });
  }

  // Authenticated profile update
  if (method === 'PUT' && path === '/api/auth/profile') {
    const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
    if (!claims) return json(401, { error: 'Unauthorized' });
    const rec = devotees.get(claims.phone);
    if (!rec) return json(404, { error: 'Devotee profile not found' });
    const body = parseBody<any>(event);
    if (body.name) rec.name = String(body.name).trim();
    if (body.email !== undefined) rec.email = String(body.email).trim();
    if (body.gotram !== undefined) rec.gotram = String(body.gotram).trim();
    if (body.nakshatram !== undefined) rec.nakshatram = String(body.nakshatram).trim();
    if (body.city !== undefined) rec.city = String(body.city).trim();
    if (body.state !== undefined) rec.state = String(body.state).trim();
    return json(200, { user: sanitizeUser(rec) });
  }

  // Family Members CRUD
  if (path === '/api/family' || path.startsWith('/api/family/')) {
    const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
    if (!claims) return json(401, { error: 'Unauthorized' });
    const rec = devotees.get(claims.phone);
    if (!rec) return json(404, { error: 'Devotee profile not found' });

    if (method === 'GET') return json(200, { familyMembers: rec.familyMembers });
    if (method === 'POST') {
      const b = parseBody<{ name?: string; relation?: string; age?: number }>(event);
      if (!b.name?.trim()) return json(400, { error: 'Member name required.' });
      const member = {
        id: `fam-${crypto.randomUUID().slice(0, 6)}`,
        name: b.name.trim(),
        relation: b.relation || 'Member',
        age: Number(b.age || 0),
      };
      rec.familyMembers.push(member);
      return json(201, { member, familyMembers: rec.familyMembers });
    }
    if (method === 'DELETE' && path.startsWith('/api/family/')) {
      const id = path.slice('/api/family/'.length);
      rec.familyMembers = rec.familyMembers.filter((m) => m.id !== id);
      return json(200, { familyMembers: rec.familyMembers });
    }
  }

  // Bookings CRUD
  if (method === 'GET' && path === '/api/bookings') {
    const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
    if (!claims) return json(401, { error: 'Authorization Bearer token required.' });
    const rows = bookings.filter((b) => b.devoteeId === claims.sub || b.phone === claims.phone);
    return json(200, { bookings: rows });
  }

  if (method === 'POST' && path === '/api/bookings') {
    const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
    const body = parseBody<any>(event);
    const type = body.type as BookingRec['type'];
    const prefix = type === 'Darshan' ? 'DRN' : type === 'Seva' ? 'SEV' : type === 'Accommodation' ? 'ACC' : 'HND';
    const persons = Math.max(1, Number(body.persons || 1));
    let amount = Number(body.amount || 0);
    let title = String(body.title || type);

    if (type === 'Darshan' && body.serviceId && DARSHAN_PRICES[body.serviceId]) {
      const dt = DARSHAN_PRICES[body.serviceId];
      title = dt.name;
      amount = dt.price * persons + Math.max(0, Number(body.extraLaddus || 0)) * 30;
    }

    const rec: BookingRec = {
      id: `YGD-${prefix}-${crypto.randomInt(10000, 99999)}`,
      devoteeId: claims?.sub || null,
      phone: String(body.phone || claims?.phone || ''),
      type,
      title,
      date: String(body.date || new Date().toISOString().slice(0, 10)),
      slot: body.slot,
      persons: type === 'e-Hundi' ? undefined : persons,
      amount,
      devoteeName: body.anonymous ? 'Anonymous Devotee' : String(body.devoteeName || 'Devotee').trim(),
      gotram: body.gotram,
      createdAt: new Date().toISOString().slice(0, 10),
      status: type === 'e-Hundi' ? 'Completed' : 'Confirmed',
    };
    bookings.unshift(rec);
    return json(201, { booking: rec });
  }

  if (method === 'POST' && path.endsWith('/cancel') && path.startsWith('/api/bookings/')) {
    const claims = verifyToken(event.headers.authorization || event.headers.Authorization);
    if (!claims) return json(401, { error: 'Unauthorized' });
    const id = path.slice('/api/bookings/'.length, -'/cancel'.length);
    const target = bookings.find((b) => b.id === id && (b.devoteeId === claims.sub || b.phone === claims.phone));
    if (!target) return json(404, { error: 'Booking not found.' });
    target.status = 'Cancelled';
    return json(200, { booking: target });
  }

  return json(404, { error: `Route not found: ${method} ${path}` });
}
