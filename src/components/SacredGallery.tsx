import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GalleryPhoto } from '../data/templeData';

interface SacredGalleryProps {
  photos: GalleryPhoto[];
  onExpand: (photo: GalleryPhoto) => void;
  title: string;
}

/**
 * Non-grid Editorial Spotlight Gallery:
 * Displays ONE complete, uncropped photograph at a time (`object-contain`)
 * with smooth touch-swipe, Prev/Next buttons, keyboard navigation,
 * live `01 / 10` counter, and a single compact filmstrip thumbnail rail.
 */
export const SacredGallery: React.FC<SacredGalleryProps> = ({ photos, onExpand, title }) => {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const count = photos.length;
  const active = photos[index] || photos[0];

  const goPrev = () => setIndex((i) => (i - 1 + count) % count);
  const goNext = () => setIndex((i) => (i + 1) % count);

  // Keep active thumbnail gently visible inside the horizontal filmstrip
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const btn = strip.children[index] as HTMLElement | undefined;
    if (btn) {
      const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [index]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 42) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goPrev();
    else if (e.key === 'ArrowRight') goNext();
  };

  return (
    <section
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-6"
      aria-label={title}
      onKeyDown={handleKeyDown}
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-temple-gold">
            Yadadri Visual Archive • Complete View
          </p>
          <h2 className="font-headline text-[21px] sm:text-[28px] font-bold text-temple-text mt-1">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="font-mono text-xs px-3 py-1.5 rounded-full glass-panel text-temple-gold-bright tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-temple-text hover:text-temple-gold cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-temple-text hover:text-temple-gold cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Uncropped Spotlight Stage */}
      <div className="rounded-2xl overflow-hidden glass-panel border gold-ceremonial-border">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[540px] bg-temple-inverse flex items-center justify-center overflow-hidden select-none"
        >
          {/* Ambient softly blurred same-photo fill behind complete uncropped image */}
          <img
            src={active.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-30 pointer-events-none"
          />

          {/* Complete Uncropped Photo */}
          <img
            key={active.id}
            src={active.src}
            alt={active.title}
            decoding="async"
            className="relative z-10 w-full h-full object-contain p-2 sm:p-4"
          />

          {/* Prev / Next floating glass arrows on desktop */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#040a1a]/70 backdrop-blur-md border border-[#e5b84b]/40 text-[#f5f7ff] hover:border-[#e5b84b] items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#040a1a]/70 backdrop-blur-md border border-[#e5b84b]/40 text-[#f5f7ff] hover:border-[#e5b84b] items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Expand Fullscreen Lightbox */}
          <button
            type="button"
            onClick={() => onExpand(active)}
            aria-label={`Inspect ${active.title} full screen`}
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#040a1a]/72 backdrop-blur-md border border-[#e5b84b]/45 text-xs font-semibold text-[#f5d678] hover:bg-[#e5b84b]/25 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Full View</span>
          </button>
        </div>

        {/* Clean Unobstructed Caption Bar Underneath (Never covers the photo!) */}
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-temple-outline-dim/55">
          <div className="space-y-1 max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-temple-gold">
              {active.category} • Swipe or use arrows
            </span>
            <h3 className="font-headline text-lg sm:text-[22px] font-bold text-temple-text leading-tight">
              {active.title}
            </h3>
            <p className="text-sm text-temple-muted leading-relaxed">{active.caption}</p>
          </div>
          <button
            type="button"
            onClick={() => onExpand(active)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg glass-card text-xs font-semibold text-temple-gold shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Open Lightbox</span>
          </button>
        </div>
      </div>

      {/* Single Compact Horizontal Thumbnail Filmstrip (NOT a grid) */}
      <div
        ref={stripRef}
        className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1"
        role="tablist"
        aria-label="Gallery photographs"
      >
        {photos.map((photo, i) => {
          const selected = i === index;
          return (
            <button
              key={photo.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`View photo ${i + 1}: ${photo.title}`}
              onClick={() => setIndex(i)}
              className={`relative shrink-0 w-20 sm:w-24 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                selected
                  ? 'border-temple-gold shadow-md shadow-temple-gold/25 opacity-100 scale-[1.03]'
                  : 'border-temple-outline-dim/60 opacity-60 hover:opacity-95'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
};
