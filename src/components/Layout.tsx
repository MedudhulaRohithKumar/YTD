import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, Clock, User, Heart, ShieldCheck, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LangCode } from '../i18n/translations';
import { getTempleLiveStatus } from '../data/templeData';

interface DropdownDef {
  id: string;
  label: string;
  items: { label: string; to: string; hash?: string }[];
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, t, user, toast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const live = getTempleLiveStatus();

  const dropdowns: Record<string, DropdownDef> = {
    bookings: {
      id: 'bookings',
      label: t.navBookings,
      items: [
        { label: 'Darshanam (Special & Break)', to: '/darshan' },
        { label: 'Arjitha Sevas & Schedules', to: '/sevas' },
        { label: 'Rooms & Cottages', to: '/accommodation' },
      ],
    },
    offerings: {
      id: 'offerings',
      label: t.navOfferings,
      items: [
        { label: 'E-Donation (E-Hundi)', to: '/ehundi' },
        { label: 'E-Donation (Annadanam)', to: '/ehundi', hash: 'annadanam' },
      ],
    },
    heritage: {
      id: 'heritage',
      label: t.navHeritage,
      items: [
        { label: 'History & Architecture', to: '/history' },
        { label: 'Divine Idol Darshan', to: '/', hash: 'heritage' },
        { label: 'How to Reach', to: '/', hash: 'pilgrimage' },
      ],
    },
    others: {
      id: 'others',
      label: t.navOthers,
      items: [
        { label: 'Temple Festivals', to: '/', hash: 'festivals' },
        { label: "Do's & Don'ts", to: '/', hash: 'dos-donts' },
        { label: 'Tenders & Notifications', to: '/tenders' },
        { label: 'Devotee Registration', to: '/register' },
        { label: 'Devotee Account', to: '/account' },
      ],
    },
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (to: string, hash?: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (hash) {
      if (location.pathname === to) {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate(to);
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    } else {
      navigate(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderDropdown = (def: DropdownDef, alignRight = false) => {
    const isOpen = openMenu === def.id;
    return (
      <div className="relative" key={def.id}>
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : def.id)}
          aria-expanded={isOpen}
          className={`inline-flex items-center gap-1 py-2 text-[15px] font-semibold tracking-[0.2px] transition-colors duration-150 cursor-pointer ${
            isOpen ? 'text-temple-gold' : 'text-temple-muted hover:text-temple-gold'
          }`}
        >
          <span>{def.label}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-temple-gold' : ''}`} />
        </button>
        {isOpen && (
          <div
            className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full mt-2 w-64 rounded-lg bg-temple-lowest/98 backdrop-blur-xl border border-temple-gold/30 p-2 shadow-2xl shadow-black/60 z-50`}
          >
            {def.items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.to, item.hash)}
                className="w-full text-left px-3.5 py-2.5 rounded-md text-sm text-temple-text hover:bg-temple-low hover:text-temple-gold transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-temple-surface text-temple-text">
      {/* Institutional Utility Strip */}
      <div className="bg-temple-inverse text-temple-text/90 border-b border-temple-outline-dim/60 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="font-semibold tracking-wide text-temple-gold-bright/95">{t.utilityDept}</span>
            <a
              href="tel:+918685236623"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono tabular-nums text-temple-muted hover:text-temple-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t.helpline}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="hidden md:inline-flex items-center gap-1.5 font-mono tabular-nums text-temple-muted">
              <Clock className="w-3.5 h-3.5 text-temple-gold" />
              <span>{t.openHours}</span>
            </span>
            <div
              className="inline-flex items-center gap-1 lg:border-l lg:border-temple-outline-dim lg:pl-4"
              role="group"
              aria-label="Language selector"
            >
              {(['en', 'te', 'hi'] as LangCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-0.5 rounded font-semibold text-xs transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-temple-gold text-temple-on-gold'
                      : 'text-temple-muted hover:bg-temple-high hover:text-temple-text'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'te' ? 'తెలుగు' : 'हिन्दी'}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center gap-3">
              <Link
                to="/register"
                className="hidden sm:inline-flex font-semibold text-temple-gold hover:text-temple-gold-bright transition-colors"
              >
                Register
              </Link>
              <Link
                to="/account"
                className="inline-flex items-center gap-1.5 font-semibold text-temple-text hover:text-temple-gold transition-colors"
              >
                <User className="w-3.5 h-3.5 text-temple-gold" />
                <span>{user ? user.name.split(' ')[0] : t.devoteeLogin}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        ref={navRef}
        className={`sticky top-0 z-40 transition-all duration-300 border-b no-print ${
          scrolled
            ? 'bg-temple-inverse/95 backdrop-blur-xl border-temple-gold/30 py-2.5 shadow-xl shadow-black/40'
            : 'bg-temple-lowest/95 backdrop-blur-md border-temple-outline-dim py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 min-w-0 group">
            <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-temple-gold text-temple-on-gold shrink-0 shadow-lg shadow-temple-gold/20 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">temple_hindu</span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-lg sm:text-[22px] font-bold text-temple-text leading-tight truncate group-hover:text-temple-gold-bright transition-colors">
                {t.brandTitle}
              </span>
              <span className="text-[11px] font-semibold text-temple-crimson-soft uppercase tracking-[0.14em] truncate">
                {t.brandSub}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {renderDropdown(dropdowns.bookings)}
            {renderDropdown(dropdowns.offerings)}
            <button
              type="button"
              onClick={() => handleNavClick('/timings')}
              className="text-[15px] font-semibold text-temple-muted hover:text-temple-gold transition-colors cursor-pointer"
            >
              {t.navTimings}
            </button>
            {renderDropdown(dropdowns.heritage)}
            {renderDropdown(dropdowns.others, true)}
          </nav>

          {/* CTAs + Mobile Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              to="/ehundi"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-temple-crimson-soft text-temple-on-crimson font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{t.ctaEHundi}</span>
            </Link>
            <Link
              to="/darshan"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-temple-gold text-temple-on-gold font-semibold text-sm hover:bg-temple-crimson hover:text-white transition-colors shadow-lg shadow-temple-gold/15"
            >
              <span>{t.ctaBookDarshan}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-temple-outline-dim text-temple-text hover:border-temple-gold hover:text-temple-gold cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-temple-inverse border-t border-temple-outline-dim px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
            {Object.values(dropdowns).map((group) => (
              <div key={group.id} className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-temple-gold px-2">{group.label}</p>
                {group.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.to, item.hash)}
                    className="w-full text-left px-3 py-2 rounded text-sm text-temple-text hover:bg-temple-low"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('/', 'timings')}
              className="w-full text-left px-3 py-2 rounded text-sm font-semibold text-temple-gold hover:bg-temple-low"
            >
              Daily Timings
            </button>
            <div className="flex gap-3 pt-2 border-t border-temple-outline-dim">
              <Link to="/ehundi" className="flex-1 text-center py-2.5 rounded bg-temple-crimson-soft text-temple-on-crimson font-semibold text-sm">
                {t.ctaEHundi}
              </Link>
              <Link to="/darshan" className="flex-1 text-center py-2.5 rounded bg-temple-gold text-temple-on-gold font-semibold text-sm">
                {t.ctaBookDarshan}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Institutional Ceremonial Footer */}
      <footer className="bg-temple-inverse border-t border-temple-gold/25 mt-20 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-temple-gold text-temple-on-gold">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">temple_hindu</span>
              </span>
              <div>
                <p className="font-headline text-xl font-bold text-temple-text leading-tight">Yadagirigutta</p>
                <p className="text-[11px] uppercase tracking-widest text-temple-gold">Devasthanam • Telangana</p>
              </div>
            </div>
            <p className="text-sm text-temple-muted leading-relaxed">
              Sri Lakshmi Narasimha Swamy Vari Devasthanam, Yadadri Bhuvanagiri District, Telangana – 508115. Revered Pancha Narasimha Kshetram sculpted in timeless Krishna Sila.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-temple-low border border-temple-gold/30 text-xs font-mono">
              <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
              <span>{live.isOpen ? 'Open Now' : live.label} • {live.istTime} IST</span>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-temple-gold mb-4">Online Services</h3>
            <ul className="space-y-2.5 text-sm text-temple-muted">
              <li><Link to="/darshan" className="hover:text-temple-gold transition-colors">Special & VIP Break Darshan</Link></li>
              <li><Link to="/sevas" className="hover:text-temple-gold transition-colors">Arjitha Sevas & Schedules</Link></li>
              <li><Link to="/accommodation" className="hover:text-temple-gold transition-colors">Rooms & Cottages Booking</Link></li>
              <li><Link to="/ehundi" className="hover:text-temple-gold transition-colors">e-Hundi & Nitya Annadanam</Link></li>
              <li><Link to="/account" className="hover:text-temple-gold transition-colors">Devotee Account & e-Passes</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-temple-gold mb-4">Heritage & Info</h3>
            <ul className="space-y-2.5 text-sm text-temple-muted">
              <li><Link to="/history" className="hover:text-temple-gold transition-colors">Mythology & Architecture</Link></li>
              <li><Link to="/timings" className="hover:text-temple-gold transition-colors">Daily Ritual Timings</Link></li>
              <li><button type="button" onClick={() => handleNavClick('/', 'heritage')} className="hover:text-temple-gold transition-colors cursor-pointer">Divine Idol Darshan</button></li>
              <li><button type="button" onClick={() => handleNavClick('/', 'festivals')} className="hover:text-temple-gold transition-colors cursor-pointer">Annual Brahmotsavams</button></li>
              <li><Link to="/tenders" className="hover:text-temple-gold transition-colors">Tenders & Notifications</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-headline text-lg font-bold text-temple-gold mb-4">Pilgrim Helpdesk</h3>
            <p className="text-sm text-temple-muted flex items-start gap-2">
              <Phone className="w-4 h-4 text-temple-gold mt-0.5 shrink-0" />
              <span className="font-mono tabular-nums">+91 8685-236623<br />04:00 AM – 09:45 PM IST</span>
            </p>
            <p className="text-sm text-temple-muted flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-success mt-0.5 shrink-0" />
              <span>Always verify bookings with matching original government photo ID.</span>
            </p>
            <a
              href="https://yadagiriguttatemple.telangana.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-temple-blue hover:underline pt-1"
            >
              <span>Official Telangana Endowments Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
        <div className="border-t border-temple-outline-dim/60 py-5 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-temple-muted/80">
            <p>© 2026 Sri Lakshmi Narasimha Swamy Devasthanam Portal Demo • Built with React, GSAP & Three.js</p>
            <p>
              Temple photographs via Wikimedia Commons (CC BY / CC BY-SA) • Official schedules referenced from Yadagirigutta Devasthanam portal.
            </p>
          </div>
        </div>
      </footer>

      {/* Accessible Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-lg bg-temple-lowest border border-temple-gold/60 text-temple-text shadow-2xl shadow-black/60 flex items-center gap-2.5 max-w-sm"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-temple-gold shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}
    </div>
  );
};
