import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface StackedDeckProps {
  children: React.ReactNode[];
  /** Base sticky top offset in px (below sticky header). Default: 84 */
  baseTop?: number;
  /** Vertical stagger per stacked card in px. Default: 12 */
  stepOffset?: number;
  /** Gap between cards in normal flow (controls scroll travel). Default: 'gap-8 md:gap-12' */
  gapClass?: string;
  className?: string;
}

/**
 * GPU-friendly GSAP ScrollTrigger + responsive sticky stacked-card scroller.
 * - Desktop/Tablet (>=768px): Cards stick cleanly near the top while subsequent cards
 *   slide smoothly over them with pure transform/opacity depth (no expensive CSS filter!).
 * - Mobile (<768px): Clean normal vertical stack so tall cards never clip, overlap, or trap scroll.
 */
export const StackedDeck: React.FC<StackedDeckProps> = ({
  children,
  baseTop = 84,
  stepOffset = 12,
  gapClass = 'gap-6 md:gap-12',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.stacked-deck-item', el);
        cards.forEach((card, index) => {
          const inner = card.querySelector<HTMLElement>('.stacked-deck-inner');
          const nextCard = cards[index + 1];
          if (!inner || !nextCard) return;

          gsap.fromTo(
            inner,
            { scale: 1, opacity: 1 },
            {
              scale: 0.96,
              opacity: 0.86,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 80%',
                end: () => `top ${Math.min(280, baseTop + Math.min(index + 1, 4) * stepOffset + 20)}px`,
                scrub: 0.3,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });
    }, containerRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [children.length, baseTop, stepOffset]);

  return (
    <div ref={containerRef} className={`flex flex-col ${gapClass} relative pb-4 ${className}`}>
      {children.map((child, i) => (
        <div
          key={i}
          className="stacked-deck-item md:sticky"
          style={{
            top: `${baseTop + Math.min(i, 4) * stepOffset}px`,
            zIndex: i + 1,
          }}
        >
          <div className="stacked-deck-inner origin-top">{child}</div>
        </div>
      ))}
    </div>
  );
};
