import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, Sparkles, Compass, Layers, ShieldCheck, Map } from 'lucide-react';
import { HISTORY_MILESTONES, SACRED_FORMS, TEMPLE_IMAGES } from '../data/templeData';
import {
  ARCHITECTURE_PILLARS,
  GOPURAM_SPECS,
  CRAFT_TRADITIONS,
  MASTER_PLAN_ZONES,
} from '../data/architectureData';
import { StackedDeck } from '../components/StackedDeck';

const PILLAR_IMAGES = [
  TEMPLE_IMAGES.gopuramGateway,
  TEMPLE_IMAGES.colonnade,
  TEMPLE_IMAGES.goldenPortal,
  TEMPLE_IMAGES.heroDusk,
];

const CRAFT_IMAGES = [
  TEMPLE_IMAGES.colonnade,
  TEMPLE_IMAGES.sanctumGopuramDusk,
  TEMPLE_IMAGES.vimanaElevation,
  TEMPLE_IMAGES.sanctumDhwajaDusk,
];

export const HistoryPage: React.FC = () => {
  const [selectedGopuram, setSelectedGopuram] = useState(GOPURAM_SPECS[0].id);
  const activeGopuram = GOPURAM_SPECS.find((g) => g.id === selectedGopuram) || GOPURAM_SPECS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-20">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden border gold-ceremonial-border">
        <img
          src={TEMPLE_IMAGES.sanctumGopuramDusk}
          alt="Yadadri Krishna Sila Maharaja Gopuram illuminated at twilight"
          className="w-full h-64 sm:h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse via-temple-inverse/60 to-transparent flex items-end">
          <div className="p-6 sm:p-10 max-w-3xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">
              Sthala Puranam &amp; Sacred Architecture
            </p>
            <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-bold text-temple-text gold-sheen-text leading-tight">
              History &amp; Krishna Sila Architecture
            </h1>
            <p className="text-sm sm:text-base text-temple-muted">
              Scroll through layered stacked decks covering Sage Yadarishi’s cave penance, zero-steel granite joinery, four classical temple traditions, and the 1,900-acre Yadadri master plan.
            </p>
          </div>
        </div>
      </div>

      {/* 1. STACKED SCROLLER: Four Engineering & Craft Pillars */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">
              Scroll to Stack • Engineering &amp; Craft
            </p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text mt-1">
              Built for a Millennium
            </h2>
          </div>
          <p className="text-xs text-temple-muted">Traditional Agama joinery without rebar or cement concrete</p>
        </div>

        <StackedDeck baseTop={94} stepOffset={18} gapClass="gap-12 sm:gap-16">
          {ARCHITECTURE_PILLARS.map((p, i) => (
            <article
              key={p.title}
              className="rounded-2xl overflow-hidden border gold-ceremonial-border shadow-2xl shadow-black/75 grid grid-cols-1 lg:grid-cols-12"
              style={{
                background:
                  'linear-gradient(135deg, rgba(14, 34, 82, 0.98) 0%, rgba(5, 14, 36, 0.99) 100%)',
              }}
            >
              <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-[320px] overflow-hidden">
                <img src={PILLAR_IMAGES[i]} alt={p.title} className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 font-mono text-xs font-bold px-2.5 py-1 rounded bg-temple-inverse/90 border border-temple-gold/45 text-temple-gold-bright">
                  Pillar 0{i + 1} / 04
                </span>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center gap-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-temple-gold-bright">{p.metric}</p>
                <h3 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm sm:text-base text-temple-muted leading-relaxed">{p.detail}</p>
              </div>
            </article>
          ))}
        </StackedDeck>
      </section>

      {/* 2. Interactive Seven Gopurams Explorer */}
      <section className="rounded-2xl border gold-ceremonial-border surface-glass p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Seven Monumental Towers
            </p>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text mt-1">
              Gopuram &amp; Vimana Guide
            </h2>
          </div>
          <Link to="/timings" className="text-xs font-semibold text-temple-gold hover:underline">
            View daily darshan timings →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-2">
            {GOPURAM_SPECS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGopuram(g.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  selectedGopuram === g.id
                    ? 'bg-temple-gold text-temple-on-gold border-temple-gold font-semibold'
                    : 'bg-temple-inverse/70 border-temple-outline-dim text-temple-text hover:border-temple-gold/55'
                }`}
              >
                <span className="text-sm font-semibold">{g.name}</span>
                <span className={`font-mono text-xs shrink-0 ${selectedGopuram === g.id ? 'text-temple-on-gold' : 'text-temple-gold'}`}>
                  {g.heightFt}
                </span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-temple-outline-dim bg-temple-inverse/75 overflow-hidden flex flex-col">
            <img
              src={
                selectedGopuram === 'swarna-vimana'
                  ? TEMPLE_IMAGES.sanctumDhwajaDusk
                  : selectedGopuram === 'maharaja'
                  ? TEMPLE_IMAGES.sanctumGopuramDusk
                  : TEMPLE_IMAGES.gopuramGateway
              }
              alt={activeGopuram.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded bg-temple-gold/20 text-temple-gold-bright">{activeGopuram.direction}</span>
                <span className="px-2.5 py-0.5 rounded bg-temple-container text-temple-muted">{activeGopuram.tiers}</span>
                <span className="px-2.5 py-0.5 rounded bg-temple-container text-temple-text font-bold">
                  Height: {activeGopuram.heightFt}
                </span>
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-bold text-temple-gold-bright">{activeGopuram.name}</h3>
              <p className="text-sm text-temple-text leading-relaxed">{activeGopuram.role}</p>
              <p className="text-xs text-temple-muted leading-relaxed pt-2 border-t border-temple-outline-dim">
                <strong className="text-temple-gold">Sculptural highlights:</strong> {activeGopuram.highlights}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STACKED SCROLLER: Four Great Temple Traditions */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold flex items-center justify-center gap-1.5">
            <Compass className="w-3.5 h-3.5" /> Scroll to Stack • Architectural Synthesis
          </p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">
            Four Great Temple Traditions
          </h2>
          <p className="text-sm text-temple-muted">
            Over 1,000 traditional Shilpis synthesized South India’s finest classical vocabularies into a singular Telangana monument.
          </p>
        </div>

        <StackedDeck baseTop={94} stepOffset={18} gapClass="gap-12 sm:gap-16">
          {CRAFT_TRADITIONS.map((c, i) => (
            <article
              key={c.dynasty}
              className="rounded-2xl overflow-hidden border gold-ceremonial-border shadow-2xl shadow-black/75 grid grid-cols-1 lg:grid-cols-12"
              style={{
                background:
                  'linear-gradient(135deg, rgba(19, 43, 99, 0.98) 0%, rgba(4, 10, 26, 0.99) 100%)',
              }}
            >
              <div className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center gap-4 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-temple-gold text-temple-on-gold">
                    0{i + 1} / 04
                  </span>
                  <span className="font-mono text-xs text-temple-crimson-soft">{c.period}</span>
                </div>
                <h3 className="font-headline text-3xl sm:text-4xl font-bold text-temple-gold-bright">{c.dynasty}</h3>
                <p className="text-sm sm:text-base text-temple-muted leading-relaxed">{c.influence}</p>
                <ul className="space-y-2 pt-3 border-t border-temple-outline-dim text-sm text-temple-text/95">
                  {c.elements.map((el) => (
                    <li key={el} className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-temple-gold shrink-0" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`lg:col-span-5 relative h-56 sm:h-72 lg:h-[330px] overflow-hidden ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <img src={CRAFT_IMAGES[i]} alt={c.dynasty} loading="lazy" className="w-full h-full object-cover" />
              </div>
            </article>
          ))}
        </StackedDeck>
      </section>

      {/* 4. Master Plan Precinct Breakdown */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold flex items-center gap-1.5">
            <Map className="w-3.5 h-3.5" /> Yadadri Temple Town
          </p>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text mt-1">
            1,900-Acre Master Plan Zones
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MASTER_PLAN_ZONES.map((z) => (
            <div key={z.zone} className="rounded-xl p-5 bg-temple-lowest/85 border border-temple-outline-dim space-y-2">
              <p className="font-mono text-xs text-temple-gold">{z.area}</p>
              <h3 className="font-headline text-xl font-bold text-temple-text">{z.zone}</h3>
              <p className="text-xs text-temple-muted leading-relaxed">{z.purpose}</p>
              <p className="text-[11px] font-mono text-success pt-2 border-t border-temple-outline-dim">{z.capacity}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STACKED SCROLLER: Sacred Chronicle Timeline */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">
            Scroll to Stack • Sacred Chronicle
          </p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">Through the Ages</h2>
        </div>

        <StackedDeck baseTop={94} stepOffset={16} gapClass="gap-12 sm:gap-16">
          {HISTORY_MILESTONES.map((m, idx) => (
            <article
              key={m.era}
              className="rounded-2xl overflow-hidden border gold-ceremonial-border shadow-2xl shadow-black/75 grid grid-cols-1 lg:grid-cols-12"
              style={{
                background:
                  'linear-gradient(135deg, rgba(14, 34, 82, 0.98) 0%, rgba(4, 10, 26, 0.99) 100%)',
              }}
            >
              <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-[310px] overflow-hidden">
                <img src={m.image} alt={m.title} loading="lazy" className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-temple-inverse/90 border border-temple-gold/45 text-temple-gold-bright font-mono text-xs font-semibold">
                  <Landmark className="w-3.5 h-3.5" /> {m.era}
                </span>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center gap-3">
                <span className="font-mono text-xs text-temple-crimson-soft">
                  Chapter 0{idx + 1} / 0{HISTORY_MILESTONES.length}
                </span>
                <h3 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text leading-tight">
                  {m.title}
                </h3>
                <p className="text-sm sm:text-base text-temple-muted leading-relaxed">{m.description}</p>
              </div>
            </article>
          ))}
        </StackedDeck>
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
