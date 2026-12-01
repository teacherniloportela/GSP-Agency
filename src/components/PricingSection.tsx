import React, { useState } from 'react';
import { ArrowDown, CalendarCheck, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { PricingTab } from '../types/language';
import { ComboCard } from './ComboCard';
import { InstagramCTA } from './InstagramCTA';
import { PricingCard } from './PricingCard';

export const PricingSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<PricingTab>('individual');

  const localTiers = t.pricing.tiers.filter((tier) => tier.category === 'local');
  const webTiers = t.pricing.tiers.filter((tier) => tier.category === 'web');
  const adsTiers = t.pricing.tiers.filter((tier) => tier.category === 'ads');

  const tabs: { key: PricingTab; label: string }[] = [
    { key: 'individual', label: t.pricing.tabs.individual },
    { key: 'combos', label: t.pricing.tabs.combos },
    { key: 'complete', label: t.pricing.tabs.complete },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(tabs[(idx + 1) % tabs.length].key);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(tabs[(idx - 1 + tabs.length) % tabs.length].key);
    }
  };

  return (
    <section id="plans" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.pricing.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.pricing.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed mb-2">
            {t.pricing.subtitle}
          </p>
          <p className="text-xs font-semibold text-[#2563EB]">
            {t.pricing.quoteNote}
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label={t.pricing.headline}
            className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
          >
            {tabs.map((tab, idx) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  id={`pricing-tab-${tab.key}`}
                  aria-selected={selected}
                  aria-controls={`pricing-panel-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    selected
                      ? 'bg-[#101F38] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#101F38]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel: Individual Services */}
        {activeTab === 'individual' && (
          <div
            role="tabpanel"
            id="pricing-panel-individual"
            aria-labelledby="pricing-tab-individual"
            className="space-y-12"
          >
            <div>
              <h3 className="font-heading font-bold text-xl text-[#101F38] mb-5 pb-3 border-b border-[#E2E8F0]">
                {t.pricing.categoryLabels.local}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {localTiers.map((tier) => (
                  <PricingCard key={tier.id} tier={tier} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xl text-[#101F38] mb-5 pb-3 border-b border-[#E2E8F0]">
                {t.pricing.categoryLabels.web}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {webTiers.map((tier) => (
                  <PricingCard key={tier.id} tier={tier} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xl text-[#101F38] mb-5 pb-3 border-b border-[#E2E8F0]">
                {t.pricing.categoryLabels.ads}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {adsTiers.map((tier) => (
                  <PricingCard key={tier.id} tier={tier} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Panel: Growth Combos */}
        {activeTab === 'combos' && (
          <div
            role="tabpanel"
            id="pricing-panel-combos"
            aria-labelledby="pricing-tab-combos"
            className="grid grid-cols-1 lg:grid-cols-3 gap-7"
          >
            {t.combos.items.map((combo) => (
              <ComboCard key={combo.id} combo={combo} />
            ))}
          </div>
        )}

        {/* Tab Panel: Complete Solution (GSP 360°) */}
        {activeTab === 'complete' && (
          <div
            role="tabpanel"
            id="pricing-panel-complete"
            aria-labelledby="pricing-tab-complete"
            className="max-w-4xl mx-auto rounded-2xl bg-[#071326] text-white p-8 sm:p-10 border border-[#3B82F6]/30 shadow-xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#60A5FA] mb-2">
                  {t.gsp360.eyebrow}
                </p>
                <h3 className="font-heading font-extrabold text-3xl text-white">
                  GSP 360°
                </h3>
                <p className="text-sm text-slate-300 mt-2 max-w-xl">
                  {t.gsp360.description}
                </p>
              </div>
              <div className="rounded-xl bg-[#101F38] border border-white/10 p-5 shrink-0 min-w-[240px] space-y-2">
                <p className="text-xs text-slate-300">{t.gsp360.engagementType}</p>
                <div className="flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <p className="font-heading font-bold text-base text-white">
                    {t.gsp360.quoteLabel}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6">
              <p className="text-sm text-slate-300">
                {t.gsp360.meetingHighlightText}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <InstagramCTA
                  label={t.gsp360.primaryCta}
                  variant="primary"
                  size="md"
                  ctaLocation="pricing_tab_complete"
                  pageSection="plans"
                  selectedPlan="GSP 360°"
                  eventName="gsp_360_cta_click"
                />
                <a
                  href="#gsp-360"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('gsp-360')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-white/20 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GSP 360°</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Scope & Proposal Disclaimers */}
        <div className="mt-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 max-w-4xl mx-auto space-y-2">
          {t.pricing.disclaimers.map((disclaimer) => (
            <div
              key={disclaimer}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#64748B]"
            >
              <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{disclaimer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
