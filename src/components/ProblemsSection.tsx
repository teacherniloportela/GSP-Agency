import React from 'react';
import { AlertCircle, EyeOff, Globe, TrendingDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProblemCard } from './ProblemCard';

const PROBLEM_ICONS = [EyeOff, Globe, TrendingDown, AlertCircle];

export const ProblemsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.problems.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.problems.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            {t.problems.supportingText}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {t.problems.cards.map((card, idx) => (
            <ProblemCard
              key={card.id}
              title={card.title}
              description={card.description}
              icon={PROBLEM_ICONS[idx % PROBLEM_ICONS.length]}
              index={idx}
            />
          ))}
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-6 py-5 text-center max-w-4xl mx-auto">
          <p className="font-heading font-semibold text-base sm:text-lg text-[#101F38]">
            {t.problems.conclusion}
          </p>
        </div>
      </div>
    </section>
  );
};
