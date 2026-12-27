import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Pause,
  Play,
  Sparkles,
  Calendar,
  Clock,
  Heart,
  Building2,
  ScrollText,
  CheckCircle2,
  XCircle,
  MapPin,
  Maximize2,
  ChevronRight,
  UserPlus,
} from 'lucide-react';
import { HeroAuraCanvas } from '../components/HeroAuraCanvas';
import { SacredQuest3D } from '../components/SacredQuest3D';
import { ModalDialog } from '../components/ModalDialog';
import { StackedDeck } from '../components/StackedDeck';
import { useApp } from '../context/AppContext';
import {
  TEMPLE_IMAGES,
  SACRED_FORMS,
  DAILY_TIMINGS,
  GALLERY_PHOTOS,
  FESTIVALS,
  TRAVEL_ROUTES,
  NEARBY_STOPS,
  DOS_LIST,
  DONTS_LIST,
  GalleryPhoto,
  getTempleLiveStatus,
} from '../data/templeData';
import { ANNOUNCEMENTS_TICKER, HORIZONTAL_JOURNEY } from '../data/architectureData';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { t } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const journeyPinRef = useRef<HTMLElement>(null);
  const journeyTrackRef = useRef<HTMLDivElement>(null);
  const journeyProgressRef = useRef<HTMLDivElement>(null);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [timingFilter, setTimingFilter] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [festFilter, setFestFilter] = useState<'All' | 'Major' | 'Monthly' | 'Seasonal'>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const live = getTempleLiveStatus();

  const filteredTimings =
    timingFilter === 'all'
      ? [
          DAILY_TIMINGS[0], // Suprabhatam
          DAILY_TIMINGS[3], // Nijabhishekam
          DAILY_TIMINGS[5], // Morning Darshanams
          DAILY_TIMINGS[8], // Dwarabandhanam Break
          DAILY_TIMINGS[9], // VIP Break Darshan
          DAILY_TIMINGS[11], // Aaradhana
        ].filter(Boolean)
      : DAILY_TIMINGS.filter((item) => item.period === timingFilter);
  const filteredFestivals =
    festFilter === 'All' ? FESTIVALS : FESTIVALS.filter((f) => f.category === festFilter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Top golden reading progress bar
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.15 },
        });
      }

      // Crisp hero entrance (transform-only so text & buttons are always legible)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } });
      heroTl
        .fromTo('.hero-badge', { y: 12 }, { y: 0, duration: 0.45 })
        .fromTo('.hero-title', { y: 16 }, { y: 0, duration: 0.55 }, '-=0.3')
        .fromTo('.hero-sub', { y: 12 }, { y: 0, duration: 0.45 }, '-=0.35')
        .fromTo('.hero-actions > *', { y: 10 }, { y: 0, stagger: 0.05, duration: 0.4 }, '-=0.3');

      // Subtle scrubbed hero parallax (desktop only for silky mobile scroll)
      mm.add('(min-width: 768px)', () => {
        gsap.to('.hero-bg-img', {
          yPercent: 10,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.25 },
        });
      });

      // Desktop-only pinned GSAP Horizontal Scrolling Journey (>=1024px)
      // Mobile/Tablet (<1024px) renders all 6 chapters vertically for natural scrolling!
      mm.add('(min-width: 1024px)', () => {
        const pinEl = journeyPinRef.current;
        const trackEl = journeyTrackRef.current;
        if (!pinEl || !trackEl) return;

        const getScrollDistance = () => Math.max(0, trackEl.scrollWidth - pinEl.clientWidth + 48);

        gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top 64px',
            end: () => `+=${Math.max(400, getScrollDistance())}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.35,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (journeyProgressRef.current) {
                journeyProgressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });
      });

      // Subtle opposing horizontal photo ribbons (desktop only so mobile never shifts sideways)
      mm.add('(min-width: 768px)', () => {
        gsap.to('.ribbon-left', {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: '.gallery-ribbon-wrap', start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        });
        gsap.fromTo(
          '.ribbon-right',
          { xPercent: -6 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: '.gallery-ribbon-wrap', start: 'top bottom', end: 'bottom top', scrub: 0.4 },
          }
        );
      });

      // Gentle vertical lifts for sections & card grids
      gsap.utils.toArray<HTMLElement>('.gsap-section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 18 },
          {
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: sec, start: 'top 92%', once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger').forEach((grid) => {
        const cards = grid.querySelectorAll('.gsap-card');
        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 16 },
            {
              y: 0,
              duration: 0.42,
              stagger: 0.04,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: grid, start: 'top 94%', once: true },
            }
          );
        }
      });

      // Distance counter animation
      gsap.utils.toArray<HTMLElement>('.distance-counter').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}`;
          },
        });
      });

      // Architectural parallax divider (desktop only)
      mm.add('(min-width: 768px)', () => {
        gsap.to('.banner-parallax-img', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: '.banner-parallax', start: 'top bottom', end: 'bottom top', scrub: 0.25 },
        });
      });
    }, rootRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef} className="relative">
      {/* GSAP Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-temple-gold via-temple-gold-bright to-temple-crimson origin-left scale-x-0 z-50 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================== HERO SECTION ==================== */}
      <section className="hero-section relative min-h-[80vh] flex items-end sm:items-center overflow-hidden bg-[#040a1a]">
        <img
          src={TEMPLE_IMAGES.sanctumGopuramDusk}
          alt="Sri Lakshmi Narasimha Swamy Temple Yadadri Maharaja Gopuram illuminated at twilight"
          className="hero-bg-img absolute inset-0 w-full h-full object-cover object-center scale-102"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(100deg, rgba(4,10,26,0.92) 0%, rgba(8,22,54,0.68) 48%, rgba(4,10,26,0.28) 100%)',
          }}
        />
        <HeroAuraCanvas paused={false} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 w-full">
          <div className="max-w-3xl space-y-6">
            <div className="hero-badge flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#040a1a]/70 backdrop-blur-md border border-[#e5b84b]/50 text-xs font-semibold photo-overlay-gold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {t.heroEyebrow}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#040a1a]/70 backdrop-blur-md border border-white/20 text-xs font-mono text-[#f5f7ff]">
                <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-[#4ade80] pulse-dot' : 'bg-[#f3ce68]'}`} />
                <span>{live.isOpen ? live.label : t.sanctumResting}</span>
              </span>
            </div>

            <h1 className="hero-title font-display text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] font-bold photo-overlay-text">
              {t.heroTitle}
              <span className="block font-headline italic font-semibold text-2xl sm:text-3xl lg:text-4xl photo-overlay-gold mt-2 tracking-wide">
                {t.heroSubtitleLine}
              </span>
            </h1>

            <p className="hero-sub text-base sm:text-lg photo-overlay-muted leading-relaxed max-w-2xl">
              {t.heroSub}
            </p>

            <div className="hero-actions flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/darshan"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#e5b84b] text-[#1f1400] font-bold text-sm sm:text-base hover:bg-[#f5d678] transition-colors shadow-xl shadow-black/30"
              >
                <span>{t.ctaBookDarshan}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('heritage')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#040a1a]/65 backdrop-blur-md border border-[#e5b84b]/55 photo-overlay-gold font-semibold text-sm sm:text-base hover:bg-[#e5b84b]/20 transition-colors cursor-pointer"
              >
                <span>{t.heroSecondary}</span>
              </button>
              <Link
                to="/timings"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md bg-[#040a1a]/65 backdrop-blur-md border border-white/25 text-[#f5f7ff] font-semibold text-sm hover:border-[#e5b84b] transition-colors"
              >
                <Clock className="w-4 h-4 text-[#e5b84b]" />
                <span>Timings</span>
              </Link>
            </div>
          </div>

          {/* Crisp Bottom Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-14">
            {[
              { k: 'Live IST Time', v: live.istTime, s: live.detail, cls: 'photo-overlay-gold' },
              { k: 'Sarva Darshan Wait', v: live.queueWait, s: 'Seeghra ₹150 cuts wait 50%', cls: 'text-[#4ade80]' },
              { k: 'Architecture', v: '7 Gopurams', s: '83 ft Maharaja Tower • Zero steel', cls: 'photo-overlay-text' },
              { k: 'Pilgrim Capacity', v: '481 Rooms', s: '294 Uphill • 187 Downhill', cls: 'photo-overlay-text' },
            ].map((m) => (
              <div key={m.k} className="rounded-xl p-4 bg-[#071636]/72 backdrop-blur-md border border-[#e5b84b]/28">
                <p className="text-[11px] uppercase tracking-widest text-[#cbd6f6]">{m.k}</p>
                <p className={`font-mono text-xl font-bold mt-1 tabular-nums ${m.cls}`}>{m.v}</p>
                <p className="text-xs text-[#cbd6f6] mt-0.5 truncate">{m.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HORIZONTAL ANNOUNCEMENT TICKER ==================== */}
      <div className="glass-nav border-y border-temple-gold/25 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="shrink-0 z-10 bg-temple-gold text-temple-on-gold px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Updates</span>
          </div>
          <div className="flex-1 overflow-hidden whitespace-nowrap py-2.5">
            <div className={`inline-flex gap-10 px-6 ${tickerPaused ? '' : 'ticker-track'}`}>
              {[...ANNOUNCEMENTS_TICKER, ...ANNOUNCEMENTS_TICKER].map((msg, i) => (
                <span key={i} className="text-xs font-mono text-temple-muted inline-flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-temple-gold" />
                  {msg}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTickerPaused((p) => !p)}
            aria-label={tickerPaused ? 'Resume announcements ticker' : 'Pause announcements ticker'}
            className="shrink-0 z-10 glass-panel border-l border-temple-outline-dim px-3.5 py-2.5 text-temple-gold hover:text-temple-gold-bright cursor-pointer"
          >
            {tickerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* ==================== QUICK SERVICES STRIP ==================== */}
      <section className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 gsap-stagger">
          {[
            { label: 'Darshan Booking', desc: 'Sarva • Seeghra • VIP', to: '/darshan', icon: Calendar, color: 'text-temple-gold' },
            { label: 'Arjitha Sevas', desc: 'Abhishekam • Homam', to: '/sevas', icon: Sparkles, color: 'text-warning' },
            { label: 'Temple Timings', desc: 'Live IST schedule', to: '/timings', icon: Clock, color: 'text-success' },
            { label: 'Accommodation', desc: 'Uphill & Downhill', to: '/accommodation', icon: Building2, color: 'text-temple-blue' },
            { label: 'e-Hundi', desc: 'Annadanam & offerings', to: '/ehundi?fund=ehundi', icon: Heart, color: 'text-temple-crimson-soft' },
            { label: 'Register', desc: 'Save family & gotram', to: '/register', icon: UserPlus, color: 'text-temple-gold-bright' },
          ].map((svc) => (
            <Link
              key={svc.label}
              to={svc.to}
              className="gsap-card group rounded-xl p-4 glass-card hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-2"
            >
              <span className={`inline-flex items-center justify-center w-9 h-9 rounded-lg bg-temple-container/75 border border-temple-outline-dim/60 ${svc.color}`}>
                <svc.icon className="w-4 h-4" />
              </span>
              <span className="font-semibold text-sm text-temple-text group-hover:text-temple-gold-bright transition-colors">
                {svc.label}
              </span>
              <span className="text-[11px] text-temple-muted">{svc.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ==================== SACRED ARCHITECTURAL VOYAGE (Vertical on Mobile, Smooth GSAP Horizontal on Desktop) ==================== */}
      <section
        id="journey"
        ref={journeyPinRef}
        className="mt-20 py-12 bg-temple-inverse/35 backdrop-blur-sm border-y border-temple-gold/20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-[0.24em] text-temple-gold">
              Explore • Yadadri Journey
            </p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              A Sacred Architectural Voyage
            </h2>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-2">
            <span className="text-xs font-mono text-temple-muted hidden lg:inline">
              Scroll down to glide through 6 chapters →
            </span>
            <span className="text-xs font-mono text-temple-muted lg:hidden">
              Scroll vertically to view all 6 chapters ↓
            </span>
            <div className="w-48 h-1 rounded-full bg-temple-container overflow-hidden hidden lg:block">
              <div
                ref={journeyProgressRef}
                className="h-full bg-gradient-to-r from-temple-gold to-temple-crimson-soft origin-left scale-x-0"
              />
            </div>
          </div>
        </div>

        <div
          ref={journeyTrackRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap gap-5 lg:gap-6 px-4 sm:px-6 max-w-7xl lg:max-w-none mx-auto lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
        >
          {HORIZONTAL_JOURNEY.map((card) => (
            <article
              key={card.id}
              className="lg:shrink-0 w-full lg:w-[440px] rounded-2xl overflow-hidden glass-panel border gold-ceremonial-border flex flex-col group"
            >
              <div className="relative h-56 sm:h-60 overflow-hidden bg-[#040a1a]">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040a1a]/90 via-[#040a1a]/25 to-transparent" />
                <span className="absolute top-4 left-4 font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#040a1a]/80 backdrop-blur-sm border border-[#e5b84b]/45 photo-overlay-gold">
                  {card.step} / 06
                </span>
                <div className="absolute bottom-3 right-4 text-right">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#cbd6f6]">{card.statLabel}</p>
                  <p className="font-mono text-lg font-bold photo-overlay-gold">{card.statValue}</p>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-temple-crimson-soft">{card.eyebrow}</p>
                  <h3 className="font-headline text-2xl sm:text-3xl font-bold text-temple-text leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm text-temple-muted leading-relaxed">{card.description}</p>
                </div>
                <Link
                  to={card.to.startsWith('/#') ? '/' : card.to}
                  onClick={() => {
                    if (card.to === '/#heritage') {
                      setTimeout(() => scrollToSection('heritage'), 60);
                    }
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-temple-gold hover:text-temple-gold-bright pt-2 border-t border-temple-outline-dim/60"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ==================== #heritage DIVINE IDOL DARSHAN ==================== */}
      <section id="heritage" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Sacred Sanctum Experience</p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
            {t.sectionQuestTitle}
          </h2>
          <p className="text-sm sm:text-base text-temple-muted">{t.sectionQuestSub}</p>
        </div>
        <SacredQuest3D />
      </section>

      <div className="temple-divider max-w-6xl mx-auto my-12" />

      {/* ==================== PANCHA NARASIMHA STACKED SCROLLER ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">
            Scroll to Stack • Pancha Narasimha Kshetram
          </p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
            {t.sectionPanchaTitle}
          </h2>
          <p className="text-sm sm:text-base text-temple-muted">{t.sectionPanchaSub}</p>
        </div>

        <StackedDeck baseTop={84} stepOffset={12} gapClass="gap-6 md:gap-12">
          {SACRED_FORMS.map((form, idx) => {
            const formImages = [
              TEMPLE_IMAGES.sanctumGopuramDusk,
              TEMPLE_IMAGES.colonnade,
              TEMPLE_IMAGES.vimanaElevation,
              TEMPLE_IMAGES.sanctumDhwajaDusk,
              TEMPLE_IMAGES.narasimhaIdol,
            ];
            return (
              <article
                key={form.id}
                className="rounded-2xl overflow-hidden glass-stack-card grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 relative h-56 sm:h-68 lg:h-[320px] overflow-hidden bg-[#040a1a]">
                  <img
                    src={formImages[idx]}
                    alt={form.name}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${idx === 4 ? 'object-[50%_24%]' : 'object-center'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040a1a]/65 via-transparent to-transparent lg:hidden" />
                  <span className="absolute top-4 left-4 font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#040a1a]/80 backdrop-blur-sm border border-[#e5b84b]/45 photo-overlay-gold">
                    0{idx + 1} / 05
                  </span>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: form.accent, boxShadow: `0 0 12px ${form.accent}` }}
                      />
                      <span className="text-xs font-mono tracking-widest text-temple-gold-bright">
                        {form.sanskrit}
                      </span>
                    </div>
                    <h3 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text leading-tight">
                      {form.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-temple-crimson-soft">
                      {form.epithet}
                    </p>
                    <p className="text-sm sm:text-base text-temple-muted leading-relaxed">
                      {form.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-temple-outline-dim/60 text-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-temple-gold">Spiritual Aspect</p>
                      <p className="font-semibold text-temple-text mt-0.5">{form.aspect}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-temple-gold">Devotee Blessings</p>
                      <p className="font-semibold text-temple-text mt-0.5">{form.blessings}</p>
                    </div>
                  </div>

                  {idx === 4 && (
                    <Link
                      to="/history"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-temple-gold hover:text-temple-gold-bright pt-1"
                    >
                      <span>Explore complete Architecture &amp; Sthala Puranam</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </StackedDeck>
      </section>

      <div className="temple-divider max-w-6xl mx-auto my-12" />

      {/* ==================== #timings QUICK PREVIEW + DEDICATED PAGE LINK ==================== */}
      <section id="timings" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Agama Schedule • Key Highlights</p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">{t.sectionTimingsTitle}</h2>
            <p className="text-sm sm:text-base text-temple-muted">{t.sectionTimingsSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 rounded-lg glass-panel">
              {(['all', 'morning', 'afternoon', 'evening'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setTimingFilter(p)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    timingFilter === p ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <Link
              to="/timings"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-temple-gold text-temple-on-gold text-xs font-bold hover:bg-temple-gold-bright"
            >
              <span>Full Timings Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 gsap-stagger">
          {filteredTimings.map((item) => {
            const isLive = item.id === live.currentId;
            return (
              <div
                key={item.id}
                className={`gsap-card rounded-xl p-5 border transition-all duration-200 flex flex-col gap-3 ${
                  isLive
                    ? 'glass-panel border-temple-gold shadow-lg shadow-temple-gold/15'
                    : item.tag === 'Break'
                    ? 'glass-card border-temple-crimson-soft/45'
                    : 'glass-card'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-temple-container/75 text-temple-gold">
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">{item.icon}</span>
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                      isLive
                        ? 'bg-success text-temple-on-gold'
                        : item.tag === 'VIP'
                        ? 'bg-temple-gold/20 text-temple-gold-bright'
                        : item.tag === 'Break'
                        ? 'bg-temple-crimson/20 text-temple-crimson-soft'
                        : 'bg-temple-container/80 text-temple-muted'
                    }`}
                  >
                    {isLive ? 'Happening Now' : item.tag}
                  </span>
                </div>
                <div>
                  <p className="font-mono text-xs text-temple-gold tabular-nums flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {item.timeRange}
                  </p>
                  <h3 className="font-headline text-xl font-bold text-temple-text mt-1">{item.title}</h3>
                  <p className="text-xs text-temple-muted mt-1 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== PARALLAX ARCHITECTURAL BANNER ==================== */}
      <section className="banner-parallax relative my-16 h-[320px] sm:h-[360px] overflow-hidden flex items-center justify-center bg-[#040a1a]">
        <img
          src={TEMPLE_IMAGES.sanctumDhwajaDusk}
          alt="Dhwaja Stambham and Swarna Vimana at dusk"
          loading="lazy"
          decoding="async"
          className="banner-parallax-img absolute inset-0 w-full h-[130%] object-cover object-center -top-[10%]"
        />
        <div className="absolute inset-0 bg-[#040a1a]/72" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.26em] photo-overlay-gold">Krishna Sila Craftsmanship</p>
          <blockquote className="font-headline italic text-2xl sm:text-4xl font-semibold photo-overlay-text leading-snug">
            “Carved in enduring black granite without steel, consecrated with ancient Agama devotion to stand for a thousand years.”
          </blockquote>
          <Link
            to="/history"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#040a1a]/65 backdrop-blur-md border border-[#e5b84b]/55 photo-overlay-gold text-sm font-semibold hover:bg-[#e5b84b]/20 transition-colors"
          >
            <span>Explore Full Architecture Deep-Dive</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ==================== UNIQUE 10-PHOTO GALLERY (Vertical Grid on Mobile, Opposing Ribbons on Desktop) ==================== */}
      <section className="gallery-ribbon-wrap py-12 overflow-x-clip space-y-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Yadadri Visual Archive • 10 Unique Views</p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text mt-1">
              {t.sectionGalleryTitle}
            </h2>
          </div>
          <p className="text-xs text-temple-muted">Click any photograph to inspect full screen</p>
        </div>

        {/* Row 1: Photos 1-5 (Unique) */}
        <div className="ribbon-left grid grid-cols-1 sm:grid-cols-2 md:flex gap-4 max-w-7xl md:max-w-none mx-auto md:w-max px-4">
          {GALLERY_PHOTOS.slice(0, 5).map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative w-full md:w-[320px] lg:w-[360px] h-52 sm:h-56 rounded-xl overflow-hidden border border-temple-outline-dim hover:border-temple-gold/70 shrink-0 text-left cursor-pointer bg-[#040a1a]"
            >
              <img src={photo.src} alt={photo.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040a1a]/92 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#040a1a]/75 border border-[#e5b84b]/35 flex items-center justify-center text-[#e5b84b] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest photo-overlay-gold">{photo.category}</span>
                <p className="font-headline text-lg font-bold photo-overlay-text">{photo.title}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Row 2: Photos 6-10 (Unique — Zero Duplicates) */}
        <div className="ribbon-right grid grid-cols-1 sm:grid-cols-2 md:flex gap-4 max-w-7xl md:max-w-none mx-auto md:w-max px-4">
          {GALLERY_PHOTOS.slice(5, 10).map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative w-full md:w-[320px] lg:w-[360px] h-52 sm:h-56 rounded-xl overflow-hidden border border-temple-outline-dim hover:border-temple-gold/70 shrink-0 text-left cursor-pointer bg-[#040a1a]"
            >
              <img src={photo.src} alt={photo.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040a1a]/92 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest photo-overlay-gold">{photo.category}</span>
                <p className="font-headline text-lg font-bold photo-overlay-text">{photo.title}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== #festivals STACKED SPOTLIGHT ==================== */}
      <section id="festivals" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">
              Scroll to Stack • Utsavam Calendar
            </p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text mt-1">
              {t.sectionFestivalsTitle}
            </h2>
          </div>
          <div className="inline-flex p-1 rounded-lg glass-panel self-start">
            {(['All', 'Major', 'Monthly', 'Seasonal'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFestFilter(cat)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  festFilter === cat ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <StackedDeck key={festFilter} baseTop={84} stepOffset={10} gapClass="gap-6 md:gap-10">
          {filteredFestivals.map((fest, i) => (
            <article
              key={fest.id}
              className="rounded-2xl overflow-hidden glass-stack-card grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-5 relative h-52 md:h-[250px] overflow-hidden bg-[#040a1a]">
                <img src={fest.image} alt={fest.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#040a1a]/80 backdrop-blur-sm border border-[#e5b84b]/45 text-[11px] font-semibold photo-overlay-gold">
                  {fest.category} • {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-2.5">
                <p className="font-mono text-xs text-temple-gold">
                  {fest.month} • {fest.duration}
                </p>
                <h3 className="font-headline text-2xl sm:text-4xl font-bold text-temple-text leading-tight">
                  {fest.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-temple-crimson-soft">
                  {fest.highlight}
                </p>
                <p className="text-sm sm:text-base text-temple-muted leading-relaxed">{fest.description}</p>
              </div>
            </article>
          ))}
        </StackedDeck>
      </section>

      <div className="temple-divider max-w-6xl mx-auto my-12" />

      {/* ==================== #pilgrimage HOW TO REACH ==================== */}
      <section id="pilgrimage" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="mb-10 space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Pilgrim Transit &amp; Circuit</p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">{t.sectionReachTitle}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 gsap-stagger">
          {TRAVEL_ROUTES.map((r) => (
            <div key={r.mode} className="gsap-card rounded-xl p-5 glass-card space-y-3">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-2xl text-temple-gold" aria-hidden="true">{r.icon}</span>
                <span className="font-mono text-xs text-temple-blue">{r.duration}</span>
              </div>
              <div>
                <p className="font-mono text-3xl font-bold text-temple-gold-bright tabular-nums">
                  <span className="distance-counter" data-target={r.distance}>{r.distance}</span> {r.unit}
                </p>
                <h3 className="font-semibold text-base text-temple-text mt-1">{r.mode}</h3>
                <p className="text-xs text-temple-muted mt-1 leading-relaxed">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 gsap-stagger">
          {NEARBY_STOPS.map((stop) => (
            <div key={stop.name} className="gsap-card rounded-xl overflow-hidden glass-card flex flex-col">
              <img src={stop.image} alt={stop.name} loading="lazy" className="w-full h-40 object-cover" />
              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-xl font-bold text-temple-text">{stop.name}</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-temple-gold shrink-0">
                    <MapPin className="w-3.5 h-3.5" /> {stop.distance}
                  </span>
                </div>
                <p className="text-sm text-temple-muted">{stop.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== #dos-donts PILGRIM GUIDELINES ==================== */}
      <section id="dos-donts" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Tradition &amp; Dress Code</p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">{t.sectionGuideTitle}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl p-6 sm:p-8 glass-panel border-success/35 space-y-4">
            <h3 className="font-headline text-2xl font-bold text-success flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6" /> Do&apos;s — Welcome Practices
            </h3>
            <ul className="space-y-3">
              {DOS_LIST.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-temple-text/90 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl p-6 sm:p-8 glass-panel border-temple-crimson-soft/40 space-y-4">
            <h3 className="font-headline text-2xl font-bold text-temple-crimson-soft flex items-center gap-2">
              <XCircle className="w-6 h-6" /> Don&apos;ts — Kindly Avoid
            </h3>
            <ul className="space-y-3">
              {DONTS_LIST.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-temple-text/90 leading-relaxed">
                  <XCircle className="w-4 h-4 text-temple-crimson-soft shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== DEVOTEE REGISTRATION CALLOUT ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        <div className="rounded-2xl p-6 sm:p-10 glass-panel border gold-ceremonial-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Devotee Portal</p>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text">
              Register Your Family for Effortless Darshan
            </h2>
            <p className="text-sm text-temple-muted">
              Save Gotram, Janma Nakshatram, ID preferences, and family members once to generate Darshan passes, Seva sankalpams, and e-Hundi receipts in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright transition-colors"
            >
              <UserPlus className="w-4 h-4" /> Create Account
            </Link>
            <Link
              to="/account"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg glass-card border-temple-gold/45 text-temple-gold font-semibold text-sm"
            >
              <span>Devotee Login</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <ModalDialog
        open={!!activePhoto}
        onClose={() => setActivePhoto(null)}
        title={activePhoto?.title || ''}
        subtitle={activePhoto?.category}
        wide
      >
        {activePhoto && (
          <div className="space-y-4">
            <img src={activePhoto.src} alt={activePhoto.title} className="w-full max-h-[65vh] object-contain rounded-lg bg-temple-inverse" />
            <p className="text-sm text-temple-muted leading-relaxed">{activePhoto.caption}</p>
          </div>
        )}
      </ModalDialog>
    </div>
  );
};
