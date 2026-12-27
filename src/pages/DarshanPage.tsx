import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, ShieldAlert, IndianRupee, Users } from 'lucide-react';
import { DARSHAN_TYPES, TEMPLE_IMAGES } from '../data/templeData';
import { BookingRecord, useApp } from '../context/AppContext';
import { PassModal } from '../components/PassModal';

export const DarshanPage: React.FC = () => {
  const { addBooking, user, showToast } = useApp();
  const [selectedId, setSelectedId] = useState('seeghra');
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [slot, setSlot] = useState(DARSHAN_TYPES[2].slots[1]);
  const [persons, setPersons] = useState(2);
  const [addLaddus, setAddLaddus] = useState(2);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');
  const [pass, setPass] = useState<BookingRecord | null>(null);

  const active = DARSHAN_TYPES.find((d) => d.id === selectedId) || DARSHAN_TYPES[0];
  const ticketTotal = active.price * persons;
  const ladduTotal = addLaddus * 30;
  const grandTotal = ticketTotal + ladduTotal;

  const handleSelectType = (id: string) => {
    setSelectedId(id);
    const next = DARSHAN_TYPES.find((d) => d.id === id)!;
    setSlot(next.slots[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Please enter primary devotee name and mobile number.');
      return;
    }
    const created = addBooking(
      {
        type: 'Darshan',
        title: active.name,
        date,
        slot,
        persons,
        amount: grandTotal,
        devoteeName: name.trim(),
      },
      {
        serviceId: active.id,
        extraLaddus: addLaddus,
        idType,
        idLast4: idNumber ? idNumber.slice(-4) : undefined,
      }
    );
    setPass(created);
    showToast(`${active.name} pass confirmed (${created.id}).`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header Banner */}
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img src={TEMPLE_IMAGES.maharajaGopuram} alt="Maharaja Gopuram entrance" className="w-full h-52 sm:h-64 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-temple-inverse/95 via-temple-inverse/80 to-transparent flex items-center">
          <div className="p-6 sm:p-10 max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Online Ticketing • Demo Portal</p>
            <h1 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              Darshanam Booking
            </h1>
            <p className="text-sm sm:text-base text-temple-muted">
              Reserve Free Sarva Darshan advisories, Seeghra ₹150, Athi Seeghra ₹100 (with Laddu), or VIP Break Darshan ₹300 slots.
            </p>
          </div>
        </div>
      </div>

      {/* Darshan Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {DARSHAN_TYPES.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectType(item.id)}
              className={`text-left rounded-xl p-5 border transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                isSelected
                  ? 'bg-temple-low border-temple-gold shadow-lg shadow-temple-gold/15'
                  : 'bg-temple-lowest/80 border-temple-outline-dim hover:border-temple-gold/50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-temple-gold/15 text-temple-gold-bright text-[11px] font-semibold">
                    {item.badge}
                  </span>
                  <span className="font-mono text-lg font-bold text-temple-gold-bright tabular-nums">
                    {item.price === 0 ? 'Free' : `₹${item.price}`}
                  </span>
                </div>
                <h2 className="font-headline text-2xl font-bold text-temple-text leading-tight">{item.name}</h2>
                <p className="text-xs text-temple-crimson-soft font-semibold">{item.teluguName}</p>
                <p className="text-xs text-temple-muted leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-3 border-t border-temple-outline-dim space-y-1 text-[11px] text-temple-muted">
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-temple-gold" /> Wait: {item.waitEstimate}</p>
                <p className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-success" /> {item.prasadam}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Booking Form + Summary */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 rounded-2xl border border-temple-outline-dim bg-temple-low/65 p-6 sm:p-8 space-y-6">
          <h2 className="font-headline text-2xl font-bold text-temple-gold-bright">
            1. Select Date, Slot & Devotee Count
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold text-temple-muted flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-temple-gold" /> Darshan Date
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold text-temple-muted flex items-center gap-1.5">
                <Users className="w-4 h-4 text-temple-gold" /> Number of Devotees
              </span>
              <select
                value={persons}
                onChange={(e) => setPersons(Number(e.target.value))}
                className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Devotee' : 'Devotees'}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-semibold text-temple-muted">Available Time Slots ({active.reportingPoint})</span>
            <div className="flex flex-wrap gap-2">
              {active.slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                    slot === s
                      ? 'bg-temple-gold text-temple-on-gold border-temple-gold font-bold'
                      : 'bg-temple-inverse border-temple-outline-dim text-temple-text hover:border-temple-gold'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-temple-outline-dim space-y-4">
            <h2 className="font-headline text-2xl font-bold text-temple-gold-bright">2. Primary Devotee Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="text-temple-muted font-medium">Full Name (as per ID) *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Srinivas Rao"
                  required
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="text-temple-muted font-medium">Mobile Number *</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span className="text-temple-muted font-medium">Photo ID Type</span>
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
              <label className="block space-y-1.5 text-sm">
                <span className="text-temple-muted font-medium">ID Number (last 4 digits for demo)</span>
                <input
                  type="text"
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="XXXX"
                  maxLength={12}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3.5 py-2.5 text-temple-text font-mono focus:border-temple-gold focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-temple-inverse/70 border border-temple-outline-dim">
              <div>
                <p className="font-semibold text-sm text-temple-text">Add Extra Yadadri Laddu Prasadam (₹30 each)</p>
                <p className="text-xs text-temple-muted">Collected easily at foothill / hilltop Laddu counters.</p>
              </div>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAddLaddus((n) => Math.max(0, n - 1))}
                  className="w-8 h-8 rounded border border-temple-outline-dim hover:border-temple-gold cursor-pointer"
                >
                  −
                </button>
                <span className="w-8 text-center font-mono font-bold tabular-nums">{addLaddus}</span>
                <button
                  type="button"
                  onClick={() => setAddLaddus((n) => Math.min(20, n + 1))}
                  className="w-8 h-8 rounded border border-temple-outline-dim hover:border-temple-gold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 rounded-2xl border gold-ceremonial-border surface-glass p-6 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-headline text-2xl font-bold text-temple-gold-bright">Booking Summary</h2>
          <div className="space-y-3 text-sm border-b border-temple-outline-dim pb-4">
            <div className="flex justify-between">
              <span className="text-temple-muted">Darshan Tier</span>
              <span className="font-semibold text-temple-text">{active.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-temple-muted">Date</span>
              <span className="font-mono text-temple-text">{date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-temple-muted">Slot</span>
              <span className="font-mono text-temple-text text-right">{slot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-temple-muted">Tickets ({persons} × ₹{active.price})</span>
              <span className="font-mono tabular-nums">₹{ticketTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-temple-muted">Extra Laddus ({addLaddus} × ₹30)</span>
              <span className="font-mono tabular-nums">₹{ladduTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-temple-text">Grand Total</span>
            <span className="inline-flex items-center font-mono text-2xl font-bold text-temple-gold-bright tabular-nums">
              <IndianRupee className="w-5 h-5" />
              {grandTotal === 0 ? 'Free' : grandTotal.toLocaleString('en-IN')}
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright transition-colors shadow-lg shadow-temple-gold/20 cursor-pointer"
          >
            Generate Digital e-Pass
          </button>

          <p className="text-[11px] text-temple-muted leading-relaxed flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-temple-crimson-soft shrink-0 mt-0.5" />
            <span>Demo booking interface only — for official real tickets visit yadagiriguttatemple.telangana.gov.in.</span>
          </p>
        </aside>
      </form>

      <PassModal booking={pass} onClose={() => setPass(null)} />
    </div>
  );
};
