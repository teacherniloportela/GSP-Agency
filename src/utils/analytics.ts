import { AGENCY_CONFIG } from '../config/agency';
import type { Language } from '../types/language';

export type AnalyticsEventName =
  | 'instagram_dm_click'
  | 'instagram_profile_click'
  | 'free_digital_audit_click'
  | 'pricing_plan_selected'
  | 'service_cta_click'
  | 'gsp_360_cta_click'
  | 'floating_instagram_button_click'
  | 'language_changed';

export interface AnalyticsEventMetadata {
  intent_classification?: 'contact_intent' | 'navigation_intent' | 'preference_update';
  selected_service?: string;
  selected_plan?: string;
  cta_text?: string;
  cta_location?: string;
  selected_language?: Language;
  page_section?: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches structured conversion-intent events only when analytics
 * are explicitly enabled with valid configuration and user consent.
 * Note: Instagram DM clicks represent contact-intent only, never confirmed leads or sales.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  metadata: AnalyticsEventMetadata
): void {
  const { enabled, consentGranted } = AGENCY_CONFIG.analytics;
  if (!enabled || !consentGranted) {
    return;
  }

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...metadata,
  };

  if (typeof window !== 'undefined') {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, metadata);
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, metadata);
    }
  }
}

export function trackInstagramDMIntent(params: {
  eventName?: AnalyticsEventName;
  ctaText: string;
  ctaLocation: string;
  pageSection: string;
  language: Language;
  selectedService?: string;
  selectedPlan?: string;
}): void {
  trackEvent(params.eventName ?? 'instagram_dm_click', {
    intent_classification: 'contact_intent',
    cta_text: params.ctaText,
    cta_location: params.ctaLocation,
    page_section: params.pageSection,
    selected_language: params.language,
    selected_service: params.selectedService,
    selected_plan: params.selectedPlan,
  });
}

export function trackInstagramProfileVisit(params: {
  ctaText: string;
  ctaLocation: string;
  pageSection: string;
  language: Language;
}): void {
  trackEvent('instagram_profile_click', {
    intent_classification: 'navigation_intent',
    cta_text: params.ctaText,
    cta_location: params.ctaLocation,
    page_section: params.pageSection,
    selected_language: params.language,
  });
}
