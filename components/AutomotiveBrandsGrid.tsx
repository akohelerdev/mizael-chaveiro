import React from 'react';

interface AutomotiveBrandsGridProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const AutomotiveBrandsGrid: React.FC<AutomotiveBrandsGridProps> = ({
  title = "TODOS OS MODELOS",
  subtitle = "ATENDEMOS TODAS AS MONTADORAS",
  className = "py-12 md:py-16 px-4"
}) => {
  return (
    <section className={`relative z-10 max-w-5xl mx-auto ${className}`}>
      <div className="bg-slate-950/70 backdrop-blur-md border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 text-center text-white shadow-2xl hover:border-brand-orange/30 transition-all duration-300">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic mb-2 leading-tight text-white tracking-tight drop-shadow-md">
          {title}
        </h2>
        <p className="text-brand-orange font-bold text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] mb-8 sm:mb-10">
          {subtitle}
        </p>
        
        <div className="flex flex-col items-center justify-center">
          <div className="bg-black/60 border border-white/5 p-4 sm:p-6 rounded-2xl max-w-xl w-full shadow-inner">
            <img 
              src="/assets/aistudio/marcas_atendidas_chaveiro_automotivo_3eae2650.webp" 
              alt="Marcas e Montadoras Atendidas" 
              className="w-full h-auto object-contain mx-auto"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="mt-6 text-gray-300 font-black text-sm sm:text-base uppercase tracking-widest">
            E OUTRAS
          </p>
        </div>
      </div>
    </section>
  );
};

export default AutomotiveBrandsGrid;
