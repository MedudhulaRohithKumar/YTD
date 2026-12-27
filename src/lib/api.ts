export interface ApiBookingInput {
  type: 'Darshan' | 'Seva' | 'Accommodation' | 'e-Hundi';
  serviceId?: string;
  title?: string;
  date: string;
  slot?: string;
  persons?: number;
  nights?: number;
  roomTier?: 'AC' | 'Non-AC';
  extraLaddus?: number;
  amount?: number;
  devoteeName: string;
  phone?: string;
  email?: string;
  gotram?: string;
  nakshatram?: string;
  idType?: string;
  idLast4?: string;
  anonymous?: boolean;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'ygd_jwt_token';

export const isApiConfigured = Boolean(API_BASE);

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...((init.headers as Record<string, string>) || {}),
  };
  if (token) headers.authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const portalApi = {
  health: () => request<{ status: string; database: { ok: number; db_time: string } }>('/health'),

  getTimings: () => request<{ timings: unknown[] }>('/api/timings'),
  getDarshanTypes: () => request<{ darshanTypes: unknown[] }>('/api/darshan-types'),
  getSevas: (category?: string, q?: string) => {
    const qs = new URLSearchParams();
    if (category && category !== 'All') qs.set('category', category);
    if (q) qs.set('q', q);
    return request<{ sevas: unknown[] }>(`/api/sevas?${qs.toString()}`);
  },
  getAccommodation: (location?: string) => {
    const qs = location && location !== 'All' ? `?location=${encodeURIComponent(location)}` : '';
    return request<{ blocks: unknown[] }>(`/api/accommodation${qs}`);
  },
  getTenders: (category?: string, q?: string) => {
    const qs = new URLSearchParams();
    if (category && category !== 'All') qs.set('category', category);
    if (q) qs.set('q', q);
    return request<{ tenders: unknown[] }>(`/api/tenders?${qs.toString()}`);
  },

  register: (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    dob?: string;
    city?: string;
    state?: string;
    gotram?: string;
    nakshatram?: string;
    idType?: string;
    idLast4?: string;
    familyMembers?: { name: string; relation: string; age: number }[];
  }) =>
    request<{ token: string; user: any }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  loginWithPassword: (phone: string, password: string) =>
    request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, password }),
    }),

  requestOtp: (phone: string) =>
    request<{ sent: boolean; demoOtp?: string }>('/api/auth/request-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    }),

  verifyOtp: (payload: { phone: string; code: string; name?: string; email?: string; gotram?: string; nakshatram?: string }) =>
    request<{
      token: string;
      user: { name: string; phone: string; email: string; gotram: string; nakshatram: string; idLast4: string };
    }>('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  addFamilyMember: (member: { name: string; relation: string; age: number }) =>
    request<{ familyMembers: any[] }>('/api/family', {
      method: 'POST',
      body: JSON.stringify(member),
    }),

  deleteFamilyMember: (id: string) =>
    request<{ familyMembers: any[] }>(`/api/family/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  listBookings: () => request<{ bookings: any[] }>('/api/bookings'),

  createBooking: (input: ApiBookingInput) =>
    request<{ booking: any }>('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  cancelBooking: (id: string) =>
    request<{ booking: any }>(`/api/bookings/${encodeURIComponent(id)}/cancel`, {
      method: 'POST',
    }),
};
