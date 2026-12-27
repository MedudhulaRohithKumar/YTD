import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Award, CheckCircle2, Flame, Sparkles, Flower2 } from 'lucide-react';
import { TEMPLE_IMAGES } from '../data/templeData';
import { useApp } from '../context/AppContext';

interface DarshanStop {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  fact: string;
  question: string;
  options: string[];
  answer: number;
}

const DARSHAN_STOPS: DarshanStop[] = [
  {
    id: 'idol',
    title: 'Sri Lakshmi Narasimha Swamy',
    subtitle: 'Presiding Sanctum Darshan',
    image: TEMPLE_IMAGES.narasimhaIdol,
    alt: 'Sacred black granite idol of Lord Sri Lakshmi Narasimha Swamy with Goddess Lakshmi inside a glowing golden Prabhavali arch',
    fact: 'Inside the sacred Krishna Sila garbhagriha, Lord Sri Lakshmi Narasimha Swamy bestows protection, harmony, and prosperity, holding the Sudarshana Chakra and Panchajanya Shankha while embracing Goddess Lakshmi.',
    question: 'How many divine forms of Lord Narasimha are worshipped in the sanctum?',
    options: ['Three', 'Five (Pancha Narasimha)', 'Seven'],
    answer: 1,
  },
  {
    id: 'gopuram',
    title: 'Maharaja Gopuram',
    subtitle: 'Seven-Tiered Krishna Sila Gateway',
    image: TEMPLE_IMAGES.sanctumGopuramDusk,
    alt: 'Illuminated black granite Maharaja Gopuram with golden sanctuary doors at twilight',
    fact: 'Towering above the entrance plaza, the complex showcases seven hand-carved black granite (Krishna Sila) gopurams joined using traditional lime mortar and crowned with gleaming gold-plated kalasams.',
    question: 'Which stone was exclusively sculpted for the rebuilt Yadadri temple?',
    options: ['White Marble', 'Krishna Sila (Black Granite)', 'Red Sandstone'],
    answer: 1,
  },
  {
    id: 'dhwaja',
    title: 'Dhwaja Stambham & Vimana',
    subtitle: 'Sacred Golden Axis',
    image: TEMPLE_IMAGES.sanctumDhwajaDusk,
    alt: 'Gold-plated Dhwaja Stambham aligned with the glowing golden Swarna Vimana tower at dusk',
    fact: 'The gleaming gold-plated flagstaff aligns spiritually with the inner sanctum and gold-clad Swarna Vimana tower, welcoming devotees past carved guardian pillars.',
    question: 'Who blessed Sage Yadarishi during his penance on Yadagirigutta?',
    options: ['Lord Anjaneya (Hanuman)', 'Sage Valmiki', 'Lord Indra'],
    answer: 0,
  },
  {
    id: 'prakaram',
    title: 'Krishna Sila Prakaram',
    subtitle: 'Sculpted Colonnade Walk',
    image: TEMPLE_IMAGES.colonnade,
    alt: 'Carved black granite colonnade pillars along the Yadadri temple prakaram corridor',
    fact: 'Wide circumambulation corridors lined with intricately carved monolithic pillars and ceremonial lamp arches accommodate thousands of pilgrims across serene morning and twilight darshans.',
    question: 'During which hour do sanctum doors close daily for Dwarabandhanam?',
    options: ['12:00 PM – 01:00 PM', '03:00 PM – 04:00 PM', '06:00 PM – 07:00 PM'],
    answer: 1,
  },
];

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  color: string;
  alpha: number;
  kind: 'petal' | 'spark';
}

export const SacredQuest3D: React.FC = () => {
  const { showToast } = useApp();
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [aartiWarm, setAartiWarm] = useState(true);
  const [completed, setCompleted] = useState<string[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeStop = DARSHAN_STOPS[activeIndex];

  // Smooth GSAP image cross-fade & subtle zoom when switching stops
  useEffect(() => {
    if (!imgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      imgRef.current,
      { scale: 1.07, opacity: 0.4 },
      { scale: 1, opacity: 1, duration: 0.85, ease: 'power3.out', clearProps: 'opacity' }
    );
  }, [activeIndex]);

  // Subtle floating temple lamp sparks & interactive Pushpanjali petal shower
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize = () => {
      canvas.width = stage.clientWidth || 720;
      canvas.height = stage.clientHeight || 500;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    // Seed gentle ambient golden sparks
    const seedSparks = () => {
      const list: Petal[] = [];
      for (let i = 0; i < 28; i++) {
        list.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.22 + Math.random() * 0.45),
          rot: 0,
          vrot: 0,
          size: 1.8 + Math.random() * 3.2,
          color: Math.random() < 0.7 ? '#f3ce68' : '#ffb380',
          alpha: 0.25 + Math.random() * 0.5,
          kind: 'spark',
        });
      }
      petalsRef.current = list;
    };
    seedSparks();

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!prefersReduced) {
        const next: Petal[] = [];
        for (const p of petalsRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;

          if (p.kind === 'spark') {
            if (p.y < -10) {
              p.y = canvas.height + 10;
              p.x = Math.random() * canvas.width;
            }
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.4);
            g.addColorStop(0, `rgba(255, 240, 185, ${p.alpha})`);
            g.addColorStop(1, 'rgba(229, 184, 75, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
            ctx.fill();
            next.push(p);
          } else {
            p.vx += Math.sin(p.y * 0.02) * 0.018;
            if (p.y < canvas.height + 24) {
              ctx.save();
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.globalAlpha = p.alpha;
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size * 1.35, p.size * 0.65, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
              next.push(p);
            }
          }
        }
        petalsRef.current = next;
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const offerPushpanjali = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const colors = ['#f3ce68', '#e5b84b', '#ff6b72', '#fff7e6', '#fb923c', '#f472b6'];
    const burst: Petal[] = [];
    for (let i = 0; i < 65; i++) {
      burst.push({
        x: Math.random() * canvas.width,
        y: -15 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 1.1,
        vy: 1.5 + Math.random() * 2.1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.09,
        size: 4.5 + Math.random() * 4.5,
        color: colors[i % colors.length],
        alpha: 0.92,
        kind: 'petal',
      });
    }
    petalsRef.current = [...petalsRef.current, ...burst];
    showToast('Om Namo Narasimhaya — Pushpanjali offered at the lotus feet.');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 4.5, ry: nx * 5.5 });
  };

  const handleSelectStop = (idx: number) => {
    setActiveIndex(idx);
    setSelectedOpt(null);
    setFeedback(null);
  };

  const handleAnswer = (optIdx: number) => {
    setSelectedOpt(optIdx);
    if (optIdx === activeStop.answer) {
      setFeedback('correct');
      if (!completed.includes(activeStop.id)) {
        setCompleted((prev) => [...prev, activeStop.id]);
      }
    } else {
      setFeedback('wrong');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Sacred Sanctum Idol Viewport (Photorealistic + Subtle 3D Tilt + Pushpanjali & Aarti FX) */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="lg:col-span-8 relative rounded-2xl overflow-hidden border-2 gold-ceremonial-border bg-temple-inverse min-h-[420px] sm:min-h-[520px] shadow-2xl shadow-black/70"
        style={{ perspective: '1200px' }}
      >
        <div
          className="relative w-full h-[420px] sm:h-[520px] lg:h-[560px] transition-transform duration-300 ease-out will-change-transform"
          style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.02)` }}
        >
          <img
            ref={imgRef}
            key={activeStop.id}
            src={activeStop.image}
            alt={activeStop.alt}
            className="w-full h-full object-cover object-center"
          />

          {/* Warm flickering deepam glow aura */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-700"
            style={{
              opacity: aartiWarm ? 1 : 0.25,
              background:
                'radial-gradient(circle at 50% 42%, rgba(243,206,104,0.16) 0%, rgba(200,30,43,0.06) 45%, rgba(4,10,26,0.45) 100%)',
            }}
          />

          {/* Top & bottom subtle vignette so gold controls stay crystal crisp */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,10,26,0.55) 0%, transparent 22%, transparent 72%, rgba(4,10,26,0.86) 100%)',
            }}
          />
        </div>

        {/* Floating golden deepam embers & Pushpanjali floral petals canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" aria-hidden="true" />

        {/* Top Action Controls */}
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-temple-inverse/80 backdrop-blur border border-temple-gold/45 text-xs font-mono text-temple-gold-bright">
            <Sparkles className="w-3.5 h-3.5" />
            {activeStop.subtitle}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={offerPushpanjali}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-temple-gold text-temple-on-gold font-bold text-xs shadow-lg shadow-temple-gold/25 hover:bg-temple-gold-bright transition-colors cursor-pointer"
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span>Offer Pushpanjali</span>
            </button>
            <button
              type="button"
              onClick={() => setAartiWarm((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur border text-xs font-semibold transition-colors cursor-pointer ${
                aartiWarm
                  ? 'bg-temple-crimson/80 border-temple-gold/60 text-temple-gold-bright'
                  : 'bg-temple-inverse/80 border-temple-outline-dim text-temple-muted'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{aartiWarm ? 'Aarti Glow: On' : 'Aarti Glow: Off'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Stop Switcher Pills */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-2">
          {DARSHAN_STOPS.map((stop, idx) => {
            const done = completed.includes(stop.id);
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleSelectStop(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold backdrop-blur-md transition-all cursor-pointer border ${
                  activeIndex === idx
                    ? 'bg-temple-gold text-temple-on-gold border-temple-gold shadow-lg shadow-temple-gold/25'
                    : 'bg-temple-inverse/80 text-temple-text border-temple-gold/25 hover:border-temple-gold/70'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />}
                <span>
                  {idx + 1}. {stop.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Heritage Lore & Interactive Challenge Panel */}
      <div className="lg:col-span-4 rounded-2xl border gold-ceremonial-border surface-glass p-6 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-temple-gold">
              Darshan {activeIndex + 1} of {DARSHAN_STOPS.length}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-success">
              <Award className="w-3.5 h-3.5" />
              {completed.length}/{DARSHAN_STOPS.length} Unlocked
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-temple-container overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-temple-gold to-temple-crimson-soft transition-all duration-500"
              style={{ width: `${(completed.length / DARSHAN_STOPS.length) * 100}%` }}
            />
          </div>

          <div>
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-temple-gold-bright leading-tight">
              {activeStop.title}
            </h3>
            <p className="text-xs uppercase tracking-widest text-temple-crimson-soft font-semibold mt-1">
              {activeStop.subtitle}
            </p>
          </div>

          <p className="text-sm text-temple-muted leading-relaxed">{activeStop.fact}</p>

          <div className="pt-3 border-t border-temple-outline-dim space-y-2.5">
            <p className="text-xs font-semibold text-temple-gold uppercase tracking-wider">Sacred Heritage Check</p>
            <p className="text-sm font-medium text-temple-text">{activeStop.question}</p>
            <div className="space-y-2">
              {activeStop.options.map((opt, idx) => {
                const chosen = selectedOpt === idx;
                const isAnswer = idx === activeStop.answer;
                let style = 'border-temple-outline-dim bg-temple-low/60 hover:border-temple-gold/60 text-temple-text';
                if (feedback && chosen && isAnswer) {
                  style = 'border-success bg-success/15 text-success';
                } else if (feedback && chosen && !isAnswer) {
                  style = 'border-temple-crimson-soft bg-temple-crimson/20 text-temple-crimson-soft';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {feedback === 'correct' && (
              <p className="text-xs text-success font-medium">Correct! Darshan stop unlocked.</p>
            )}
            {feedback === 'wrong' && (
              <p className="text-xs text-temple-crimson-soft font-medium">Not quite — review the clue above and try again.</p>
            )}
          </div>
        </div>

        {completed.length === DARSHAN_STOPS.length ? (
          <div className="p-3.5 rounded-lg bg-temple-gold/15 border border-temple-gold/50 text-center">
            <p className="font-headline text-lg font-bold text-temple-gold-bright">Yadadri Heritage Scholar!</p>
            <p className="text-xs text-temple-muted">All 4 sacred stops completed. Om Namo Narasimhaya.</p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => handleSelectStop((activeIndex + 1) % DARSHAN_STOPS.length)}
            className="w-full py-2.5 rounded-lg bg-temple-gold text-temple-on-gold font-semibold text-sm hover:bg-temple-gold-bright transition-colors cursor-pointer"
          >
            Next Sacred Darshan →
          </button>
        )}
      </div>
    </div>
  );
};
