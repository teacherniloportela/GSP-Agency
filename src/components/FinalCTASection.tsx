import React from 'react';
import { AGENCY_CONFIG } from '../config/agency';
import { useLanguage } from '../context/LanguageContext';
import { InstagramCTA } from './InstagramCTA';

export const FinalCTASection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#071326] via-[#0E203E] to-[#101F38] text-white py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[460px] h-[460px] rounded-full bg-[#2563EB]/20 blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-4">
          {AGENCY_CONFIG.instagram.username}
        </p>

        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-5 [text-wrap:balance]">
          {t.finalCta.headline}
        </h2>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
          {t.finalCta.supportingText}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-8">
          <InstagramCTA
            label={t.finalCta.primaryCta}
            variant="primary"
            size="lg"
            ctaLocation="final_cta_primary"
            pageSection="final-cta"
            eventName="free_digital_audit_click"
          />
          <InstagramCTA
            label={t.finalCta.secondaryCta}
            variant="outline"
            size="lg"
            ctaLocation="final_cta_secondary"
            pageSection="final-cta"
          />
        </div>

        <p className="font-heading font-bold text-sm sm:text-base tracking-wide text-[#93C5FD]">
          {t.finalCta.tagline}
        </p>
      </div>
    </section>
  );
};
