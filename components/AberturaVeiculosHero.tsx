import React from 'react';
import { m } from 'framer-motion';
import { COMPANY_INFO } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const AberturaVeiculosHero: React.FC = () => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site e preciso de um serviço de chaveiro para abertura.")}`;
  const bgImage = "/assets/aistudio/trancado_para_fora_1_36efac53.webp";

  return (
    <section className="relative min-h-[95vh] flex flex-col pt-32 pb-2 bg-[#030712] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage}
          alt="Carro trancado com chave dentro"
          className="w-full h-full object-cover object-center"
          fetchpriority="high"
        />
        {/* Dark overlay: strong at top and bottom for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/95 via-[#030712]/30 to-[#030712]/95" />
      </div>

      <div className="relative z-10 flex flex-col flex-grow px-4 sm:px-6">
        {/* 1. Header Content (Top) */}
        <div className="mt-4 sm:mt-8">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[7.5rem] font-normal leading-[0.88] tracking-tight uppercase mb-4 select-none drop-shadow-[0_4px_25px_rgba(0,0,0,0.85)]">
              <span className="block text-[#FAF2E6]">
                ABERTURA DE CARROS 24H
              </span>
              <span className="block text-[#E1A639]">
                {COMPANY_INFO.city.toUpperCase()}
              </span>
            </h1>
            <p className="text-gray-200 text-sm sm:text-base md:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              Trancou a chave dentro do carro ou no porta-malas? Abrimos seu veículo sem danificar a fechadura, sem riscar a pintura e sem amassar a porta. Atendimento emergencial rápido em Cajamar e região.
            </p>

          </m.div>
        </div>

        {/* 2. Visual Space (Center) - Pushes content below to the bottom */}
        <div className="flex-grow min-h-[200px] md:min-h-[300px]" />

        {/* 3. Bottom Content: Benefits and CTA */}
        <div className="mt-auto space-y-6">
          {/* Vertical Benefits Stack */}
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-start gap-3"
          >
            {[
              { icon: '🔓', text: 'Sem danificar' },
              { icon: '⚡', text: 'Chegada Rápida' },
              { icon: '🧑‍🔧', text: 'Técnico Identificado' }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-3 bg-black/80 backdrop-blur-sm border border-white/10 px-4 py-2.5 rounded-full"
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-white font-black uppercase italic tracking-widest text-xs sm:text-sm">
                  {item.text}
                </span>
              </div>
            ))}
          </m.div>

          {/* Primary CTA - Large Horizontal Bar */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-[#22c55e] text-white p-1 rounded-2xl sm:rounded-3xl shadow-lg hover:bg-[#16a34a] transition-all"
            >
              <div className="flex items-center gap-4 py-3 px-5 sm:px-8">
                <div className="bg-white/20 p-2 rounded-xl">
                  <WhatsAppIcon className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-tighter opacity-90">Chamar no</span>
                  <span className="text-xl sm:text-3xl font-black uppercase italic tracking-tighter">WhatsApp</span>
                </div>
              </div>
              <div className="mr-6 bg-white/20 p-3 rounded-full group-hover:translate-x-2 transition-transform hidden sm:block">
                <svg className="w-6 h-6 fill-none stroke-current stroke-[3px]" viewBox="0 0 24 24">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </a>
          </m.div>
        </div>
      </div>
    </section>
  );
};
