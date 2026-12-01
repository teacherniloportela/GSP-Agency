import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agency';
import { useLanguage } from '../context/LanguageContext';
import { GSPLogo } from './GSPLogo';
import { InstagramCTA } from './InstagramCTA';

export const DigitalAuditSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="free-audit"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Offer Details & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
              {t.digitalAudit.eyebrow}
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
              {t.digitalAudit.headline}
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed mb-6">
              {t.digitalAudit.description}
            </p>

            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#101F38] mb-3.5">
              {t.digitalAudit.includesTitle}
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {t.digitalAudit.includes.map((item) => (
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

            <p className="text-sm font-semibold text-[#101F38] mb-6">
              {t.digitalAudit.supportingMessage}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
              <InstagramCTA
                label={t.digitalAudit.primaryCta}
                variant="primary"
                size="lg"
                ctaLocation="digital_audit_primary"
                pageSection="free-audit"
                eventName="free_digital_audit_click"
              />
              <InstagramCTA
                label={t.digitalAudit.secondaryCta}
                variant="secondary"
                size="lg"
                ctaLocation="digital_audit_secondary"
                pageSection="free-audit"
              />
            </div>

            <div>
              <InstagramCTA
                label={`${t.digitalAudit.profileLinkLabel} (${AGENCY_CONFIG.instagram.username})`}
                intent="profile"
                variant="subtle-link"
                ctaLocation="digital_audit_profile_link"
                pageSection="free-audit"
                showArrow
              />
            </div>
          </div>

          {/* Right Column: Illustrative Instagram Conversation Mockup */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#071326] text-white p-5 sm:p-7 shadow-xl">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <GSPLogo variant="dark" size="sm" />
                </div>
                <span className="text-[11px] font-medium text-[#93C5FD] text-right">
                  {t.digitalAudit.mockup.exampleBadge}
                </span>
              </div>

              <div className="py-4 border-b border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold text-white">
                  {AGENCY_CONFIG.instagram.username}
                </span>
                <span>{t.digitalAudit.mockup.headerSubtitle}</span>
              </div>

              <div className="py-6 space-y-4">
                {/* Prospective business message */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#2563EB] px-4 py-3 text-sm text-white leading-relaxed">
                    {t.digitalAudit.mockup.businessMessage}
                  </div>
                </div>

                {/* GSP Agency reply */}
                <div className="flex justify-start">
                  <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#101F38] border border-white/15 px-4 py-3 text-sm text-slate-100 leading-relaxed space-y-2">
                    <p>{t.digitalAudit.mockup.agencyReply}</p>
                    <p className="text-[#93C5FD] text-xs font-medium">
                      {t.digitalAudit.mockup.agencyFollowUp}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs text-slate-300">
                  <MessageCircle
                    className="w-4 h-4 text-[#60A5FA] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.digitalAudit.mockup.channelNote}</span>
                </span>

                <InstagramCTA
                  label={t.digitalAudit.secondaryCta}
                  variant="primary"
                  size="sm"
                  ctaLocation="digital_audit_mockup_cta"
                  pageSection="free-audit"
                  eventName="free_digital_audit_click"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
