import React from 'react';
import { CalendarCheck, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { GrowthCombo } from '../types/language';
import { InstagramCTA } from './InstagramCTA';

interface ComboCardProps {
  combo: GrowthCombo;
}

export const ComboCard: React.FC<ComboCardProps> = ({ combo }) => {
  const { t } = useLanguage();

  return (
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-7 flex flex-col justify-between shadow-sm hover:border-[#2563EB]/50 transition-colors">
      <div>
        <p className="text-xs font-semibold tracking-wide text-[#2563EB] mb-1.5">
          {combo.combinedServices}
        </p>
        <h3 className="font-heading font-extrabold text-2xl text-[#101F38] tracking-tight">
          {combo.name}
        </h3>
        <p className="text-sm font-medium text-[#64748B] mt-1 mb-5">
          {combo.tagline}
        </p>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-6 space-y-1">
          <p className="text-xs font-medium text-[#64748B]">{combo.engagementType}</p>
          <div className="flex items-center gap-2 pt-0.5">
            <CalendarCheck className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            <p className="font-heading font-bold text-sm text-[#101F38]">
              {combo.quoteLabel}
            </p>
          </div>
        </div>

        <ul className="space-y-2.5 mb-6">
          {combo.includes.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#111827]"
            >
              <Check
                className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-5">
        <p className="text-xs text-[#64748B] border-t border-[#E2E8F0] pt-4 leading-relaxed">
          <span className="font-semibold text-[#101F38]">{t.combos.idealPrefix} </span>
          {combo.idealFor}
        </p>

        <InstagramCTA
          label={combo.ctaLabel}
          variant="primary"
          size="md"
          fullWidth
          ctaLocation="growth_combo_card"
          pageSection="combos"
          selectedPlan={combo.name}
          eventName="pricing_plan_selected"
        />
      </div>
    </article>
  );
};
