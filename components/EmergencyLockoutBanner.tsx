import React from 'react';
import { m } from 'framer-motion';
import { Zap, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface EmergencyLockoutBannerProps {
  customMessage?: string;
  className?: string;
}

const EmergencyLockoutBanner: React.FC<EmergencyLockoutBannerProps> = ({
  customMessage = "Olá, preciso de atendimento da Mizael Chaveiro. Pode me ajudar?",
  className = ""
}) => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(customMessage)}`;
  const imageUrl = "/assets/aistudio/trancado_para_fora_1_36efac53.webp";

  return (
    <section className={`relative w-full overflow-hidden min-h-[580px] sm:min-h-[640px] md:min-h-[720px] py-10 sm:py-14 md:py-16 border-y border-white/10 select-none flex flex-col justify-between ${className}`}>
      {/* Background Image - edge to edge across screen */}
      <img
        src={imageUrl}
        alt="Ficou trancado para fora? Abertura rápida sem danos"
        className="absolute inset-0 w-full h-full object-cover object-[center_20%] md:object-center z-0 pointer-events-none"
        loading="lazy"
        decoding="async"
        width="1920"
        height="800"
      />

      {/* Lighter, subtle overlay so the photo is vibrant and clear with less shadow */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/60 via-black/40 to-black/15" />
      <div className="absolute inset-0 z-0 bg-black/20" />

      {/* Main Content Container */}
      <div className="container mx-auto px-4 max-w-7xl relative z-10 flex-1 flex flex-col justify-between">
        {/* Top Header */}
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-left pt-2 md:pt-4"
        >
          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase italic tracking-tight text-white leading-[0.95] mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] break-words">
            Ficou trancado <br />
            <span className="text-brand-orange text-shadow-neon">para fora?</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-100 text-lg sm:text-xl md:text-2xl font-bold leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Abertura rápida sem danos!
          </p>
        </m.div>

        {/* Bottom Actions pushed completely down with huge space in middle */}
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl text-left mt-44 sm:mt-56 md:mt-72 pt-4"
        >
          {/* Highlights - spaced out down at the bottom */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3.5 mb-5 sm:mb-6 text-xs sm:text-sm font-bold text-gray-200">
            <span className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Sem danificar
            </span>
            <span className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
              <Clock className="w-4 h-4 text-brand-orange" /> Chegada rápida
            </span>
            <span className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
              <Zap className="w-4 h-4 text-yellow-400" /> Plantão 24h
            </span>
          </div>

          {/* ONLY the CTA button is clickable */}
          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 sm:gap-3 bg-[#25D366] hover:bg-[#20ba59] text-white px-6 sm:px-8 py-3.5 sm:py-4.5 rounded-2xl font-black text-base sm:text-lg uppercase italic tracking-wider shadow-[0_8px_25px_rgba(37,211,102,0.4)] hover:shadow-[0_8px_35px_rgba(37,211,102,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current flex-shrink-0" />
              <span>Chamar no WhatsApp</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default EmergencyLockoutBanner;
