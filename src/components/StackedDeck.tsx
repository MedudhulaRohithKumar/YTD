import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface StackedDeckProps {
  children: React.ReactNode[];
  /** Base sticky top offset in px (below sticky header). Default: 96 */
  baseTop?: number;
  /** Vertical stagger per stacked card in px. Default: 18 */
  stepOffset?: number;
  /** Gap between cards in normal flow (controls scroll travel). Default: 'gap-10' */
  gapClass?: string;
  className?: string;
}

/**
 * GSAP ScrollTrigger + CSS sticky stacked-card scroller.
 * Each card sticks cleanly near the top while subsequent cards slide smoothly over it;
 * covered cards scale down slightly and darken for tactile editorial depth.
 * Falls back cleanly to a normal vertical stack under prefers-reduced-motion.
 */
export const StackedDeck: React.FC<StackedDeckProps> = ({
  children,
  baseTop = 96,
  stepOffset = 18,
  gapClass = 'gap-10 sm:gap-14',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.stacked-deck-item', el);
      cards.forEach((card, index) => {
        const inner = card.querySelector<HTMLElement>('.stacked-deck-inner');
        const nextCard = cards[index + 1];
        if (!inner || !nextCard) return;

        // Slight depth scaling + subtle dimming as the next card slides over this one
        const targetScale = 0.94;
        gsap.fromTo(
          inner,
          { scale: 1, filter: 'brightness(1)' },
          {
            scale: targetScale,
            filter: 'brightness(0.72)',
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 78%',
              end: () => `top ${Math.min(340, baseTop + (index + 1) * stepOffset + 24)}px`,
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [children.length, baseTop, stepOffset]);

  return (
    <div ref={containerRef} className={`flex flex-col ${gapClass} relative pb-10 ${className}`}>
      {children.map((child, i) => (
        <div
          key={i}
          className="stacked-deck-item sticky will-change-transform"
          style={{
            top: `${baseTop + Math.min(i, 5) * stepOffset}px`,
            zIndex: i + 1,
          }}
        >
          <div className="stacked-deck-inner origin-top will-change-transform transition-shadow duration-300">
            {child}
          </div>
        </div>
      ))}
    </div>
  );
};
