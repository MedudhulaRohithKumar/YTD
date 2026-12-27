import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck, KeyRound, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TEMPLE_IMAGES } from '../data/templeData';
import { isApiConfigured, portalApi, setAuthToken } from '../lib/api';

export const AccountPage: React.FC = () => {
  const { user, login, showToast } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'password' | 'otp'>('password');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [name, setName] = useState('Ramesh Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [password, setPassword] = useState('');
  const [gotram, setGotram] = useState('Bharadwaja');
  const [nakshatram, setNakshatram] = useState('Swathi');
  const [otp, setOtp] = useState('');
  const [demoHint, setDemoHint] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Immediately send authenticated devotees straight to their Dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (isApiConfigured) {
      try {
        const resp = await portalApi.loginWithPassword(phone.trim(), password);
        setAuthToken(resp.token);
        login(resp.user);
        navigate('/dashboard');
        return;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Invalid mobile number or password.');
        return;
      }
    }
    // Check locally registered accounts first, otherwise allow instant demo sign-in
    try {
      const saved = JSON.parse(localStorage.getItem('ygd_registered_users') || '[]') as any[];
      const match = saved.find((u) => u.phone === phone.trim());
      if (match) {
        login(match);
        navigate('/dashboard');
        return;
      }
    } catch {}
    login({
      name: name.trim() || 'Ramesh Sharma',
      phone: phone.trim(),
      email: 'devotee@example.com',
      gotram: gotram.trim() || 'Bharadwaja',
      nakshatram: nakshatram.trim() || 'Swathi',
      idLast4: '4821',
    });
    navigate('/dashboard');
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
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

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (isApiConfigured) {
      try {
        const resp = await portalApi.verifyOtp({
          phone: phone.trim(),
          code: otp.trim(),
          name: name.trim(),
          gotram: gotram.trim(),
          nakshatram: nakshatram.trim(),
        });
        setAuthToken(resp.token);
        login(resp.user);
        navigate('/dashboard');
        return;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Invalid OTP code.');
        return;
      }
    }
    login({
      name: name.trim() || 'Ramesh Sharma',
      phone: phone.trim(),
      email: 'devotee@example.com',
      gotram: gotram.trim(),
      nakshatram: nakshatram.trim(),
      idLast4: '4821',
    });
    navigate('/dashboard');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border gold-ceremonial-border hidden lg:block bg-[#040a1a]">
        <img src={TEMPLE_IMAGES.narasimhaIdol} alt="Sri Lakshmi Narasimha Swamy presiding idol" decoding="async" className="w-full h-[520px] object-cover object-[50%_24%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040a1a]/92 via-[#040a1a]/30 to-transparent p-8 flex flex-col justify-end space-y-2">
          <p className="font-headline text-3xl font-bold photo-overlay-gold">Devotee Portal</p>
          <p className="text-sm photo-overlay-muted">
            Sign in to jump straight to your personal Dashboard — manage Darshan e-Passes, Arjitha Sevas, rooms, family members, and e-Hundi receipts.
          </p>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl glass-panel border gold-ceremonial-border p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Devotee Authentication</p>
          <h1 className="font-headline text-3xl font-bold text-temple-text mt-1">Sign In to Dashboard</h1>
          <p className="text-xs text-temple-muted mt-1">
            New pilgrim?{' '}
            <Link to="/register" className="text-temple-gold font-semibold hover:underline">
              Create a Devotee Account →
            </Link>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-temple-inverse/70 border border-temple-outline-dim">
          <button
            type="button"
            onClick={() => {
              setMode('password');
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'password' ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" /> Password
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('otp');
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'otp' ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Mobile OTP
          </button>
        </div>

        {error && (
          <div role="alert" className="p-3 rounded-lg bg-temple-crimson/20 border border-temple-crimson-soft/45 text-xs text-temple-crimson-soft">
            {error}
          </div>
        )}

        {mode === 'password' ? (
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Mobile Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full rounded-lg glass-input px-3.5 py-2.5 font-mono text-temple-text"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required={!isApiConfigured ? false : true}
                placeholder="Enter password (demo: yadadri123)"
                className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text"
              />
            </label>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright transition-colors cursor-pointer"
            >
              Sign In &amp; Open Dashboard →
            </button>
          </form>
        ) : step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Full Name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted">Mobile Number</span>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full rounded-lg glass-input px-3.5 py-2.5 font-mono text-temple-text" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Gotram</span>
                <input type="text" value={gotram} onChange={(e) => setGotram(e.target.value)} className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Nakshatram</span>
                <input type="text" value={nakshatram} onChange={(e) => setNakshatram(e.target.value)} className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text" />
              </label>
            </div>
            <button type="submit" className="w-full py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright cursor-pointer">
              Send Demo OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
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
              className="w-full rounded-lg glass-input px-4 py-3 font-mono text-center text-xl tracking-[0.5em] text-temple-gold-bright"
            />
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep('phone')} className="px-4 py-3 rounded-lg border border-temple-outline-dim text-temple-muted text-sm cursor-pointer">
                Back
              </button>
              <button type="submit" className="flex-1 py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright cursor-pointer">
                Verify &amp; Open Dashboard →
              </button>
            </div>
          </form>
        )}

        <p className="text-[11px] text-temple-muted flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
          <span>After sign-in, your navbar updates to member controls and opens your personal Dashboard first.</span>
        </p>
      </div>
    </div>
  );
};
