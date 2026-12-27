import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Calendar,
  Sparkles,
  Building2,
  Heart,
  Clock,
  Landmark,
  ScrollText,
  QrCode,
  IndianRupee,
  Users,
  Plus,
  Trash2,
  Edit3,
  XCircle,
  LogOut,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { BookingRecord, useApp } from '../context/AppContext';
import { TEMPLE_IMAGES, getTempleLiveStatus } from '../data/templeData';
import { PassModal } from '../components/PassModal';
import { ModalDialog } from '../components/ModalDialog';

export const DashboardPage: React.FC = () => {
  const { user, logout, bookings, cancelBooking, addFamilyMember, deleteFamilyMember, updateProfile } = useApp();
  const [activePass, setActivePass] = useState<BookingRecord | null>(null);
  const [bookingFilter, setBookingFilter] = useState<'All' | 'Darshan' | 'Seva' | 'Accommodation' | 'e-Hundi'>('All');
  const [famOpen, setFamOpen] = useState(false);
  const [famName, setFamName] = useState('');
  const [famRel, setFamRel] = useState('Spouse');
  const [famAge, setFamAge] = useState('');

  const [editOpen, setEditOpen] = useState(false);
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editGotram, setEditGotram] = useState(user?.gotram || '');
  const [editNak, setEditNak] = useState(user?.nakshatram || '');
  const [editCity, setEditCity] = useState(user?.city || 'Hyderabad');

  if (!user) {
    return <Navigate to="/account" replace />;
  }

  const live = getTempleLiveStatus();
  const family = user.familyMembers || [];
  const upcomingCount = bookings.filter((b) => b.status === 'Confirmed').length;
  const totalOfferings = bookings.filter((b) => b.status !== 'Cancelled').reduce((s, b) => s + b.amount, 0);
  const visibleBookings = bookingFilter === 'All' ? bookings : bookings.filter((b) => b.type === bookingFilter);

  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleAddFamily = (e: React.FormEvent) => {
    e.preventDefault();
    if (!famName.trim()) return;
    addFamilyMember({ name: famName.trim(), relation: famRel, age: Number(famAge) || 0 });
    setFamName('');
    setFamAge('');
    setFamOpen(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      email: editEmail.trim(),
      gotram: editGotram.trim(),
      nakshatram: editNak.trim(),
      city: editCity.trim(),
    });
    setEditOpen(false);
  };

  const QUICK_SERVICES = [
    { title: 'Book Darshan', sub: 'Sarva • Seeghra • VIP Break', to: '/darshan', icon: Calendar, tint: 'text-temple-gold' },
    { title: 'Arjitha Sevas', sub: 'Abhishekam • Homam • Kalyanam', to: '/sevas', icon: Sparkles, tint: 'text-warning' },
    { title: 'Rooms & Cottages', sub: '481 Uphill & Downhill units', to: '/accommodation', icon: Building2, tint: 'text-temple-blue' },
    { title: 'e-Hundi & Annadanam', sub: 'Sacred offerings & 80G receipt', to: '/ehundi', icon: Heart, tint: 'text-temple-crimson-soft' },
    { title: 'Temple Timings', sub: 'Live IST Agama timetable', to: '/timings', icon: Clock, tint: 'text-success' },
    { title: 'Architecture & History', sub: '7 Gopurams • Krishna Sila decks', to: '/history', icon: Landmark, tint: 'text-temple-gold-bright' },
    { title: 'Tenders & Notices', sub: 'Auctions & festival advisories', to: '/tenders', icon: ScrollText, tint: 'text-temple-muted' },
    { title: 'Temple Homepage', sub: 'Public landing & Idol Darshan', to: '/', icon: ArrowRight, tint: 'text-temple-gold' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Welcome Hero Banner — Adapts harmoniously to Twilight & Daylight themes */}
      <section className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img
          src={TEMPLE_IMAGES.sanctumGopuramDusk}
          alt="Yadadri Maharaja Gopuram illuminated at twilight"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'var(--hero-scrim)' }}
        />
        <div className="relative z-10 p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-temple-gold-bright to-temple-gold text-temple-on-gold flex items-center justify-center font-headline text-xl font-bold shadow-xl shadow-temple-gold/25 shrink-0">
              {initials}
            </span>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full backdrop-blur-sm border"
                  style={{
                    background: 'var(--hero-chip-bg)',
                    borderColor: 'var(--hero-chip-border)',
                    color: 'var(--hero-gold-color)',
                  }}
                >
                  <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
                  {live.label}
                </span>
                <span style={{ color: 'var(--hero-sub-color)' }}>{live.istTime} IST</span>
              </div>
              <h1
                className="font-headline text-xl sm:text-[26px] font-bold"
                style={{ color: 'var(--hero-title-color)' }}
              >
                Om Namo Narasimhaya, {user.name.split(' ')[0]}
              </h1>
              <p
                className="text-xs sm:text-sm font-mono flex flex-wrap gap-x-4 gap-y-1"
                style={{ color: 'var(--hero-sub-color)' }}
              >
                <span>Gotram: {user.gotram || '—'}</span>
                <span>Nakshatram: {user.nakshatram || '—'}</span>
                <span>{user.city || 'Hyderabad'}</span>
                <span className="inline-flex items-center gap-1 text-success">
                  <ShieldCheck className="w-3.5 h-3.5" /> ID •••• {user.idLast4}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditEmail(user.email || '');
                setEditGotram(user.gotram || '');
                setEditNak(user.nakshatram || '');
                setEditCity(user.city || 'Hyderabad');
                setEditOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg glass-card text-xs font-semibold text-temple-text cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-temple-gold" /> Edit Profile
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-temple-crimson-soft/65 bg-temple-surface/92 backdrop-blur-md text-temple-crimson-soft hover:bg-temple-crimson hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </section>

      {/* KPI Summary Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl p-5 glass-panel">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-muted">Upcoming Passes</p>
          <p className="font-mono text-lg sm:text-xl font-bold text-success mt-1 tabular-nums">{upcomingCount}</p>
          <p className="text-xs text-temple-muted mt-0.5">Active QR e-Passes</p>
        </div>
        <div className="rounded-xl p-5 glass-panel">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-muted">Total Bookings</p>
          <p className="font-mono text-lg sm:text-xl font-bold text-temple-text mt-1 tabular-nums">{bookings.length}</p>
          <p className="text-xs text-temple-muted mt-0.5">Darshan • Sevas • Rooms</p>
        </div>
        <div className="rounded-xl p-5 glass-panel">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-muted">Offerings &amp; Passes</p>
          <p className="font-mono text-lg sm:text-xl font-bold text-temple-gold-bright mt-1 tabular-nums inline-flex items-center">
            <IndianRupee className="w-5 h-5" />
            {totalOfferings.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-temple-muted mt-0.5">Cumulative value</p>
        </div>
        <div className="rounded-xl p-5 glass-panel">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-muted">Saved Family</p>
          <p className="font-mono text-lg sm:text-xl font-bold text-temple-blue mt-1 tabular-nums">{family.length}</p>
          <p className="text-xs text-temple-muted mt-0.5">Ready for quick booking</p>
        </div>
      </section>

      {/* Choose Any Temple Service */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Devotee Services Hub</p>
            <h2 className="font-headline text-[19px] sm:text-[24px] font-bold text-temple-text mt-0.5">
              What would you like to do today?
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_SERVICES.map((svc) => (
            <Link key={svc.title} to={svc.to} className="group rounded-xl p-5 glass-card flex flex-col gap-3">
              <span className={`w-10 h-10 rounded-lg bg-temple-inverse/70 border border-temple-outline-dim flex items-center justify-center ${svc.tint}`}>
                <svc.icon className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-semibold text-base text-temple-text group-hover:text-temple-gold-bright transition-colors">
                  {svc.title}
                </h3>
                <p className="text-xs text-temple-muted mt-0.5">{svc.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bookings & Family Members Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Passes & Receipts */}
        <section className="lg:col-span-8 rounded-2xl p-5 sm:p-6 glass-panel space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-temple-gold-bright">
              Your e-Passes &amp; Receipts
            </h2>
            <div className="inline-flex flex-wrap gap-1.5">
              {(['All', 'Darshan', 'Seva', 'Accommodation', 'e-Hundi'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setBookingFilter(f)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    bookingFilter === f
                      ? 'bg-temple-gold text-temple-on-gold'
                      : 'bg-temple-inverse/60 border border-temple-outline-dim text-temple-muted hover:text-temple-text'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {visibleBookings.length === 0 ? (
            <div className="p-8 text-center rounded-xl bg-temple-inverse/45 border border-temple-outline-dim space-y-2">
              <p className="text-sm text-temple-muted">No {bookingFilter.toLowerCase()} records yet.</p>
              <Link to="/darshan" className="inline-flex items-center gap-1 text-xs font-semibold text-temple-gold hover:underline">
                Book your first service →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleBookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-xl p-4 glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-mono text-temple-gold">{b.id}</span>
                      <span className="px-2 py-0.5 rounded bg-temple-container text-temple-gold-bright font-semibold">
                        {b.type}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold ${
                          b.status === 'Cancelled'
                            ? 'bg-temple-crimson/25 text-temple-crimson-soft'
                            : 'bg-success/15 text-success'
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="font-headline text-[17px] font-bold text-temple-text truncate">{b.title}</p>
                    <p className="text-xs text-temple-muted font-mono">
                      {b.date} {b.slot ? `• ${b.slot}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-base font-bold text-temple-gold-bright tabular-nums mr-1">
                      {b.amount === 0 ? 'Free' : `₹${b.amount.toLocaleString('en-IN')}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePass(b)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-temple-gold text-temple-on-gold text-xs font-bold hover:bg-temple-gold-bright cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Pass
                    </button>
                    {b.status === 'Confirmed' && (
                      <button
                        type="button"
                        onClick={() => cancelBooking(b.id)}
                        title="Cancel pass"
                        className="inline-flex items-center justify-center p-1.5 rounded-lg border border-temple-crimson-soft/40 text-temple-crimson-soft hover:bg-temple-crimson/20 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Family Members Manager */}
        <section id="family" className="lg:col-span-4 rounded-2xl p-5 sm:p-6 glass-panel space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-temple-gold-bright flex items-center gap-2">
              <Users className="w-5 h-5" /> Family Members
            </h2>
            <button
              type="button"
              onClick={() => setFamOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-temple-gold text-temple-on-gold text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>

          {family.length === 0 ? (
            <p className="text-xs text-temple-muted">Save family members once for quicker Darshan &amp; Seva booking.</p>
          ) : (
            <ul className="space-y-2.5">
              {family.map((m) => (
                <li key={m.id} className="rounded-xl p-3.5 glass-card flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-temple-text">{m.name}</p>
                    <p className="text-xs text-temple-muted font-mono">
                      {m.relation} {m.age > 0 ? `• Age ${m.age}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteFamilyMember(m.id)}
                    aria-label={`Remove ${m.name}`}
                    className="p-1.5 rounded text-temple-crimson-soft hover:bg-temple-crimson/20 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="pt-3 border-t border-temple-outline-dim text-xs text-temple-muted space-y-1">
            <p className="font-semibold text-temple-text">Sankalpam Defaults</p>
            <p>Gotram: <span className="text-temple-gold-bright">{user.gotram || 'Not set'}</span></p>
            <p>Nakshatram: <span className="text-temple-gold-bright">{user.nakshatram || 'Not set'}</span></p>
          </div>
        </section>
      </div>

      {/* Add Family Modal */}
      <ModalDialog open={famOpen} onClose={() => setFamOpen(false)} title="Add Family Member">
        <form onSubmit={handleAddFamily} className="space-y-4">
          <label className="block space-y-1 text-sm">
            <span className="text-temple-muted">Full Name *</span>
            <input
              type="text"
              required
              value={famName}
              onChange={(e) => setFamName(e.target.value)}
              placeholder="e.g. Padma Sharma"
              className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Relation</span>
              <select
                value={famRel}
                onChange={(e) => setFamRel(e.target.value)}
                className="w-full rounded-lg glass-input px-3 py-2.5 text-temple-text"
              >
                <option>Spouse</option>
                <option>Child</option>
                <option>Parent</option>
                <option>Sibling</option>
              </select>
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Age</span>
              <input
                type="number"
                min={1}
                max={110}
                value={famAge}
                onChange={(e) => setFamAge(e.target.value)}
                placeholder="34"
                className="w-full rounded-lg glass-input px-3 py-2.5 font-mono text-temple-text"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setFamOpen(false)} className="px-4 py-2 rounded border border-temple-outline-dim text-sm text-temple-muted cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded bg-temple-gold text-temple-on-gold text-sm font-bold cursor-pointer">
              Save Member
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Edit Profile Modal */}
      <ModalDialog open={editOpen} onClose={() => setEditOpen(false)} title="Update Sankalpam Profile">
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1 text-sm sm:col-span-2">
              <span className="text-temple-muted">Email</span>
              <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Gotram</span>
              <input type="text" value={editGotram} onChange={(e) => setEditGotram(e.target.value)} className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Janma Nakshatram</span>
              <input type="text" value={editNak} onChange={(e) => setEditNak(e.target.value)} className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
            </label>
            <label className="block space-y-1 text-sm sm:col-span-2">
              <span className="text-temple-muted">City</span>
              <input type="text" value={editCity} onChange={(e) => setEditCity(e.target.value)} className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setEditOpen(false)} className="px-4 py-2 rounded border border-temple-outline-dim text-sm text-temple-muted cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded bg-temple-gold text-temple-on-gold text-sm font-bold cursor-pointer">
              Save Changes
            </button>
          </div>
        </form>
      </ModalDialog>

      <PassModal booking={activePass} onClose={() => setActivePass(null)} />
    </div>
  );
};
