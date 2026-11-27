
import React from 'react';
import { m } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { SERVICES, COMPANY_INFO, navigateTo, ROUTES } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface ServicesProps {
  city?: string;
}

const Services: React.FC<ServicesProps> = ({ city }) => {
  const handleInternalNav = (e: React.MouseEvent, path: string) => {
    e.stopPropagation();
    navigateTo(path);
  };

  return (
    <section id="services" className="py-12 bg-transparent scroll-mt-28 relative">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-10">
          <span className="text-brand-orange text-xs sm:text-sm font-black uppercase tracking-[0.25em] block mb-2">
            Atendimento Rápido e Seguro em Cajamar
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Nossos Serviços de Chaveiro 24 Horas
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base font-medium mt-3">
            Atendemos residências, comércios e veículos em Polvilho, Jordanésia, Portal dos Ipês, Altos de Jordanésia e toda a região.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {SERVICES.map((service, index) => {
             const serviceMsg = service.whatsappMessage;
             const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(serviceMsg)}`;

             return (
              <m.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                data-whatsapp={whatsappLink}
                onClick={() => {
                  if (service.link) {
                    navigateTo(service.link);
                  } else {
                    window.open(whatsappLink, '_blank');
                  }
                }}
                className="group bg-slate-950/60 backdrop-blur-md rounded-[2rem] overflow-hidden transition-all duration-500 border border-white/5 hover:border-brand-orange/40 flex flex-col h-full cursor-pointer hover:shadow-[0_0_50px_rgba(245,158,11,0.15)] hover:-translate-y-1"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    width="400"
                    height="256"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/10">
                    <service.icon className="w-7 h-7 text-brand-orange" />
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-black text-white mb-4 group-hover:text-brand-orange transition-colors uppercase tracking-tight">
                    {service.title}
                  </h3>
                  
                  <ul className="space-y-4 mb-8 flex-grow">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-300 text-sm font-semibold">
                        <CheckCircle2 className="w-5 h-5 text-brand-green mr-3 flex-shrink-0 filter drop-shadow-[0_0_2px_rgba(16,185,129,0.4)]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-3">
                    {/* Botão Especial de Redirecionamento para Automotivo */}
                    {(service.id === 2 || service.id === 11) && (
                      <div className="grid grid-cols-2 gap-2 mb-1">
                        <button 
                          onClick={(e) => handleInternalNav(e, ROUTES.CHAVES_CODIFICADAS)}
                          className="flex items-center justify-center gap-1 py-2 rounded-xl border border-white/10 text-white font-black text-[9px] uppercase tracking-wider hover:bg-white/10 hover:border-brand-orange/50 transition-all group/btn"
                        >
                          Codificadas
                        </button>
                        <button 
                          onClick={(e) => handleInternalNav(e, ROUTES.CHAVE_CANIVETE)}
                          className="flex items-center justify-center gap-1 py-2 rounded-xl border border-white/10 text-white font-black text-[9px] uppercase tracking-wider hover:bg-white/10 hover:border-brand-orange/50 transition-all group/btn"
                        >
                          Canivete
                        </button>
                        <button 
                          onClick={(e) => handleInternalNav(e, ROUTES.CHAVE_PRESENCIAL)}
                          className="col-span-2 flex items-center justify-center gap-1 py-2 rounded-xl border border-white/10 text-white font-black text-[9px] uppercase tracking-wider hover:bg-white/10 hover:border-brand-orange/50 transition-all group/btn"
                        >
                          Chave Presencial / Smart Key
                        </button>
                      </div>
                    )}

                    {/* Botão Especial de Redirecionamento para Troca de Fechaduras */}
                    {service.id === 4 && (
                      <button 
                        onClick={(e) => handleInternalNav(e, ROUTES.TROCA_FECHADURAS)}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-white/10 text-white font-black text-xs uppercase tracking-widest hover:bg-white/10 hover:border-brand-orange/50 transition-all mb-1 group/btn"
                      >
                        Ver Especialidades de Fechaduras
                        <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    )}

                    {/* Botão Oficial e Direto de CTA WhatsApp com link href real */}
                    <a 
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-whatsapp={whatsappLink}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-white w-full py-4 rounded-2xl font-black text-sm shadow-[0_10px_20px_rgba(37,211,102,0.2)] hover:shadow-[0_15px_30px_rgba(37,211,102,0.4)] transition-all group-hover:translate-y-[-2px] active:scale-[0.98]"
                    >
                      <WhatsAppIcon className="w-5 h-5 fill-current flex-shrink-0" />
                      <span>CHAMAR NO WHATSAPP</span>
                    </a>
                    
                    <div className="w-full mt-2 text-center text-brand-orange font-bold text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
                      Atendimento Imediato
                    </div>
                  </div>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
