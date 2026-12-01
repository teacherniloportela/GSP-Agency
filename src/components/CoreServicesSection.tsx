import React from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ServiceCard } from './ServiceCard';

export const CoreServicesSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="solutions"
      className="bg-[#F8FAFC] border-y border-[#E2E8F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.coreServices.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.coreServices.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            {t.coreServices.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {t.coreServices.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-white border border-[#E2E8F0] p-5 max-w-4xl mx-auto space-y-2">
          {t.coreServices.globalDisclosures.map((note) => (
            <div key={note} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#64748B]">
              <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
