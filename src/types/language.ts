export type Language = 'en' | 'pt-BR';

export type PricingTab = 'individual' | 'combos' | 'complete';

export interface NavItem {
  id: string;
  label: string;
}

export interface CoreService {
  id: 'gsp-local' | 'gsp-web' | 'gsp-ads';
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  features: string[];
  engagementLabel: string;
  ctaLabel: string;
  disclosure?: string;
}

export interface MethodStage {
  letter: 'G' | 'S' | 'P';
  title: string;
  description: string;
  serviceLabel: string;
  associatedService: string;
}

export interface IndividualTier {
  id: string;
  category: 'local' | 'web' | 'ads';
  name: string;
  engagementType: string;
  quoteLabel: string;
  includes: string[];
  suitabilityNote?: string;
  ctaLabel: string;
}

export interface GrowthCombo {
  id: string;
  name: string;
  combinedServices: string;
  tagline: string;
  engagementType: string;
  quoteLabel: string;
  includes: string[];
  idealFor: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface ComparisonCell {
  included: boolean;
  optional?: boolean;
  label: string;
}

export interface ComparisonRow {
  feature: string;
  values: Record<
    'gsp-local' | 'gsp-web' | 'gsp-ads' | 'gsp-presence' | 'gsp-reach' | 'gsp-performance' | 'gsp-360',
    ComparisonCell
  >;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  includeDmLink?: boolean;
  dmLinkLabel?: string;
}
