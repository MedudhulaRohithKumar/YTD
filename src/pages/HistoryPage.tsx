import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, Sparkles } from 'lucide-react';
import { HISTORY_MILESTONES, SACRED_FORMS, TEMPLE_IMAGES } from '../data/templeData';

gsap.registerPlugin(ScrollTrigger);

export const HistoryPage: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hist-step').forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -24 : 24 },
          {
            x: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img src={TEMPLE_IMAGES.vimanaElevation} alt="Yadadri Krishna Sila gopuram elevation" className="w-full h-60 sm:h-80 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse via-temple-inverse/65 to-transparent flex items-end">
          <div className="p-6 sm:p-10 max-w-3xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Sthala Puranam &amp; Architecture</p>
            <h1 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              History &amp; Krishna Sila Heritage
            </h1>
            <p className="text-sm sm:text-base text-temple-muted">
              From Sage Yadarishi’s sacred cave penance in Tretayugam to the monumental 2022 black-granite consecration.
            </p>
          </div>
        </div>
      </div>

      {/* Architectural Highlights */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Reconstruction Outlay', value: '₹1,800 Cr', sub: 'YTDA (2016 – 2022)' },
          { label: 'Primary Stone', value: 'Krishna Sila', sub: 'Lime-mortar, steel-free' },
          { label: 'Temple Towers', value: '7 Gopurams', sub: 'Gold-plated kalasams' },
          { label: 'Sacred Land Area', value: '1,900 Acres', sub: 'Yadadri temple precinct' },
        ].map((item) => (
          <div key={item.label} className="rounded-xl p-5 bg-temple-low/75 border border-temple-outline-dim">
            <p className="text-[11px] uppercase tracking-widest text-temple-muted">{item.label}</p>
            <p className="font-mono text-2xl font-bold text-temple-gold-bright mt-1">{item.value}</p>
            <p className="text-xs text-temple-muted mt-0.5">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* GSAP ScrollTrigger Timeline */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Sacred Chronicle</p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">Through the Ages</h2>
        </div>

        <div className="space-y-8">
          {HISTORY_MILESTONES.map((m, idx) => (
            <article
              key={m.era}
              className="hist-step grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl overflow-hidden border border-temple-outline-dim bg-temple-low/60 p-4 sm:p-6"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img src={m.image} alt={m.title} loading="lazy" className="w-full h-56 sm:h-64 object-cover rounded-xl" />
              </div>
              <div className={`lg:col-span-7 space-y-3 p-2 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-temple-gold/15 text-temple-gold-bright font-mono text-xs font-semibold">
                  <Landmark className="w-3.5 h-3.5" /> {m.era}
                </span>
                <h3 className="font-headline text-3xl font-bold text-temple-text">{m.title}</h3>
                <p className="text-sm sm:text-base text-temple-muted leading-relaxed">{m.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Then vs Now Comparison */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Preserving Memory</p>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text">Old Heritage &amp; Rebuilt Yadadri</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure className="rounded-xl overflow-hidden border border-temple-outline-dim bg-temple-lowest">
            <img src={TEMPLE_IMAGES.heritageGopuram} alt="Historic painted Yadagirigutta gopuram" className="w-full h-64 object-cover" />
            <figcaption className="p-4">
              <p className="font-headline text-xl font-bold text-temple-text">Historic Polychrome Shrine</p>
              <p className="text-xs text-temple-muted mt-1">Beloved earlier hilltop gopuram worshipped by generations before the 2016 redevelopment.</p>
            </figcaption>
          </figure>
          <figure className="rounded-xl overflow-hidden border gold-ceremonial-border bg-temple-lowest">
            <img src={TEMPLE_IMAGES.maharajaGopuram} alt="Rebuilt Krishna Sila Yadadri Maharaja Gopuram" className="w-full h-64 object-cover" />
            <figcaption className="p-4">
              <p className="font-headline text-xl font-bold text-temple-gold-bright">Rebuilt Krishna Sila Complex (2022)</p>
              <p className="text-xs text-temple-muted mt-1">Hand-sculpted black granite architecture uniting Kakatiya, Chola, and Pallava traditions.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Five Forms Summary */}
      <section className="rounded-2xl p-6 sm:p-8 border gold-ceremonial-border surface-glass space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-temple-gold-bright flex items-center gap-2">
            <Sparkles className="w-6 h-6" /> Pancha Narasimha Forms
          </h2>
          <Link to="/darshan" className="inline-flex items-center gap-2 px-4 py-2 rounded bg-temple-gold text-temple-on-gold font-semibold text-sm">
            Book Darshan <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SACRED_FORMS.map((f) => (
            <div key={f.id} className="rounded-xl p-4 bg-temple-inverse/70 border border-temple-outline-dim space-y-1.5">
              <span className="w-2.5 h-2.5 rounded-full block" style={{ backgroundColor: f.accent }} />
              <p className="font-headline text-lg font-bold text-temple-text leading-snug">{f.name}</p>
              <p className="text-[11px] text-temple-gold">{f.epithet}</p>
              <p className="text-xs text-temple-muted">{f.aspect}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
