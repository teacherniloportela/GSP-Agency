import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ComboCard } from './ComboCard';

export const CombosSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="combos"
      className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.combos.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.combos.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            {t.combos.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {t.combos.items.map((combo) => (
            <ComboCard key={combo.id} combo={combo} />
          ))}
        </div>
      </div>
    </section>
  );
};
