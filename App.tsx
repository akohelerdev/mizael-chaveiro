
import React, { useEffect, useState, Suspense, lazy } from 'react';
import { LazyMotion } from 'framer-motion';
import StickyBar from './components/StickyBar';

const loadFeatures = () =>
  import('framer-motion').then(res => res.domAnimation);
import Hero from './components/Hero';
import AutomotiveBrandsGrid from './components/AutomotiveBrandsGrid';
import { ChavesCodificadasHero } from './components/ChavesCodificadasHero';
import { ChaveCaniveteHero } from './components/ChaveCaniveteHero';
import { ChavePresencialHero } from './components/ChavePresencialHero';
import { AberturaVeiculosHero } from './components/AberturaVeiculosHero';
import Services from './components/Services';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

import { COMPANY_INFO, ROUTES } from './data';

// Lazy load non-critical components
const AutomotivePage = lazy(() => import('./components/AutomotivePage'));
const ChavesCodificadasPage = lazy(() => import('./components/ChavesCodificadasPage'));
const ChaveCanivetePage = lazy(() => import('./components/ChaveCanivetePage'));
const ChavePresencialPage = lazy(() => import('./components/ChavePresencialPage'));
const AberturaVeiculosPage = lazy(() => import('./components/AberturaVeiculosPage'));
const MotosPage = lazy(() => import('./components/MotosPage'));
const FechadurasPage = lazy(() => import('./components/FechadurasPage'));
const SantanaDeParnaibaPage = lazy(() => import('./components/SantanaDeParnaibaPage'));
const Features = lazy(() => import('./components/Features'));
const Gallery = lazy(() => import('./components/Gallery'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const MapSection = lazy(() => import('./components/MapSection'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const FAQ = lazy(() => import('./components/FAQ'));
const FinalCTA = lazy(() => import('./components/FinalCTA'));
const EmergencyLockoutBanner = lazy(() => import('./components/EmergencyLockoutBanner'));

const getNormalizedPath = () => {
  const pathname = window.location.pathname.toLowerCase().split('?')[0].split('#')[0];
  const path = pathname.replace(/\/+$/, '') || '/';
  return path;
};

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(getNormalizedPath());

  // Compatibilidade retroativa para rotas em Hash (#rota ou #/rota -> /rota)
  useEffect(() => {
    const handleHashRedirect = () => {
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase().split('?')[0].replace(/\/+$/, '');
      const hashToPathMap: Record<string, string> = {
        'automotivo': ROUTES.AUTOMOTIVO,
        'abertura-de-veiculos': ROUTES.ABERTURA_VEICULOS,
        'chaves-codificadas': ROUTES.CHAVES_CODIFICADAS,
        'chave-canivete': ROUTES.CHAVE_CANIVETE,
        'chave-presencial': ROUTES.CHAVE_PRESENCIAL,
        'motos': ROUTES.MOTOS,
        'troca-de-fechaduras': ROUTES.TROCA_FECHADURAS,
        'santana-de-parnaiba': ROUTES.SANTANA_DE_PARNAIBA,
      };

      if (rawHash && hashToPathMap[rawHash]) {
        const cleanPath = hashToPathMap[rawHash];
        window.history.replaceState({}, '', cleanPath);
        setCurrentPath(cleanPath);
      }
    };

    handleHashRedirect();
    window.addEventListener('hashchange', handleHashRedirect);
    return () => window.removeEventListener('hashchange', handleHashRedirect);
  }, []);

  // Monitorar popstate (voltar / avançar do navegador)
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getNormalizedPath());
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Interceptador global de cliques para rotas limpas HTML5
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      const targetAttr = target.getAttribute('target');

      // Se for link interno com rota limpa (/rota) e sem target="_blank"
      if (href && href.startsWith('/') && !href.startsWith('//') && targetAttr !== '_blank') {
        e.preventDefault();
        if (window.location.pathname !== href) {
          window.history.pushState({}, '', href);
          window.dispatchEvent(new PopStateEvent('popstate'));
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  // Atualização dinâmica de Título, Metatags e Canonical a cada rota
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior
    });

    const path = currentPath.toLowerCase().split('?')[0].replace(/\/+$/, '') || '/';
    const isAuto = path === ROUTES.AUTOMOTIVO || path === '/automotivo' || path.endsWith('/automotivo');
    const isChaves = path === ROUTES.CHAVES_CODIFICADAS || path === '/chaves-codificadas' || path.endsWith('/chaves-codificadas');
    const isCanivete = path === ROUTES.CHAVE_CANIVETE || path === '/chave-canivete' || path.endsWith('/chave-canivete');
    const isPresencial = path === ROUTES.CHAVE_PRESENCIAL || path === '/chave-presencial' || path.endsWith('/chave-presencial');
    const isAbertura = path === ROUTES.ABERTURA_VEICULOS || path === '/abertura-de-veiculos' || path.endsWith('/abertura-de-veiculos');
    const isMoto = path === ROUTES.MOTOS || path === '/motos' || path.endsWith('/motos');
    const isFech = path === ROUTES.TROCA_FECHADURAS || path === ROUTES.FECHADURAS || path === '/troca-de-fechaduras' || path.endsWith('/troca-de-fechaduras');
    const isSantana = path === ROUTES.SANTANA_DE_PARNAIBA || path === '/santana-de-parnaiba' || path.endsWith('/santana-de-parnaiba');

    const city = isSantana ? "Santana de Parnaíba - SP" : "Cajamar - SP";
    const name = COMPANY_INFO.name;

    let title = `${name} | Chaveiro 24 Horas em ${city} - Atendimento Rápido`;
    let desc = `Chaveiro 24 Horas em ${city}. Atendimento emergencial rápido em CAJAMAR e região. Abertura técnica de portas, veículos, troca de fechaduras e cópia de chaves com precisão técnica. Plantão dia, noite e feriados.`;

    if (isAbertura) {
      title = `Abertura de Carros 24h ${city} | ${name}`;
      desc = `Trancou a chave dentro do carro ou no porta-malas em ${city}? Abrimos seu veículo sem danificar a fechadura, sem riscar a pintura e sem amassar a porta. Atendimento emergencial rápido em Cajamar e região.`;
    } else if (isChaves) {
      title = `Cópia e Codificação de Chaves Automotivas em ${city} | ${name}`;
      desc = `Perdeu a única chave do carro ou precisa de uma reserva em ${city}? Fazemos a programação de chave codificada com equipamentos especializados e total segurança e com garantia.`;
    } else if (isCanivete) {
      title = `Conserto e Cópia de Chave Canivete em ${city} | ${name}`;
      desc = `A chave canivete quebrou, travou a lâmina ou os botões estragaram em ${city}? Fazemos troca de carcaça, botões novos, lâmina nova e adaptação na hora.`;
    } else if (isPresencial) {
      title = `Chave Presencial e Smart Key em ${city} | ${name}`;
      desc = `O carro não reconhece a chave de presença ou não liga no Start/Stop em ${city}? Cópia, programação e conserto de chaves inteligentes sem custos de concessionária.`;
    } else if (isMoto) {
      title = `Chaveiro de Motos 24 Horas em ${city} | ${name}`;
      desc = `Chaveiro de motos 24h em ${city}. Especialistas em chave presencial Smart Key (PCX, ADV, NMAX, XMAX), cópia de chaves codificadas e abertura de baús e travas no local.`;
    } else if (isFech) {
      title = `Troca de Fechaduras e Fechadura Digital em ${city} | ${name}`;
      desc = `Instalação e manutenção de fechaduras biométricas, digitais e troca de segredo com cilindros de alta segurança para residências e empresas em ${city}.`;
    } else if (isAuto) {
      title = `Chaveiro Automotivo 24 Horas em ${city} | ${name}`;
      desc = `Chaveiro automotivo 24h em ${city}. Carros nacionais ou importados. Chaves codificadas, presença, canivete e abertura técnica sem danos no local.`;
    }

    document.title = title;

    // Atualizar meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', desc);

    // Atualizar Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', `${window.location.origin}${currentPath === '/' ? '' : currentPath}`);

    // Atualizar Twitter Cards
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', desc);

    // Garantir tag <link rel="canonical">
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', `${window.location.origin}${currentPath === '/' ? '' : currentPath}`);
  }, [currentPath]);

  // Roteamento condicional robusto (normalizado)
  const cleanPath = currentPath.toLowerCase().split('?')[0].replace(/\/+$/, '') || '/';
  const isAutomotive = cleanPath === ROUTES.AUTOMOTIVO || cleanPath === '/automotivo' || cleanPath.endsWith('/automotivo');
  const isChavesCodificadas = cleanPath === ROUTES.CHAVES_CODIFICADAS || cleanPath === '/chaves-codificadas' || cleanPath.endsWith('/chaves-codificadas');
  const isChaveCanivete = cleanPath === ROUTES.CHAVE_CANIVETE || cleanPath === '/chave-canivete' || cleanPath.endsWith('/chave-canivete');
  const isChavePresencial = cleanPath === ROUTES.CHAVE_PRESENCIAL || cleanPath === '/chave-presencial' || cleanPath.endsWith('/chave-presencial');
  const isAberturaVeiculos = cleanPath === ROUTES.ABERTURA_VEICULOS || cleanPath === '/abertura-de-veiculos' || cleanPath.endsWith('/abertura-de-veiculos');
  const isMotos = cleanPath === ROUTES.MOTOS || cleanPath === '/motos' || cleanPath.endsWith('/motos');
  const isFechaduras = cleanPath === ROUTES.TROCA_FECHADURAS || cleanPath === ROUTES.FECHADURAS || cleanPath === '/troca-de-fechaduras' || cleanPath.endsWith('/troca-de-fechaduras');
  const isSantanaDeParnaiba = cleanPath === ROUTES.SANTANA_DE_PARNAIBA || cleanPath === '/santana-de-parnaiba' || cleanPath.endsWith('/santana-de-parnaiba');

  return (
    <LazyMotion features={loadFeatures}>
      <div className="min-h-screen bg-[#030712] font-sans text-gray-100 selection:bg-brand-orange selection:text-white relative overflow-hidden">
        {/* Background Tech Effects */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 tech-grid opacity-100" />
          <div className="absolute inset-0 tech-dots opacity-80" />
          {/* Soft Glowing Ambient Orbs */}
          <div className="absolute top-[5%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-brand-orange/10 blur-[130px]" />
          <div className="absolute top-[35%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-brand-blue/10 blur-[150px]" />
          <div className="absolute bottom-[15%] left-[5%] w-[45vw] h-[45vw] rounded-full bg-brand-orange/5 blur-[120px]" />
        </div>

        <div className="relative z-10">
          <StickyBar />
          
          <main>
            {isChavesCodificadas ? (
              <>
                <ChavesCodificadasHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <ChavesCodificadasPage />
                </Suspense>
              </>
            ) : isChaveCanivete ? (
              <>
                <ChaveCaniveteHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <ChaveCanivetePage />
                </Suspense>
              </>
            ) : isChavePresencial ? (
              <>
                <ChavePresencialHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <ChavePresencialPage />
                </Suspense>
              </>
            ) : isAberturaVeiculos ? (
              <>
                <AberturaVeiculosHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <AberturaVeiculosPage />
                </Suspense>
              </>
            ) : isAutomotive ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <AutomotivePage />
              </Suspense>
            ) : isMotos ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <MotosPage />
              </Suspense>
            ) : isFechaduras ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <FechadurasPage />
              </Suspense>
            ) : isSantanaDeParnaiba ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <SantanaDeParnaibaPage />
              </Suspense>
            ) : (
              /* HOME PAGE / RESIDENCIAL */
              <>
                <Hero />
                <Suspense fallback={<div className="min-h-[600px] py-20 bg-transparent flex items-center justify-center"><div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <div className="contain-content-chunk">
                    <Testimonials className="pt-6 pb-12 md:pt-10 md:pb-16" />
                  </div>
                  <div className="contain-content-chunk">
                    <AutomotiveBrandsGrid 
                      title="TODOS OS MODELOS" 
                      subtitle="ATENDEMOS TODAS AS MONTADORAS" 
                    />
                  </div>
                  <div className="contain-content-chunk">
                    <Gallery />
                  </div>
                  <EmergencyLockoutBanner />
                  <div className="contain-content-chunk">
                    <Services />
                  </div>
                  <div className="contain-content-chunk">
                    <Features />
                  </div>
                  <div className="contain-content-chunk">
                    <HowItWorks />
                  </div>
                  <div className="contain-content-chunk">
                    <MapSection />
                  </div>
                  <FAQ />
                  <FinalCTA />
                </Suspense>
              </>
            )}
          </main>

          <Footer />
          <FloatingWhatsApp />
        </div>
      </div>
    </LazyMotion>
  );
};

export default App;
