import React from 'react';
import { Award, MapPin, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const STAGE_ICONS = {
  G: MapPin,
  S: Award,
  P: Rocket,
};

export const GrowthMethod: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="method"
      className="bg-[#071326] text-white py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#60A5FA] mb-3">
            {t.growthMethod.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.growthMethod.headline}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.growthMethod.supportingHeadline}
          </p>
        </div>

        {/* Desktop horizontal timeline / Mobile vertical timeline */}
        <div className="relative">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#2563EB]/40 via-[#60A5FA] to-[#2563EB]/40"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-7 relative">
            {t.growthMethod.stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.letter];
              return (
                <div key={stage.letter} className="relative flex flex-col">
                  {/* Mobile vertical connecting line */}
                  {idx < t.growthMethod.stages.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-7 top-16 bottom-[-2rem] w-px bg-[#3B82F6]/35"
                    />
                  )}

                  <div className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 lg:text-center">
                    {/* Large G / S / P node */}
                    <div className="relative z-10 w-14 h-14 lg:w-28 lg:h-28 rounded-2xl bg-[#101F38] border border-[#3B82F6]/45 flex flex-col items-center justify-center shrink-0 lg:mb-6 shadow-lg shadow-black/25">
                      <span className="font-heading font-extrabold text-2xl lg:text-4xl text-[#60A5FA] leading-none">
                        {stage.letter}
                      </span>
                      <Icon
                        className="w-4 h-4 text-white/85 mt-1 hidden lg:block"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex-1 rounded-2xl border border-white/10 bg-[#101F38]/75 p-6 w-full">
                      <div className="flex items-center lg:justify-center gap-2 mb-2">
                        <Icon
                          className="w-4 h-4 text-[#60A5FA] lg:hidden shrink-0"
                          aria-hidden="true"
                        />
                        <h3 className="font-heading font-bold text-lg text-white">
                          {stage.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed mb-4">
                        {stage.description}
                      </p>
                      <div className="pt-3 border-t border-white/10 text-xs text-slate-300">
                        <span className="text-slate-400">{stage.serviceLabel}: </span>
                        <span className="font-semibold text-[#60A5FA]">
                          {stage.associatedService}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-[#3B82F6]/30 bg-[#101F38] px-6 py-5 text-center max-w-3xl mx-auto">
          <p className="font-heading font-bold text-base sm:text-lg text-white tracking-tight">
            {t.growthMethod.closingMessage}
          </p>
        </div>
      </div>
    </section>
  );
};
