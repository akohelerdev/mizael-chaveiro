import React, { useEffect } from 'react';
import { m } from 'framer-motion';
import { 
  Phone, ShieldCheck, Bike, Wrench, 
  Check, Key, Zap, Clock, MapPin
} from 'lucide-react';
import { COMPANY_INFO, MOTO_TESTIMONIALS, MOTO_FAQ_ITEMS } from '../data';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import GalleryCarousel from './GalleryCarousel';
import EmergencyLockoutBanner from './EmergencyLockoutBanner';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const MotosPage: React.FC = () => {
  // Reforço para scroll ao topo no mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site e preciso de um serviço de chaveiro automotivo.")}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const bgImage = "/assets/aistudio/chaveiro_para_motos_2578faaa.webp";

  const motoGallery = [
    "/assets/aistudio/chaveiro__14__81843189.webp",
    "/assets/aistudio/chaveiro__15__dda6cb28.webp",
    "/assets/aistudio/chaveiro__13__366ecc04.webp",
    "/assets/aistudio/chaveiro__12__3470a65c.webp",
    "/assets/aistudio/chaveiro__1__a42b7bff.webp",
    "/assets/aistudio/copia_de_chave_presen_a_e926370f.webp",
    "/assets/aistudio/copia_de_chave_canivete_c32c3b5f.webp",
    "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
    "/assets/aistudio/chave_codificada_61bbf99e.webp",
    "/assets/aistudio/chaveiro_automotivo_d128a69e.webp",
    "/assets/aistudio/chaveiro_perto_de_mim_810bc103.webp",
    "/assets/aistudio/chaveiro_por_perto_a70100ed.webp",
    "/assets/aistudio/chaveiro_urgente_bb7a0916.webp",
    "/assets/aistudio/telefone_de_chaveiro_3353b581.webp",
    "/assets/aistudio/preciso_de_um_chaveiro_deb6c779.webp"
  ];

  const motoBrands = [
    "HONDA", "YAMAHA", "BMW", "KAWASAKI",
    "SUZUKI", "TRIUMPH", "DUCATI", "HARLEY-DAVIDSON",
    "KTM", "DAFRA", "ROYAL ENFIELD", "PIAGGIO",
    "e outras"
  ];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-12 md:pb-20 px-4 md:px-8 bg-brand-slate overflow-hidden">
        <img 
          src={bgImage} 
          alt="Chaveiro para Motos" 
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 z-0 bg-brand-slate/80 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto text-center md:text-left">
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 md:mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 mx-auto md:mx-0">
              <Zap className="w-3 h-3 fill-current" /> Especialista em Motocicletas
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black italic leading-[0.9] mb-6 uppercase tracking-tight text-white break-words">
              CHAVEIRO DE MOTOS 24 HORAS <br />
              <span className="text-brand-orange">{COMPANY_INFO.city.toUpperCase()}</span>
            </h1>
            <div className="w-24 h-1 bg-brand-orange mb-6 mx-auto md:mx-0" />
            <p className="text-gray-200 text-base sm:text-lg md:text-xl font-medium max-w-xl leading-relaxed mx-auto md:mx-0">
              Especialistas em chave presencial Smart Key (PCX, ADV, NMAX, XMAX), cópia de chaves codificadas e abertura de baús e travas no local.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl text-lg font-black shadow-lg hover:bg-green-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-6 h-6 fill-white" />
                WHATSAPP AGORA
              </a>

              <a
                href={phoneLink}
                className="flex items-center justify-center gap-3 bg-white/5 border border-white/20 hover:border-brand-orange/50 text-white px-8 py-4 rounded-2xl text-lg font-black shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-6 h-6 text-brand-orange fill-brand-orange" />
                LIGAR AGORA
              </a>
            </div>
          </m.div>
        </div>
      </section>

      {/* Pulsating Gold Label - Sealing the transition */}
      <div className="relative z-20 flex justify-center h-0 overflow-visible">
        <div className="relative group -top-8 md:-top-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-200 to-yellow-600 rounded-lg blur opacity-40 animate-pulse"></div>
          <span className="relative block px-8 py-3.5 bg-[#050A15] border border-yellow-500/50 rounded-xl text-yellow-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse shadow-[0_0_25px_rgba(234,179,8,0.4)]">
            Automotivo e residencial
          </span>
        </div>
      </div>

      {/* Full Width Trust Badges Section - Visual Divider */}
      <section className="w-full max-w-full relative z-0 overflow-hidden h-56 sm:h-72 md:h-80 lg:h-96 group">
        {/* Background Photo Container */}
        <div className="absolute inset-0 z-0 bg-[#050A15] w-full h-full">
          <img 
            src="/assets/aistudio/Chaveiro_Automotivo_e_Residencial_e7831e4e.webp" 
            alt="Chaveiro Automotivo e Residencial" 
            className="w-full h-full object-cover object-center max-w-none opacity-100 block"
            loading="lazy"
            decoding="async"
          />
          {/* Smooth Vertical Transitions - UX Top */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050A15]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050A15]/70 to-transparent" />
        </div>
      </section>

      {/* AVALIAÇÕES GOOGLE & EMERGENCY BANNER (FULL BLEED EDGE TO EDGE) */}
      <Testimonials isDark={true} data={MOTO_TESTIMONIALS} className="pt-6 pb-12 md:pt-10 md:pb-16" />

      {/* GALERIA DE FOTOS */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-6">
        <GalleryCarousel title="Galeria de Chaves para Motos" images={motoGallery} altPrefix="Chave de Moto" />
      </section>

      <EmergencyLockoutBanner 
        customMessage="Olá, vim do site e preciso de um serviço de chaveiro automotivo."
      />

      {/* MAIN GRID */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto pt-8 md:pt-12 relative z-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic uppercase leading-[0.95] text-white break-words">
                    PRECISÃO &
                  </h2>
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic uppercase leading-[0.95] text-brand-orange mb-3 break-words">
                    TECNOLOGIA
                  </h2>
                  <p className="text-sm sm:text-lg md:text-2xl font-medium uppercase tracking-[0.1em] text-gray-400">
                    PARA SUA MOTO
                  </p>
                </div>
                
                <p className="text-gray-300 mb-10 text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
                  Trabalhamos focados em chaves de presença de alta tecnologia para motos e scooters modernas (como Honda PCX, ADV, Yamaha NMAX, XMAX e outras). Contamos com equipamentos de última geração para codificação, cópias e confecção do zero.
                </p>

                <div className="mb-4">
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-black text-base sm:text-lg shadow-[0_8px_20px_rgba(37,211,102,0.25)] hover:bg-[#20bd5a] hover:scale-[1.02] active:scale-[0.98] transition-all text-center whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current flex-shrink-0" />
                    <span>Chamar no WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#0F172A]/80 border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-xl relative overflow-hidden group">
              <div className="flex gap-4 mb-8 sm:mb-10 items-start relative z-10">
                <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight break-words">
                  ESPECIALISTA EM:
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-y-5 mb-12 relative z-10">
                {[
                  "CHAVES DE PRESENÇA (SMART KEYS) COMPATÍVEIS COM PCX, ADV, NMAX E MAIS",
                  "CONFECÇÃO DE NOVA CHAVE DE PRESENÇA EM CASO DE PERDA TOTAL (SEM CHAVE RESERVA)",
                  "CÓPIA E PROGRAMAÇÃO DE CHAVES CODIFICADAS NO LOCAL",
                  "ABERTURA DE BAULETOS E TRAVAS DE SEGURANÇA",
                  "EXTRAÇÃO DE CHAVE QUEBRADA NA IGNIÇÃO OU TANQUE",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                    </div>
                    <span className="font-black text-xs sm:text-sm md:text-base text-gray-200 uppercase italic tracking-tight">{item}</span>
                  </div>
                ))}
              </div>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-4 sm:py-5 rounded-2xl sm:rounded-3xl font-black text-base sm:text-lg shadow-[0_8px_20px_rgba(37,211,102,0.25)] hover:bg-[#20bd5a] hover:scale-[1.01] active:scale-[0.99] transition-all relative z-10 text-center"
              >
                <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current flex-shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>

            <div className="bg-slate-950/60 backdrop-blur-md border border-white/5 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-16 text-center text-white shadow-2xl hover:border-brand-orange/30 transition-all duration-300">
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase italic mb-2 leading-tight text-white text-shadow-neon break-words tracking-tight">
                MONTADORAS <br /> ATENDIDAS
              </h2>
              <p className="text-brand-orange font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-8 sm:mb-12">
                TECNOLOGIA PARA TODAS AS MARCAS
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6 text-gray-300">
                {motoBrands.map((brand, i) => (
                  <div key={i} className="font-black text-xl uppercase tracking-tighter hover:text-brand-orange transition-colors duration-200">
                    {brand}
                  </div>
                ))}
              </div>
            </div>

            <FAQ isDark={true} items={MOTO_FAQ_ITEMS} />
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <m.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              <div className="mb-8">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Atendimento Imediato</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white text-center md:text-left">SOCORRO <br /> PARA SUA MOTO</h3>
              </div>

              <div className="space-y-4">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-6 rounded-2xl font-black text-lg uppercase italic shadow-lg hover:bg-green-600 transition-all"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-white" />
                  CHAMAR WHATSAPP
                </a>

                <div className="text-center py-4">
                  <span className="text-gray-500 font-bold text-[10px] uppercase tracking-widest italic">OU LIGUE PARA NÓS</span>
                </div>

                <a 
                  href={phoneLink}
                  className="flex items-center justify-center gap-4 bg-white/5 border border-white/10 text-white w-full py-6 rounded-2xl font-black text-xl hover:bg-white/10 transition-all"
                >
                  <Phone className="w-5 h-5 text-brand-orange fill-brand-orange" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* FOOTER INFO */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 md:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { label: "CHAVEIRO IDENTIFICADO", icon: ShieldCheck },
               { label: "CHAVES COM CHIP", icon: Key },
               { label: "ABERTURA TÉCNICA", icon: Wrench },
               { label: "CHEGAMOS RÁPIDO", icon: Clock },
             ].map((feat, i) => (
               <div key={i} className="flex flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brand-orange border border-white/5">
                    <feat.icon className="w-8 h-8" />
                  </div>
                  <span className="font-black uppercase text-[10px] tracking-widest text-gray-400">{feat.label}</span>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MotosPage;
