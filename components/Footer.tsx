
import React, { useState } from 'react';
import { MapPin, Phone, X } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, STATS, navigateTo, ROUTES } from '../data';
import BrandLogo from './BrandLogo';

type ModalType = 'about' | 'terms' | 'privacy' | null;

const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const closeModal = () => setActiveModal(null);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    
    // Se estiver em outra página, navegar para a Home
    if (window.location.pathname !== '/' && window.location.pathname !== '') {
      navigateTo(ROUTES.HOME);
      if (id !== 'home') {
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        }, 150);
      }
      return;
    }

    // Caso especial para ir ao topo da Home
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const getModalContent = () => {
    switch (activeModal) {
      case 'about':
        return {
          title: "Sobre a Mizael Chaveiro",
          content: (
            <div className="space-y-4 text-gray-700">
              <p>
                A <strong>{COMPANY_INFO.name}</strong> é referência em serviços de chaveiro em Cajamar e região. 
                Com vasta experiência e profissionais qualificados, 
                nossa missão é oferecer segurança, rapidez e confiança aos nossos clientes.
              </p>
              <p>
                Contamos com uma equipe altamente qualificada, equipamentos de última geração e 
                atendimento ágil para suas necessidades. Seja para sua casa, empresa ou veículo, 
                estamos prontos para atender com excelência.
              </p>
              {COMPANY_INFO.address && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mt-4">
                  <p className="font-bold text-brand-dark mb-1">Localização:</p>
                  <p className="text-sm">{COMPANY_INFO.address}</p>
                </div>
              )}
            </div>
          )
        };
      case 'terms':
        return {
          title: "Termos de Uso e Serviço",
          content: (
            <div className="space-y-4 text-gray-700 text-sm">
              <h4 className="font-bold text-brand-dark">1. Solicitação de Serviços</h4>
              <p>Ao solicitar um chaveiro, o cliente confirma ser proprietário ou tener autorização legal para a abertura ou modificação do imóvel/veículo.</p>
              
              <h4 className="font-bold text-brand-dark">2. Orçamentos e Pagamentos</h4>
              <p>Os orçamentos podem variar conforme a complexidade e horário de atendimento. O pagamento deve ser realizado imediatamente após a conclusão do serviço via PIX, dinheiro ou cartão.</p>
              
              <h4 className="font-bold text-brand-dark">3. Prazos de Chegada</h4>
              <p>O tempo estimado de chegada é uma previsão e pode variar devido a trânsito, condições climáticas ou alta demanda.</p>
            </div>
          )
        };
      case 'privacy':
        return {
          title: "Política de Privacidade",
          content: (
            <div className="space-y-4 text-gray-700 text-sm">
              <p>
                A {COMPANY_INFO.name} respeita sua privacidade. Esta política descreve como tratamos seus dados:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Coleta de Dados:</strong> Coletamos apenas dados essenciais para o atendimento (nome, telefone e endereço).</li>
                <li><strong>Uso das Informações:</strong> Seus dados são usados exclusivamente para a execução do serviço e comunicação sobre o pedido.</li>
                <li><strong>Compartilhamento:</strong> Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.</li>
                <li><strong>Segurança:</strong> Adotamos medidas para proteger suas informações durante o atendimento.</li>
              </ul>
              <p className="mt-4 italic">Ao entrar em contato via WhatsApp ou telefone, você concorda com o processamento destes dados para fins de atendimento.</p>
            </div>
          )
        };
      default:
        return { title: "", content: null };
    }
  };

  const modalData = getModalContent();

  return (
    <footer id="contact" className="bg-brand-slate text-gray-300 pt-12 pb-24 border-t border-gray-800 font-sans scroll-mt-28">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Logo Centralizada e Aumentada */}
        <div className="flex flex-col items-center mb-12">
          <div className="bg-slate-950/60 border border-white/10 p-6 sm:p-8 rounded-3xl mb-6 hover:border-brand-orange/40 transition-all shadow-xl">
            <BrandLogo variant="footer" />
          </div>
          <p className="text-center max-w-lg text-gray-400 font-medium text-sm sm:text-base">
            Referência em Cajamar e região para serviços de chaveiro com excelência, rapidez e total segurança 24 horas.
          </p>
        </div>

        {/* CENTRAL DE SERVIÇOS & ESPECIALIDADES (SITEMAP ESTRATÉGICO) */}
        <div className="border-t border-white/10 pt-10 pb-8 my-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-4 bg-brand-orange"></div>
            <p className="text-white font-black uppercase tracking-wider text-xs sm:text-sm">
              Especialidades Técnicas & Páginas Rápidas
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-3 text-xs">
            <div>
              <p className="text-brand-orange font-bold text-[10px] uppercase tracking-wider mb-2">Automotivo</p>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/automotivo" className="hover:text-white transition-colors">Chaveiro Automotivo 24h</a></li>
                <li><a href="/chave-presencial" className="hover:text-white transition-colors">Chave Presencial / Smart Key</a></li>
                <li><a href="/chave-canivete" className="hover:text-white transition-colors">Chave Canivete Automotiva</a></li>
                <li><a href="/chaves-codificadas" className="hover:text-white transition-colors">Chaves Codificadas / Chip</a></li>
                <li><a href="/abertura-de-veiculos" className="hover:text-white transition-colors">Abertura de Veículos sem Danos</a></li>
              </ul>
            </div>

            <div>
              <p className="text-brand-orange font-bold text-[10px] uppercase tracking-wider mb-2">Residencial & Comercial</p>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/troca-de-fechaduras" className="hover:text-white transition-colors">Troca de Fechaduras 24h</a></li>
                <li><a href="/troca-de-fechaduras" className="hover:text-white transition-colors">Instalação Fechadura Digital</a></li>
                <li><a href="/troca-de-fechaduras" className="hover:text-white transition-colors">Troca de Segredo & Cilindro</a></li>
                <li><a href="/" className="hover:text-white transition-colors">Abertura de Portas & Portões</a></li>
              </ul>
            </div>

            <div>
              <p className="text-brand-orange font-bold text-[10px] uppercase tracking-wider mb-2">Motos & Urgência</p>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/motos" className="hover:text-white transition-colors">Chaveiro de Motos / Smart Key</a></li>
                <li><a href="/" className="hover:text-white transition-colors">Chaveiro Perto de Mim 24h</a></li>
                <li><a href="/" className="hover:text-white transition-colors">Plantão Emergencial</a></li>
              </ul>
            </div>

            <div>
              <p className="text-brand-orange font-bold text-[10px] uppercase tracking-wider mb-2">Cidades & Regiões</p>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/" className="text-white hover:text-brand-orange font-bold transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange inline-block"></span>
                    Chaveiro em Cajamar - SP (Home)
                  </a>
                </li>
                <li>
                  <a href="/santana-de-parnaiba" className="text-white hover:text-brand-orange font-bold transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange inline-block"></span>
                    Chaveiro em Santana de Parnaíba - SP
                  </a>
                </li>
                <li><span className="text-gray-300 font-medium">Chaveiro Polvilho & Jordanésia</span></li>
                <li><span className="text-gray-300 font-medium">Chaveiro Portal dos Ipês & Alphaville</span></li>
                <li><span className="text-gray-300 font-medium">Altos de Jordanésia & Fazendinha</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-t border-white/5 pt-12">
          {/* Contact */}
          <div className="col-span-1">
            <p className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <span className="w-1 h-4 bg-brand-orange inline-block"></span> Contato
            </p>
            <ul className="space-y-4">
              {COMPANY_INFO.address && (
                <li className="flex items-start gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-brand-orange flex-shrink-0 mt-1" />
                  {COMPANY_INFO.addressLink ? (
                    <a 
                      href={COMPANY_INFO.addressLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sm leading-relaxed hover:text-brand-orange transition-colors underline underline-offset-4 decoration-brand-orange/40"
                      title="Abrir no Google Maps"
                    >
                      {COMPANY_INFO.address} (Ver no Google Maps)
                    </a>
                  ) : (
                    <span className="text-sm leading-relaxed">{COMPANY_INFO.address}</span>
                  )}
                </li>
              )}
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-brand-orange flex-shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`} className="hover:text-brand-orange transition-colors font-bold">
                  {COMPANY_INFO.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="col-span-1">
             <p className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
               <span className="w-1 h-4 bg-brand-orange inline-block"></span> Navegação
             </p>
             <ul className="grid grid-cols-2 gap-y-3 text-sm">
               <li>
                 <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-brand-orange transition-colors">Início</a>
               </li>
               <li>
                 <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-brand-orange transition-colors">Serviços</a>
               </li>
               <li>
                 <a href="#testimonials" onClick={(e) => scrollToSection(e, 'testimonials')} className="hover:text-brand-orange transition-colors">Depoimentos</a>
               </li>
               <li>
                  <button onClick={() => setActiveModal('about')} className="hover:text-brand-orange transition-colors text-left">Sobre Nós</button>
               </li>
               <li>
                 <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-brand-orange transition-colors">Contato</a>
               </li>
               <li>
                 <button onClick={() => setActiveModal('terms')} className="hover:text-brand-orange transition-colors text-left">Termos</button>
               </li>
             </ul>
          </div>

          <div className="col-span-1">
            <p className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <span className="w-1 h-4 bg-brand-orange inline-block"></span> Atendimento
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Equipe técnica disponível para atendimentos emergenciais em Cajamar, Santana de Parnaíba e região.
            </p>
            <div className="flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-widest">
              <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse"></div>
              Chaveiro de Plantão
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 font-bold uppercase tracking-widest gap-4">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p>© {new Date().getFullYear()} Mizael Chaveiro. Todos os direitos reservados.</p>
            <p className="normal-case tracking-normal font-black text-[12px] mt-1">
              Feito por <a href="https://wa.me/5541999407934" target="_blank" rel="noopener noreferrer" className="text-white hover:text-brand-orange transition-all underline decoration-brand-orange decoration-2 underline-offset-4 bg-brand-orange/10 px-2 py-1 rounded">Alexandre Koheler</a>
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-6 items-center">
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-brand-green rounded-full"></div>
               Segurança SSL
             </div>
             <button onClick={() => setActiveModal('privacy')} className="hover:text-white transition-colors">Privacidade</button>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {activeModal && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="bg-brand-slate text-white px-6 py-4 flex justify-between items-center">
                <h3 className="text-xl font-bold">{modalData.title}</h3>
                <button 
                  onClick={closeModal}
                  className="p-1 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {modalData.content}
              </div>

              <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                <button 
                  onClick={closeModal}
                  className="px-6 py-2 bg-brand-slate text-white rounded-lg hover:bg-brand-blue transition-colors font-bold text-xs uppercase tracking-widest"
                >
                  Fechar
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
