import React, { useState } from 'react';
import { Building2, MapPin, Users, IndianRupee, CheckCircle2 } from 'lucide-react';
import { ACCOMMODATION_BLOCKS, AccommodationBlock, TEMPLE_IMAGES } from '../data/templeData';
import { BookingRecord, useApp } from '../context/AppContext';
import { ModalDialog } from '../components/ModalDialog';
import { PassModal } from '../components/PassModal';

export const AccommodationPage: React.FC = () => {
  const { addBooking, user, showToast } = useApp();
  const [locFilter, setLocFilter] = useState<'All' | 'Uphill' | 'Downhill'>('All');
  const [selected, setSelected] = useState<AccommodationBlock | null>(null);
  const [checkIn, setCheckIn] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().slice(0, 10);
  });
  const [nights, setNights] = useState(1);
  const [tier, setTier] = useState<'Non-AC' | 'AC'>('Non-AC');
  const [guestName, setGuestName] = useState(user?.name || '');
  const [pass, setPass] = useState<BookingRecord | null>(null);

  const filtered =
    locFilter === 'All'
      ? ACCOMMODATION_BLOCKS
      : ACCOMMODATION_BLOCKS.filter((b) => b.location === locFilter);

  const ratePerNight = selected
    ? tier === 'AC'
      ? selected.priceMax
      : selected.priceMin
    : 0;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !guestName.trim()) return;
    const total = ratePerNight * nights;
    const created = addBooking(
      {
        type: 'Accommodation',
        title: `${selected.name} (${tier})`,
        date: checkIn,
        slot: `${nights} night(s) • ${selected.location}`,
        persons: selected.capacity,
        amount: total,
        devoteeName: guestName.trim(),
      },
      {
        serviceId: selected.id,
        nights,
        roomTier: tier,
      }
    );
    setSelected(null);
    setPass(created);
    showToast(`Room reservation recorded for ${selected.name}.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img src={TEMPLE_IMAGES.colonnade} alt="Yadadri pilgrim precinct" className="w-full h-52 sm:h-60 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-temple-inverse/95 via-temple-inverse/82 to-transparent flex items-center">
          <div className="p-6 sm:p-10 max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">481 Rooms &amp; 7 Halls</p>
            <h1 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              Rooms &amp; Cottages
            </h1>
            <p className="text-sm sm:text-base text-temple-muted">
              Official Devasthanam choultries, AC suites, and pilgrim halls across Uphill (294 rooms) and Downhill (187 rooms + 7 halls).
            </p>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Uphill Total Rooms', value: '294', sub: '264 Non-AC • 30 AC' },
          { label: 'Downhill Total Rooms', value: '187', sub: 'Plus 7 Pilgrim Halls' },
          { label: 'Tariff Range', value: '₹50 – ₹2,000', sub: 'Per 24-hour allotment' },
          { label: 'Security & Water', value: '24 × 7', sub: 'CCTV • SPF Patrol • RO' },
        ].map((st) => (
          <div key={st.label} className="rounded-xl p-4 bg-temple-low/75 border border-temple-outline-dim">
            <p className="text-[11px] uppercase tracking-widest text-temple-muted">{st.label}</p>
            <p className="font-mono text-2xl font-bold text-temple-gold-bright mt-1 tabular-nums">{st.value}</p>
            <p className="text-xs text-temple-muted mt-0.5">{st.sub}</p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="inline-flex p-1 rounded-lg bg-temple-lowest border border-temple-outline-dim">
        {(['All', 'Uphill', 'Downhill'] as const).map((loc) => (
          <button
            key={loc}
            type="button"
            onClick={() => setLocFilter(loc)}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              locFilter === loc ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
            }`}
          >
            {loc === 'All' ? 'All Blocks (7)' : loc}
          </button>
        ))}
      </div>

      {/* Blocks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((block) => (
          <article
            key={block.id}
            className="rounded-xl overflow-hidden border border-temple-outline-dim bg-temple-low/70 hover:border-temple-gold/60 transition-all flex flex-col"
          >
            <div className="relative h-44 overflow-hidden">
              <img src={block.image} alt={block.name} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-low via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-temple-inverse/85 border border-temple-gold/40 text-[11px] font-semibold text-temple-gold-bright">
                {block.location} • {block.acType}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-headline text-2xl font-bold text-temple-text leading-tight">{block.name}</h2>
                  <span className="font-mono text-sm font-bold text-temple-gold-bright whitespace-nowrap">
                    ₹{block.priceMin}–{block.priceMax}
                  </span>
                </div>
                <p className="text-xs text-temple-muted leading-relaxed">{block.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-temple-muted pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-temple-gold" /> {block.totalUnits} units
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-temple-gold" /> Up to {block.capacity}
                  </span>
                </div>
                <p className="text-xs text-temple-blue flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" /> {block.distance}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {block.amenities.map((a) => (
                    <span key={a} className="px-2 py-0.5 rounded bg-temple-container text-[11px] text-temple-muted">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelected(block);
                  setTier(block.acCount > 0 || block.acType === 'AC' ? 'AC' : 'Non-AC');
                }}
                className="w-full py-2.5 rounded-lg bg-temple-gold text-temple-on-gold font-semibold text-sm hover:bg-temple-gold-bright transition-colors cursor-pointer"
              >
                Reserve Stay
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Reserve Modal */}
      <ModalDialog
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || ''}
        subtitle={selected ? `${selected.location} • ${selected.distance}` : ''}
      >
        {selected && (
          <form onSubmit={handleBook} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Check-In Date *</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Number of Nights</span>
                <select
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Night' : 'Nights'}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Room Category</span>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as 'Non-AC' | 'AC')}
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                >
                  <option value="Non-AC">Standard Non-AC (₹{selected.priceMin}/night)</option>
                  {(selected.acCount > 0 || selected.acType === 'AC' || selected.priceMax > selected.priceMin) && (
                    <option value="AC">Deluxe / AC Suite (₹{selected.priceMax}/night)</option>
                  )}
                </select>
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Primary Guest Name *</span>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                  placeholder="Full name as on ID"
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
            </div>
            <div className="p-4 rounded-xl bg-temple-inverse/80 border border-temple-gold/35 flex items-center justify-between">
              <div className="text-xs text-temple-muted">
                <p className="font-semibold text-temple-text flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-success" /> Demo Allotment Preview</p>
                <p>₹{ratePerNight} × {nights} night(s)</p>
              </div>
              <span className="inline-flex items-center font-mono text-2xl font-bold text-temple-gold-bright tabular-nums">
                <IndianRupee className="w-5 h-5" />
                {(ratePerNight * nights).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2.5 rounded border border-temple-outline-dim text-temple-muted hover:text-temple-text text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright cursor-pointer"
              >
                Confirm Reservation
              </button>
            </div>
          </form>
        )}
      </ModalDialog>

      <PassModal booking={pass} onClose={() => setPass(null)} />
    </div>
  );
};
