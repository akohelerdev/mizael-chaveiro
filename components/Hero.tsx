import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface HeroProps {
  cidadeNome?: string;
}

export const Hero: React.FC<HeroProps> = ({ cidadeNome = "CAJAMAR" }) => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  const bgImage = "/assets/aistudio/trancado_para_fora_1_36efac53.webp";

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center bg-transparent overflow-hidden pt-28"
    >
      {/* Native Hero Background Image */}
      <img
        src={bgImage}
        alt={`${COMPANY_INFO.name} Atendimento 24 Horas em ${cidadeNome}`}
        fetchpriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
      />

      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#030712]/95 via-[#030712]/80 to-[#030712]" />

      <div className="container mx-auto px-4 z-10 relative pb-12 md:pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-sm font-black uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
              </span>
              ABERTURAS & CODIFICAÇÃO 24H
            </div>

            <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-normal leading-[0.86] tracking-tight uppercase mb-6 select-none drop-shadow-[0_4px_25px_rgba(0,0,0,0.85)]">
              <span className="block text-[#FAF2E6]">
                CHAVEIRO 24 HORAS
              </span>
              <span className="block text-[#E1A639]">
                {cidadeNome.toUpperCase()}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl lg:mx-0 mx-auto font-medium leading-relaxed">
              Atendimento emergencial rápido em 15 a 25 minutos em {cidadeNome} e região. Abertura técnica de portas, veículos, troca de fechaduras e cópia de chaves com precisão técnica. Plantão dia, noite e feriados.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-5 rounded-2xl text-lg font-black shadow-[0_0_25px_rgba(37,211,102,0.3)] hover:bg-green-600 transition-all border-b-4 border-green-700 active:border-b-0 active:translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-6 h-6 fill-white" />
                WHATSAPP AGORA
              </a>

              <a
                href={phoneLink}
                className="flex items-center justify-center gap-3 bg-white/5 border-2 border-white/15 hover:border-brand-orange/50 hover:bg-white/10 text-white px-8 py-5 rounded-2xl text-lg font-black shadow-lg transition-all active:translate-y-1 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-6 h-6 fill-brand-orange text-brand-orange" />
                LIGAR AGORA
              </a>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 relative hidden lg:block">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-8 border-white/5 bg-brand-slate">
              <img 
                src={bgImage} 
                alt="Chaveiro Automotivo Profissional" 
                className="w-full h-auto aspect-[800/533]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-slate/80 via-transparent to-transparent" />
            </div>
          </div>

        </div>
      </div>

      {/* Pulsating Gold Label - Sealing the transition */}
      <div className="relative z-20 flex justify-center h-0 overflow-visible mt-auto">
        <div className="relative group -top-8 md:-top-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-200 to-yellow-600 rounded-lg blur opacity-40 animate-pulse"></div>
          <span className="relative block px-8 py-3.5 bg-[#030712] border border-yellow-500/50 rounded-xl text-yellow-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse shadow-[0_0_25px_rgba(234,179,8,0.4)]">
            Automotivo e residencial
          </span>
        </div>
      </div>

      <div className="w-full max-w-full relative z-0 overflow-hidden h-56 sm:h-72 md:h-80 lg:h-96 group">
        <div className="absolute inset-0 z-0 bg-[#030712] w-full h-full">
          <img 
            src="/assets/aistudio/Chaveiro_Automotivo_e_Residencial_e7831e4e.webp" 
            alt="Chaveiro Automotivo e Residencial" 
            className="w-full h-full object-cover object-center max-w-none opacity-100 block"
            loading="lazy"
            decoding="async"
          />
          {/* Smooth Vertical Transitions - UX Top */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#030712]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#030712]/70 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
