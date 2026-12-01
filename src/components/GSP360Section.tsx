import React from 'react';
import { CalendarCheck, Check, Info, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramCTA } from './InstagramCTA';

export const GSP360Section: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="gsp-360"
      className="relative overflow-hidden bg-gradient-to-b from-[#071326] via-[#0B1931] to-[#101F38] text-white py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#2563EB]/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#60A5FA] mb-3">
            {t.gsp360.eyebrow}
          </p>

          <div className="inline-flex items-center gap-2 text-sm font-heading font-bold text-white mb-4">
            <Layers className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
            <span>GSP 360°</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-slate-300 font-medium">{t.gsp360.label}</span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-5 [text-wrap:balance]">
            {t.gsp360.headline}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7">
            {t.gsp360.description}
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3 text-sm font-heading font-bold text-white border border-[#3B82F6]/35 bg-[#101F38]/90 rounded-xl px-5 py-3">
            {t.gsp360.pillars.map((pillar, idx) => (
              <React.Fragment key={pillar}>
                <span className="text-[#93C5FD]">{pillar}</span>
                {idx < t.gsp360.pillars.length - 1 && (
                  <span aria-hidden="true" className="text-slate-400 font-normal">
                    +
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Main Flagship Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Custom Proposal Banner & Inclusions */}
          <div className="lg:col-span-7 rounded-2xl border border-[#3B82F6]/35 bg-[#101F38]/90 p-7 sm:p-9 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="rounded-xl bg-[#071326] border border-white/10 p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#93C5FD] mb-1">
                    {t.gsp360.engagementType}
                  </p>
                  <p className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                    {t.gsp360.quoteLabel}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[#60A5FA] flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <h3 className="font-heading font-bold text-lg text-white mb-4">
                {t.gsp360.includesTitle}
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                {t.gsp360.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <Check
                      className="w-4 h-4 text-[#60A5FA] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-6 border-t border-white/10">
              <InstagramCTA
                label={t.gsp360.primaryCta}
                variant="primary"
                size="lg"
                ctaLocation="gsp360_primary"
                pageSection="gsp-360"
                selectedPlan="GSP 360°"
                eventName="gsp_360_cta_click"
              />
              <InstagramCTA
                label={t.gsp360.secondaryCta}
                variant="outline"
                size="lg"
                ctaLocation="gsp360_secondary_meeting"
                pageSection="gsp-360"
                selectedPlan="GSP 360°"
                eventName="free_digital_audit_click"
              />
            </div>
          </div>

          {/* Right: Integrated Strategy & Meeting Roadmap Card */}
          <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#071326]/95 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">
                {t.gsp360.meetingBoxTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {t.gsp360.meetingBoxSubtitle}
              </p>

              <div className="space-y-4">
                {t.gsp360.meetingSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-white/10 bg-[#101F38]/70 p-4 flex items-start gap-3.5"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#2563EB] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-heading font-semibold text-sm text-white mb-1">
                        {step.title}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#3B82F6] p-5 text-white">
              <p className="text-xs font-medium uppercase tracking-wider text-blue-100 mb-1">
                {t.gsp360.meetingHighlightLabel}
              </p>
              <p className="font-heading font-bold text-base sm:text-lg text-white leading-snug">
                {t.gsp360.meetingHighlightText}
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 max-w-4xl mx-auto flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
          <Info className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{t.gsp360.disclaimer}</p>
        </div>
      </div>
    </section>
  );
};
