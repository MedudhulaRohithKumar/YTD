import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Clock,
  User,
  Heart,
  ShieldCheck,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Users,
  Home,
  Sun,
  Moon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LangCode } from '../i18n/translations';
import { getTempleLiveStatus } from '../data/templeData';
import { TempleLogo } from './TempleLogo';

interface DropdownDef {
  id: string;
  label: string;
  items: { label: string; to: string; hash?: string }[];
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, t, theme, toggleTheme, user, logout, toast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const live = getTempleLiveStatus();

  const guestDropdowns: Record<string, DropdownDef> = {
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
        { label: 'Srivari e-Hundi', to: '/ehundi?fund=ehundi' },
        { label: 'Nitya Annadanam Trust', to: '/ehundi?fund=annadanam' },
        { label: 'Sri Narasimha Gosala', to: '/ehundi?fund=gosala' },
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

  const memberLinks = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Book Darshan', to: '/darshan' },
    { label: 'Sevas', to: '/sevas' },
    { label: 'Rooms', to: '/accommodation' },
    { label: 'Timings', to: '/timings' },
  ];

  const memberMore: DropdownDef = {
    id: 'member-more',
    label: 'Explore',
    items: [
      { label: 'Temple Homepage', to: '/' },
      { label: 'History & Architecture', to: '/history' },
      { label: 'Divine Idol Darshan', to: '/', hash: 'heritage' },
      { label: 'Tenders & Notifications', to: '/tenders' },
    ],
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate(to);
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    } else {
      navigate(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    logout();
    navigate('/');
  };

  const renderDropdown = (def: DropdownDef, alignRight = false) => {
    const isOpen = openMenu === def.id;
    return (
      <div className="relative" key={def.id}>
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : def.id)}
          aria-expanded={isOpen}
          className={`inline-flex items-center gap-1 py-2 text-[14px] font-semibold tracking-[0.2px] transition-colors duration-150 cursor-pointer ${
            isOpen ? 'text-temple-gold' : 'text-temple-muted hover:text-temple-gold'
          }`}
        >
          <span>{def.label}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-temple-gold' : ''}`} />
        </button>
        {isOpen && (
          <div
            className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full mt-2 w-60 rounded-xl glass-panel border gold-ceremonial-border p-1.5 z-50`}
          >
            {def.items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.to, item.hash)}
                className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm text-temple-text hover:bg-temple-gold/15 hover:text-temple-gold-bright transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const initials = user
    ? user.name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  return (
    <div className="min-h-screen flex flex-col text-temple-text">
      {/* Institutional Utility Strip — Adapts for Guest vs Logged-In Devotee */}
      <div className="bg-temple-inverse/85 backdrop-blur-md text-temple-text/90 border-b border-temple-gold/15 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {user ? (
              <span className="inline-flex items-center gap-2 font-semibold text-temple-gold-bright">
                <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
                <span>Om Namo Narasimhaya, {user.name.split(' ')[0]} • Devotee Mode</span>
              </span>
            ) : (
              <span className="font-semibold tracking-wide text-temple-gold-bright/95">{t.utilityDept}</span>
            )}
            <a
              href="tel:+918685236623"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono tabular-nums text-temple-muted hover:text-temple-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t.helpline}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 font-mono tabular-nums text-temple-muted">
              <Clock className="w-3.5 h-3.5 text-temple-gold" />
              <span>{live.isOpen ? `Open Now • ${live.istTime}` : t.openHours}</span>
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Suprabhatam Daylight theme' : 'Switch to Twilight Sanctum theme'}
              title={theme === 'dark' ? 'Switch to Light (Ivory Sandstone)' : 'Switch to Dark (Twilight Navy)'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-card border border-temple-gold/35 text-xs font-semibold text-temple-gold-bright hover:border-temple-gold cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Daylight' : 'Twilight'}</span>
            </button>
            <div
              className="inline-flex items-center gap-1 lg:border-l lg:border-temple-outline-dim lg:pl-3"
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
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 font-semibold text-temple-crimson-soft hover:underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-3">
                <Link to="/register" className="hidden sm:inline-flex font-semibold text-temple-gold hover:text-temple-gold-bright transition-colors">
                  Register
                </Link>
                <Link to="/account" className="inline-flex items-center gap-1.5 font-semibold text-temple-text hover:text-temple-gold transition-colors">
                  <User className="w-3.5 h-3.5 text-temple-gold" />
                  <span>{t.devoteeLogin}</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Main Header — Distinct Glassy Member Navigation After Login */}
      <header
        ref={navRef}
        className={`sticky top-0 z-40 transition-colors duration-200 no-print ${
          user ? 'glass-nav-auth' : 'glass-nav'
        } ${scrolled ? 'py-2' : 'py-3'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link
            to={user ? '/dashboard' : '/'}
            onClick={() => window.scrollTo({ top: 0 })}
            className="flex items-center gap-3 min-w-0 group"
          >
            <TempleLogo size="md" className="group-hover:scale-105 transition-transform" />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-[15px] sm:text-[17px] font-bold text-temple-text leading-tight truncate group-hover:text-temple-gold-bright transition-colors">
                {t.brandTitle}
              </span>
              <span className="text-[10px] font-semibold text-temple-crimson-soft uppercase tracking-[0.14em] truncate">
                {user ? 'Devotee Member Portal' : t.brandSub}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Switches completely after login */}
          {user ? (
            <nav aria-label="Member navigation" className="hidden lg:flex items-center gap-1.5">
              {memberLinks.map((lnk) => {
                const active = location.pathname === lnk.to;
                return (
                  <button
                    key={lnk.to}
                    type="button"
                    onClick={() => handleNavClick(lnk.to)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14px] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-temple-gold text-temple-on-gold shadow-md shadow-temple-gold/20'
                        : 'text-temple-muted hover:text-temple-gold-bright hover:bg-temple-gold/10'
                    }`}
                  >
                    {lnk.icon && <lnk.icon className="w-4 h-4" />}
                    <span>{lnk.label}</span>
                  </button>
                );
              })}
              <div className="pl-2">{renderDropdown(memberMore, true)}</div>
            </nav>
          ) : (
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
              {renderDropdown(guestDropdowns.bookings)}
              {renderDropdown(guestDropdowns.offerings)}
              <button
                type="button"
                onClick={() => handleNavClick('/timings')}
                className={`text-[14px] font-semibold transition-colors cursor-pointer ${
                  location.pathname === '/timings' ? 'text-temple-gold' : 'text-temple-muted hover:text-temple-gold'
                }`}
              >
                {t.navTimings}
              </button>
              {renderDropdown(guestDropdowns.heritage)}
              {renderDropdown(guestDropdowns.others, true)}
            </nav>
          )}

          {/* Right CTAs / Authenticated Profile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/ehundi"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-temple-crimson-soft text-temple-on-crimson font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{t.ctaEHundi}</span>
            </Link>

            {user ? (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')}
                  aria-expanded={openMenu === 'profile'}
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full glass-card border border-temple-gold/40 cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full bg-temple-gold text-temple-on-gold flex items-center justify-center text-xs font-bold">
                    {initials}
                  </span>
                  <div className="text-left leading-tight hidden md:block">
                    <p className="text-xs font-semibold text-temple-text">{user.name.split(' ')[0]}</p>
                    <p className="text-[10px] font-mono text-temple-gold">{user.gotram || 'Devotee'}</p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-temple-gold" />
                </button>
                {openMenu === 'profile' && (
                  <div className="absolute right-0 top-full mt-2 w-60 rounded-xl glass-panel border gold-ceremonial-border p-1.5 z-50">
                    <div className="px-3.5 py-2.5 border-b border-temple-outline-dim mb-1">
                      <p className="text-sm font-semibold text-temple-text truncate">{user.name}</p>
                      <p className="text-xs font-mono text-temple-muted truncate">{user.phone}</p>
                    </div>
                    <button type="button" onClick={() => handleNavClick('/dashboard')} className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-temple-text hover:bg-temple-gold/15 hover:text-temple-gold-bright cursor-pointer">
                      <LayoutDashboard className="w-4 h-4 text-temple-gold" /> My Dashboard
                    </button>
                    <button type="button" onClick={() => handleNavClick('/dashboard', 'family')} className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-temple-text hover:bg-temple-gold/15 hover:text-temple-gold-bright cursor-pointer">
                      <Users className="w-4 h-4 text-temple-blue" /> Saved Family
                    </button>
                    <button type="button" onClick={() => handleNavClick('/')} className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-temple-text hover:bg-temple-gold/15 hover:text-temple-gold-bright cursor-pointer">
                      <Home className="w-4 h-4 text-temple-muted" /> Temple Homepage
                    </button>
                    <button type="button" onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3.5 py-2 mt-1 border-t border-temple-outline-dim rounded-lg text-sm text-temple-crimson-soft hover:bg-temple-crimson/20 cursor-pointer">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/darshan"
                className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-temple-gold text-temple-on-gold font-semibold text-sm hover:bg-temple-crimson hover:text-white transition-colors shadow-lg shadow-temple-gold/20"
              >
                <span>{t.ctaBookDarshan}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-temple-outline-dim text-temple-text hover:border-temple-gold hover:text-temple-gold cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden glass-panel border-t border-temple-gold/20 px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
            {user ? (
              <div className="space-y-2">
                <div className="p-3 rounded-xl glass-card flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-temple-text">{user.name}</p>
                    <p className="text-[11px] font-mono text-temple-gold">{user.gotram || 'Devotee Member'}</p>
                  </div>
                  <button type="button" onClick={handleLogout} className="text-xs font-semibold text-temple-crimson-soft">
                    Sign Out
                  </button>
                </div>
                {memberLinks.map((lnk) => (
                  <button key={lnk.to} type="button" onClick={() => handleNavClick(lnk.to)} className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-temple-text hover:bg-temple-gold/15">
                    {lnk.label}
                  </button>
                ))}
                {memberMore.items.map((item) => (
                  <button key={item.label} type="button" onClick={() => handleNavClick(item.to, item.hash)} className="w-full text-left px-3 py-2 rounded-lg text-sm text-temple-muted hover:bg-temple-gold/10">
                    {item.label}
                  </button>
                ))}
              </div>
            ) : (
              <>
                {Object.values(guestDropdowns).map((group) => (
                  <div key={group.id} className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-widest text-temple-gold px-2">{group.label}</p>
                    {group.items.map((item) => (
                      <button key={item.label} type="button" onClick={() => handleNavClick(item.to, item.hash)} className="w-full text-left px-3 py-2 rounded text-sm text-temple-text hover:bg-temple-gold/10">
                        {item.label}
                      </button>
                    ))}
                  </div>
                ))}
                <button type="button" onClick={() => handleNavClick('/timings')} className="w-full text-left px-3 py-2 rounded text-sm font-semibold text-temple-gold">
                  Daily Timings
                </button>
              </>
            )}
            <div className="flex gap-3 pt-2 border-t border-temple-outline-dim">
              <Link to="/ehundi" className="flex-1 text-center py-2.5 rounded-lg bg-temple-crimson-soft text-temple-on-crimson font-semibold text-sm">
                {t.ctaEHundi}
              </Link>
              <Link to={user ? '/dashboard' : '/darshan'} className="flex-1 text-center py-2.5 rounded-lg bg-temple-gold text-temple-on-gold font-semibold text-sm">
                {user ? 'Dashboard' : t.ctaBookDarshan}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Glassy Ceremonial Footer */}
      <footer className="bg-temple-inverse/82 backdrop-blur-lg border-t border-temple-gold/25 mt-20 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <TempleLogo size="md" />
              <div>
                <p className="font-headline text-lg font-bold text-temple-text leading-tight">Yadagirigutta</p>
                <p className="text-[11px] uppercase tracking-widest text-temple-gold">Devasthanam • Telangana</p>
              </div>
            </div>
            <p className="text-sm text-temple-muted leading-relaxed">
              Sri Lakshmi Narasimha Swamy Vari Devasthanam, Yadadri Bhuvanagiri District, Telangana – 508115. Revered Pancha Narasimha Kshetram sculpted in timeless Krishna Sila.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-mono">
              <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
              <span>{live.isOpen ? 'Open Now' : live.label} • {live.istTime} IST</span>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-temple-gold mb-4">Online Services</h3>
            <ul className="space-y-2.5 text-sm text-temple-muted">
              <li><Link to="/darshan" className="hover:text-temple-gold transition-colors">Special &amp; VIP Break Darshan</Link></li>
              <li><Link to="/sevas" className="hover:text-temple-gold transition-colors">Arjitha Sevas &amp; Schedules</Link></li>
              <li><Link to="/accommodation" className="hover:text-temple-gold transition-colors">Rooms &amp; Cottages Booking</Link></li>
              <li><Link to="/ehundi?fund=ehundi" className="hover:text-temple-gold transition-colors">e-Hundi &amp; Nitya Annadanam</Link></li>
              <li><Link to={user ? '/dashboard' : '/account'} className="hover:text-temple-gold transition-colors">{user ? 'My Dashboard' : 'Devotee Account & e-Passes'}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-temple-gold mb-4">Heritage &amp; Info</h3>
            <ul className="space-y-2.5 text-sm text-temple-muted">
              <li><Link to="/history" className="hover:text-temple-gold transition-colors">Mythology &amp; Architecture</Link></li>
              <li><Link to="/timings" className="hover:text-temple-gold transition-colors">Daily Ritual Timings</Link></li>
              <li><button type="button" onClick={() => handleNavClick('/', 'heritage')} className="hover:text-temple-gold transition-colors cursor-pointer">Divine Idol Darshan</button></li>
              <li><button type="button" onClick={() => handleNavClick('/', 'festivals')} className="hover:text-temple-gold transition-colors cursor-pointer">Annual Brahmotsavams</button></li>
              <li><Link to="/tenders" className="hover:text-temple-gold transition-colors">Tenders &amp; Notifications</Link></li>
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
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-temple-muted">
            <p>© 2026 Sri Lakshmi Narasimha Swamy Devasthanam Portal • React, GSAP &amp; AWS Amplify Gen 2</p>
            <p>Telangana State Emblem (CC0) &amp; Wikimedia Commons photos • Schedules referenced from Yadagirigutta Devasthanam.</p>
          </div>
        </div>
      </footer>

      {/* Accessible Glassy Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl glass-panel border border-temple-gold/60 text-temple-text flex items-center gap-2.5 max-w-sm"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-temple-gold shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}
    </div>
  );
};
