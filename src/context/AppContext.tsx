import React, { createContext, useContext, useState, useEffect } from 'react';
import { LangCode, TRANSLATIONS, Translations } from '../i18n/translations';
import { getAuthToken, isApiConfigured, portalApi, setAuthToken } from '../lib/api';

export interface BookingRecord {
  id: string;
  type: 'Darshan' | 'Seva' | 'Accommodation' | 'e-Hundi';
  title: string;
  date: string;
  slot?: string;
  persons?: number;
  amount: number;
  devoteeName: string;
  gotram?: string;
  createdAt: string;
  status: 'Confirmed' | 'Completed';
}

export interface DevoteeUser {
  name: string;
  phone: string;
  email: string;
  gotram: string;
  nakshatram: string;
  idLast4: string;
}

export interface BookingApiMeta {
  serviceId?: string;
  nights?: number;
  roomTier?: 'AC' | 'Non-AC';
  extraLaddus?: number;
  anonymous?: boolean;
  email?: string;
  nakshatram?: string;
  idType?: string;
  idLast4?: string;
}

interface AppContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: Translations;
  user: DevoteeUser | null;
  login: (user: DevoteeUser) => void;
  logout: () => void;
  bookings: BookingRecord[];
  addBooking: (record: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>, apiMeta?: BookingApiMeta) => BookingRecord;
  toast: string | null;
  showToast: (msg: string) => void;
  apiMode: boolean;
}

const DEFAULT_BOOKINGS: BookingRecord[] = [
  {
    id: 'YGD-DRN-88412',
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

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = localStorage.getItem('ygd_lang') as LangCode | null;
    return saved && TRANSLATIONS[saved] ? saved : 'en';
  });

  const [user, setUser] = useState<DevoteeUser | null>(() => {
    try {
      const saved = localStorage.getItem('ygd_user');
      return saved ? (JSON.parse(saved) as DevoteeUser) : null;
    } catch {
      return null;
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('ygd_bookings');
      return saved ? (JSON.parse(saved) as BookingRecord[]) : DEFAULT_BOOKINGS;
    } catch {
      return DEFAULT_BOOKINGS;
    }
  });

  const [toast, setToast] = useState<string | null>(null);

  const setLang = (next: LangCode) => {
    setLangState(next);
    localStorage.setItem('ygd_lang', next);
    document.documentElement.lang = next;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync bookings from AWS Lambda / Aurora when authenticated and API endpoint is configured
  useEffect(() => {
    if (!isApiConfigured || !user || !getAuthToken()) return;
    portalApi
      .listBookings()
      .then((res) => {
        if (Array.isArray(res.bookings) && res.bookings.length > 0) {
          setBookings(res.bookings as BookingRecord[]);
          localStorage.setItem('ygd_bookings', JSON.stringify(res.bookings));
        }
      })
      .catch(() => {
        // Keep local cache intact if API is unreachable during local preview
      });
  }, [user]);

  const login = (u: DevoteeUser) => {
    setUser(u);
    localStorage.setItem('ygd_user', JSON.stringify(u));
    showToast(`Welcome, ${u.name}. Om Namo Narasimhaya.`);
  };

  const logout = () => {
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem('ygd_user');
    showToast('Signed out from Devotee Portal.');
  };

  const addBooking = (record: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>, apiMeta?: BookingApiMeta): BookingRecord => {
    const prefix =
      record.type === 'Darshan' ? 'DRN' : record.type === 'Seva' ? 'SEV' : record.type === 'Accommodation' ? 'ACC' : 'HND';
    const created: BookingRecord = {
      ...record,
      id: `YGD-${prefix}-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: record.type === 'e-Hundi' ? 'Completed' : 'Confirmed',
    };
    const next = [created, ...bookings];
    setBookings(next);
    localStorage.setItem('ygd_bookings', JSON.stringify(next));

    // Fire-and-forget persistence to AWS Lambda + Aurora when VITE_API_BASE_URL is configured
    if (isApiConfigured) {
      portalApi
        .createBooking({
          type: record.type,
          serviceId: apiMeta?.serviceId,
          title: record.title,
          date: record.date,
          slot: record.slot,
          persons: record.persons,
          nights: apiMeta?.nights,
          roomTier: apiMeta?.roomTier,
          extraLaddus: apiMeta?.extraLaddus,
          amount: record.amount,
          devoteeName: record.devoteeName,
          gotram: record.gotram,
          phone: user?.phone,
          email: apiMeta?.email,
          nakshatram: apiMeta?.nakshatram,
          idType: apiMeta?.idType,
          idLast4: apiMeta?.idLast4,
          anonymous: apiMeta?.anonymous,
        })
        .catch(() => {
          showToast('Saved locally (backend sync pending).');
        });
    }
    return created;
  };

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        user,
        login,
        logout,
        bookings,
        addBooking,
        toast,
        showToast,
        apiMode: isApiConfigured,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
