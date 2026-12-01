import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agency';
import { useLanguage } from '../context/LanguageContext';
import { GSPLogo } from './GSPLogo';
import { InstagramCTA } from './InstagramCTA';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#071326] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <GSPLogo variant="dark" size="md" />
            <div className="space-y-1.5 text-sm">
              <p className="font-heading font-semibold text-white">
                {t.footer.brandDescription}
              </p>
              <p className="text-[#60A5FA] font-medium">{t.footer.tagline}</p>
              <p className="text-slate-400 pt-1">{t.footer.servingText}</p>
              <p className="text-slate-400">{t.footer.bilingualText}</p>
            </div>
            <div className="pt-2">
              <LanguageSwitcher tone="dark" />
            </div>
          </div>

          {/* Column 2 — Solutions */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
              {t.footer.columns.solutions}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {['GSP Local', 'GSP Web', 'GSP Ads'].map((service) => (
                <li key={service}>
                  <a
                    href="#solutions"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('solutions');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Growth Plans */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
              {t.footer.columns.plans}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {['GSP Presence', 'GSP Reach', 'GSP Performance'].map((plan) => (
                <li key={plan}>
                  <a
                    href="#combos"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('combos');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {plan}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#gsp-360"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('gsp-360');
                  }}
                  className="text-[#60A5FA] font-semibold hover:text-white transition-colors"
                >
                  GSP 360°
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Company & Instagram */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
              {t.footer.columns.company}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.companyLinks.about}
                </a>
              </li>
              <li>
                <a
                  href="#method"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('method');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.companyLinks.method}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('faq');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.companyLinks.faq}
                </a>
              </li>
              <li>
                <InstagramCTA
                  label={t.footer.companyLinks.contact}
                  variant="subtle-link"
                  showIcon={false}
                  ctaLocation="footer_company_contact"
                  pageSection="footer"
                  className="!text-slate-300 hover:!text-white !no-underline"
                />
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t.footer.companyLinks.privacy}
                </button>
              </li>
            </ul>

            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <p className="text-xs font-semibold text-white">
                Instagram · {AGENCY_CONFIG.instagram.username}
              </p>
              <div className="flex flex-col items-start gap-2">
                <InstagramCTA
                  label={t.footer.messageUsLabel}
                  variant="primary"
                  size="sm"
                  ctaLocation="footer_message_us"
                  pageSection="footer"
                />
                <InstagramCTA
                  label={t.footer.followUsLabel}
                  intent="profile"
                  variant="subtle-link"
                  ctaLocation="footer_follow_us"
                  pageSection="footer"
                  showArrow
                  className="!text-slate-300 hover:!text-white !text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Disclosure */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {t.footer.copyrightSuffix}
          </p>
          <p className="max-w-2xl leading-relaxed">{t.footer.disclosure}</p>
        </div>
      </div>

      {/* Pre-Publication Privacy Notice Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div className="max-w-lg w-full rounded-2xl bg-white text-[#111827] p-6 sm:p-7 shadow-2xl border border-[#E2E8F0]">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3
                id="privacy-modal-title"
                className="font-heading font-bold text-lg text-[#101F38]"
              >
                {t.footer.privacyModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={t.footer.privacyModal.closeLabel}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#101F38] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm font-medium text-[#2563EB] mb-4">
              {t.footer.privacyModal.subtitle}
            </p>

            <div className="space-y-3 text-sm text-[#64748B] leading-relaxed mb-5">
              {t.footer.privacyModal.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#101F38] mb-2">
                {t.footer.privacyModal.checklistTitle}
              </p>
              <ul className="space-y-1.5 text-xs text-[#64748B] list-disc pl-4">
                {t.footer.privacyModal.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#101F38] text-white text-sm font-semibold hover:bg-[#071326] transition-colors cursor-pointer"
              >
                {t.footer.privacyModal.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
