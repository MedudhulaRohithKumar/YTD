import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Flame, ShieldCheck, IndianRupee } from 'lucide-react';
import { TEMPLE_IMAGES } from '../data/templeData';
import { BookingRecord, useApp } from '../context/AppContext';
import { PassModal } from '../components/PassModal';

const FUNDS = [
  {
    id: 'ehundi',
    name: 'Srivari e-Hundi',
    desc: 'General temple hundi offering supporting daily worship, Vedic scholars, and pilgrim amenities.',
    presets: [116, 516, 1116, 2516, 5116],
  },
  {
    id: 'annadanam',
    name: 'Nitya Annadanam Trust',
    desc: 'Sponsor nutritious free meals served daily to thousands of visiting devotees at Yadadri.',
    presets: [501, 1116, 2500, 5000, 10000],
  },
  {
    id: 'gosala',
    name: 'Sri Narasimha Gosala',
    desc: 'Care, fodder, and shelter for sacred indigenous cows supporting temple dairy and rituals.',
    presets: [516, 1116, 2116, 5116, 11116],
  },
  {
    id: 'renovation',
    name: 'Gold & Heritage Preservation',
    desc: 'Support ongoing upkeep of Krishna Sila architecture, gold kalasams, and lighting.',
    presets: [1001, 2501, 5116, 11116, 25000],
  },
];

export const EHundiPage: React.FC = () => {
  const { addBooking, user, showToast } = useApp();
  const [searchParams] = useSearchParams();
  const initialFund = searchParams.get('fund');
  const [fundId, setFundId] = useState(
    FUNDS.some((f) => f.id === initialFund) ? (initialFund as string) : 'ehundi'
  );
  const [amount, setAmount] = useState<number>(1116);
  const [donorName, setDonorName] = useState(user?.name || '');
  const [gotram, setGotram] = useState(user?.gotram || '');
  const [email, setEmail] = useState(user?.email || '');
  const [anonymous, setAnonymous] = useState(false);
  const [pass, setPass] = useState<BookingRecord | null>(null);

  useEffect(() => {
    const param = searchParams.get('fund');
    if (param && FUNDS.some((f) => f.id === param)) {
      setFundId(param);
      const found = FUNDS.find((f) => f.id === param)!;
      setAmount(found.presets[1]);
    }
  }, [searchParams]);

  const activeFund = FUNDS.find((f) => f.id === fundId) || FUNDS[0];

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount < 11) {
      showToast('Minimum sacred offering amount is ₹11.');
      return;
    }
    const created = addBooking(
      {
        type: 'e-Hundi',
        title: activeFund.name,
        date: new Date().toISOString().slice(0, 10),
        amount,
        devoteeName: anonymous ? 'Anonymous Devotee' : donorName.trim() || 'Devotee',
        gotram: gotram.trim() || undefined,
      },
      {
        serviceId: activeFund.id,
        anonymous,
        email: email.trim() || undefined,
      }
    );
    setPass(created);
    showToast(`Thank you for your offering of ₹${amount.toLocaleString('en-IN')}.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border bg-[#040a1a]">
        <img src={TEMPLE_IMAGES.prakaramLamps} alt="Ceremonial golden lamp arches" decoding="async" className="w-full h-52 sm:h-64 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040a1a]/92 via-[#040a1a]/78 to-transparent flex items-center">
          <div className="p-6 sm:p-10 max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#ff9f98]">e-Donation • Endowments Trust</p>
            <h1 className="font-headline text-[22px] sm:text-[30px] font-bold photo-overlay-text">
              e-Hundi &amp; Annadanam
            </h1>
            <p className="text-[13px] sm:text-sm photo-overlay-muted">
              Make sacred offerings toward daily worship, Nitya Annadanam, Gosala preservation, and heritage maintenance.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Fund Selection */}
        <div className="lg:col-span-5 space-y-3">
          {FUNDS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFundId(f.id);
                setAmount(f.presets[1]);
              }}
              className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                fundId === f.id
                  ? 'glass-panel border-temple-gold shadow-lg shadow-temple-gold/15'
                  : 'glass-card'
              }`}
            >
              <div className="flex items-center gap-3 mb-1.5">
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center ${fundId === f.id ? 'bg-temple-gold text-temple-on-gold' : 'bg-temple-container/80 text-temple-crimson-soft'}`}>
                  {f.id === 'annadanam' ? <Flame className="w-5 h-5" /> : <Heart className="w-5 h-5" />}
                </span>
                <h2 className="font-headline text-lg sm:text-xl font-bold text-temple-text">{f.name}</h2>
              </div>
              <p className="text-xs text-temple-muted leading-relaxed pl-12">{f.desc}</p>
            </button>
          ))}
        </div>

        {/* Offering Form */}
        <form onSubmit={handleDonate} className="lg:col-span-7 rounded-2xl glass-panel border gold-ceremonial-border p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-temple-gold">Selected Scheme</p>
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-temple-gold-bright mt-1">{activeFund.name}</h2>
          </div>

          <div className="space-y-3">
            <span className="text-sm font-semibold text-temple-muted">Select Auspicious Amount (INR)</span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
              {activeFund.presets.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`py-2.5 rounded-lg font-mono text-sm font-bold border transition-colors cursor-pointer tabular-nums ${
                    amount === val
                      ? 'bg-temple-gold text-temple-on-gold border-temple-gold'
                      : 'glass-input text-temple-text hover:border-temple-gold'
                  }`}
                >
                  ₹{val.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
            <label className="block space-y-1 text-sm pt-2">
              <span className="text-temple-muted">Or enter custom amount (₹)</span>
              <input
                type="number"
                min={11}
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-lg glass-input px-4 py-2.5 font-mono text-lg text-temple-gold-bright"
              />
            </label>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-temple-muted cursor-pointer">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="rounded border-temple-outline-dim bg-temple-inverse text-temple-gold focus:ring-temple-gold"
            />
            <span>Keep my offering anonymous (Gupt Daan)</span>
          </label>

          {!anonymous && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Devotee / Donor Name *</span>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  required={!anonymous}
                  placeholder="Full name"
                  className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Gotram (Optional)</span>
                <input
                  type="text"
                  value={gotram}
                  onChange={(e) => setGotram(e.target.value)}
                  placeholder="e.g. Kashyapa"
                  className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text"
                />
              </label>
              <label className="block space-y-1 text-sm sm:col-span-2">
                <span className="text-temple-muted">Email (for digital receipt)</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="devotee@example.com"
                  className="w-full rounded-lg glass-input px-3.5 py-2.5 text-temple-text"
                />
              </label>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-gradient-to-r from-temple-gold to-temple-gold-bright text-temple-on-gold font-bold text-base hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 shadow-xl shadow-temple-gold/20 cursor-pointer"
          >
            <Heart className="w-5 h-5 fill-current" />
            <span>Offer</span>
            <span className="inline-flex items-center font-mono tabular-nums">
              <IndianRupee className="w-4 h-4" />
              {amount.toLocaleString('en-IN')}
            </span>
          </button>

          <p className="text-[11px] text-temple-muted flex items-start gap-2 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
            <span>Eligible endowments qualify for 80G exemption under Income Tax rules on official portals. This is a frontend demo flow with no real payment charged.</span>
          </p>
        </form>
      </div>

      <PassModal booking={pass} onClose={() => setPass(null)} />
    </div>
  );
};
