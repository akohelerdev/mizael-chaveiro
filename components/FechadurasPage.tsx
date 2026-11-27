import React, { useEffect } from 'react';
import { m } from 'framer-motion';
import { 
  Phone, ShieldCheck, Home, Wrench, 
  Check, Key, Zap, Clock
} from 'lucide-react';
import { COMPANY_INFO, FECHADURAS_TESTIMONIALS } from '../data';
import Testimonials from './Testimonials';
import GalleryCarousel from './GalleryCarousel';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const FechadurasPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site e preciso de um serviço de chaveiro.")}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;

  const bgImage = "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.15_55c5b3be.webp";

  const gallery1 = [
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.05__2__612640c4.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.10__1__c6cbc5a5.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.15__1__7c1bf7e1.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.15__2__1f92737f.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.15_55c5b3be.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.22__1__49d4a84b.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.22__3__f3061b3b.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.22_273e7fdc.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.46_bdfa7bf6.webp"
  ];

  const gallery2 = [
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.20.28_2172d775.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.04__1__f0786f4c.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.21_3a5b89b4.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.50__1__b0eb3841.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.50_f61974a1.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.56_ff111e82.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.00__1__1e782aa0.webp",
    "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.12.00_37a2f284.webp"
  ];

  return (
    <div className="bg-[#030712] min-h-screen text-gray-100">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-40 px-4 md:px-8 bg-slate-950 overflow-hidden">
        <img 
          src={bgImage} 
          alt="Troca de Fechaduras" 
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 z-0 bg-slate-950/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-7xl mx-auto text-center md:text-left">
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 md:mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange text-slate-950 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 mx-auto md:mx-0">
              <Zap className="w-3 h-3 fill-current" /> Troca de Fechaduras & Segurança
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black italic leading-[0.9] mb-6 uppercase tracking-tight text-white break-words">
              TROCA DE FECHADURAS E FECHADURA DIGITAL <br />
              <span className="text-brand-orange">{COMPANY_INFO.city.toUpperCase()}</span>
            </h1>
            <div className="w-24 h-1 bg-brand-orange mb-6 mx-auto md:mx-0" />
            <p className="text-gray-200 text-base sm:text-lg md:text-xl font-medium max-w-xl leading-relaxed mx-auto md:mx-0">
              Instalação e manutenção de fechaduras biométricas, digitais e troca de segredo com cilindros de alta segurança para residências e empresas.
            </p>
          </m.div>
        </div>
      </section>

      {/* AVALIAÇÕES GOOGLE (FULL BLEED EDGE TO EDGE) */}
      <Testimonials isDark={true} data={FECHADURAS_TESTIMONIALS} className="py-12 md:py-16" />

      {/* GALERIA DE FOTOS */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-6">
        <GalleryCarousel title="Galeria de Troca de Fechaduras e Fechaduras Digitais" images={[...gallery1, ...gallery2]} altPrefix="Fechadura Residencial e Digital" />
      </section>

      {/* MAIN GRID */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto pt-8 md:pt-12 relative z-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic uppercase leading-[0.95] text-white break-words">
                    SEGURANÇA &
                  </h2>
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic uppercase leading-[0.95] text-brand-orange mb-3 break-words">
                    TECNOLOGIA
                  </h2>
                  <p className="text-sm sm:text-lg md:text-2xl font-medium uppercase tracking-[0.1em] text-gray-400">
                    PARA SUA CASA OU EMPRESA
                  </p>
                </div>
                
                <p className="text-gray-300 mb-10 text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
                  Oferecemos instalação técnica qualificada de fechaduras inteligentes, digitais biométricas e substituição imediata de cilindros e fechaduras convencionais de todas as marcas com total garantia de excelência.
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
              
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 blur-[120px] -z-0" />
            </div>

            {/* CHECKLIST SECTION */}
            <div className="bg-[#0F172A]/80 border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-xl relative overflow-hidden group">
              <div className="flex gap-4 mb-8 sm:mb-10 items-start relative z-10">
                <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight break-words">
                  ESPECIALISTA EM TODAS AS FECHADURAS:
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-y-5 mb-12 relative z-10">
                {[
                  "FECHADURAS DIGITAIS (INTELIGENTES, BIOMÉTRICAS E SENHA)",
                  "INSTALAÇÃO E TROCA DE TODAS AS MARCAS (INTELBRAS, YALE, PAPIZ, ETC)",
                  "SUBSTITUIÇÃO DE CILINDROS E SEGREDOS DE ALTA SEGURANÇA",
                  "ABERTURA TÉCNICA DE FECHADURAS EM DIA DE PERDA DE CHAVE/SENHA",
                  "CONSERTO E REGULAGEM DE FECHADURAS DE PORTAS DE MADEIRA, ALUMÍNIO E VIDRO",
                  "MUDANÇA DE SEGREDO E UNIFICAÇÃO DE CHAVES",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-slate-950 stroke-[4px]" />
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
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <m.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              <div className="mb-8">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Atendimento Imediato</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white text-center md:text-left">COMO PODEMOS <br /> AJUDAR AGORA?</h3>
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

            <a 
              href={whatsappLink}
              className="flex flex-col items-center justify-center gap-1 bg-brand-orange text-slate-950 w-full py-8 rounded-[2rem] font-black text-2xl uppercase italic shadow-xl hover:bg-brand-orange/90 transition-all text-center leading-tight"
            >
              <WhatsAppIcon className="w-8 h-8 fill-slate-950 mb-1" />
              SOLICITAR ORÇAMENTO AGORA
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER INFO */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 md:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { label: "CHAVEIRO IDENTIFICADO", icon: ShieldCheck },
               { label: "BIOMÉTRICAS E DIGITAIS", icon: Zap },
               { label: "TÉCNICA DE ALTA PRECISÃO", icon: Wrench },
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

export default FechadurasPage;
