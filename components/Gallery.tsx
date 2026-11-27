import React, { useRef, useState, useEffect, useCallback } from 'react';
import { GALLERY_IMAGES } from '../data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [userControlled, setUserControlled] = useState(false);

  // Refs para acesso imediato dentro do loop de animação sem problemas de closures
  const userControlledRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isMouseDownRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Função para parar a rolagem automática e dar controle total ao usuário
  const takeControl = useCallback(() => {
    userControlledRef.current = true;
    setUserControlled(true);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    takeControl();
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = current.clientWidth * 0.75;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Rolagem automática contínua e suave pixel a pixel via requestAnimationFrame
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animFrameId: number;
    let scrollPos = container.scrollLeft;
    let lastTime = performance.now();
    // Velocidade de rolagem (~65 pixels por segundo)
    const speed = 1.1;

    const tick = (now: number) => {
      if (userControlledRef.current) return;

      const elapsed = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isHoveredRef.current && !isMouseDownRef.current && container) {
        const delta = (elapsed / 16.66) * speed;
        scrollPos += delta;

        const maxScroll = container.scrollWidth - container.clientWidth;
        if (maxScroll > 10) {
          if (scrollPos >= maxScroll - 2) {
            scrollPos = 0;
            container.scrollLeft = 0;
          } else {
            container.scrollLeft = Math.floor(scrollPos);
          }
        }
      } else if (container) {
        // Sincroniza a posição quando pausado
        scrollPos = container.scrollLeft;
      }

      animFrameId = requestAnimationFrame(tick);
    };

    animFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  // Handlers para Desktop (Mouse)
  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    isMouseDownRef.current = false;
    setIsMouseDown(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    takeControl();
    isMouseDownRef.current = true;
    setIsMouseDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftState(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
    setIsMouseDown(false);
  };

  // Handlers para Mobile (Touch) - Distingue scroll vertical (página) de horizontal (carrossel)
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.touches[0];
    const diffX = Math.abs(touch.clientX - touchStartRef.current.x);
    const diffY = Math.abs(touch.clientY - touchStartRef.current.y);

    // Se o movimento for predominantemente horizontal, o usuário está arrastando a galeria
    if (diffX > 10 && diffX > diffY) {
      takeControl();
    }
    // NUNCA chamar e.preventDefault() aqui para permitir o scroll vertical nativo da página
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
  };

  return (
    <section 
      className="py-6 bg-transparent relative select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="relative group/carousel">
          {/* Scroll Controls (Left Arrow) */}
          <button 
            type="button"
            onClick={() => scroll('left')}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-slate-950/90 border border-white/20 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-200 hover:bg-brand-orange hover:text-slate-950 hover:scale-110 active:scale-95 focus:outline-none"
            aria-label="Rolar galeria para esquerda"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div 
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={() => takeControl()}
            className={`flex gap-6 overflow-x-auto hide-scrollbar py-4 px-1 rounded-3xl ${
              userControlled
                ? 'snap-x snap-mandatory scroll-smooth cursor-grab'
                : 'scroll-auto cursor-pointer'
            } ${isMouseDown ? 'cursor-grabbing' : ''}`}
            style={{ 
              WebkitOverflowScrolling: 'touch',
              // touchAction pan-y garante que arrastar a tela para baixo ou para cima no celular NUNCA trave a tela
              touchAction: 'pan-y'
            }}
          >
            {GALLERY_IMAGES.map((img, index) => {
              let sanitizedSrc = img;
              try {
                sanitizedSrc = decodeURI(img).replace(/ /g, '%20');
              } catch {
                sanitizedSrc = img;
              }
              return (
                <div 
                  key={index} 
                  className={`flex-shrink-0 w-72 sm:w-80 md:w-96 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative border border-white/10 bg-slate-950/60 hover:border-brand-orange/40 transition-all duration-300 ${
                    userControlled ? 'snap-start' : ''
                  }`}
                  style={{ touchAction: 'pan-y' }}
                >
                  <img 
                    src={sanitizedSrc} 
                    alt={`Trabalho Técnico ${index + 1}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 pointer-events-none"
                    loading="lazy"
                    decoding="async"
                    width="384"
                    height="288"
                    draggable="false"
                  />
                </div>
              );
            })}
          </div>

          {/* Scroll Controls (Right Arrow) */}
          <button 
            type="button"
            onClick={() => scroll('right')}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-slate-950/90 border border-white/20 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-200 hover:bg-brand-orange hover:text-slate-950 hover:scale-110 active:scale-95 focus:outline-none"
            aria-label="Rolar galeria para direita"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;