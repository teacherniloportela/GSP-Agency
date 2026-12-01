import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface ProblemCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  title,
  description,
  icon: Icon,
  index,
}) => {
  return (
    <article className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#2563EB]/40">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-11 h-11 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-semibold text-[#64748B] tabular-nums">
            0{index + 1}
          </span>
        </div>
        <h3 className="font-heading font-bold text-lg text-[#101F38] mb-2.5 leading-snug">
          {title}
        </h3>
        <p className="text-sm text-[#64748B] leading-relaxed">{description}</p>
      </div>
    </article>
  );
};
