import React, { useState } from 'react';
import { Key, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data';

interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'compact';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'navbar', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  // Fallback vector in case network image fails to load
  const fallbackVector = (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-amber-500 to-red-700 p-[1.5px] shadow-[0_0_20px_rgba(220,38,38,0.35)] flex-shrink-0">
        <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
          <Key className="w-5 h-5 text-amber-400 transform -rotate-45" />
          <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(220,38,38,0.8)]">
            <Zap className="w-2 h-2 text-white fill-white" />
          </div>
        </div>
      </div>
      <div className="text-left leading-none flex flex-col justify-center">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-black uppercase tracking-tight text-white font-sans">
            MIZAEL
          </span>
          <span className="text-lg font-black uppercase italic tracking-tight text-amber-400">
            CHAVEIRO
          </span>
        </div>
      </div>
    </div>
  );

  if (imgError) {
    return fallbackVector;
  }

  if (variant === 'footer') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <picture>
          <source srcSet="/logo.webp" type="image/webp" />
          <img 
            src={COMPANY_INFO.logo} 
            alt={COMPANY_INFO.name}
            width="128"
            height="128"
            onError={() => setImgError(true)}
            className="h-24 sm:h-32 w-24 sm:w-32 object-contain filter drop-shadow-[0_4px_25px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-300 rounded-full"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    );
  }

  // Default navbar variant
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3.5 select-none ${className}`}>
      <div className="relative flex-shrink-0 group">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#dc2626] via-[#facc15] to-[#1e3a8a] blur-sm opacity-75 group-hover:opacity-100 transition-opacity" />
        <picture>
          <source srcSet="/logo.webp" type="image/webp" />
          <img 
            src={COMPANY_INFO.logo} 
            alt={COMPANY_INFO.name}
            width="56"
            height="56"
            onError={() => setImgError(true)}
            className="relative h-11 sm:h-13 w-11 sm:w-13 object-contain filter drop-shadow-[0_4px_16px_rgba(250,204,21,0.4)] group-hover:scale-105 transition-transform duration-200 rounded-full border border-amber-400/50 bg-[#0d1630]"
            decoding="async"
          />
        </picture>
      </div>

      <div className="flex flex-col text-left leading-none">
        <div className="flex items-center gap-1.5">
          <span className="font-bebas text-xl sm:text-2xl tracking-wider text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            <span className="text-[#ef4444]">MIZAEL</span> <span className="text-[#facc15]">CHAVEIRO</span>
          </span>
        </div>
        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.22em] text-gray-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] mt-0.5">
          SERVIÇOS RÁPIDOS 24H
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;
