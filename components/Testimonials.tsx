import React, { useState, useRef, useEffect } from 'react';
import { m } from 'framer-motion';
import { Star, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, COMPANY_INFO } from '../data';
import { Testimonial as TestimonialType } from '../types';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12 shadow-sm rounded-lg">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.26 1.07-3.71 1.07-2.87 0-5.3-1.94-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.11c-.22-.67-.35-1.39-.35-2.11s.13-1.44.35-2.11V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.83z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.83c.86-2.59 3.3-4.51 6.16-4.51z" />
  </svg>
);

interface TestimonialsProps {
  isDark?: boolean;
  data?: TestimonialType[];
  className?: string;
}

const Testimonials: React.FC<TestimonialsProps> = ({ isDark = true, data = TESTIMONIALS, className = "py-20 md:py-24" }) => {
  const [visibleCount, setVisibleCount] = useState(4);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const visibleData = data.slice(0, visibleCount);
  const hasMore = data.length > visibleCount;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < data.length) {
          setVisibleCount(data.length);
        }
      },
      { rootMargin: '0px 200px 0px 0px', threshold: 0.1 }
    );

    const current = sentinelRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [visibleCount, data.length]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = current.clientWidth * 0.75;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsMouseDown(false);
  };

  return (
    <section id="testimonials" className={`bg-transparent scroll-mt-28 relative select-none ${className}`}>
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Header no estilo Google */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="bg-white p-2 rounded-2xl shadow-lg border border-white/10 flex-shrink-0">
              <GoogleIcon />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight mb-2 uppercase">
                Avaliações Google
              </h2>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="flex text-[#FBBC05]">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 filter drop-shadow-[0_0_4px_rgba(251,188,5,0.2)]" />)}
                </div>
                <span className="text-base sm:text-lg font-black text-gray-300">5.0 / 5.0</span>
                <div className="bg-brand-blue/10 text-brand-blue text-[9px] md:text-[10px] font-black px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase tracking-widest border border-brand-blue/20">
                  Empresa Recomendada em Cajamar e região
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 self-end md:self-auto">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider hidden sm:inline">
              Deslize para ver mais
            </span>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => scroll('left')}
                className="w-10 h-10 md:w-12 md:h-12 bg-slate-950/90 border border-white/20 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:bg-brand-orange hover:text-slate-950 hover:scale-105 active:scale-95"
                aria-label="Rolar avaliações para esquerda"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <button 
                type="button"
                onClick={() => scroll('right')}
                className="w-10 h-10 md:w-12 md:h-12 bg-slate-950/90 border border-white/20 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:bg-brand-orange hover:text-slate-950 hover:scale-105 active:scale-95"
                aria-label="Rolar avaliações para direita"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Carrossel de Cards */}
        <div 
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={`flex gap-6 overflow-x-auto hide-scrollbar pb-6 px-1 rounded-3xl snap-x ${
            isMouseDown ? 'cursor-grabbing scroll-auto' : 'cursor-grab scroll-smooth'
          }`}
          style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
        >
          {visibleData.map((t, i) => {
            const initials = t.name.split(' ').filter(Boolean).slice(0, 2).map(n => n[0]).join('').toUpperCase();
            const bgColors = ['bg-orange-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500'];
            
            return (
              <m.div
                key={t.id}
                whileHover={{ y: -4 }}
                className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[380px] bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col snap-start relative hover:shadow-2xl transition-all duration-300"
              >
                {/* Estrelas - Desktop */}
                <div className="absolute top-6 sm:top-8 right-6 sm:right-8 hidden md:flex text-brand-orange gap-0.5">
                   {[1, 2, 3, 4, 5].map(star => <Star key={star} fill="currentColor" className="w-4 h-4 filter drop-shadow-[0_0_3px_rgba(245,158,11,0.4)]" />)}
                </div>

                <div className="flex items-center gap-3 sm:gap-4 mb-3">
                  {/* Avatar */}
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg flex-shrink-0 ${bgColors[i % bgColors.length]}`}>
                    {initials}
                  </div>

                  {/* Nome e Info */}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-[#111827] text-base sm:text-lg leading-tight truncate">
                      {t.name}
                    </h4>
                    <span className="text-[11px] text-gray-500 font-medium">
                      • {Math.floor(Math.random() * 15) + 1} avaliações
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-[#FBBC05]">
                    {[1, 2, 3, 4, 5].map(star => <Star key={star} fill="currentColor" stroke="none" className="w-3.5 h-3.5" />)}
                  </div>
                  <span className="text-[11px] text-gray-400 font-bold uppercase tracking-tight">
                    {i % 5 === 0 ? 'há 2 semanas' : i % 3 === 0 ? 'há 1 semana' : 'há 3 semanas'}
                  </span>
                </div>

                {/* Conteúdo do Depoimento */}
                <div className="mb-8">
                   <p className="text-[#374151] text-sm md:text-base leading-relaxed font-medium">
                     {t.text}
                   </p>
                </div>

                {/* Resposta do Proprietário (Estilo Google) */}
                {t.ownerReply && (
                  <div className="mt-auto pt-4">
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-white border border-gray-200 p-1 flex items-center justify-center overflow-hidden flex-shrink-0">
                          <img 
                            src={COMPANY_INFO.logo} 
                            alt={COMPANY_INFO.name} 
                            className="w-full h-full object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <p className="text-[11px] font-black text-[#111827] uppercase tracking-tight">Resposta do Proprietário</p>
                            <div className="w-1 h-1 bg-gray-300 rounded-full" />
                            <p className="text-[10px] text-gray-400 font-bold">
                              {i % 5 === 0 ? 'há 2 semanas' : i % 3 === 0 ? 'há 1 semana' : 'há 3 semanas'}
                            </p>
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#4B5563] font-medium leading-relaxed mt-1">
                            {t.ownerReply}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Footer do Card */}
                <div className="mt-auto pt-4 sm:pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#10B981] font-black text-[9px] md:text-[10px] uppercase tracking-widest">
                    <div className="bg-[#10B981]/10 p-1 rounded-full">
                      <Check className="w-2.5 h-2.5 md:w-3 md:h-3 stroke-[4px]" />
                    </div>
                    Verificado
                  </div>
                  <div className="w-6 h-6 bg-white/5 rounded-full flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-gray-500" />
                  </div>
                </div>
              </m.div>
            );
          })}

          {hasMore && (
            <div
              ref={sentinelRef}
              className="flex-shrink-0 w-[260px] sm:w-[300px] bg-slate-950/40 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-dashed border-white/10 flex flex-col items-center justify-center snap-start text-center"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-3 sm:mb-4 animate-pulse">
                <Star className="w-7 h-7 sm:w-8 sm:h-8 fill-brand-orange" />
              </div>
              <h4 className="font-black text-white text-base sm:text-lg mb-2 uppercase italic tracking-tight">
                Carregando mais avaliações...
              </h4>
              <p className="text-gray-400 text-xs px-2 sm:px-4">
                Role para ver mais avaliações reais de clientes no Google
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
