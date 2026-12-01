import React from 'react';
import { AGENCY_CONFIG } from '../config/agency';
import { useLanguage } from '../context/LanguageContext';
import { trackInstagramDMIntent } from '../utils/analytics';
import { InstagramIcon } from './InstagramIcon';

export const FloatingInstagramButton: React.FC = () => {
  const { language, t } = useLanguage();

  const handleClick = () => {
    trackInstagramDMIntent({
      eventName: 'floating_instagram_button_click',
      ctaText: t.a11y.floatingInstagramTooltip,
      ctaLocation: 'floating_bottom_right',
      pageSection: 'global',
      language,
    });
  };

  return (
    <div
      className="fixed z-40 group"
      style={{
        bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
        right: 'max(1.25rem, env(safe-area-inset-right))',
      }}
    >
      {/* Desktop hover/focus tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none hidden sm:inline-block absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#071326] border border-white/15 px-3 py-1.5 text-xs font-semibold text-white shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150"
      >
        {t.a11y.floatingInstagramTooltip}
      </span>

      <a
        href={AGENCY_CONFIG.instagram.dmUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={`${t.a11y.floatingInstagramLabel} (${t.a11y.externalInstagramNotice})`}
        title={t.a11y.floatingInstagramTooltip}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#101F38] to-[#2563EB] text-white border border-white/20 shadow-lg shadow-[#071326]/30 hover:scale-105 hover:from-[#2563EB] hover:to-[#3B82F6] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2"
      >
        <InstagramIcon className="w-5 h-5" />
      </a>
    </div>
  );
};
