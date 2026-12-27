import React from 'react';

interface HeroAuraCanvasProps {
  paused: boolean;
}

/**
 * Refined, distraction-free atmospheric lighting overlay for the Yadadri hero.
 * Replaces the earlier wireframe rotating rings with soft, cinematic dusk depth
 * so the illuminated Krishna Sila temple architecture stays crisp and prominent.
 */
export const HeroAuraCanvas: React.FC<HeroAuraCanvasProps> = ({ paused }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden" aria-hidden="true">
      {/* Subtle golden horizon rim behind the gopuram silhouette */}
      <div
        className={`absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full transition-opacity duration-700 ${
          paused ? 'opacity-25' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(229, 184, 75, 0.24) 0%, rgba(229, 184, 75, 0.08) 42%, transparent 72%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Gentle deep-indigo bottom feather blending smoothly into page surface */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(8, 22, 54, 0.85) 75%, #081636 100%)',
        }}
      />
      {/* Subtle fine grain highlight line along bottom edge */}
      <div
        className="absolute inset-x-0 bottom-0 h-px opacity-50"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(229, 184, 75, 0.55) 50%, transparent 100%)',
        }}
      />
    </div>
  );
};
