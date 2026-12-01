import React from 'react';
import {
  Building2,
  Car,
  Droplets,
  Fan,
  Hammer,
  HardHat,
  Home,
  Layers,
  PaintRoller,
  Scissors,
  Sparkles,
  Sprout,
  Trees,
  Truck,
  UtensilsCrossed,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IndustryCard } from './IndustryCard';
import { InstagramCTA } from './InstagramCTA';

const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  cleaning: Sparkles,
  painting: PaintRoller,
  roofing: Home,
  landscaping: Trees,
  'lawn-care': Sprout,
  construction: HardHat,
  remodeling: Hammer,
  flooring: Layers,
  hvac: Fan,
  plumbing: Droplets,
  electrical: Zap,
  handyman: Wrench,
  moving: Truck,
  'auto-detailing': Car,
  'pressure-washing': Droplets,
  'pool-services': Waves,
  'beauty-wellness': Scissors,
  restaurants: UtensilsCrossed,
  'other-local': Building2,
};

export const IndustriesSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="industries"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.industries.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.industries.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            {t.industries.supportingText}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {t.industries.items.map((industry) => (
            <IndustryCard
              key={industry.id}
              name={industry.name}
              category={industry.category}
              icon={INDUSTRY_ICONS[industry.id] ?? Building2}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <InstagramCTA
            label={t.industries.ctaLabel}
            variant="primary"
            size="lg"
            ctaLocation="industries_cta"
            pageSection="industries"
          />
        </div>
      </div>
    </section>
  );
};
