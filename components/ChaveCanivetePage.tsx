import React, { useEffect } from 'react';
import { m } from 'framer-motion';
import { 
  Phone, ShieldCheck, Car, Wrench, 
  Check, Key, Zap, Clock
} from 'lucide-react';
import { COMPANY_INFO, CANIVETE_TESTIMONIALS } from '../data';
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

const ChaveCanivetePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Schema JSON-LD
    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Chave Canivete em Cajamar e região",
      "provider": {
        "@type": "LocalBusiness",
        "name": COMPANY_INFO.name,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": COMPANY_INFO.address
        },
        "telephone": COMPANY_INFO.phone
      },
      "description": "Conserto, cópia e troca de chave canivete para todas as marcas. Atendimento no local, 24h, em Cajamar e região.",
      "serviceType": "Chaveiro Automotivo",
      "areaServed": "Cajamar e região"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quanto custa uma chave canivete?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O valor varia por marca, modelo e tipo de conserto. Envie o modelo do seu carro pelo WhatsApp e te passamos o orçamento na hora."
          }
        },
        {
          "@type": "Question",
          "name": "Fazem cópia de chave canivete no local?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, fazemos cópia e codificação direto no local, sem precisar rebocar o carro."
          }
        },
        {
          "@type": "Question",
          "name": "Minha chave canivete travou, o que eu faço?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chame no WhatsApp que enviamos um técnico até você. Na maioria dos casos resolvemos na hora."
          }
        },
        {
          "@type": "Question",
          "name": "O botão da minha chave canivete estragou, tem conserto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, fazemos reparo do mecanismo de destravar sem precisar trocar a chave inteira."
          }
        },
        {
          "@type": "Question",
          "name": "Consertam chave canivete de qualquer marca?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, atendemos nacionais e importados: BMW, Mercedes, Audi, Toyota, Honda, Hyundai, Volkswagen, Fiat e outras."
          }
        },
        {
          "@type": "Question",
          "name": "Minha chave canivete quebrou, dá pra consertar ou preciso de uma nova?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Na maioria dos casos conseguimos consertar. Avaliamos no local e te falamos a melhor opção."
          }
        },
        {
          "@type": "Question",
          "name": "Atendem 24 horas para chave canivete?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, atendimento técnico disponível 24 horas em Cajamar, Santana de Parnaíba e região."
          }
        },
        {
          "@type": "Question",
          "name": "Preciso levar o carro até vocês ou vocês vão até mim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Vamos até você. Atendimento técnico no local, com total comodidade para você."
          }
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify([schema, faqSchema]);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site e preciso de um serviço de chaveiro automotivo para minha chave canivete.")}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const gallery1 = [
    "/assets/aistudio/chaveiro__14__81843189.webp",
    "/assets/aistudio/chaveiro__15__dda6cb28.webp",
    "/assets/aistudio/chaveiro__13__366ecc04.webp",
    "/assets/aistudio/chaveiro__12__3470a65c.webp",
    "/assets/aistudio/chaveiro__1__a42b7bff.webp",
    "/assets/aistudio/copia_de_chave_presen_a_e926370f.webp",
    "/assets/aistudio/copia_de_chave_canivete_c32c3b5f.webp",
    "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
    "/assets/aistudio/chave_codificada_61bbf99e.webp",
    "/assets/aistudio/chaveiro_automotivo_d128a69e.webp",
    "/assets/aistudio/chaveiro_perto_de_mim_810bc103.webp",
    "/assets/aistudio/chaveiro_por_perto_a70100ed.webp",
    "/assets/aistudio/chaveiro_urgente_bb7a0916.webp",
    "/assets/aistudio/telefone_de_chaveiro_3353b581.webp",
    "/assets/aistudio/preciso_de_um_chaveiro_deb6c779.webp"
  ];


  const faqItems = [
    {
      question: "Quanto custa uma chave canivete?",
      answer: "O valor varia por marca, modelo e tipo de conserto. Envie o modelo do seu carro pelo WhatsApp e te passamos o orçamento na hora."
    },
    {
      question: "Fazem cópia de chave canivete no local?",
      answer: "Sim, fazemos cópia e codificação direto no local, sem precisar rebocar o carro."
    },
    {
      question: "Minha chave canivete travou, o que eu faço?",
      answer: "Chame no WhatsApp que enviamos um técnico até você. Na maioria dos casos resolvemos na hora."
    },
    {
      question: "O botão da minha chave canivete estragou, tem conserto?",
      answer: "Sim, fazemos reparo do mecanismo de destravar sem precisar trocar a chave inteira."
    },
    {
      question: "Consertam chave canivete de qualquer marca?",
      answer: "Sim, atendemos nacionais e importados: BMW, Mercedes, Audi, Toyota, Honda, Hyundai, Volkswagen, Fiat e outras."
    },
    {
      question: "Minha chave canivete quebrou, dá pra consertar ou preciso de uma nova?",
      answer: "Na maioria dos casos conseguimos consertar. Avaliamos no local e te falamos a melhor opção."
    },
    {
      question: "Atendem 24 horas para chave canivete?",
      answer: "Sim, atendimento técnico disponível 24 horas em Cajamar, Santana de Parnaíba e região."
    },
    {
      question: "Preciso levar o carro até vocês ou vocês vão até mim?",
      answer: "Vamos até você. Atendimento técnico no local, com total comodidade para você."
    }
  ];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* AVALIAÇÕES GOOGLE */}
      <Testimonials isDark={true} data={CANIVETE_TESTIMONIALS} className="py-12 md:py-16" />

      {/* GRADE DE MONTADORAS LOGO ABAIXO DAS AVALIAÇÕES */}
      <AutomotiveBrandsGrid 
        title="TODOS OS MODELOS"
        subtitle="CHAVES CANIVETE DE TODAS AS MONTADORAS"
      />

      {/* GALERIA DE FOTOS */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-6">
        <GalleryCarousel title="Galeria de Chaves Canivete" images={gallery1} altPrefix="Chave Canivete" />
      </section>

      {/* DOR/SOLUÇÃO IMEDIATA */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-12 border-t border-white/5">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-black uppercase italic text-white mb-4">
            SUA CHAVE CANIVETE QUEBROU OU PAROU DE FUNCIONAR?
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
            Lâmina travada, botão de destravar que não sai mais, chave quebrada na fechadura ou canivete que parou de ligar o carro — resolvemos com rapidez e profissionais identificados, para qualquer marca.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["Conserto no local", "Sem reboque", "Atendimento 24h"].map((badge, idx) => (
              <div key={idx} className="bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmergencyLockoutBanner 
        customMessage="Olá, vim do site e preciso de um serviço de chaveiro automotivo para minha chave canivete."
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
                  TECNOLOGIA DE ÚLTIMA GERAÇÃO PARA:
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-y-5 mb-12 relative z-10">
                {[
                  "CONSERTO DE CHAVE CANIVETE QUEBRADA",
                  "TROCA DE LÂMINA CANIVETE",
                  "REPARO DE CHAVE CANIVETE QUE PAROU DE FUNCIONAR",
                  "CÓPIA DE CHAVE CANIVETE",
                  "CODIFICAÇÃO DE CHAVE CANIVETE",
                  "TRANSFORMAR CHAVE COMUM EM CANIVETE",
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
                <span>Chamar no WhatsApp</span>
              </a>
            </div>

            <div className="bg-[#0F172A] border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-8 md:p-12 shadow-xl backdrop-blur-sm">
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase italic mb-6">
                QUANTO CUSTA UMA CHAVE CANIVETE?
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                O valor varia conforme marca, modelo e tipo de conserto necessário. Chame agora no WhatsApp e receba o orçamento na hora, sem compromisso.
              </p>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-black text-lg shadow-lg hover:bg-[#20bd5a] transition-all"
              >
                <WhatsAppIcon className="w-6 h-6 fill-current" />
                <span>Chamar no WhatsApp</span>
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
              className="flex flex-col items-center justify-center gap-1 bg-brand-orange text-brand-slate w-full py-8 rounded-[2rem] font-black text-2xl uppercase italic shadow-xl hover:bg-brand-orange/90 transition-all text-center leading-tight"
            >
              <WhatsAppIcon className="w-8 h-8 fill-brand-slate mb-1" />
              SOLICITAR ORÇAMENTO AGORA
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
               { label: "CHAVEIRO IDENTIFICADO", icon: ShieldCheck },
               { label: "NACIONAIS & IMPORTADOS", icon: Car },
               { label: "TÉCNICA LIMPA", icon: Wrench },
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

export default ChaveCanivetePage;
