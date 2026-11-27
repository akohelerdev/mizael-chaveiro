import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data';

// Custom WhatsApp Icon
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const FinalCTA: React.FC = () => {
    const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`;

  return (
    <section className="py-24 bg-transparent text-center relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="bg-slate-950/70 border border-white/5 rounded-[2.5rem] p-12 md:p-16 backdrop-blur-md shadow-[0_0_60px_rgba(245,158,11,0.15)] relative overflow-hidden">
          {/* Top subtle neon line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-brand-orange to-transparent" />
          
          <span className="text-brand-orange text-xs sm:text-sm font-black uppercase tracking-[0.25em] block mb-2">
            Chaveiro 24 Horas em Cajamar
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 text-shadow-neon">
            Solução Imediata
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto font-medium leading-relaxed">
            Nossos especialistas estão de plantão. Atendimento emergencial rápido em CAJAMAR e região. Abertura técnica de portas, veículos, troca de fechaduras e cópia de chaves com precisão técnica. Plantão dia, noite e feriados.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-[0_10px_25px_rgba(37,211,102,0.3)] hover:bg-green-600 transition-all flex items-center justify-center gap-3"
            >
              <WhatsAppIcon className="w-5 h-5 fill-current" />
              CHAMAR NO WHATSAPP
            </a>
            
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`}
              className="w-full sm:w-auto bg-white/5 border-2 border-white/10 hover:border-brand-orange/40 hover:bg-white/10 text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 backdrop-blur-md"
            >
              <Phone className="w-5 h-5 text-brand-orange" />
              LIGAR AGORA
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
