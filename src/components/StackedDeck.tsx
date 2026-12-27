import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export interface StackedDeckProps {
  children: React.ReactNode[];
  /** Base sticky top offset in px on desktop (below sticky header). Default: 92 */
  baseTop?: number;
  /** Base sticky top offset in px on mobile (<768px). Default: 74 */
  mobileBaseTop?: number;
  /** Vertical stagger per stacked card in px. Default: 8 */
  stepOffset?: number;
  /** Gap between cards in normal flow (controls scroll travel). Default: 'gap-6 md:gap-10' */
  gapClass?: string;
  className?: string;
}

/**
 * GPU-friendly GSAP ScrollTrigger + responsive sticky stacked-card scroller.
 * Works smoothly across both desktop and mobile:
 * - Applies sticky top stacking dynamically whenever a card fits in the viewport
 *   (so cards genuinely stack while scrolling on mobile without ever clipping).
 * - Uses pure transform/opacity scrubbing with will-change compositing for silky 60fps.
 * - Automatically falls back to clean scroll-reveal lift on unusually tall cards
 *   and respects prefers-reduced-motion.
 */
export const StackedDeck: React.FC<StackedDeckProps> = ({
  children,
  baseTop = 92,
  mobileBaseTop = 74,
  stepOffset = 8,
  gapClass = 'gap-6 md:gap-10',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const getStickyTop = (index: number, isMobile: boolean) => {
      const base = isMobile ? mobileBaseTop : baseTop;
      const step = isMobile ? Math.min(stepOffset, 6) : stepOffset;
      const cap = isMobile ? 3 : 4;
      return base + Math.min(index, cap) * step;
    };

    const applyStickyGuards = () => {
      const isMobile = window.innerWidth < 768;
      const vh = window.innerHeight;
      const cards = gsap.utils.toArray<HTMLElement>('.stacked-deck-item', el);

      cards.forEach((card, i) => {
        const topPx = getStickyTop(i, isMobile);
        const fitsViewport = card.offsetHeight < vh - topPx - 12;
        card.style.position = fitsViewport ? 'sticky' : 'relative';
        card.style.top = fitsViewport ? `${topPx}px` : '';
      });
    };

    applyStickyGuards();

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const cards = gsap.utils.toArray<HTMLElement>('.stacked-deck-item', el);

      cards.forEach((card, index) => {
        const inner = card.querySelector<HTMLElement>('.stacked-deck-inner');
        const nextCard = cards[index + 1];
        if (!inner) return;

        // Tactile entrance as each card scrolls into view (on outer enter wrapper, zero conflict)
        if (index > 0) {
          const enter = card.querySelector<HTMLElement>('.stacked-deck-enter');
          if (enter) {
            gsap.fromTo(
              enter,
              { y: isMobile ? 26 : 18 },
              {
                y: 0,
                duration: 0.48,
                ease: 'power2.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 95%',
                  once: true,
                },
              }
            );
          }
        }

        // Scroll-scrubbed stacking depth as the next card rises over this card
        // Uses scale + fanned top lift + dedicated shade overlay (keeps card 100% opaque — zero bleed-through!)
        if (nextCard) {
          const shade = card.querySelector<HTMLElement>('.stacked-deck-shade');
          const endFn = () => {
            const topPx = getStickyTop(index + 1, window.innerWidth < 768);
            return `top ${Math.min(280, topPx + 24)}px`;
          };

          gsap.fromTo(
            inner,
            { scale: 1, y: 0 },
            {
              scale: () => (window.innerWidth < 768 ? 0.92 : 0.95),
              y: -6,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 88%',
                end: endFn,
                scrub: 0.22,
                invalidateOnRefresh: true,
              },
            }
          );

          if (shade) {
            gsap.fromTo(
              shade,
              { opacity: 0 },
              {
                opacity: () => (document.documentElement.dataset.theme === 'light' ? 0.14 : 0.28),
                ease: 'none',
                immediateRender: false,
                scrollTrigger: {
                  trigger: nextCard,
                  start: 'top 88%',
                  end: endFn,
                  scrub: 0.22,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }
      });
    }, containerRef);

    const onResize = () => {
      applyStickyGuards();
    };
    window.addEventListener('resize', onResize, { passive: true });
    const refreshTimer = window.setTimeout(() => {
      applyStickyGuards();
      ScrollTrigger.refresh();
    }, 220);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, [children.length, baseTop, mobileBaseTop, stepOffset]);

  return (
    <div ref={containerRef} className={`flex flex-col ${gapClass} relative pb-4 ${className}`}>
      {children.map((child, i) => (
        <div
          key={i}
          className="stacked-deck-item sticky"
          style={{
            top: `${baseTop + Math.min(i, 4) * stepOffset}px`,
            zIndex: i + 1,
          }}
        >
          <div className="stacked-deck-enter will-change-transform">
            <div className="stacked-deck-inner relative overflow-hidden rounded-2xl origin-top will-change-transform">
              {child}
              <div
                className="stacked-deck-shade pointer-events-none absolute inset-0 rounded-2xl opacity-0 z-20"
                style={{ backgroundColor: 'var(--stack-shade)' }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
