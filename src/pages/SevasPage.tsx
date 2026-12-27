import React, { useState } from 'react';
import { Search, Clock, Users, Sparkles, IndianRupee } from 'lucide-react';
import { SEVA_CATALOG, SevaItem, TEMPLE_IMAGES } from '../data/templeData';
import { BookingRecord, useApp } from '../context/AppContext';
import { ModalDialog } from '../components/ModalDialog';
import { PassModal } from '../components/PassModal';

const CATEGORIES = ['All', 'Daily', 'Weekly', 'Homam & Special', 'Festival & Vratam', 'Grand'] as const;

export const SevasPage: React.FC = () => {
  const { addBooking, user, showToast } = useApp();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [activeSeva, setActiveSeva] = useState<SevaItem | null>(null);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().slice(0, 10);
  });
  const [devoteeName, setDevoteeName] = useState(user?.name || '');
  const [gotram, setGotram] = useState(user?.gotram || '');
  const [nakshatram, setNakshatram] = useState(user?.nakshatram || '');
  const [pass, setPass] = useState<BookingRecord | null>(null);

  const filtered = SEVA_CATALOG.filter((s) => {
    const catOk = category === 'All' || s.category === category;
    const qOk =
      !query.trim() ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase());
    return catOk && qOk;
  });

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSeva || !devoteeName.trim()) return;
    const created = addBooking(
      {
        type: 'Seva',
        title: activeSeva.name,
        date,
        slot: activeSeva.timing,
        persons: activeSeva.persons,
        amount: activeSeva.price,
        devoteeName: devoteeName.trim(),
        gotram: gotram.trim() || undefined,
      },
      {
        serviceId: activeSeva.id,
        nakshatram: nakshatram.trim() || undefined,
      }
    );
    setActiveSeva(null);
    setPass(created);
    showToast(`Arjitha Seva "${activeSeva.name}" booked (${created.id}).`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img src={TEMPLE_IMAGES.goldenPortal} alt="Sanctuary golden doorway" className="w-full h-52 sm:h-60 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-temple-inverse/95 via-temple-inverse/80 to-transparent flex items-center">
          <div className="p-6 sm:p-10 max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Authentic Devasthanam Tariff</p>
            <h1 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              Arjitha Sevas &amp; Schedules
            </h1>
            <p className="text-sm sm:text-base text-temple-muted">
              Complete schedule of daily, weekly, homam, and Swathi Nakshatram sevas performed at Sri Lakshmi Narasimha Swamy Devasthanam.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                category === c
                  ? 'bg-temple-gold text-temple-on-gold border-temple-gold'
                  : 'bg-temple-lowest border-temple-outline-dim text-temple-muted hover:text-temple-text'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-temple-gold absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sevas (e.g. Homam)"
            className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim pl-10 pr-4 py-2.5 text-sm text-temple-text focus:border-temple-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Seva Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((seva) => (
          <article
            key={seva.id}
            className={`rounded-xl p-5 border flex flex-col justify-between gap-4 transition-all ${
              seva.featured
                ? 'bg-temple-low/90 border-temple-gold/55 shadow-lg shadow-temple-gold/10'
                : 'bg-temple-low/60 border-temple-outline-dim hover:border-temple-gold/50'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-temple-container text-[11px] font-semibold text-temple-gold-bright">
                  {seva.category}
                </span>
                <span className="inline-flex items-center font-mono text-xl font-bold text-temple-gold-bright tabular-nums">
                  <IndianRupee className="w-4 h-4" />
                  {seva.price.toLocaleString('en-IN')}
                </span>
              </div>
              <h2 className="font-headline text-2xl font-bold text-temple-text leading-snug">{seva.name}</h2>
              <p className="text-sm text-temple-muted leading-relaxed">{seva.description}</p>
              <div className="space-y-1.5 pt-2 border-t border-temple-outline-dim text-xs text-temple-muted">
                <p className="flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-temple-gold" /> {seva.timing}
                </p>
                <p className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-temple-gold" /> Allowed: {seva.persons} person(s) • {seva.dayRule}
                </p>
                <p className="flex items-center gap-1.5 text-success">
                  <Sparkles className="w-3.5 h-3.5" /> {seva.prasadam}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveSeva(seva)}
              className="w-full py-2.5 rounded-lg bg-temple-gold text-temple-on-gold font-semibold text-sm hover:bg-temple-gold-bright transition-colors cursor-pointer"
            >
              Book Seva Sankalpam
            </button>
          </article>
        ))}
      </div>

      {/* Booking Modal */}
      <ModalDialog
        open={!!activeSeva}
        onClose={() => setActiveSeva(null)}
        title={activeSeva?.name || ''}
        subtitle={activeSeva ? `₹${activeSeva.price.toLocaleString('en-IN')} • ${activeSeva.timing}` : ''}
      >
        {activeSeva && (
          <form onSubmit={handleConfirm} className="space-y-4">
            <p className="text-sm text-temple-muted">{activeSeva.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Preferred Date *</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Karta / Primary Devotee *</span>
                <input
                  type="text"
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  required
                  placeholder="Full name"
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Gotram (for Sankalpam)</span>
                <input
                  type="text"
                  value={gotram}
                  onChange={(e) => setGotram(e.target.value)}
                  placeholder="e.g. Bharadwaja"
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="text-temple-muted">Janma Nakshatram</span>
                <input
                  type="text"
                  value={nakshatram}
                  onChange={(e) => setNakshatram(e.target.value)}
                  placeholder="e.g. Swathi"
                  className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim px-3 py-2.5 text-temple-text focus:border-temple-gold focus:outline-none"
                />
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-temple-outline-dim">
              <button
                type="button"
                onClick={() => setActiveSeva(null)}
                className="px-4 py-2.5 rounded border border-temple-outline-dim text-temple-muted hover:text-temple-text text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright cursor-pointer"
              >
                Confirm ₹{activeSeva.price.toLocaleString('en-IN')} Seva
              </button>
            </div>
          </form>
        )}
      </ModalDialog>

      <PassModal booking={pass} onClose={() => setPass(null)} />
    </div>
  );
};
