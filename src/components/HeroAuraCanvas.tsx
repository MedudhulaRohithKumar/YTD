import React from 'react';

interface HeroAuraCanvasProps {
  paused: boolean;
}

/**
 * Refined, theme-aware atmospheric overlay for the Yadadri hero.
 * Uses CSS variables (--hero-fade) so both Twilight Sanctum (navy) and
 * Suprabhatam Daylight (warm ivory) blend seamlessly into the page below.
 */
export const HeroAuraCanvas: React.FC<HeroAuraCanvasProps> = ({ paused }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden" aria-hidden="true">
      <div
        className={`absolute -top-24 right-[8%] w-[460px] h-[460px] rounded-full transition-opacity duration-500 ${
          paused ? 'opacity-20' : 'opacity-40'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(229, 184, 75, 0.22) 0%, rgba(229, 184, 75, 0.06) 45%, transparent 72%)',
        }}
      />
      {/* Theme-aware bottom feather blending smoothly into page surface */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{ background: 'var(--hero-fade)' }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px opacity-55"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, var(--t-gold) 50%, transparent 100%)',
        }}
      />
    </div>
  );
};
