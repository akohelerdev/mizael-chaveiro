import React, { Suspense, lazy } from 'react';
import Hero from './Hero';
import AutomotiveBrandsGrid from './AutomotiveBrandsGrid';
import Services from './Services';

// Lazy load non-critical components
const Features = lazy(() => import('./Features'));
const Gallery = lazy(() => import('./Gallery'));
const HowItWorks = lazy(() => import('./HowItWorks'));
const MapSection = lazy(() => import('./MapSection'));
const Testimonials = lazy(() => import('./Testimonials'));
const FAQ = lazy(() => import('./FAQ'));
const FinalCTA = lazy(() => import('./FinalCTA'));
const EmergencyLockoutBanner = lazy(() => import('./EmergencyLockoutBanner'));

export const SantanaDeParnaibaPage: React.FC = () => {
  return (
    <>
      <Hero cidadeNome="SANTANA DE PARNAÍBA" />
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
  );
};

export default SantanaDeParnaibaPage;
