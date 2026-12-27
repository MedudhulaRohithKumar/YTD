import React from 'react';

interface TempleLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Single reusable official emblem component using the Government of Telangana
 * State Emblem (CC0 public domain), used across Endowments Department portals.
 * Swap `public/images/telangana-emblem.png` anytime to replace with a custom seal.
 */
export const TempleLogo: React.FC<TempleLogoProps> = ({ size = 'md', className = '' }) => {
  const dims =
    size === 'sm' ? 'w-6 h-6 p-0.5' : size === 'lg' ? 'w-12 h-12 p-1' : 'w-10 h-10 p-1';

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[#fffaf0] ring-2 ring-temple-gold/70 shadow-md shadow-temple-gold/20 shrink-0 overflow-hidden ${dims} ${className}`}
    >
      <img
        src="./images/telangana-emblem.png"
        alt="Government of Telangana Endowments Emblem"
        width={48}
        height={48}
        decoding="async"
        className="w-full h-full object-contain"
      />
    </span>
  );
};
