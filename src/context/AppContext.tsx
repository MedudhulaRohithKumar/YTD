import React, { createContext, useContext, useState, useEffect } from 'react';
import { LangCode, TRANSLATIONS, Translations } from '../i18n/translations';
import { getAuthToken, isApiConfigured, portalApi, setAuthToken } from '../lib/api';

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
}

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
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface DevoteeUser {
  name: string;
  phone: string;
  email: string;
  gotram: string;
  nakshatram: string;
  idLast4: string;
  idType?: string;
  city?: string;
  state?: string;
  dob?: string;
  familyMembers?: FamilyMember[];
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

export type ThemeMode = 'dark' | 'light';

interface AppContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: Translations;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  user: DevoteeUser | null;
  login: (user: DevoteeUser) => void;
  logout: () => void;
  updateProfile: (patch: Partial<DevoteeUser>) => void;
  addFamilyMember: (member: Omit<FamilyMember, 'id'>) => void;
  deleteFamilyMember: (id: string) => void;
  bookings: BookingRecord[];
  addBooking: (record: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>, apiMeta?: BookingApiMeta) => BookingRecord;
  cancelBooking: (id: string) => void;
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

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('ygd_theme');
    return saved === 'light' ? 'light' : 'dark';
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

  const applyTheme = (next: ThemeMode) => {
    setThemeState(next);
    localStorage.setItem('ygd_theme', next);
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.classList.toggle('light', next === 'light');
    window.dispatchEvent(new Event('themechange'));
  };

  const toggleTheme = () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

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
        // Keep local cache intact
      });
  }, [user]);

  const persistUser = (u: DevoteeUser | null) => {
    setUser(u);
    if (u) localStorage.setItem('ygd_user', JSON.stringify(u));
    else localStorage.removeItem('ygd_user');
  };

  const login = (u: DevoteeUser) => {
    const enriched: DevoteeUser = {
      ...u,
      familyMembers: u.familyMembers || [{ id: 'fam-seed-1', name: 'Lakshmi Sharma', relation: 'Spouse', age: 35 }],
      city: u.city || 'Hyderabad',
      state: u.state || 'Telangana',
    };
    persistUser(enriched);
    showToast(`Welcome back, ${enriched.name}. Om Namo Narasimhaya.`);
  };

  const logout = () => {
    persistUser(null);
    setAuthToken(null);
    showToast('Signed out from Devotee Portal.');
  };

  const updateProfile = (patch: Partial<DevoteeUser>) => {
    if (!user) return;
    const updated = { ...user, ...patch };
    persistUser(updated);
    showToast('Devotee profile updated.');
  };

  const addFamilyMember = (member: Omit<FamilyMember, 'id'>) => {
    if (!user) return;
    const entry: FamilyMember = { ...member, id: `fam-${Date.now()}` };
    const nextList = [...(user.familyMembers || []), entry];
    persistUser({ ...user, familyMembers: nextList });
    showToast(`${member.name} added to saved family members.`);
    if (isApiConfigured && getAuthToken()) {
      portalApi.addFamilyMember(member).catch(() => {});
    }
  };

  const deleteFamilyMember = (id: string) => {
    if (!user) return;
    const nextList = (user.familyMembers || []).filter((m) => m.id !== id);
    persistUser({ ...user, familyMembers: nextList });
    showToast('Family member removed.');
    if (isApiConfigured && getAuthToken()) {
      portalApi.deleteFamilyMember(id).catch(() => {});
    }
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

  const cancelBooking = (id: string) => {
    const next = bookings.map((b) => (b.id === id ? { ...b, status: 'Cancelled' as const } : b));
    setBookings(next);
    localStorage.setItem('ygd_bookings', JSON.stringify(next));
    showToast(`Pass ${id} cancelled.`);
    if (isApiConfigured && getAuthToken()) {
      portalApi.cancelBooking(id).catch(() => {});
    }
  };

  const showToast = (msg: string) => setToast(msg);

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
        theme,
        setTheme: applyTheme,
        toggleTheme,
        user,
        login,
        logout,
        updateProfile,
        addFamilyMember,
        deleteFamilyMember,
        bookings,
        addBooking,
        cancelBooking,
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
