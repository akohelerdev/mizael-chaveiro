
import React, { useState, useEffect } from 'react';
import { Phone, Car, Home, Wrench } from 'lucide-react';
import { COMPANY_INFO, navigateTo, ROUTES } from '../data';
import BrandLogo from './BrandLogo';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const StickyBar: React.FC = () => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`;
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ease-out border-b ${
        isScrolled
          ? 'bg-gradient-to-r from-[#1c0205]/75 via-[#38060d]/70 to-[#1c0205]/75 backdrop-blur-xl border-amber-500/25 shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_25px_rgba(180,25,45,0.25)] h-[76px] sm:h-[84px]'
          : 'bg-gradient-to-r from-[#240307]/95 via-[#4a0912]/95 to-[#240307]/95 backdrop-blur-md border-amber-500/35 shadow-[0_6px_25px_rgba(0,0,0,0.5)] h-[84px] sm:h-[94px]'
      }`}
    >
      {/* Metallic edge highlight line top and bottom */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-red-400/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent pointer-events-none" />

      {/* Subtle ambient metallic glow reflections */}
      <div className="absolute -top-10 left-12 w-48 h-24 bg-red-600/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -top-10 right-20 w-48 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center h-full relative z-10">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 sm:gap-10">
          <a href="/" onClick={(e) => handleNav(e, ROUTES.HOME)} className="flex items-center hover:opacity-95 transition-opacity">
            <BrandLogo variant="navbar" />
          </a>
          
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-2">
            <a 
              href="/"
              onClick={(e) => handleNav(e, ROUTES.HOME)} 
              className="px-3.5 py-2 rounded-xl text-gray-200 hover:text-amber-300 font-black text-xs uppercase tracking-widest transition-all hover:bg-white/5 active:scale-95 flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-amber-400" /> Home
            </a>
            <a 
              href={ROUTES.AUTOMOTIVO}
              onClick={(e) => handleNav(e, ROUTES.AUTOMOTIVO)} 
              className="px-3.5 py-2 rounded-xl text-gray-200 hover:text-amber-300 font-black text-xs uppercase tracking-widest transition-all hover:bg-white/5 active:scale-95 flex items-center gap-2"
            >
              <Car className="w-4 h-4 text-amber-400" /> Automotivo
            </a>
            <a 
              href={ROUTES.TROCA_FECHADURAS}
              onClick={(e) => handleNav(e, ROUTES.TROCA_FECHADURAS)} 
              className="px-3.5 py-2 rounded-xl text-gray-200 hover:text-amber-300 font-black text-xs uppercase tracking-widest transition-all hover:bg-white/5 active:scale-95 flex items-center gap-2"
            >
              <Wrench className="w-4 h-4 text-amber-400" /> Fechaduras
            </a>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a 
            href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`} 
            className="flex items-center gap-2 bg-gradient-to-b from-[#5c0c16]/75 to-[#3b060d]/75 hover:from-[#6f101c]/90 hover:to-[#4a0811]/90 text-amber-200 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl font-black text-xs border border-amber-400/40 hover:border-amber-400/80 shadow-[0_0_15px_rgba(217,119,6,0.15)] uppercase tracking-widest transition-all active:scale-95"
            aria-label="Ligar para o chaveiro"
          >
            <Phone className="w-4 h-4 text-amber-400 fill-amber-400/30" />
            <span className="hidden sm:inline">LIGAR</span>
          </a>

          <a 
            href={whatsappLink} 
            className="flex items-center gap-2 bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#25d366] hover:to-[#1ebb5b] text-white px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl font-black text-xs shadow-[0_0_20px_rgba(34,197,94,0.35)] ring-1 ring-amber-400/30 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
            aria-label="Chamar chaveiro no WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span>WHATS</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default StickyBar;
