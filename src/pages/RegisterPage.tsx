import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, ShieldCheck, Plus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isApiConfigured, portalApi, setAuthToken } from '../lib/api';
import { TEMPLE_IMAGES } from '../data/templeData';

interface FamilyDraft {
  name: string;
  relation: string;
  age: string;
}

const NAKSHATRAMS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swathi', 'Vishakha', 'Anuradha',
  'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

export const RegisterPage: React.FC = () => {
  const { login, showToast } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [stateName, setStateName] = useState('Telangana');
  const [gotram, setGotram] = useState('');
  const [nakshatram, setNakshatram] = useState('Swathi');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idLast4, setIdLast4] = useState('');
  const [family, setFamily] = useState<FamilyDraft[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFamilyRow = () => {
    setFamily((prev) => [...prev, { name: '', relation: 'Spouse', age: '' }]);
  };

  const updateFamily = (idx: number, field: keyof FamilyDraft, value: string) => {
    setFamily((prev) => prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row)));
  };

  const removeFamily = (idx: number) => {
    setFamily((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || phone.trim().length < 10) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    const cleanFamily = family.filter((f) => f.name.trim());
    setSubmitting(true);

    try {
      if (isApiConfigured) {
        const res = await portalApi.register({
          name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          password,
          dob: dob || undefined,
          city: city.trim() || undefined,
          state: stateName.trim() || undefined,
          gotram: gotram.trim() || undefined,
          nakshatram: nakshatram || undefined,
          idType,
          idLast4: idLast4.slice(-4) || undefined,
          familyMembers: cleanFamily.map((f) => ({
            name: f.name.trim(),
            relation: f.relation,
            age: Number(f.age) || 0,
          })),
        });
        setAuthToken(res.token);
        login(res.user);
      } else {
        // Local persistence fallback when VITE_API_BASE_URL is unset
        const profile = {
          name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          gotram: gotram.trim() || 'Not specified',
          nakshatram: nakshatram || 'Swathi',
          idLast4: idLast4.slice(-4) || '0000',
          city: city.trim(),
          state: stateName.trim(),
          dob,
          familyMembers: cleanFamily.map((f) => ({
            id: `fam-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: f.name.trim(),
            relation: f.relation,
            age: Number(f.age) || 0,
          })),
        };
        localStorage.setItem('ygd_registered_users', JSON.stringify([profile]));
        login(profile);
      }
      showToast('Devotee account created! Welcome to Yadagirigutta Portal.');
      navigate('/account');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Visual & Benefits Column */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
            <img
              src={TEMPLE_IMAGES.narasimhaIdol}
              alt="Sri Lakshmi Narasimha Swamy presiding idol"
              className="w-full h-72 object-cover object-[50%_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse via-temple-inverse/35 to-transparent p-6 flex flex-col justify-end">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Devotee Registration</p>
              <h1 className="font-headline text-3xl font-bold text-temple-text gold-sheen-text mt-1">
                Create Your Pilgrim Account
              </h1>
            </div>
          </div>

          <div className="rounded-2xl p-6 border border-temple-outline-dim surface-glass space-y-4">
            <h2 className="font-headline text-xl font-bold text-temple-gold-bright">Account Benefits</h2>
            <ul className="space-y-3 text-sm text-temple-muted">
              {[
                'Faster 1-click Darshan & Arjitha Seva bookings with saved Gotram & Nakshatram.',
                'Save family members once for festival & weekend queue passes.',
                'Centralized digital e-Passes, room confirmations & 80G e-Hundi receipts.',
                'Seamless sync with the backend REST API / Aurora PostgreSQL when deployed.',
              ].map((txt) => (
                <li key={txt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                  <span>{txt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-temple-outline-dim text-xs text-temple-muted">
              Already registered?{' '}
              <Link to="/account" className="text-temple-gold font-semibold hover:underline">
                Sign in here →
              </Link>
            </div>
          </div>
        </div>

        {/* Right Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border gold-ceremonial-border surface-glass p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-3 border-b border-temple-outline-dim pb-4">
            <span className="w-11 h-11 rounded-xl bg-temple-gold text-temple-on-gold flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-headline text-2xl font-bold text-temple-text">Devotee Profile Details</h2>
              <p className="text-xs text-temple-muted">Fields marked with * are required for e-Pass verification.</p>
            </div>
          </div>

          {error && (
            <div role="alert" className="p-3.5 rounded-lg bg-temple-crimson/20 border border-temple-crimson-soft/50 text-sm text-temple-crimson-soft">
              {error}
            </div>
          )}

          {/* Core Identity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted font-medium">Full Name (as per ID) *</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="e.g. Ananya Reddy"
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted font-medium">Mobile Number *</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="+91 98765 43210"
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 font-mono text-temple-text focus:border-temple-gold focus:outline-none"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted font-medium">Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="devotee@example.com"
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted font-medium">Password (min 6 chars) *</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="••••••••"
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-temple-muted font-medium">Date of Birth</span>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted font-medium">City</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted font-medium">State</span>
                <input
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Sankalpam & Photo ID */}
          <div className="pt-4 border-t border-temple-outline-dim space-y-4">
            <h3 className="font-headline text-xl font-bold text-temple-gold-bright">Sankalpam &amp; ID Preferences</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted font-medium">Gotram</span>
                <input
                  type="text"
                  value={gotram}
                  onChange={(e) => setGotram(e.target.value)}
                  placeholder="e.g. Bharadwaja"
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted font-medium">Janma Nakshatram</span>
                <select
                  value={nakshatram}
                  onChange={(e) => setNakshatram(e.target.value)}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                >
                  {NAKSHATRAMS.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted font-medium">Preferred Photo ID</span>
                <select
                  value={idType}
                  onChange={(e) => setIdType(e.target.value)}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                >
                  <option>Aadhaar Card</option>
                  <option>Voter ID</option>
                  <option>Passport</option>
                  <option>Driving License</option>
                </select>
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted font-medium">ID Last 4 Digits (Demo)</span>
                <input
                  type="text"
                  value={idLast4}
                  onChange={(e) => setIdLast4(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="4821"
                  maxLength={4}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 font-mono text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Optional Saved Family Members */}
          <div className="pt-4 border-t border-temple-outline-dim space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-headline text-xl font-bold text-temple-gold-bright">Family Members (Optional)</h3>
                <p className="text-xs text-temple-muted">Pre-save pilgrim names for rapid family bookings.</p>
              </div>
              <button
                type="button"
                onClick={addFamilyRow}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-temple-gold/50 text-temple-gold hover:bg-temple-gold/10 text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Member
              </button>
            </div>

            {family.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) => updateFamily(idx, 'name', e.target.value)}
                  placeholder="Member name"
                  className="col-span-5 rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2 text-sm text-temple-text focus:border-temple-gold focus:outline-none"
                />
                <select
                  value={row.relation}
                  onChange={(e) => updateFamily(idx, 'relation', e.target.value)}
                  className="col-span-4 rounded-lg bg-temple-inverse border border-temple-outline-dim px-2 py-2 text-sm text-temple-text focus:border-temple-gold focus:outline-none"
                >
                  <option>Spouse</option>
                  <option>Child</option>
                  <option>Parent</option>
                  <option>Sibling</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={110}
                  value={row.age}
                  onChange={(e) => updateFamily(idx, 'age', e.target.value)}
                  placeholder="Age"
                  className="col-span-2 rounded-lg bg-temple-inverse border border-temple-outline-dim px-2 py-2 text-sm font-mono text-temple-text focus:border-temple-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeFamily(idx)}
                  aria-label="Remove family member"
                  className="col-span-1 flex items-center justify-center p-2 text-temple-crimson-soft hover:bg-temple-crimson/20 rounded cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-base hover:bg-temple-gold-bright transition-colors inline-flex items-center justify-center gap-2 shadow-xl shadow-temple-gold/20 disabled:opacity-60 cursor-pointer"
          >
            <span>{submitting ? 'Creating Account...' : 'Complete Registration'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-temple-muted flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
            <span>Passwords are hashed with scrypt on the backend API (`POST /api/auth/register`). In offline standalone mode, profiles store locally inside your browser.</span>
          </p>
        </form>
      </div>
    </div>
  );
};
