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
    timingFilter === 'all' ? DAILY_TIMINGS.slice(0, 8) : DAILY_TIMINGS.filter((item) => item.period === timingFilter);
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
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
        });
      }

      // Crisp hero entrance (transform-only so text & buttons are always legible)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } });
      heroTl
        .fromTo('.hero-badge', { y: 14 }, { y: 0, duration: 0.5 })
        .fromTo('.hero-title', { y: 20 }, { y: 0, duration: 0.65 }, '-=0.35')
        .fromTo('.hero-sub', { y: 14 }, { y: 0, duration: 0.5 }, '-=0.45')
        .fromTo('.hero-actions > *', { y: 12 }, { y: 0, stagger: 0.06, duration: 0.45 }, '-=0.35');

      // Scrubbed hero Ken Burns parallax
      gsap.to('.hero-bg-img', {
        yPercent: 15,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true },
      });

      // SIGNATURE: Pinned GSAP Horizontal Scrolling Journey on desktop (>=1024px)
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
            start: 'top 68px',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.85,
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

      // Subtle scroll-scrubbed opposing horizontal photo ribbons
      gsap.to('.ribbon-left', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: '.gallery-ribbon-wrap', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });
      gsap.fromTo(
        '.ribbon-right',
        { xPercent: -10 },
        {
          xPercent: 2,
          ease: 'none',
          scrollTrigger: { trigger: '.gallery-ribbon-wrap', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        }
      );

      // Gentle vertical lifts for sections & card grids (never stuck invisible)
      gsap.utils.toArray<HTMLElement>('.gsap-section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 24 },
          {
            y: 0,
            duration: 0.65,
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
            { y: 20 },
            {
              y: 0,
              duration: 0.5,
              stagger: 0.05,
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
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}`;
          },
        });
      });

      // Architectural parallax divider
      gsap.to('.banner-parallax-img', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: '.banner-parallax', start: 'top bottom', end: 'bottom top', scrub: true },
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => {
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

      {/* ==================== HERO SECTION (Clean Dusk Architecture, Zero Clutter) ==================== */}
      <section className="hero-section relative min-h-[84vh] flex items-end sm:items-center overflow-hidden bg-temple-inverse">
        <img
          src={TEMPLE_IMAGES.sanctumGopuramDusk}
          alt="Sri Lakshmi Narasimha Swamy Temple Yadadri Maharaja Gopuram illuminated at twilight"
          className="hero-bg-img absolute inset-0 w-full h-full object-cover object-center scale-102"
          fetchPriority="high"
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-temple-inverse/80 backdrop-blur border border-temple-gold/45 text-xs font-semibold text-temple-gold-bright uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {t.heroEyebrow}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-temple-low/90 border border-temple-outline-dim text-xs font-mono">
                <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
                <span>{live.isOpen ? live.label : t.sanctumResting}</span>
              </span>
            </div>

            <h1 className="hero-title font-display text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] font-bold gold-sheen-text text-temple-text">
              {t.heroTitle}
              <span className="block font-headline italic font-semibold text-2xl sm:text-3xl lg:text-4xl text-temple-gold-bright mt-2 tracking-wide">
                {t.heroSubtitleLine}
              </span>
            </h1>

            <p className="hero-sub text-base sm:text-lg text-temple-muted leading-relaxed max-w-2xl">
              {t.heroSub}
            </p>

            <div className="hero-actions flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/darshan"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-temple-gold text-temple-on-gold font-bold text-sm sm:text-base hover:bg-temple-gold-bright transition-all shadow-xl shadow-temple-gold/25"
              >
                <span>{t.ctaBookDarshan}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('heritage')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-temple-gold/55 bg-temple-inverse/65 backdrop-blur text-temple-gold-bright font-semibold text-sm sm:text-base hover:bg-temple-gold/15 transition-colors cursor-pointer"
              >
                <span>{t.heroSecondary}</span>
              </button>
              <Link
                to="/timings"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-temple-outline-dim bg-temple-low/75 backdrop-blur text-temple-text font-semibold text-sm hover:border-temple-gold hover:text-temple-gold-bright transition-colors"
              >
                <Clock className="w-4 h-4 text-temple-gold" />
                <span>Timings</span>
              </Link>
            </div>
          </div>

          {/* Crisp Bottom Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-14">
            {[
              { k: 'Live IST Time', v: live.istTime, s: live.detail, cls: 'text-temple-gold-bright' },
              { k: 'Sarva Darshan Wait', v: live.queueWait, s: 'Seeghra ₹150 cuts wait 50%', cls: 'text-success' },
              { k: 'Architecture', v: '7 Gopurams', s: '83 ft Maharaja Tower • Zero steel', cls: 'text-temple-text' },
              { k: 'Pilgrim Capacity', v: '481 Rooms', s: '294 Uphill • 187 Downhill', cls: 'text-temple-text' },
            ].map((m) => (
              <div key={m.k} className="rounded-xl p-4 surface-glass border gold-ceremonial-border">
                <p className="text-[11px] uppercase tracking-widest text-temple-muted">{m.k}</p>
                <p className={`font-mono text-xl font-bold mt-1 tabular-nums ${m.cls}`}>{m.v}</p>
                <p className="text-xs text-temple-muted mt-0.5 truncate">{m.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HORIZONTAL ANNOUNCEMENT TICKER ==================== */}
      <div className="bg-temple-inverse border-y border-temple-gold/25 overflow-hidden relative">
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
            className="shrink-0 z-10 bg-temple-inverse border-l border-temple-outline-dim px-3.5 py-2.5 text-temple-gold hover:bg-temple-low cursor-pointer"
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
            { label: 'e-Hundi', desc: 'Annadanam & offerings', to: '/ehundi', icon: Heart, color: 'text-temple-crimson-soft' },
            { label: 'Register', desc: 'Save family & gotram', to: '/register', icon: UserPlus, color: 'text-temple-gold-bright' },
          ].map((svc) => (
            <Link
              key={svc.label}
              to={svc.to}
              className="gsap-card group rounded-xl p-4 bg-temple-low/90 border border-temple-outline-dim hover:border-temple-gold/65 hover:-translate-y-1 transition-all duration-200 flex flex-col gap-2"
            >
              <span className={`inline-flex items-center justify-center w-9 h-9 rounded-lg bg-temple-container ${svc.color}`}>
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

      {/* ==================== PINNED GSAP HORIZONTAL SCROLL JOURNEY ==================== */}
      <section
        id="journey"
        ref={journeyPinRef}
        className="mt-20 py-12 bg-temple-inverse/70 border-y border-temple-gold/25 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-[0.24em] text-temple-gold">
              Scroll to Explore • Yadadri Journey
            </p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
              A Sacred Architectural Voyage
            </h2>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-2">
            <span className="text-xs font-mono text-temple-muted">
              Scroll down to glide through 6 chapters →
            </span>
            <div className="w-48 h-1 rounded-full bg-temple-container overflow-hidden">
              <div
                ref={journeyProgressRef}
                className="h-full bg-gradient-to-r from-temple-gold to-temple-crimson-soft origin-left scale-x-0"
              />
            </div>
          </div>
        </div>

        <div
          ref={journeyTrackRef}
          className="flex gap-6 px-4 sm:px-6 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 no-scrollbar"
        >
          {HORIZONTAL_JOURNEY.map((card) => (
            <article
              key={card.id}
              className="snap-start shrink-0 w-[84vw] sm:w-[430px] lg:w-[460px] rounded-2xl overflow-hidden border gold-ceremonial-border surface-glass flex flex-col group"
            >
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-temple-lowest via-temple-lowest/25 to-transparent" />
                <span className="absolute top-4 left-4 font-mono text-xs font-bold px-2.5 py-1 rounded bg-temple-inverse/85 border border-temple-gold/45 text-temple-gold-bright">
                  {card.step} / 06
                </span>
                <div className="absolute bottom-3 right-4 text-right">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-temple-muted">{card.statLabel}</p>
                  <p className="font-mono text-lg font-bold text-temple-gold-bright">{card.statValue}</p>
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
                  className="inline-flex items-center gap-2 text-sm font-semibold text-temple-gold hover:text-temple-gold-bright pt-2 border-t border-temple-outline-dim"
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

        <StackedDeck baseTop={92} stepOffset={16} gapClass="gap-12 sm:gap-16">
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
                className="rounded-2xl overflow-hidden border gold-ceremonial-border shadow-2xl shadow-black/75 grid grid-cols-1 lg:grid-cols-12"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(14, 34, 82, 0.98) 0%, rgba(5, 14, 36, 0.99) 100%)',
                }}
              >
                <div className="lg:col-span-5 relative h-60 sm:h-72 lg:h-[340px] overflow-hidden">
                  <img
                    src={formImages[idx]}
                    alt={form.name}
                    className={`w-full h-full object-cover ${idx === 4 ? 'object-[50%_24%]' : 'object-center'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-temple-lowest/75 hidden lg:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-temple-lowest via-transparent to-transparent lg:hidden" />
                  <span className="absolute top-4 left-4 font-mono text-xs font-bold px-2.5 py-1 rounded bg-temple-inverse/90 border border-temple-gold/45 text-temple-gold-bright">
                    0{idx + 1} / 05
                  </span>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: form.accent, boxShadow: `0 0 14px ${form.accent}` }}
                      />
                      <span className="text-xs font-mono tracking-widest text-temple-gold-bright">
                        {form.sanskrit}
                      </span>
                    </div>
                    <h3 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-temple-text leading-tight">
                      {form.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-temple-crimson-soft">
                      {form.epithet}
                    </p>
                    <p className="text-sm sm:text-base text-temple-muted leading-relaxed">
                      {form.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-temple-outline-dim text-sm">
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
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Agama Schedule • Daily</p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">{t.sectionTimingsTitle}</h2>
            <p className="text-sm sm:text-base text-temple-muted">{t.sectionTimingsSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 rounded-lg bg-temple-lowest border border-temple-outline-dim">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 gsap-stagger">
          {filteredTimings.map((item) => {
            const isLive = item.id === live.currentId;
            return (
              <div
                key={item.id}
                className={`gsap-card rounded-xl p-5 border transition-all duration-200 flex flex-col gap-3 ${
                  isLive
                    ? 'bg-temple-high/80 border-temple-gold shadow-lg shadow-temple-gold/15'
                    : item.tag === 'Break'
                    ? 'bg-temple-crimson/10 border-temple-crimson-soft/40'
                    : 'bg-temple-low/75 border-temple-outline-dim hover:border-temple-gold/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-temple-inverse/80 text-temple-gold">
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">{item.icon}</span>
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                      isLive
                        ? 'bg-success text-temple-on-gold'
                        : item.tag === 'VIP'
                        ? 'bg-temple-gold/20 text-temple-gold-bright'
                        : item.tag === 'Break'
                        ? 'bg-temple-crimson/30 text-temple-crimson-soft'
                        : 'bg-temple-container text-temple-muted'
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
      <section className="banner-parallax relative my-16 h-[320px] sm:h-[380px] overflow-hidden flex items-center justify-center">
        <img
          src={TEMPLE_IMAGES.sanctumDhwajaDusk}
          alt="Dhwaja Stambham and Swarna Vimana at dusk"
          className="banner-parallax-img absolute inset-0 w-full h-[135%] object-cover object-center -top-[10%]"
        />
        <div className="absolute inset-0 bg-temple-inverse/70" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.26em] text-temple-gold">Krishna Sila Craftsmanship</p>
          <blockquote className="font-headline italic text-2xl sm:text-4xl font-semibold text-temple-text gold-sheen-text leading-snug">
            “Carved in enduring black granite without steel, consecrated with ancient Agama devotion to stand for a thousand years.”
          </blockquote>
          <Link
            to="/history"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md border border-temple-gold/55 text-temple-gold-bright text-sm font-semibold hover:bg-temple-gold/15 transition-colors"
          >
            <span>Explore Full Architecture Deep-Dive</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ==================== DUAL HORIZONTAL GSAP GALLERY RIBBONS ==================== */}
      <section className="gallery-ribbon-wrap py-12 overflow-hidden space-y-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Yadadri Visual Archive</p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text mt-1">
              {t.sectionGalleryTitle}
            </h2>
          </div>
          <p className="text-xs text-temple-muted">Ribbons glide as you scroll • Click any photo to enlarge</p>
        </div>

        <div className="ribbon-left flex gap-4 w-max px-4">
          {GALLERY_PHOTOS.slice(0, 6).map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative w-[290px] sm:w-[360px] h-52 sm:h-60 rounded-xl overflow-hidden border border-temple-outline-dim hover:border-temple-gold/70 shrink-0 text-left cursor-pointer"
            >
              <img src={photo.src} alt={photo.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse/90 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-temple-inverse/75 border border-temple-gold/30 flex items-center justify-center text-temple-gold opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-temple-gold-bright">{photo.category}</span>
                <p className="font-headline text-lg font-bold text-temple-text">{photo.title}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="ribbon-right flex gap-4 w-max px-4">
          {[...GALLERY_PHOTOS.slice(4), ...GALLERY_PHOTOS.slice(0, 2)].map((photo, idx) => (
            <button
              key={`${photo.id}-${idx}`}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative w-[290px] sm:w-[360px] h-52 sm:h-60 rounded-xl overflow-hidden border border-temple-outline-dim hover:border-temple-gold/70 shrink-0 text-left cursor-pointer"
            >
              <img src={photo.src} alt={photo.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-temple-gold-bright">{photo.category}</span>
                <p className="font-headline text-lg font-bold text-temple-text">{photo.title}</p>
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
          <div className="inline-flex p-1 rounded-lg bg-temple-lowest border border-temple-outline-dim self-start">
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

        <StackedDeck key={festFilter} baseTop={96} stepOffset={14} gapClass="gap-10 sm:gap-12">
          {filteredFestivals.map((fest, i) => (
            <article
              key={fest.id}
              className="rounded-2xl overflow-hidden border gold-ceremonial-border shadow-2xl shadow-black/75 grid grid-cols-1 md:grid-cols-12"
              style={{
                background:
                  'linear-gradient(135deg, rgba(19, 43, 99, 0.98) 0%, rgba(5, 14, 36, 0.99) 100%)',
              }}
            >
              <div className="md:col-span-5 relative h-52 md:h-[260px] overflow-hidden">
                <img src={fest.image} alt={fest.name} loading="lazy" className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-temple-inverse/90 border border-temple-gold/45 text-[11px] font-semibold text-temple-gold-bright">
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
            <div key={r.mode} className="gsap-card rounded-xl p-5 border border-temple-outline-dim bg-temple-low/75 space-y-3">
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
            <div key={stop.name} className="gsap-card rounded-xl overflow-hidden border border-temple-outline-dim bg-temple-lowest flex flex-col">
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
          <div className="rounded-xl p-6 sm:p-8 border border-success/40 bg-success/5 space-y-4">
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

          <div className="rounded-xl p-6 sm:p-8 border border-temple-crimson-soft/45 bg-temple-crimson/10 space-y-4">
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
        <div className="rounded-2xl p-6 sm:p-10 border gold-ceremonial-border surface-glass flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-temple-gold text-temple-on-gold font-bold text-sm hover:bg-temple-gold-bright"
            >
              <UserPlus className="w-4 h-4" /> Create Account
            </Link>
            <Link
              to="/account"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-temple-gold/50 text-temple-gold font-semibold text-sm hover:bg-temple-gold/10"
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
