import { Zap, Phone, ShieldCheck, Clock, MapPin, Key } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const ChavesCodificadasHero: React.FC = () => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site e preciso de um serviço de chaveiro para minha chave codificada.")}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  const bgImage = "/assets/aistudio/chaveiro_agora_88cbcb07.webp";

  return (
    <section className="relative pt-36 pb-0 bg-brand-slate overflow-hidden">
      <img 
        src={bgImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-0"
        fetchpriority="high"
        decoding="async"
        width="1280"
        height="800"
      />
      <div className="absolute inset-0 z-0 bg-brand-slate/80 backdrop-blur-[1px]" />

      <div className="relative z-10 max-w-7xl mx-auto text-center md:text-left px-4 md:px-8 pb-12 md:pb-16">
        <div className="mb-6 md:mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 mx-auto md:mx-0">
            <Zap className="w-3 h-3 fill-current" /> ESPECIALISTA EM CHAVE CODIFICADA
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black italic leading-[0.9] mb-6 uppercase tracking-tight text-white break-words">
            CÓPIA E CODIFICAÇÃO DE CHAVES AUTOMOTIVAS <br />
            <span className="text-brand-orange">{COMPANY_INFO.city.toUpperCase()}</span>
          </h1>
          <div className="w-24 h-1 bg-brand-orange mb-6 mx-auto md:mx-0" />
          <p className="text-gray-200 text-base sm:text-lg md:text-xl font-medium max-w-xl leading-relaxed mx-auto md:mx-0">
            Perdeu a única chave do carro ou precisa de uma reserva? Fazemos a programação de chave codificada com equipamentos especializados e total segurança e com garantia.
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
        </div>
      </div>

      {/* Pulsating Gold Label - Sealing the transition */}
      <div className="relative z-20 flex justify-center h-0 overflow-visible mt-auto">
        <div className="relative group -top-8 md:-top-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-200 to-yellow-600 rounded-lg blur opacity-40 animate-pulse"></div>
          <span className="relative block px-8 py-3.5 bg-brand-slate border border-yellow-500/50 rounded-xl text-yellow-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse shadow-[0_0_25px_rgba(234,179,8,0.4)]">
            Automotivo e residencial
          </span>
        </div>
      </div>

      {/* Full Width Trust Badges Section - Visual Divider */}
      <div className="w-full max-w-full relative z-0 overflow-hidden h-56 sm:h-72 md:h-80 lg:h-96 group">
        {/* Background Photo Container */}
        <div className="absolute inset-0 z-0 bg-brand-slate w-full h-full">
          <img 
            src="/assets/aistudio/Chaveiro_Automotivo_e_Residencial_e7831e4e.webp" 
            alt="Chaveiro Automotivo e Residencial" 
            className="w-full h-full object-cover object-center max-w-none opacity-100 block"
            loading="lazy"
            decoding="async"
          />
          {/* Smooth Vertical Transitions - UX Top */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand-slate/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-slate/70 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default ChavesCodificadasHero;
