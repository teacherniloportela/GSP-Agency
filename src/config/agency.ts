export const AGENCY_CONFIG = {
  brandName: 'GSP Agency',
  positioning: 'Local Business Growth Agency',
  instagram: {
    username: '@gsp.digitalagency',
    profileUrl: 'https://www.instagram.com/gsp.digitalagency/',
    dmUrl: 'https://ig.me/m/gsp.digitalagency',
  },
  colors: {
    deepNavy: '#101F38',
    darkNavy: '#071326',
    royalBlue: '#2563EB',
    brightBlue: '#3B82F6',
    lightBlue: '#60A5FA',
    graphite: '#111827',
    white: '#FFFFFF',
    offWhite: '#F8FAFC',
    lightGray: '#E2E8F0',
    secondaryText: '#64748B',
  },
  seo: {
    // Configure final production domain prior to public launch
    domain: '',
    defaultLanguage: 'en' as const,
  },
  analytics: {
    // Analytics remain strictly disabled until valid IDs and user consent mechanisms are configured.
    enabled: false,
    consentGranted: false,
    ga4MeasurementId: '',
    gtmContainerId: '',
    googleAdsConversionId: '',
    metaPixelId: '',
  },
} as const;
