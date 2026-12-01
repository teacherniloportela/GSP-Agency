import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface IndustryCardProps {
  name: string;
  category: string;
  icon: LucideIcon;
}

export const IndustryCard: React.FC<IndustryCardProps> = ({
  name,
  category,
  icon: Icon,
}) => {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#2563EB]/50">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-lg bg-[#071326] text-[#60A5FA] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-heading font-bold text-sm sm:text-base text-[#101F38] leading-snug">
            {name}
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">{category}</p>
        </div>
      </div>
    </div>
  );
};
