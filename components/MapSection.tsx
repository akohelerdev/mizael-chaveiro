import React from 'react';
import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const MapSection: React.FC = () => {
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
           src="https://maps.google.com/maps?q=-23.5505,-46.6333&t=&z=13&ie=UTF8&iwloc=&output=embed"
           className="w-full h-full filter invert-[90%] hue-rotate-180 contrast-120"
           title="Mapa de Localização - Mizael Chaveiro"
           loading="lazy"
         ></iframe>
         
         {/* Floating Card */}
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-950/90 backdrop-blur-md p-8 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.25)] max-w-sm w-[90%] text-center border border-white/10 pointer-events-none md:pointer-events-auto">
            <div className="w-12 h-12 bg-brand-orange text-slate-950 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">{COMPANY_INFO.city}</h3>
            <p className="text-gray-400 mb-6 text-xs font-medium">Atendemos Cajamar, Santana de Parnaíba e toda a região com máxima agilidade móvel 24 horas.</p>
            {/* GPS link removed as per instructions - no profile provided */}
         </div>
       </div>
    </section>
  );
};

export default MapSection;
