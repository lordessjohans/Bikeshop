import React from 'react';
import { cn } from '../lib/utils';

interface GraffitiLogoProps {
  className?: string;
}

export const GraffitiLogo: React.FC<GraffitiLogoProps> = ({ className }) => {
  return (
    <div className={cn("font-graffiti text-4xl md:text-6xl tracking-tighter select-none", className)}>
      <span className="text-brand-orange neon-text-orange rotate-[-5deg] inline-block">The</span>
      <span className="text-brand-gray-light rotate-[3deg] inline-block ml-2">Bike</span>
      <span className="text-brand-orange neon-text-orange rotate-[-2deg] inline-block ml-2">Shop</span>
    </div>
  );
};
