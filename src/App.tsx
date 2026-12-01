import React from 'react';
import { AboutSection } from './components/AboutSection';
import { CombosSection } from './components/CombosSection';
import { ComparisonTable } from './components/ComparisonTable';
import { CoreServicesSection } from './components/CoreServicesSection';
import { DigitalAuditSection } from './components/DigitalAuditSection';
import { FAQAccordion } from './components/FAQAccordion';
import { FinalCTASection } from './components/FinalCTASection';
import { FloatingInstagramButton } from './components/FloatingInstagramButton';
import { Footer } from './components/Footer';
import { GrowthMethod } from './components/GrowthMethod';
import { GSP360Section } from './components/GSP360Section';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IndustriesSection } from './components/IndustriesSection';
import { PricingSection } from './components/PricingSection';
import { ProblemsSection } from './components/ProblemsSection';
import { TrustStrip } from './components/TrustStrip';
import { WhyChooseSection } from './components/WhyChooseSection';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

const LandingPageContent: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563EB] focus:text-white focus:text-sm focus:font-semibold"
      >
        {t.a11y.skipToContent}
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <TrustStrip />
        <ProblemsSection />
        <CoreServicesSection />
        <GrowthMethod />
        <PricingSection />
        <CombosSection />
        <GSP360Section />
        <ComparisonTable />
        <IndustriesSection />
        <WhyChooseSection />
        <AboutSection />
        <DigitalAuditSection />
        <FAQAccordion />
        <FinalCTASection />
      </main>

      <Footer />
      <FloatingInstagramButton />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <LandingPageContent />
    </LanguageProvider>
  );
}
