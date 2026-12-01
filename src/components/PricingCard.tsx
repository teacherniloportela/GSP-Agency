import React from 'react';
import { CalendarCheck, Check } from 'lucide-react';
import type { IndividualTier } from '../types/language';
import { InstagramCTA } from './InstagramCTA';

interface PricingCardProps {
  tier: IndividualTier;
}

export const PricingCard: React.FC<PricingCardProps> = ({ tier }) => {
  return (
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#2563EB]/40">
      <div>
        <h4 className="font-heading font-bold text-lg text-[#101F38] mb-3">
          {tier.name}
        </h4>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-5 space-y-1">
          <p className="text-xs font-medium text-[#64748B]">{tier.engagementType}</p>
          <div className="flex items-center gap-2 pt-0.5">
            <CalendarCheck className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            <p className="font-heading font-bold text-sm text-[#101F38]">
              {tier.quoteLabel}
            </p>
          </div>
        </div>

        <ul className="space-y-2 mb-5">
          {tier.includes.map((item) => (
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

        {tier.suitabilityNote && (
          <p className="text-xs text-[#64748B] border-t border-[#E2E8F0] pt-3 mb-5 leading-relaxed">
            {tier.suitabilityNote}
          </p>
        )}
      </div>

      <InstagramCTA
        label={tier.ctaLabel}
        variant="dark"
        size="md"
        fullWidth
        ctaLocation="individual_offer_card"
        pageSection="plans"
        selectedPlan={tier.name}
        eventName="pricing_plan_selected"
      />
    </article>
  );
};
