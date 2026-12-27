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
} from 'lucide-react';
import { HeroAuraCanvas } from '../components/HeroAuraCanvas';
import { SacredQuest3D } from '../components/SacredQuest3D';
import { ModalDialog } from '../components/ModalDialog';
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

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { t } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [heroPaused, setHeroPaused] = useState(false);
  const [timingFilter, setTimingFilter] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [festFilter, setFestFilter] = useState<'All' | 'Major' | 'Monthly' | 'Seasonal'>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [activeFormIdx, setActiveFormIdx] = useState(4); // Default Lakshmi Narasimha
  const live = getTempleLiveStatus();

  const filteredTimings =
    timingFilter === 'all' ? DAILY_TIMINGS : DAILY_TIMINGS.filter((item) => item.period === timingFilter);
  const filteredFestivals =
    festFilter === 'All' ? FESTIVALS : FESTIVALS.filter((f) => f.category === festFilter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll progress ribbon
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        });
      }

      // Hero Entrance Timeline (keep all CTAs/metrics 100% legible even under fast StrictMode mount)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } });
      heroTl
        .fromTo('.hero-badge', { y: 14 }, { y: 0, duration: 0.5 })
        .fromTo('.hero-title', { y: 20 }, { y: 0, duration: 0.65 }, '-=0.35')
        .fromTo('.hero-sub', { y: 14 }, { y: 0, duration: 0.5 }, '-=0.45')
        .fromTo('.hero-actions > *', { y: 12 }, { y: 0, stagger: 0.06, duration: 0.45 }, '-=0.35')
        .fromTo('.hero-metrics > *', { y: 16 }, { y: 0, stagger: 0.05, duration: 0.45 }, '-=0.3');

      // Hero background parallax scrub
      gsap.to('.hero-bg-img', {
        yPercent: 16,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Subtle scroll lift for sections without hiding content behind opacity: 0
      gsap.utils.toArray<HTMLElement>('.gsap-section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 26 },
          {
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sec,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      // Stagger lift for card grids (always legible, smooth GPU translate)
      gsap.utils.toArray<HTMLElement>('.gsap-stagger').forEach((grid) => {
        const cards = grid.querySelectorAll('.gsap-card');
        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 22 },
            {
              y: 0,
              duration: 0.55,
              stagger: 0.05,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: grid,
                start: 'top 94%',
                once: true,
              },
            }
          );
        }
      });

      // Parallax gallery accent banner
      gsap.to('.banner-parallax-img', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.banner-parallax',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Distance counter animation
      gsap.utils.toArray<HTMLElement>('.distance-counter').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}`;
          },
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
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

      {/* ==================== HERO SECTION (Three.js + GSAP Parallax) ==================== */}
      <section className="hero-section relative min-h-[86vh] flex items-center overflow-hidden bg-temple-inverse">
        <img
          src={TEMPLE_IMAGES.heroDusk}
          alt="Sri Lakshmi Narasimha Swamy Temple, Yadadri illuminated in gold at dusk"
          className="hero-bg-img absolute inset-0 w-full h-full object-cover object-center scale-105"
          fetchPriority="high"
        />
        {/* Royal indigo atmospheric scrim preserving gold glow */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(105deg, rgba(4,10,26,0.92) 0%, rgba(8,22,54,0.72) 52%, rgba(8,22,54,0.42) 100%), linear-gradient(0deg, #081636 0%, transparent 28%)',
          }}
        />

        {/* Ambient Three.js Sudarshana Halo & Floating Diya Sparks */}
        <HeroAuraCanvas paused={heroPaused} />

        {/* Pause ambient motion toggle (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={() => setHeroPaused((p) => !p)}
          className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-temple-inverse/75 backdrop-blur border border-temple-gold/35 text-xs text-temple-muted hover:text-temple-gold cursor-pointer"
        >
          {heroPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          <span>{heroPaused ? 'Play Aura' : 'Pause Aura'}</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-3xl space-y-6">
            <div className="hero-badge flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-temple-inverse/80 border border-temple-gold/45 text-xs font-semibold text-temple-gold-bright uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {t.heroEyebrow}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-temple-low/90 border border-temple-outline-dim text-xs font-mono">
                <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-success pulse-dot' : 'bg-warning'}`} />
                <span>{live.isOpen ? live.label : t.sanctumResting}</span>
              </span>
            </div>

            <h1 className="hero-title font-display text-4xl sm:text-5xl lg:text-[58px] leading-[1.1] font-bold gold-sheen-text text-temple-text">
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-temple-gold/55 bg-temple-inverse/60 backdrop-blur text-temple-gold-bright font-semibold text-sm sm:text-base hover:bg-temple-gold/15 transition-colors cursor-pointer"
              >
                <span>{t.heroSecondary}</span>
              </button>
              <Link
                to="/ehundi"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md bg-temple-crimson/90 text-white font-semibold text-sm hover:bg-temple-crimson transition-colors"
              >
                <Heart className="w-4 h-4" />
                <span>{t.ctaEHundi}</span>
              </Link>
            </div>
          </div>

          {/* Floating Hero Quick-Metrics Strip */}
          <div className="hero-metrics grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-14">
            <div className="rounded-xl p-4 surface-glass border gold-ceremonial-border">
              <p className="text-[11px] uppercase tracking-widest text-temple-muted">Live IST Clock</p>
              <p className="font-mono text-xl font-bold text-temple-gold-bright mt-1 tabular-nums">{live.istTime}</p>
              <p className="text-xs text-temple-muted mt-0.5 truncate">{live.detail}</p>
            </div>
            <div className="rounded-xl p-4 surface-glass border gold-ceremonial-border">
              <p className="text-[11px] uppercase tracking-widest text-temple-muted">Sarva Darshan Wait</p>
              <p className="font-mono text-xl font-bold text-success mt-1">{live.queueWait}</p>
              <p className="text-xs text-temple-muted mt-0.5">Seeghra ₹150 cuts wait 50%</p>
            </div>
            <div className="rounded-xl p-4 surface-glass border gold-ceremonial-border">
              <p className="text-[11px] uppercase tracking-widest text-temple-muted">Temple Complex</p>
              <p className="font-mono text-xl font-bold text-temple-text mt-1">7 Gopurams</p>
              <p className="text-xs text-temple-muted mt-0.5">100% Krishna Sila granite</p>
            </div>
            <div className="rounded-xl p-4 surface-glass border gold-ceremonial-border">
              <p className="text-[11px] uppercase tracking-widest text-temple-muted">Hilltop & Foothill</p>
              <p className="font-mono text-xl font-bold text-temple-text mt-1">481 Rooms</p>
              <p className="text-xs text-temple-muted mt-0.5">294 Uphill • 187 Downhill</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== QUICK SERVICES BAR ==================== */}
      <section className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 gsap-stagger">
          {[
            { label: 'Darshan Booking', desc: 'Sarva • Seeghra • VIP', to: '/darshan', icon: Calendar, color: 'text-temple-gold' },
            { label: 'Arjitha Sevas', desc: 'Abhishekam • Homam', to: '/sevas', icon: Sparkles, color: 'text-warning' },
            { label: 'Accommodation', desc: 'Uphill & Downhill stays', to: '/accommodation', icon: Building2, color: 'text-temple-blue' },
            { label: 'e-Hundi', desc: 'Annadanam & offerings', to: '/ehundi', icon: Heart, color: 'text-temple-crimson-soft' },
            { label: 'Tenders & Notices', desc: 'Auctions & advisories', to: '/tenders', icon: ScrollText, color: 'text-success' },
          ].map((svc) => (
            <Link
              key={svc.label}
              to={svc.to}
              className="gsap-card group rounded-xl p-4 bg-temple-low/95 border border-temple-outline-dim hover:border-temple-gold/65 hover:-translate-y-1 transition-all duration-200 flex flex-col gap-2"
            >
              <span className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-temple-container ${svc.color}`}>
                <svc.icon className="w-5 h-5" />
              </span>
              <span className="font-semibold text-sm text-temple-text group-hover:text-temple-gold-bright transition-colors">
                {svc.label}
              </span>
              <span className="text-xs text-temple-muted">{svc.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ==================== PANCHA NARASIMHA KSHETRAM ==================== */}
      <section className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-10">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Pancha Narasimha Kshetram</p>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text gold-sheen-text">
            {t.sectionPanchaTitle}
          </h2>
          <p className="text-sm sm:text-base text-temple-muted">{t.sectionPanchaSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-2.5">
            {SACRED_FORMS.map((form, idx) => (
              <button
                key={form.id}
                type="button"
                onClick={() => setActiveFormIdx(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                  activeFormIdx === idx
                    ? 'bg-temple-low border-temple-gold/70 shadow-lg shadow-temple-gold/10'
                    : 'bg-temple-lowest/70 border-temple-outline-dim hover:border-temple-outline'
                }`}
              >
                <div>
                  <p className="font-headline text-xl font-bold text-temple-text">{form.name}</p>
                  <p className="text-xs text-temple-muted mt-0.5">{form.epithet}</p>
                </div>
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: form.accent, boxShadow: `0 0 12px ${form.accent}` }}
                />
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border gold-ceremonial-border surface-glass">
            <div className="relative h-64 sm:h-72 overflow-hidden">
              <img
                src={TEMPLE_IMAGES.narasimhaIdol}
                alt="Sri Lakshmi Narasimha Swamy sanctum idol"
                className="w-full h-full object-cover object-[50%_28%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-lowest via-temple-lowest/40 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs font-mono tracking-widest text-temple-gold-bright">{SACRED_FORMS[activeFormIdx].sanskrit}</p>
                <h3 className="font-headline text-3xl sm:text-4xl font-bold text-temple-text">
                  {SACRED_FORMS[activeFormIdx].name}
                </h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-temple-muted leading-relaxed">{SACRED_FORMS[activeFormIdx].description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-temple-outline-dim text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-temple-gold">Spiritual Aspect</p>
                  <p className="font-semibold text-temple-text mt-0.5">{SACRED_FORMS[activeFormIdx].aspect}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-temple-gold">Devotee Blessings</p>
                  <p className="font-semibold text-temple-text mt-0.5">{SACRED_FORMS[activeFormIdx].blessings}</p>
                </div>
              </div>
              <Link
                to="/history"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-temple-gold hover:text-temple-gold-bright pt-1"
              >
                <span>Read the complete Yadarishi legend & history</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="temple-divider max-w-6xl mx-auto my-12" />

      {/* ==================== #timings DAILY RITUAL TIMELINE ==================== */}
      <section id="timings" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Agama Schedule • Daily</p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text">
              {t.sectionTimingsTitle}
            </h2>
            <p className="text-sm sm:text-base text-temple-muted">{t.sectionTimingsSub}</p>
          </div>
          <div className="inline-flex p-1 rounded-lg bg-temple-lowest border border-temple-outline-dim self-start">
            {(['all', 'morning', 'afternoon', 'evening'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setTimingFilter(p)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  timingFilter === p ? 'bg-temple-gold text-temple-on-gold' : 'text-temple-muted hover:text-temple-text'
                }`}
              >
                {p}
              </button>
            ))}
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
          src={TEMPLE_IMAGES.colonnade}
          alt="Krishna Sila carved colonnade pillars inside Yadadri temple"
          className="banner-parallax-img absolute inset-0 w-full h-[135%] object-cover object-center -top-[10%]"
        />
        <div className="absolute inset-0 bg-temple-inverse/70 backdrop-blur-[1px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.26em] text-temple-gold">Krishna Sila Craftsmanship</p>
          <blockquote className="font-headline italic text-2xl sm:text-4xl font-semibold text-temple-text gold-sheen-text leading-snug">
            “Carved in enduring black granite without steel, consecrated with ancient Agama devotion to stand for a thousand years.”
          </blockquote>
          <Link
            to="/history"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-temple-gold/55 text-temple-gold-bright text-sm font-semibold hover:bg-temple-gold/15 transition-colors"
          >
            <span>Explore Reconstruction Timeline</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ==================== #heritage DIVINE IDOL DARSHAN ==================== */}
      <section id="heritage" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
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

      {/* ==================== AUTHENTIC YADADRI PHOTO GALLERY ==================== */}
      <section className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Yadadri Visual Archive</p>
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-temple-text mt-1">
              {t.sectionGalleryTitle}
            </h2>
          </div>
          <p className="text-xs text-temple-muted">Click any photograph to view full resolution</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 gsap-stagger">
          {GALLERY_PHOTOS.slice(0, 8).map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className={`gsap-card group relative rounded-xl overflow-hidden border border-temple-outline-dim hover:border-temple-gold/70 text-left cursor-pointer ${
                idx === 0 || idx === 5 ? 'sm:col-span-2 h-64 sm:h-72' : 'h-64 sm:h-72'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-inverse/90 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-temple-inverse/75 border border-temple-gold/30 flex items-center justify-center text-temple-gold opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-temple-gold-bright">{photo.category}</span>
                <p className="font-headline text-xl font-bold text-temple-text leading-snug">{photo.title}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== #festivals ANNUAL CALENDAR ==================== */}
      <section id="festivals" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Utsavam Calendar</p>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger">
          {filteredFestivals.map((fest) => (
            <article
              key={fest.id}
              className="gsap-card rounded-xl overflow-hidden border border-temple-outline-dim bg-temple-low/70 hover:border-temple-gold/60 transition-all flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={fest.image} alt={fest.name} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-temple-low via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-temple-inverse/85 border border-temple-gold/40 text-[11px] font-semibold text-temple-gold-bright">
                  {fest.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2">
                <p className="font-mono text-xs text-temple-gold">{fest.month} • {fest.duration}</p>
                <h3 className="font-headline text-2xl font-bold text-temple-text">{fest.name}</h3>
                <p className="text-xs font-semibold text-temple-crimson-soft">{fest.highlight}</p>
                <p className="text-sm text-temple-muted leading-relaxed flex-1">{fest.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="temple-divider max-w-6xl mx-auto my-12" />

      {/* ==================== #pilgrimage HOW TO REACH ==================== */}
      <section id="pilgrimage" className="gsap-section max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
        <div className="mb-10 space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Pilgrim Transit & Circuit</p>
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
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">Tradition & Dress Code</p>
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
