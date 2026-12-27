import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Printer, Calendar, AlertTriangle, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { DAILY_TIMINGS, TEMPLE_IMAGES, getTempleLiveStatus } from '../data/templeData';

export const TimingsPage: React.FC = () => {
  const [period, setPeriod] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [tagFilter, setTagFilter] = useState<'All' | 'Ritual' | 'Darshan' | 'VIP' | 'Break'>('All');
  const [live, setLive] = useState(() => getTempleLiveStatus());

  useEffect(() => {
    const id = setInterval(() => setLive(getTempleLiveStatus()), 30000);
    return () => clearInterval(id);
  }, []);

  const items = DAILY_TIMINGS.filter((t) => {
    const okP = period === 'all' || t.period === period;
    const okTag = tagFilter === 'All' || t.tag === tagFilter;
    return okP && okTag;
  });

  const activeIndex = DAILY_TIMINGS.findIndex((t) => t.id === live.currentId);
  const nextRitual = activeIndex >= 0 ? DAILY_TIMINGS[(activeIndex + 1) % DAILY_TIMINGS.length] : DAILY_TIMINGS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img
          src={TEMPLE_IMAGES.sanctumDhwajaDusk}
          alt="Dhwaja Stambham and Swarna Vimana at twilight"
          className="w-full h-56 sm:h-72 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-temple-inverse/95 via-temple-inverse/80 to-transparent flex items-center">
          <div className="p-6 sm:p-10 max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Pancharatra Agama Daily Timetable</p>
            <h1 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              Temple Timings &amp; Rituals
            </h1>
            <p className="text-sm sm:text-base text-temple-muted">
              Complete daily schedule from Suprabhatam (04:00 AM) to Shayanotsavam (09:45 PM), live highlighted in Indian Standard Time (IST).
            </p>
          </div>
        </div>
      </div>

      {/* Live Status Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl p-5 surface-glass border gold-ceremonial-border space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-muted">Current Temple Status</p>
          <p className="flex items-center gap-2 font-headline text-2xl font-bold text-temple-text">
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
            <span>{live.label}</span>
          </p>
          <p className="text-xs font-mono text-temple-gold tabular-nums">Live IST: {live.istTime}</p>
        </div>

        <div className="rounded-xl p-5 surface-glass border border-temple-outline-dim space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-muted">Up Next</p>
          <p className="font-headline text-2xl font-bold text-temple-gold-bright">{nextRitual.title}</p>
          <p className="text-xs font-mono text-temple-muted tabular-nums">{nextRitual.timeRange}</p>
        </div>

        <div className="rounded-xl p-5 bg-temple-crimson/12 border border-temple-crimson-soft/45 space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-widest text-temple-crimson-soft flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" /> Midday Sanctum Break
          </p>
          <p className="font-headline text-2xl font-bold text-temple-text">Dwarabandhanam</p>
          <p className="text-xs font-mono text-temple-muted">03:00 PM – 04:00 PM Daily (Queues pause)</p>
        </div>
      </div>

      {/* Filters + Print */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="inline-flex p-1 rounded-lg bg-temple-lowest border border-temple-outline-dim">
            {(['all', 'morning', 'afternoon', 'evening'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold capitalize cursor-pointer transition-colors ${
                  period === p ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="inline-flex flex-wrap gap-1.5">
            {(['All', 'Ritual', 'Darshan', 'VIP', 'Break'] as const).map((tg) => (
              <button
                key={tg}
                type="button"
                onClick={() => setTagFilter(tg)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  tagFilter === tg
                    ? 'bg-temple-high border-temple-gold text-temple-gold-bright'
                    : 'bg-temple-lowest border-temple-outline-dim text-temple-muted hover:text-temple-text'
                }`}
              >
                {tg}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-temple-gold/50 text-temple-gold hover:bg-temple-gold/10 text-xs font-semibold self-start lg:self-auto cursor-pointer no-print"
        >
          <Printer className="w-4 h-4" /> Print Schedule
        </button>
      </div>

      {/* Detailed Timetable */}
      <div className="rounded-2xl overflow-hidden border border-temple-outline-dim bg-temple-lowest/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-temple-inverse border-b border-temple-gold/30 text-[11px] font-mono uppercase tracking-widest text-temple-gold">
                <th className="py-3.5 px-5">Time (IST)</th>
                <th className="py-3.5 px-5">Ritual / Session</th>
                <th className="py-3.5 px-5">Category</th>
                <th className="py-3.5 px-5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-temple-outline-dim/60 text-sm">
              {items.map((item) => {
                const isLive = item.id === live.currentId;
                return (
                  <tr
                    key={item.id}
                    className={`transition-colors ${
                      isLive
                        ? 'bg-temple-high/65'
                        : item.tag === 'Break'
                        ? 'bg-temple-crimson/10'
                        : 'hover:bg-temple-low/55'
                    }`}
                  >
                    <td className="py-4 px-5 font-mono text-xs text-temple-gold-bright whitespace-nowrap tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-temple-gold" />
                        {item.timeRange}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <p className="font-headline text-xl font-bold text-temple-text leading-snug">{item.title}</p>
                      <p className="text-xs text-temple-muted">{item.subtitle}</p>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                          isLive
                            ? 'bg-success text-temple-on-gold'
                            : item.tag === 'VIP'
                            ? 'bg-temple-gold/20 text-temple-gold-bright'
                            : item.tag === 'Break'
                            ? 'bg-temple-crimson/35 text-temple-crimson-soft'
                            : 'bg-temple-container text-temple-muted'
                        }`}
                      >
                        {isLive ? 'Live Now' : item.tag}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-xs text-temple-muted max-w-md leading-relaxed">
                      {item.description}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Special Day Advisories & Darshan Windows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6 border gold-ceremonial-border surface-glass space-y-4">
          <h2 className="font-headline text-2xl font-bold text-temple-gold-bright flex items-center gap-2">
            <Calendar className="w-5 h-5" /> Peak Days &amp; Special Timings
          </h2>
          <ul className="space-y-3 text-sm text-temple-muted">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span><strong className="text-temple-text">Swathi Nakshatram (Monthly):</strong> Astothara Shathagatabhishekam runs 04:30 AM – 07:00 AM; expect heavier morning queues.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span><strong className="text-temple-text">Fridays &amp; Weekends:</strong> Book Seeghra (₹150) or VIP Break (₹300) slots 24–48 hours early to skip 2–3 hour free lines.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span><strong className="text-temple-text">Dhanurmasam (Dec–Jan):</strong> Pre-dawn Thiruppavai recitations open temple gates ~30 minutes earlier.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span><strong className="text-temple-text">TGSRTC Electric Shuttle:</strong> Operates up &amp; down the ghat road every 3 minutes (₹20 round-trip) from 03:30 AM.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl p-6 border border-temple-outline-dim bg-temple-low/65 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-headline text-2xl font-bold text-temple-text flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-temple-gold" /> Plan Your Visit Around Rituals
            </h2>
            <p className="text-sm text-temple-muted leading-relaxed">
              VIP Break Darshan runs strictly twice daily: <strong className="text-temple-gold-bright">09:00 AM – 10:00 AM</strong> and{' '}
              <strong className="text-temple-gold-bright">04:00 PM – 05:00 PM</strong> (right after Dwarabandhanam). Arriving 30 minutes before your slot ensures seamless entry via the Maharaja Gopuram.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/darshan" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright">
              <span>Book Darshan Slot</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/sevas" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-temple-gold/50 text-temple-gold font-semibold text-sm hover:bg-temple-gold/10">
              <span>View Arjitha Sevas</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
