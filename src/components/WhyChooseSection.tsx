import React from 'react';
import {
  Compass,
  FileCheck2,
  KeyRound,
  Languages,
  Layers,
  Target,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BenefitCard } from './BenefitCard';

const BENEFIT_ICONS = [
  Compass,
  Layers,
  Languages,
  FileCheck2,
  Target,
  KeyRound,
];

export const WhyChooseSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.whyChoose.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight [text-wrap:balance]">
            {t.whyChoose.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyChoose.cards.map((card, idx) => (
            <BenefitCard
              key={card.id}
              title={card.title}
              description={card.description}
              icon={BENEFIT_ICONS[idx % BENEFIT_ICONS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
