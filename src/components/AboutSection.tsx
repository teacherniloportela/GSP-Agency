import React from 'react';
import { Check, Compass, Eye, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB]">
              {t.about.eyebrow}
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight [text-wrap:balance]">
              {t.about.headline}
            </h2>

            <div className="space-y-4 text-base text-[#64748B] leading-relaxed">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#101F38] text-[#60A5FA] flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-sm text-[#111827] leading-relaxed">
                {t.about.remoteNote}
              </p>
            </div>
          </div>

          {/* Mission, Vision, Values Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center mb-4">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#101F38] mb-2">
                  {t.about.missionTitle}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {t.about.missionText}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#101F38] mb-2">
                  {t.about.visionTitle}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {t.about.visionText}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#101F38] text-white p-6 sm:p-7">
              <h3 className="font-heading font-bold text-lg text-white mb-4">
                {t.about.valuesTitle}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.about.values.map((value) => (
                  <li
                    key={value}
                    className="flex items-center gap-2.5 text-sm text-slate-200"
                  >
                    <Check
                      className="w-4 h-4 text-[#60A5FA] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
