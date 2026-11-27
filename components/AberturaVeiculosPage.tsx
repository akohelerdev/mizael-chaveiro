
import React, { useEffect } from 'react';
import { m } from 'framer-motion';
import { 
  Phone, ShieldCheck, Car, Wrench, 
  Check, Key, Zap, Clock
} from 'lucide-react';
import { COMPANY_INFO, ABERTURA_TESTIMONIALS } from '../data';
import Testimonials from './Testimonials';
import GalleryCarousel from './GalleryCarousel';
import EmergencyLockoutBanner from './EmergencyLockoutBanner';
import AutomotiveBrandsGrid from './AutomotiveBrandsGrid';
import FAQ from './FAQ';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const AberturaVeiculosPage: React.FC = () => {
  // Reforço para scroll ao topo no mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, vim do site e preciso de um serviço de chaveiro para abertura.")}`;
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
      question: "Vocês fazem abertura de carro?",
      answer: "Sim, somos especialistas em abertura técnica de veículos de todas as marcas e modelos, nacionais e importados, utilizando ferramentas de precisão."
    },
    {
      question: "A chave ficou dentro do carro. É possível fazer a abertura?",
      answer: "Sim! Este é um dos nossos serviços mais comuns. Conseguimos realizar a abertura sem danificar a porta ou o vidro, permitindo que você recupere sua chave rapidamente."
    },
    {
      question: "Vocês fazem abertura de veículos sem danificar?",
      answer: "Sim, nossa prioridade é a abertura limpa. Utilizamos técnicas profissionais de chaveiro automotivo que preservam a integridade do seu veículo."
    },
    {
      question: "Atendem casos de carro trancado?",
      answer: "Com certeza. Se o seu carro trancou sozinho ou você esqueceu a chave lá dentro, basta nos chamar que enviamos um técnico imediatamente."
    },
    {
      question: "Quanto tempo demora para chegar?",
      answer: "Nosso atendimento é emergencial e focado em Cajamar e região. O tempo de chegada varia conforme o trânsito, mas nossa equipe está estrategicamente posicionada para o menor tempo de resposta possível."
    },
    {
      question: "Vocês atendem em Cajamar e região?",
      answer: "Sim, atendemos em Cajamar, Santana de Parnaíba e região com serviço 24 horas para aberturas de emergência."
    }
  ];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* AVALIAÇÕES GOOGLE & EMERGENCY BANNER (FULL BLEED EDGE TO EDGE) */}
      <Testimonials isDark={true} data={ABERTURA_TESTIMONIALS} className="py-12 md:py-16" />

      {/* GRADE DE MONTADORAS LOGO ABAIXO DAS AVALIAÇÕES */}
      <AutomotiveBrandsGrid 
        title="TODOS OS MODELOS"
        subtitle="ATENDEMOS TODAS AS MONTADORAS"
      />

      {/* SEÇÃO URGÊNCIA (ADAPTADA) */}
      <section className="py-20 relative overflow-hidden bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <span className="text-brand-orange font-black text-xs uppercase tracking-[0.4em] mb-4 block">Abertura Emergencial</span>
              <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-none mb-8">
                TRANCOU O CARRO E A <br />
                <span className="text-brand-orange">CHAVE FICOU DENTRO?</span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg font-medium">
                <p>Não perca tempo tentando resolver sozinho e correndo o risco de danificar a pintura ou o mecanismo da porta.</p>
                <p>Nossa equipe de chaveiros especialistas em abertura de veículos está pronta para te atender com agilidade e total profissionalismo.</p>
              </div>
              <div className="mt-10">
                <a 
                  href={whatsappLink}
                  className="inline-flex items-center gap-3 bg-brand-orange text-brand-slate px-8 py-5 rounded-2xl font-black text-lg uppercase italic hover:scale-105 transition-all shadow-[0_10px_30px_rgba(245,158,11,0.3)]"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-brand-slate" />
                  Abrir sem danos Agora
                </a>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-brand-orange/20 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="/assets/aistudio/chaveiro_abertura_de_veiculo_5b765c8c.webp" 
                  alt="Técnico realizando abertura de carro"
                  className="relative z-10 rounded-[2.5rem] shadow-2xl border border-white/10 w-full h-auto aspect-video object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALERIA DE FOTOS */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-6">
        <GalleryCarousel title="Galeria de Aberturas Técnicas sem Danos" images={gallery1} altPrefix="Abertura de Veículo" />
      </section>

      {/* NOVA SEÇÃO — ABERTURA DE CARRO / BENEFÍCIOS */}
      <section className="py-24 bg-brand-slate relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase leading-none mb-8">
                ABERTURA PROFISSIONAL <br />
                <span className="text-brand-orange">SEM DANOS AO VEÍCULO</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {[
                  { title: "TÉCNICA LIMPA", desc: "Métodos modernos que preservam a integridade das borrachas e pintura.", icon: ShieldCheck },
                  { title: "SOCORRO 24H", desc: "Atendimento imediato para situações de esquecimento ou perda de chaves.", icon: Zap },
                  { title: "TODAS AS MARCAS", desc: "Experiência com veículos nacionais e importados de luxo.", icon: Car },
                  { title: "EQUIPAMENTO DE PONTA", desc: "Ferramentas específicas para cada modelo de fechadura automotiva.", icon: Wrench }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-3">
                    <item.icon className="w-8 h-8 text-brand-orange" />
                    <h3 className="font-black italic uppercase text-white tracking-tight">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full max-w-md lg:max-w-none">
              <img 
                src="/assets/aistudio/abertura_automotiva_e3e9c6d7.webp" 
                alt="Abertura de porta de carro profissional"
                className="rounded-[3rem] shadow-2xl border border-white/5 w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <EmergencyLockoutBanner 
        customMessage="Olá, vim do site e preciso de um serviço de chaveiro para abertura."
      />

      {/* MAIN GRID */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto pt-8 md:pt-12 relative z-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic uppercase leading-[0.95] text-white break-words">
                    AGILIDADE &
                  </h2>
                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic uppercase leading-[0.95] text-brand-orange mb-3 break-words">
                    SEGURANÇA
                  </h2>
                  <p className="text-sm sm:text-lg md:text-2xl font-medium uppercase tracking-[0.1em] text-gray-400">
                    ABERTURA DE CARROS EM CAJAMAR
                  </p>
                </div>
                
                <p className="text-gray-300 mb-10 text-lg font-medium leading-relaxed max-w-2xl">
                  Seu carro trancou sozinho ou você esqueceu a chave no contato? Não entre em pânico. Nossa equipe de chaveiros automotivos é especialista em abertura de veículos com total segurança.
                </p>

                <div className="mb-4">
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-black text-base sm:text-lg shadow-[0_8px_20px_rgba(37,211,102,0.25)] hover:bg-[#20bd5a] hover:scale-[1.02] active:scale-[0.98] transition-all text-center whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current flex-shrink-0" />
                    <span>Abrir meu carro agora</span>
                  </a>
                </div>
              </div>
              
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 blur-[120px] -z-0" />
            </div>

            {/* CHECKLIST SECTION */}
            <div className="bg-[#0F172A]/80 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-xl relative overflow-hidden group">
              <div className="flex gap-4 mb-10 items-start relative z-10">
                <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                <h2 className="text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight">
                  ESPECIALISTAS EM ABERTURA DE:
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 mb-12 relative z-10">
                {[
                  "CARROS NACIONAIS E IMPORTADOS",
                  "ABERTURA TÉCNICA SEM DANIFICAR",
                  "RECUPERAÇÃO DE CHAVES DENTRO DO PORTA-MALAS",
                  "ABERTURA DE VEÍCULOS DE CARGA E VANS",
                  "EXTRAÇÃO DE CHAVE QUEBRADA NA FECHADURA",
                  "SOLUÇÕES PARA CHAVES DE PRESENÇA E KEYLESS",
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
                <span>Solicitar Abertura Urgente</span>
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
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Socorro Imediato</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white text-center md:text-left">PRECISA ABRIR <br /> SEU CARRO AGORA?</h3>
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
              ABRIR MEU VEÍCULO AGORA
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
               { label: "CHEGAMOS RÁPIDO", icon: Clock },
               { label: "TÉCNICA LIMPA", icon: Wrench },
               { label: "AUTOMOTIVO & RESIDENCIAL", icon: Key },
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

export default AberturaVeiculosPage;
