import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const BenefitCard: React.FC<BenefitCardProps> = ({
  title,
  description,
  icon: Icon,
}) => {
  return (
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 flex flex-col gap-4 transition-colors hover:border-[#2563EB]/45">
      <div className="w-11 h-11 rounded-xl bg-[#101F38] text-[#60A5FA] flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-heading font-bold text-lg text-[#101F38] mb-2">
          {title}
        </h3>
        <p className="text-sm text-[#64748B] leading-relaxed">{description}</p>
      </div>
    </article>
  );
};
