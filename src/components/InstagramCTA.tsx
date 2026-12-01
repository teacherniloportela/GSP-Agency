import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agency';
import { useLanguage } from '../context/LanguageContext';
import {
  trackInstagramDMIntent,
  trackInstagramProfileVisit,
  type AnalyticsEventName,
} from '../utils/analytics';
import { InstagramIcon } from './InstagramIcon';

interface InstagramCTAProps {
  label: string;
  intent?: 'dm' | 'profile';
  variant?: 'primary' | 'secondary' | 'dark' | 'outline' | 'subtle-link';
  size?: 'sm' | 'md' | 'lg';
  ctaLocation: string;
  pageSection: string;
  selectedService?: string;
  selectedPlan?: string;
  eventName?: AnalyticsEventName;
  showIcon?: boolean;
  showArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  onClickExtra?: () => void;
}

export const InstagramCTA: React.FC<InstagramCTAProps> = ({
  label,
  intent = 'dm',
  variant = 'primary',
  size = 'md',
  ctaLocation,
  pageSection,
  selectedService,
  selectedPlan,
  eventName,
  showIcon = true,
  showArrow = false,
  fullWidth = false,
  className = '',
  onClickExtra,
}) => {
  const { language, t } = useLanguage();
  const href =
    intent === 'profile' ? AGENCY_CONFIG.instagram.profileUrl : AGENCY_CONFIG.instagram.dmUrl;

  const handleClick = () => {
    if (intent === 'profile') {
      trackInstagramProfileVisit({
        ctaText: label,
        ctaLocation,
        pageSection,
        language,
      });
    } else {
      trackInstagramDMIntent({
        eventName,
        ctaText: label,
        ctaLocation,
        pageSection,
        language,
        selectedService,
        selectedPlan,
      });
    }
    if (onClickExtra) {
      onClickExtra();
    }
  };

  if (variant === 'subtle-link') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={`${label} (${t.a11y.externalInstagramNotice})`}
        className={`inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 rounded ${className}`}
      >
        {showIcon && <InstagramIcon className="w-4 h-4 shrink-0" />}
        <span>{label}</span>
        {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
      </a>
    );
  }

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-xs min-h-[40px]'
      : size === 'lg'
        ? 'px-6 py-3.5 text-sm sm:text-base min-h-[48px]'
        : 'px-5 py-2.5 text-sm min-h-[44px]';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-sm shadow-[#2563EB]/20'
      : variant === 'secondary'
        ? 'bg-white text-[#101F38] hover:bg-[#F8FAFC] border border-[#E2E8F0]'
        : variant === 'dark'
          ? 'bg-[#101F38] text-white hover:bg-[#071326]'
          : 'bg-transparent text-white border border-white/25 hover:bg-white/10';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`${label} (${t.a11y.externalInstagramNotice})`}
      className={`inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 ${sizeClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {showIcon && <InstagramIcon className="w-4 h-4 shrink-0" />}
      <span>{label}</span>
      {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </a>
  );
};
