import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const MapSection: React.FC = () => {
  const mapSearchQuery = encodeURIComponent("Mizael Chaveiro Cajamar SP");
  const googleMapsUrl = COMPANY_INFO.addressLink || "https://share.google/b0U9BkVpn8NO36nYh";

  return (
    <section className="py-0 relative h-96 bg-slate-950">
       <div className="absolute inset-0 w-full h-full">
         <iframe 
           width="100%" 
           height="100%" 
           frameBorder="0" 
           scrolling="no" 
           marginHeight={0} 
           marginWidth={0} 
           src={`https://maps.google.com/maps?q=${mapSearchQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
           className="w-full h-full filter invert-[90%] hue-rotate-180 contrast-120 opacity-80 hover:opacity-100 transition-opacity"
           title="Mapa de Localização - Mizael Chaveiro em Cajamar"
           loading="lazy"
         ></iframe>
         
         {/* Floating Card */}
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-950/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.25)] max-w-sm w-[90%] text-center border border-white/10 pointer-events-auto z-10">
            <div className="w-12 h-12 bg-brand-orange text-slate-950 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black text-white mb-2 uppercase tracking-tight">{COMPANY_INFO.name} - {COMPANY_INFO.city}</h2>
            <p className="text-gray-300 mb-5 text-xs font-medium">Atendemos Cajamar, Santana de Parnaíba e toda a região com máxima agilidade móvel 24 horas.</p>
            
            {/* Link clicável oficial do Google Maps para o Googlebot e Usuários */}
            <a 
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-orange text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-amber-400 hover:scale-105 active:scale-95 transition-all shadow-lg"
              title="Ver localização no Google Maps"
            >
              <span>Ver no Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
         </div>
       </div>
    </section>
  );
};

export default MapSection;
