import React from 'react';
import { Briefcase, Compass, Languages, MapPinned } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [MapPinned, Languages, Briefcase, Compass];

export const TrustStrip: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Trust and Positioning"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.trustStrip.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item}
                className="flex items-center gap-3 text-[#101F38]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#101F38] text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold leading-snug">{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
