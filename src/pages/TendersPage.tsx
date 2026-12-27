import React, { useState } from 'react';
import { Search, Calendar, FileText, ChevronRight } from 'lucide-react';
import { TENDER_NOTICES, TenderNotice, TEMPLE_IMAGES } from '../data/templeData';
import { ModalDialog } from '../components/ModalDialog';

const CATS = ['All', 'Tender', 'Auction', 'Notification', 'Festival Advisory'] as const;

export const TendersPage: React.FC = () => {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<TenderNotice | null>(null);

  const filtered = TENDER_NOTICES.filter((n) => {
    const okCat = cat === 'All' || n.category === cat;
    const okQ =
      !search.trim() ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.refNo.toLowerCase().includes(search.toLowerCase());
    return okCat && okQ;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img src={TEMPLE_IMAGES.dhwajaStambham} alt="Devasthanam courtyard" className="w-full h-48 sm:h-56 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-temple-inverse/95 via-temple-inverse/82 to-transparent flex items-center">
          <div className="p-6 sm:p-10 max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Endowments Department Notices</p>
            <h1 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              Tenders &amp; Notifications
            </h1>
            <p className="text-sm text-temple-muted">
              Official e-Procurement notices, Kalyana Katta auctions, supply tenders, and pilgrim advisories.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                cat === c
                  ? 'bg-temple-gold text-temple-on-gold border-temple-gold'
                  : 'bg-temple-lowest border-temple-outline-dim text-temple-muted hover:text-temple-text'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-temple-gold absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notice or Rc.No..."
            className="w-full rounded-lg bg-temple-inverse border border-temple-outline-dim pl-10 pr-4 py-2.5 text-sm text-temple-text focus:border-temple-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((n) => (
          <article
            key={n.id}
            className="rounded-xl p-5 sm:p-6 bg-temple-low/70 border border-temple-outline-dim hover:border-temple-gold/55 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-temple-gold">{n.refNo}</span>
                <span className="px-2 py-0.5 rounded bg-temple-container text-temple-muted">{n.category}</span>
                <span
                  className={`px-2 py-0.5 rounded-full font-semibold ${
                    n.status === 'Active'
                      ? 'bg-success/15 text-success'
                      : n.status === 'Upcoming'
                      ? 'bg-temple-gold/20 text-temple-gold-bright'
                      : 'bg-temple-container text-temple-muted'
                  }`}
                >
                  {n.status}
                </span>
              </div>
              <h2 className="font-headline text-2xl font-bold text-temple-text">{n.title}</h2>
              <p className="text-sm text-temple-muted">{n.summary}</p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-temple-muted pt-1">
                <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-temple-gold" /> Published: {n.date}</span>
                <span>Closing: {n.closingDate}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActive(n)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-temple-gold/50 text-temple-gold hover:bg-temple-gold hover:text-temple-on-gold font-semibold text-sm transition-colors shrink-0 self-start sm:self-center cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View Notice</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </div>

      <ModalDialog
        open={!!active}
        onClose={() => setActive(null)}
        title={active?.title || ''}
        subtitle={active ? `${active.refNo} • Published ${active.date}` : ''}
      >
        {active && (
          <div className="space-y-4">
            <p className="text-sm text-temple-text leading-relaxed">{active.summary}</p>
            <div className="rounded-xl p-4 bg-temple-inverse/80 border border-temple-outline-dim space-y-2.5">
              <p className="text-xs font-mono uppercase tracking-widest text-temple-gold">Key Terms &amp; Stipulations</p>
              <ul className="space-y-2 text-sm text-temple-muted list-disc pl-5">
                {active.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-between items-center text-xs font-mono text-temple-muted pt-2">
              <span>Status: {active.status}</span>
              <span>Last Date: {active.closingDate}</span>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
};
