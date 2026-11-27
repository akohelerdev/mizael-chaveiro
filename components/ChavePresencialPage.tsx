import React, { useEffect } from 'react';
import { m } from 'framer-motion';
import { 
  Phone, ShieldCheck, Car, Wrench, 
  Check, Key, Zap
} from 'lucide-react';
import { COMPANY_INFO, PRESENCIAL_TESTIMONIALS, GALLERY_IMAGES } from '../data';
import Testimonials from './Testimonials';
import GalleryCarousel from './GalleryCarousel';
import EmergencyLockoutBanner from './EmergencyLockoutBanner';
import FAQ from './FAQ';
import AutomotiveBrandsGrid from './AutomotiveBrandsGrid';
import { Testimonial } from '../types';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const ChavePresencialPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Schema JSON-LD
    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Chave Presencial e Smart Key em Cajamar e região - Mizael Chaveiro",
      "provider": {
        "@type": "LocalBusiness",
        "name": COMPANY_INFO.name,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": COMPANY_INFO.address
        },
        "telephone": COMPANY_INFO.phone
      },
      "description": "Programação, cópia e reparo de chaves de presença, smart keys e sistemas keyless. Atendimento técnico no local em Cajamar e região.",
      "serviceType": "Chaveiro Automotivo Especializado",
      "areaServed": "Cajamar e região"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site da Mizael Chaveiro e preciso de um serviço de chaveiro automotivo para minha chave presencial")}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const gallery = GALLERY_IMAGES;


  const faqItems = [
    {
      question: "O que é uma chave de presença (Smart Key)?",
      answer: "É uma chave que permite abrir e ligar o veículo apenas por proximidade, sem precisar inseri-la na fechadura ou ignição. Trabalhamos com toda essa tecnologia."
    },
    {
      question: "Perdi minha Smart Key, preciso levar o carro na concessionária?",
      answer: "Não! Nós vamos até onde o carro está e fazemos a programação de uma nova chave inteligente no local, economizando tempo e custo de guincho."
    },
    {
      question: "Fazem cópia de chaves Keyless para carros importados?",
      answer: "Sim, somos especialistas em marcas premium como BMW, Mercedes, Audi, Volvo, Land Rover e outras, com equipamentos originais para codificação."
    },
    {
      question: "O sinal da minha chave presencial está fraco, o que pode ser?",
      answer: "Pode ser bateria fraca ou falha no circuito interno. Fazemos o teste e reparo da sua chave inteligente na hora."
    },
    {
      question: "Quanto tempo demora para fazer uma nova chave inteligente?",
      answer: "Geralmente entre 30 a 60 minutos, dependendo do modelo do veículo e da complexidade do sistema de segurança."
    },
    {
      question: "É seguro fazer a cópia da chave fora da concessionária?",
      answer: "Sim, utilizamos equipamentos criptografados de alta segurança que garantem que apenas a nova chave funcione no seu veículo, bloqueando chaves perdidas se necessário."
    }
  ];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* AVALIAÇÕES GOOGLE */}
      <Testimonials isDark={true} data={PRESENCIAL_TESTIMONIALS} className="py-12 md:py-16" />

      {/* GRADE DE MONTADORAS LOGO ABAIXO DAS AVALIAÇÕES */}
      <AutomotiveBrandsGrid 
        title="TODOS OS MODELOS"
        subtitle="CHAVES PRESENCIAIS DE TODAS AS MONTADORAS"
      />

      {/* GALERIA DE FOTOS */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-6">
        <GalleryCarousel title="Galeria de Chaves Presenciais e Smart Keys" images={gallery} altPrefix="Chave Presencial" />
      </section>

      {/* DOR/SOLUÇÃO IMEDIATA */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-12 border-t border-white/5">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-black uppercase italic text-white mb-4">
            PERDEU OU DANIFICOU SUA CHAVE INTELIGENTE?
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
            Especialistas em sistemas Keyless, Smart Keys e Chaves de Presença. Programação avançada e codificação no local para veículos de todas as marcas, nacionais e importados.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["Smart Key", "Keyless System", "Chave Inteligente", "Presença"].map((badge, idx) => (
              <div key={idx} className="bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmergencyLockoutBanner 
        customMessage="Olá, vim do site e preciso de um serviço de chaveiro automotivo para minha chave presencial"
      />

      {/* MAIN GRID */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto pt-8 md:pt-12 relative z-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            {/* CHECKLIST SECTION */}
            <div className="bg-[#0F172A] border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="flex gap-4 mb-10 items-start relative z-10">
                <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                <h2 className="text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight">
                  ESPECIALISTA EM CHAVES DE ALTA TECNOLOGIA:
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-y-5 mb-12 relative z-10">
                {[
                  "CÓPIA DE CHAVE DE PRESENÇA (SMART KEY)",
                  "PROGRAMAÇÃO DE SISTEMAS KEYLESS",
                  "CONFECÇÃO DE CHAVE INTELIGENTE DO ZERO (TODAS PERDIDAS)",
                  "REPARO EM CIRCUITOS DE CHAVES PRESENCIAIS",
                  "TROCA DE BATERIAS E CARCAÇAS ESPECIAIS",
                  "CODIFICAÇÃO PARA TODAS AS MARCAS PREMIUM",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                    </div>
                    <span className="font-black text-sm md:text-base text-gray-200 uppercase italic tracking-tight">{item}</span>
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
                <span>Solicitar Orçamento de Smart Key</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <m.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0F172A] border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              <div className="mb-8">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Especialista Smart Key</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white text-center md:text-left">PRECISA DE UMA <br /> CHAVE NOVA?</h3>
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
              className="flex flex-col items-center justify-center gap-1 bg-brand-orange text-brand-slate w-full py-8 rounded-[2rem] font-black text-2xl uppercase italic shadow-xl hover:bg-brand-orange/90 transition-all text-center leading-tight"
            >
              <WhatsAppIcon className="w-8 h-8 fill-brand-slate mb-1" />
              ORÇAMENTO SMART KEY AGORA
            </a>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQ items={faqItems} />

      {/* FOOTER INFO */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 md:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { label: "SMART TECHNOLOGY", icon: Zap },
               { label: "SISTEMAS KEYLESS", icon: Car },
               { label: "QUALIDADE PREMIUM", icon: ShieldCheck },
               { label: "CÓPIA NA HORA", icon: Key },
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

export default ChavePresencialPage;
