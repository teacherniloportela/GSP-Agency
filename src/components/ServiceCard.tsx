import React from 'react';
import { CalendarCheck, Check, Globe, MapPin, Megaphone } from 'lucide-react';
import type { CoreService } from '../types/language';
import { InstagramCTA } from './InstagramCTA';

interface ServiceCardProps {
  service: CoreService;
}

const SERVICE_ICONS = {
  'gsp-local': MapPin,
  'gsp-web': Globe,
  'gsp-ads': Megaphone,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = SERVICE_ICONS[service.id];

  return (
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-7 flex flex-col justify-between shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#101F38] text-[#60A5FA] flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6" aria-hidden="true" />
          </div>
          <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
            {service.tagline}
          </span>
        </div>

        <h3 className="font-heading font-extrabold text-2xl text-[#101F38] tracking-tight">
          {service.name}
        </h3>
        <p className="text-sm font-semibold text-[#2563EB] mt-1 mb-3">
          {service.subtitle}
        </p>
        <p className="text-sm text-[#64748B] leading-relaxed mb-6">
          {service.description}
        </p>

        <div className="border-t border-[#E2E8F0] pt-5 mb-6">
          <ul className="space-y-2.5">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-[#111827]"
              >
                <Check
                  className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-heading font-bold text-[#101F38]">
          <CalendarCheck className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
          <span>{service.engagementLabel}</span>
        </div>

        <InstagramCTA
          label={service.ctaLabel}
          variant="primary"
          size="md"
          fullWidth
          ctaLocation="core_services_card"
          pageSection="solutions"
          selectedService={service.name}
          eventName="service_cta_click"
        />
      </div>
    </article>
  );
};
