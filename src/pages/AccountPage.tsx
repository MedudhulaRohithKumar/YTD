import React, { useState } from 'react';
import { User, LogOut, QrCode, Calendar, IndianRupee, ShieldCheck } from 'lucide-react';
import { BookingRecord, useApp } from '../context/AppContext';
import { PassModal } from '../components/PassModal';
import { TEMPLE_IMAGES } from '../data/templeData';
import { isApiConfigured, portalApi, setAuthToken } from '../lib/api';

export const AccountPage: React.FC = () => {
  const { user, login, logout, bookings, showToast } = useApp();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [name, setName] = useState('Ramesh Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [email, setEmail] = useState('devotee@example.com');
  const [gotram, setGotram] = useState('Bharadwaja');
  const [nakshatram, setNakshatram] = useState('Swathi');
  const [otp, setOtp] = useState('');
  const [demoHint, setDemoHint] = useState<string | null>(null);
  const [activePass, setActivePass] = useState<BookingRecord | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isApiConfigured) {
      try {
        const resp = await portalApi.requestOtp(phone.trim());
        setDemoHint(resp.demoOtp || null);
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Unable to send OTP right now.');
        return;
      }
    }
    setStep('otp');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isApiConfigured) {
      try {
        const resp = await portalApi.verifyOtp({
          phone: phone.trim(),
          code: otp.trim(),
          name: name.trim(),
          email: email.trim(),
          gotram: gotram.trim(),
          nakshatram: nakshatram.trim(),
        });
        setAuthToken(resp.token);
        login(resp.user);
        return;
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Invalid OTP code.');
        return;
      }
    }
    login({
      name: name.trim() || 'Devotee',
      phone: phone.trim(),
      email: email.trim(),
      gotram: gotram.trim(),
      nakshatram: nakshatram.trim(),
      idLast4: '4821',
    });
  };

  const totalOfferings = bookings.reduce((sum, b) => sum + b.amount, 0);

  if (!user) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border gold-ceremonial-border hidden lg:block">
          <img src={TEMPLE_IMAGES.heroDusk} alt="Yadadri temple dusk glow" className="w-full h-[500px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse via-temple-inverse/35 to-transparent p-8 flex flex-col justify-end space-y-2">
            <p className="font-headline text-3xl font-bold text-temple-gold-bright">Devotee Portal</p>
            <p className="text-sm text-temple-muted">
              Sign in with your mobile number to view Darshan e-Passes, Arjitha Seva bookings, room reservations, and e-Hundi receipts.
            </p>
          </div>
        </div>

      <div className="lg:col-span-6 rounded-2xl border gold-ceremonial-border surface-glass p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Devotee Authentication</p>
            <h1 className="font-headline text-3xl font-bold text-temple-text mt-1">Devotee Login</h1>
            <p className="text-xs text-temple-muted mt-1">
              New pilgrim?{' '}
              <a href="#/register" className="text-temple-gold font-semibold hover:underline">
                Create a Devotee Account →
              </a>
            </p>
          </div>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Full Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Mobile Number</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 font-mono text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 text-sm">
                  <span className="text-temple-muted">Gotram</span>
                  <input
                    type="text"
                    value={gotram}
                    onChange={(e) => setGotram(e.target.value)}
                    className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-sm">
                  <span className="text-temple-muted">Nakshatram</span>
                  <input
                    type="text"
                    value={nakshatram}
                    onChange={(e) => setNakshatram(e.target.value)}
                    className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright transition-colors cursor-pointer"
              >
                Send Demo OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <p className="text-sm text-temple-muted">
                Demo OTP sent to <span className="font-mono text-temple-gold">{phone}</span> (enter{' '}
                <span className="font-mono text-temple-text">{demoHint || '1234'}</span>).
              </p>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 4-digit OTP"
                required
                className="w-full rounded-lg bg-temple-inverse border border-temple-gold px-4 py-3 font-mono text-center text-xl tracking-[0.5em] text-temple-gold-bright focus:outline-none"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="px-4 py-3 rounded-lg border border-temple-outline-dim text-temple-muted text-sm cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright cursor-pointer"
                >
                  Verify &amp; Enter Dashboard
                </button>
              </div>
            </form>
          )}
          <p className="text-[11px] text-temple-muted flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
            <span>Session is stored locally in your browser only — no external credentials required.</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="rounded-2xl border gold-ceremonial-border surface-glass p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="w-14 h-14 rounded-xl bg-temple-gold text-temple-on-gold flex items-center justify-center shrink-0">
            <User className="w-7 h-7" />
          </span>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-temple-gold">Registered Devotee</p>
            <h1 className="font-headline text-3xl font-bold text-temple-text">{user.name}</h1>
            <p className="text-xs text-temple-muted font-mono">
              {user.phone} • Gotram: {user.gotram} • {user.nakshatram}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-temple-crimson-soft/50 text-temple-crimson-soft hover:bg-temple-crimson/20 text-sm font-semibold self-start sm:self-center cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl p-5 bg-temple-low/75 border border-temple-outline-dim">
          <p className="text-xs uppercase tracking-widest text-temple-muted">Total Bookings</p>
          <p className="font-mono text-3xl font-bold text-temple-gold-bright mt-1 tabular-nums">{bookings.length}</p>
        </div>
        <div className="rounded-xl p-5 bg-temple-low/75 border border-temple-outline-dim">
          <p className="text-xs uppercase tracking-widest text-temple-muted">Cumulative Value</p>
          <p className="font-mono text-3xl font-bold text-temple-text mt-1 tabular-nums inline-flex items-center">
            <IndianRupee className="w-6 h-6 text-temple-gold" />
            {totalOfferings.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl p-5 bg-temple-low/75 border border-temple-outline-dim">
          <p className="text-xs uppercase tracking-widest text-temple-muted">ID Verification</p>
          <p className="font-mono text-lg font-bold text-success mt-2">Aadhaar •••• {user.idLast4}</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-headline text-2xl sm:text-3xl font-bold text-temple-gold-bright">
          Your e-Passes &amp; Sacred Receipts
        </h2>
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="rounded-xl p-5 bg-temple-low/65 border border-temple-outline-dim hover:border-temple-gold/55 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-temple-gold">{b.id}</span>
                  <span className="px-2 py-0.5 rounded bg-temple-container text-temple-gold-bright font-semibold">{b.type}</span>
                  <span className="px-2 py-0.5 rounded-full bg-success/15 text-success font-semibold">{b.status}</span>
                </div>
                <p className="font-headline text-xl font-bold text-temple-text">{b.title}</p>
                <p className="text-xs text-temple-muted font-mono inline-flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-temple-gold" /> {b.date} {b.slot ? `• ${b.slot}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-lg font-bold text-temple-gold-bright tabular-nums">
                  {b.amount === 0 ? 'Free' : `₹${b.amount.toLocaleString('en-IN')}`}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePass(b)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-temple-gold text-temple-on-gold text-xs font-bold hover:bg-temple-gold-bright cursor-pointer"
                >
                  <QrCode className="w-4 h-4" /> View e-Pass
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PassModal booking={activePass} onClose={() => setActivePass(null)} />
    </div>
  );
};
