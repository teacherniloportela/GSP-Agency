import type {
  ComparisonRow,
  CoreService,
  FAQItem,
  GrowthCombo,
  IndividualTier,
  Language,
  MethodStage,
  NavItem,
} from '../types/language';

export interface IndustryItem {
  id: string;
  name: string;
  category: string;
}

export interface SiteCopy {
  seo: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    languageSwitcherLabel: string;
    openMenu: string;
    closeMenu: string;
    floatingInstagramLabel: string;
    floatingInstagramTooltip: string;
    externalInstagramNotice: string;
  };
  header: {
    nav: NavItem[];
    ctaLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineHighlight: string;
    supportingHeadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    microcopy: string;
    visualCaption: string;
    visualChannels: {
      localTitle: string;
      localSub: string;
      webTitle: string;
      webSub: string;
      adsTitle: string;
      adsSub: string;
    };
  };
  trustStrip: {
    items: string[];
  };
  problems: {
    eyebrow: string;
    headline: string;
    supportingText: string;
    cards: {
      id: string;
      title: string;
      description: string;
    }[];
    conclusion: string;
  };
  coreServices: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    services: CoreService[];
    globalDisclosures: string[];
  };
  growthMethod: {
    eyebrow: string;
    headline: string;
    supportingHeadline: string;
    stages: MethodStage[];
    closingMessage: string;
  };
  pricing: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    quoteNote: string;
    tabs: {
      individual: string;
      combos: string;
      complete: string;
    };
    categoryLabels: {
      local: string;
      web: string;
      ads: string;
    };
    tiers: IndividualTier[];
    disclaimers: string[];
  };
  combos: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    idealPrefix: string;
    items: GrowthCombo[];
  };
  gsp360: {
    eyebrow: string;
    label: string;
    headline: string;
    description: string;
    pillars: string[];
    engagementType: string;
    quoteLabel: string;
    includesTitle: string;
    includes: string[];
    meetingBoxTitle: string;
    meetingBoxSubtitle: string;
    meetingSteps: {
      title: string;
      description: string;
    }[];
    meetingHighlightLabel: string;
    meetingHighlightText: string;
    primaryCta: string;
    secondaryCta: string;
    disclaimer: string;
  };
  comparison: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    featureColumnHeader: string;
    recommendedLabel: string;
    columns: {
      key: 'gsp-local' | 'gsp-web' | 'gsp-ads' | 'gsp-presence' | 'gsp-reach' | 'gsp-performance' | 'gsp-360';
      name: string;
      ctaLabel: string;
    }[];
    rows: ComparisonRow[];
    scrollHint: string;
  };
  industries: {
    eyebrow: string;
    headline: string;
    supportingText: string;
    ctaLabel: string;
    items: IndustryItem[];
  };
  whyChoose: {
    eyebrow: string;
    headline: string;
    cards: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    remoteNote: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: string[];
  };
  digitalAudit: {
    eyebrow: string;
    headline: string;
    description: string;
    includesTitle: string;
    includes: string[];
    supportingMessage: string;
    primaryCta: string;
    secondaryCta: string;
    profileLinkLabel: string;
    mockup: {
      exampleBadge: string;
      headerSubtitle: string;
      businessMessage: string;
      agencyReply: string;
      agencyFollowUp: string;
      channelNote: string;
    };
  };
  faq: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: FAQItem[];
  };
  finalCta: {
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    tagline: string;
  };
  footer: {
    brandDescription: string;
    tagline: string;
    servingText: string;
    bilingualText: string;
    columns: {
      solutions: string;
      plans: string;
      company: string;
    };
    companyLinks: {
      about: string;
      method: string;
      faq: string;
      contact: string;
      privacy: string;
    };
    messageUsLabel: string;
    followUsLabel: string;
    disclosure: string;
    copyrightSuffix: string;
    privacyModal: {
      title: string;
      subtitle: string;
      paragraphs: string[];
      checklistTitle: string;
      checklist: string[];
      closeLabel: string;
    };
  };
}

export const SITE_CONTENT: Record<Language, SiteCopy> = {
  en: {
    seo: {
      title: 'GSP Agency | Digital Marketing for Local Businesses in the USA',
      description:
        'Grow your local business with Google Business Profile optimization, professional website design, and strategic paid advertising. Request a custom quote and schedule your strategy meeting.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      languageSwitcherLabel: 'Select website language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      floatingInstagramLabel: 'Message GSP Agency on Instagram Direct to schedule a meeting',
      floatingInstagramTooltip: 'Schedule a Meeting on Instagram',
      externalInstagramNotice: 'Opens Instagram Direct Messages in a new tab',
    },
    header: {
      nav: [
        { id: 'home', label: 'Home' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'plans', label: 'Plans' },
        { id: 'method', label: 'Our Method' },
        { id: 'industries', label: 'Industries' },
        { id: 'about', label: 'About' },
        { id: 'faq', label: 'FAQ' },
      ],
      ctaLabel: 'Schedule a Meeting',
    },
    hero: {
      eyebrow: 'YOUR LOCAL BUSINESS GROWTH PARTNER',
      headlineLine1: 'Get Found.',
      headlineLine2: 'Build Trust.',
      headlineHighlight: 'Grow.',
      supportingHeadline:
        'Helping Local Businesses Across the United States Attract More Customers.',
      description:
        'We help local businesses get discovered, build a professional online presence, and generate more business opportunities through Google Business Profile optimization, high-converting websites, and strategic paid advertising.',
      primaryCta: 'Schedule My Strategy Meeting',
      secondaryCta: 'Explore Our Solutions',
      microcopy: 'Free Digital Audit included · Custom proposal · English & Portuguese support',
      visualCaption: 'Illustrative Architecture — Three Connected Local Growth Channels',
      visualChannels: {
        localTitle: 'GSP Local · Maps & Search',
        localSub: 'Service Area & Profile Visibility',
        webTitle: 'GSP Web · Desktop & Mobile',
        webSub: 'Conversion-Focused Website Experience',
        adsTitle: 'GSP Ads · Google & Meta',
        adsSub: 'Targeted Local Customer Acquisition',
      },
    },
    trustStrip: {
      items: [
        'Serving Businesses Across the USA',
        'English & Portuguese Support',
        'Local Business Specialists',
        'Custom Proposals & Strategy Meetings',
      ],
    },
    problems: {
      eyebrow: 'PROBLEMS & OPPORTUNITIES',
      headline: 'Your Customers Are Searching. Are They Finding You?',
      supportingText:
        'Having a great business is not always enough. If potential customers cannot find you online, trust your business, or easily contact you, you may be losing opportunities to your competitors.',
      cards: [
        {
          id: 'low-visibility',
          title: 'Low Google Visibility',
          description:
            'Your business is difficult to find when local customers search for your services.',
        },
        {
          id: 'outdated-website',
          title: 'Outdated or Missing Website',
          description:
            'Potential customers may question your credibility or choose a competitor with a stronger digital presence.',
        },
        {
          id: 'inconsistent-leads',
          title: 'Inconsistent Lead Generation',
          description:
            'Depending entirely on referrals can make business growth unpredictable.',
        },
        {
          id: 'competitor-attention',
          title: 'Competitors Getting More Attention',
          description:
            'Businesses with stronger digital visibility can capture opportunities before you do.',
        },
      ],
      conclusion:
        'GSP Agency brings together the three essential pillars of local business growth in one integrated strategy.',
    },
    coreServices: {
      eyebrow: 'CORE SERVICES',
      headline: 'Three Powerful Solutions. One Growth Strategy.',
      subtitle:
        'Each service addresses a critical stage of how local customers discover, evaluate, and contact your business. Message us to schedule a meeting and receive a tailored quote.',
      services: [
        {
          id: 'gsp-local',
          name: 'GSP Local',
          subtitle: 'Google Business Profile Optimization',
          tagline: 'Get Found.',
          description:
            'Make it easier for potential customers to discover your business on Google Search and Google Maps.',
          features: [
            'Google Business Profile creation',
            'Existing profile optimization',
            'Business category configuration',
            'Service configuration',
            'Business description optimization',
            'Service area configuration',
            'Review management strategy',
            'Profile updates',
            'Local search visibility strategy',
            'Performance monitoring',
            'Monthly reporting',
          ],
          engagementLabel: 'Setup & monthly management · Custom Quote',
          ctaLabel: 'Request Quote for GSP Local',
        },
        {
          id: 'gsp-web',
          name: 'GSP Web',
          subtitle: 'Professional Website Creation',
          tagline: 'Build Trust.',
          description:
            'Turn your online presence into a professional experience designed to build credibility and convert visitors into business opportunities.',
          features: [
            'Professional website design',
            'Mobile-responsive layouts',
            'Conversion-focused structure',
            'Customer contact integrations',
            'Local SEO fundamentals',
            'Website analytics',
            'Service pages',
            'Hosting options',
            'Maintenance options',
          ],
          engagementLabel: 'Website project & care · Custom Quote',
          ctaLabel: 'Request Quote for GSP Web',
        },
        {
          id: 'gsp-ads',
          name: 'GSP Ads',
          subtitle: 'Paid Advertising',
          tagline: 'Generate Leads.',
          description:
            'Reach potential customers through strategically managed advertising campaigns focused on generating relevant business opportunities.',
          features: [
            'Google Ads',
            'Meta Ads',
            'Local campaign targeting',
            'Audience research',
            'Conversion tracking',
            'Campaign optimization',
            'Lead generation strategy',
            'Performance monitoring',
            'Monthly reporting',
          ],
          engagementLabel: 'Setup & campaign management · Custom Quote',
          ctaLabel: 'Request Quote for GSP Ads',
        },
      ],
      globalDisclosures: [
        'Google Business Profile itself is a free Google service; GSP Agency provides professional setup, optimization, strategy, and ongoing management upon custom proposal.',
        'Advertising budgets are separate from agency management fees and are paid directly by the client to the advertising platforms.',
      ],
    },
    growthMethod: {
      eyebrow: 'METHODOLOGY',
      headline: 'The GSP Growth Method',
      supportingHeadline: 'A Simple Framework for Sustainable Local Business Growth.',
      stages: [
        {
          letter: 'G',
          title: 'G — GET FOUND',
          description:
            'Help potential customers discover your business through a stronger local search presence.',
          serviceLabel: 'Associated service',
          associatedService: 'GSP Local',
        },
        {
          letter: 'S',
          title: 'S — STAND OUT',
          description:
            'Build a professional digital presence that differentiates your business and strengthens customer confidence.',
          serviceLabel: 'Associated service',
          associatedService: 'GSP Web',
        },
        {
          letter: 'P',
          title: 'P — POWER YOUR GROWTH',
          description:
            'Create strategic advertising campaigns designed to generate relevant business opportunities.',
          serviceLabel: 'Associated service',
          associatedService: 'GSP Ads',
        },
      ],
      closingMessage: 'Visibility + Credibility + Customer Acquisition = Growth.',
    },
    pricing: {
      eyebrow: 'TAILORED PROPOSALS',
      headline: 'Find the Right Solution for Your Business.',
      subtitle:
        'Start with an individual service, combine two pillars with a Growth Combo, or choose GSP 360° for complete coverage.',
      quoteNote:
        'Every project is quoted individually after a brief strategy meeting to match your market, goals, and scope.',
      tabs: {
        individual: 'Individual Services',
        combos: 'Growth Combos',
        complete: 'Complete Solution',
      },
      categoryLabels: {
        local: 'GSP Local — Google Business Profile',
        web: 'GSP Web — Website Creation & Care',
        ads: 'GSP Ads — Paid Advertising Management',
      },
      tiers: [
        {
          id: 'gsp-local-setup',
          category: 'local',
          name: 'GSP Local Setup',
          engagementType: 'One-time setup project',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Google Business Profile creation or optimization',
            'Verification assistance',
            'Business description',
            'Categories',
            'Services',
            'Service area configuration',
            'Review acquisition strategy',
          ],
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-local-management',
          category: 'local',
          name: 'GSP Local Management',
          engagementType: 'Ongoing monthly management',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Profile monitoring',
            'Four monthly posts',
            'Business information updates',
            'Photo updates',
            'Review responses',
            'Competitor monitoring',
            'Monthly reports',
          ],
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-web-starter',
          category: 'web',
          name: 'GSP Web Starter',
          engagementType: 'One-time website project',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Professional one-page website',
            'Responsive design',
            'Conversion-focused layout',
            'Customer contact integration',
            'Basic SEO',
          ],
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-web-professional',
          category: 'web',
          name: 'GSP Web Professional',
          engagementType: 'One-time website project',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Professional website with up to five pages',
            'Customized design',
            'Service pages',
            'Local SEO fundamentals',
            'Website analytics',
            'Customer contact integrations',
          ],
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-web-premium',
          category: 'web',
          name: 'GSP Web Premium',
          engagementType: 'One-time custom website project',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Website with up to ten pages',
            'Advanced design',
            'Service and location pages',
            'Strategic copywriting',
            'On-page SEO',
            'Advanced conversion structure',
            'Customized integrations',
          ],
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-web-care',
          category: 'web',
          name: 'GSP Web Care',
          engagementType: 'Ongoing monthly website care',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Standard website hosting',
            'SSL certificate',
            'Backups',
            'Updates',
            'Monitoring',
            'Minor monthly content changes',
          ],
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-ads-starter',
          category: 'ads',
          name: 'GSP Ads Starter',
          engagementType: 'Campaign setup & monthly management',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'One advertising platform',
            'Essential campaigns',
            'Geographic targeting',
            'Campaign monitoring',
            'Periodic optimization',
            'Monthly reporting',
          ],
          suitabilityNote: 'Designed for businesses starting with local paid acquisition.',
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-ads-professional',
          category: 'ads',
          name: 'GSP Ads Professional',
          engagementType: 'Campaign setup & weekly optimization',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Advanced single-platform campaign management',
            'Competitor research',
            'Campaign strategy',
            'Conversion tracking',
            'Advertisement testing',
            'Weekly optimization',
            'Performance reporting',
          ],
          suitabilityNote: 'Designed for businesses scaling local customer acquisition.',
          ctaLabel: 'Request Quote & Meeting',
        },
        {
          id: 'gsp-ads-premium',
          category: 'ads',
          name: 'GSP Ads Premium',
          engagementType: 'Multi-channel setup & strategy management',
          quoteLabel: 'Custom Quote · Book a Meeting',
          includes: [
            'Google Ads and Meta Ads management',
            'Multi-channel strategy',
            'Remarketing where applicable',
            'A/B testing',
            'Cost-per-lead monitoring',
            'Monthly strategy meeting',
          ],
          suitabilityNote: 'Designed for businesses running multi-channel growth campaigns.',
          ctaLabel: 'Request Quote & Meeting',
        },
      ],
      disclaimers: [
        'All proposals are personalized in US dollars (USD) after an initial strategy meeting covering your service area, business locations, and project scope.',
        'Advertising spend is separate from agency management fees. Website maintenance is optional for individual website projects unless explicitly included in a package.',
      ],
    },
    combos: {
      eyebrow: 'GROWTH COMBOS',
      headline: 'Better Together. Built for Growth.',
      subtitle:
        'Combined packages integrate two complementary GSP pillars under one unified proposal tailored during your strategy meeting.',
      idealPrefix: 'Ideal for:',
      items: [
        {
          id: 'gsp-presence',
          name: 'GSP Presence',
          combinedServices: 'GSP Local + GSP Web',
          tagline: 'Build Your Digital Presence.',
          engagementType: 'Combined setup & monthly management',
          quoteLabel: 'Custom Quote · Schedule a Meeting',
          includes: [
            'Google Business Profile setup and optimization',
            'Professional website with up to five pages',
            'Monthly Google Business Profile management',
            'Website hosting',
            'Website maintenance',
            'Local SEO fundamentals',
            'Monthly reporting',
          ],
          idealFor:
            'Businesses that need stronger digital credibility and local visibility.',
          ctaLabel: 'Request Quote for GSP Presence',
        },
        {
          id: 'gsp-reach',
          name: 'GSP Reach',
          combinedServices: 'GSP Local + GSP Ads',
          tagline: 'Reach More Customers.',
          engagementType: 'Combined setup & monthly management',
          quoteLabel: 'Custom Quote · Schedule a Meeting',
          includes: [
            'Google Business Profile optimization',
            'Monthly profile management',
            'Professional single-platform advertising management',
            'Conversion tracking',
            'Campaign optimization',
            'Integrated reporting',
          ],
          idealFor:
            'Businesses that already have a suitable website and need greater visibility and customer acquisition.',
          ctaLabel: 'Request Quote for GSP Reach',
        },
        {
          id: 'gsp-performance',
          name: 'GSP Performance',
          combinedServices: 'GSP Web + GSP Ads',
          tagline: 'Turn Clicks Into Customers.',
          engagementType: 'Combined setup & monthly management',
          quoteLabel: 'Custom Quote · Schedule a Meeting',
          includes: [
            'Professional website with up to five pages',
            'Professional single-platform advertising management',
            'Conversion tracking',
            'Website hosting',
            'Website maintenance',
            'Campaign optimization',
            'Performance reporting',
          ],
          idealFor:
            'Businesses looking to establish a professional website and generate customer acquisition opportunities.',
          ctaLabel: 'Request Quote for GSP Performance',
        },
      ],
    },
    gsp360: {
      eyebrow: 'OUR COMPLETE GROWTH SOLUTION',
      label: 'Our Complete Growth Solution',
      headline: 'One Agency. Three Solutions. Complete Growth.',
      description:
        'Everything your local business needs to establish a professional digital presence, improve visibility, and generate more business opportunities — combined into one integrated growth strategy.',
      pillars: ['GSP Local', 'GSP Web', 'GSP Ads'],
      engagementType: 'Complete integrated growth partnership',
      quoteLabel: 'Custom Proposal Presented in Your Strategy Meeting',
      includesTitle: 'Everything Included in GSP 360°',
      includes: [
        'Complete Google Business Profile setup and optimization',
        'Ongoing Google Business Profile management',
        'Professional website with up to five pages',
        'Website hosting',
        'Website maintenance',
        'Local SEO fundamentals',
        'Professional single-platform paid advertising management',
        'Conversion tracking',
        'Lead generation strategy',
        'Campaign optimization',
        'Integrated performance reporting',
        'Monthly strategy meeting',
      ],
      meetingBoxTitle: 'How Your Strategy Meeting Works',
      meetingBoxSubtitle:
        'We review your current digital footprint first, then present a clear roadmap and custom proposal in a focused 1-on-1 meeting.',
      meetingSteps: [
        {
          title: 'Send a Message on Instagram',
          description:
            'Reach out at @gsp.digitalagency with your business name, industry, and city.',
        },
        {
          title: 'Schedule Your Strategy Meeting',
          description:
            'Pick a time to review your Free Digital Audit findings together in English or Portuguese.',
        },
        {
          title: 'Receive Your Custom GSP 360° Quote',
          description:
            'Get a tailored proposal aligned with your goals, market competition, and growth priorities.',
        },
      ],
      meetingHighlightLabel: 'Next Step',
      meetingHighlightText:
        'Schedule your meeting on Instagram Direct to receive your tailored GSP 360° proposal.',
      primaryCta: 'Schedule a Meeting for GSP 360°',
      secondaryCta: 'Request My Free Audit & Meeting',
      disclaimer:
        'Advertising spend is not included. Every GSP 360° proposal is customized according to business locations, integrations, website scope, and advertising platforms.',
    },
    comparison: {
      eyebrow: 'SIDE-BY-SIDE COMPARISON',
      headline: 'Compare GSP Solutions at a Glance',
      subtitle:
        'Review what is included in each individual pillar, Growth Combo, and GSP 360° before requesting your custom quote.',
      featureColumnHeader: 'Included Capabilities',
      recommendedLabel: 'Flagship',
      scrollHint: 'Scroll horizontally on smaller screens to compare all solutions.',
      columns: [
        { key: 'gsp-local', name: 'GSP Local', ctaLabel: 'Request Quote' },
        { key: 'gsp-web', name: 'GSP Web', ctaLabel: 'Request Quote' },
        { key: 'gsp-ads', name: 'GSP Ads', ctaLabel: 'Request Quote' },
        { key: 'gsp-presence', name: 'GSP Presence', ctaLabel: 'Request Quote' },
        { key: 'gsp-reach', name: 'GSP Reach', ctaLabel: 'Request Quote' },
        { key: 'gsp-performance', name: 'GSP Performance', ctaLabel: 'Request Quote' },
        { key: 'gsp-360', name: 'GSP 360°', ctaLabel: 'Book Meeting' },
      ],
      rows: [
        {
          feature: 'Google Business Profile Setup',
          values: {
            'gsp-local': { included: true, label: 'Included in Setup' },
            'gsp-web': { included: false, label: 'Not included' },
            'gsp-ads': { included: false, label: 'Not included' },
            'gsp-presence': { included: true, label: 'Included' },
            'gsp-reach': { included: true, label: 'Included' },
            'gsp-performance': { included: false, label: 'Not included' },
            'gsp-360': { included: true, label: 'Included' },
          },
        },
        {
          feature: 'Google Business Profile Management',
          values: {
            'gsp-local': { included: true, label: 'Monthly plan' },
            'gsp-web': { included: false, label: 'Not included' },
            'gsp-ads': { included: false, label: 'Not included' },
            'gsp-presence': { included: true, label: 'Included' },
            'gsp-reach': { included: true, label: 'Included' },
            'gsp-performance': { included: false, label: 'Not included' },
            'gsp-360': { included: true, label: 'Included' },
          },
        },
        {
          feature: 'Professional Website',
          values: {
            'gsp-local': { included: false, label: 'Not included' },
            'gsp-web': { included: true, label: '1, 5, or 10 pages by tier' },
            'gsp-ads': { included: false, label: 'Not included' },
            'gsp-presence': { included: true, label: 'Up to 5 pages' },
            'gsp-reach': { included: false, label: 'Uses existing site' },
            'gsp-performance': { included: true, label: 'Up to 5 pages' },
            'gsp-360': { included: true, label: 'Up to 5 pages' },
          },
        },
        {
          feature: 'Website Hosting',
          values: {
            'gsp-local': { included: false, label: 'Not included' },
            'gsp-web': { included: false, optional: true, label: 'Optional (GSP Web Care)' },
            'gsp-ads': { included: false, label: 'Not included' },
            'gsp-presence': { included: true, label: 'Included' },
            'gsp-reach': { included: false, label: 'Not included' },
            'gsp-performance': { included: true, label: 'Included' },
            'gsp-360': { included: true, label: 'Included' },
          },
        },
        {
          feature: 'Website Maintenance',
          values: {
            'gsp-local': { included: false, label: 'Not included' },
            'gsp-web': { included: false, optional: true, label: 'Optional (GSP Web Care)' },
            'gsp-ads': { included: false, label: 'Not included' },
            'gsp-presence': { included: true, label: 'Included' },
            'gsp-reach': { included: false, label: 'Not included' },
            'gsp-performance': { included: true, label: 'Included' },
            'gsp-360': { included: true, label: 'Included' },
          },
        },
        {
          feature: 'Paid Advertising Management',
          values: {
            'gsp-local': { included: false, label: 'Not included' },
            'gsp-web': { included: false, label: 'Not included' },
            'gsp-ads': { included: true, label: '1 or 2 platforms by tier' },
            'gsp-presence': { included: false, label: 'Not included' },
            'gsp-reach': { included: true, label: 'Single platform' },
            'gsp-performance': { included: true, label: 'Single platform' },
            'gsp-360': { included: true, label: 'Single platform' },
          },
        },
        {
          feature: 'Conversion Tracking',
          values: {
            'gsp-local': { included: false, label: 'Not included' },
            'gsp-web': { included: false, optional: true, label: 'Analytics from Pro tier' },
            'gsp-ads': { included: true, label: 'From Pro tier' },
            'gsp-presence': { included: false, optional: true, label: 'Website analytics' },
            'gsp-reach': { included: true, label: 'Included' },
            'gsp-performance': { included: true, label: 'Included' },
            'gsp-360': { included: true, label: 'Included' },
          },
        },
        {
          feature: 'Integrated Reporting',
          values: {
            'gsp-local': { included: true, label: 'GBP monthly report' },
            'gsp-web': { included: false, label: 'Not included' },
            'gsp-ads': { included: true, label: 'Campaign report' },
            'gsp-presence': { included: true, label: 'Monthly report' },
            'gsp-reach': { included: true, label: 'Integrated report' },
            'gsp-performance': { included: true, label: 'Performance report' },
            'gsp-360': { included: true, label: 'Full integrated report' },
          },
        },
        {
          feature: 'Monthly Strategy Meeting',
          values: {
            'gsp-local': { included: false, label: 'Not included' },
            'gsp-web': { included: false, label: 'Not included' },
            'gsp-ads': { included: false, optional: true, label: 'Ads Premium tier only' },
            'gsp-presence': { included: false, label: 'Not included' },
            'gsp-reach': { included: false, label: 'Not included' },
            'gsp-performance': { included: false, label: 'Not included' },
            'gsp-360': { included: true, label: 'Included' },
          },
        },
      ],
    },
    industries: {
      eyebrow: 'INDUSTRIES WE SERVE',
      headline: 'Built for Local Businesses Like Yours.',
      supportingText:
        'Whether you are starting your business or expanding into new service areas, GSP Agency helps you establish a stronger digital presence and reach more potential customers.',
      ctaLabel: 'Schedule a Meeting for My Business',
      items: [
        { id: 'cleaning', name: 'Cleaning Services', category: 'Home & Commercial' },
        { id: 'painting', name: 'Painting Contractors', category: 'Home Improvement' },
        { id: 'roofing', name: 'Roofing Companies', category: 'Exterior Trades' },
        { id: 'landscaping', name: 'Landscaping', category: 'Outdoor Services' },
        { id: 'lawn-care', name: 'Lawn Care', category: 'Outdoor Services' },
        { id: 'construction', name: 'Construction', category: 'Building & Trades' },
        { id: 'remodeling', name: 'Remodeling', category: 'Home Improvement' },
        { id: 'flooring', name: 'Flooring Contractors', category: 'Interior Trades' },
        { id: 'hvac', name: 'HVAC Companies', category: 'Mechanical Systems' },
        { id: 'plumbing', name: 'Plumbing', category: 'Essential Trades' },
        { id: 'electrical', name: 'Electrical Services', category: 'Essential Trades' },
        { id: 'handyman', name: 'Handyman Services', category: 'Maintenance' },
        { id: 'moving', name: 'Moving Companies', category: 'Logistics' },
        { id: 'auto-detailing', name: 'Auto Detailing', category: 'Automotive Care' },
        { id: 'pressure-washing', name: 'Pressure Washing', category: 'Exterior Care' },
        { id: 'pool-services', name: 'Pool Services', category: 'Outdoor Care' },
        { id: 'beauty-wellness', name: 'Beauty & Wellness', category: 'Personal Care' },
        { id: 'restaurants', name: 'Restaurants', category: 'Hospitality' },
        { id: 'other-local', name: 'Other Local Businesses', category: 'Local Commerce' },
      ],
    },
    whyChoose: {
      eyebrow: 'WHY CHOOSE GSP AGENCY',
      headline: 'More Than Marketing. A Growth Partner.',
      cards: [
        {
          id: 'specialists',
          title: 'Local Business Specialists',
          description:
            'Strategies designed specifically for local businesses and service providers.',
        },
        {
          id: 'integrated',
          title: 'Integrated Solutions',
          description:
            'Three essential growth services working together under one strategy.',
        },
        {
          id: 'bilingual',
          title: 'Bilingual Support',
          description:
            'Professional communication in English and Brazilian Portuguese.',
        },
        {
          id: 'custom-proposals',
          title: 'Custom Proposals & Clarity',
          description:
            'Clearly defined scope, deliverables, and expectations presented during your consultation.',
        },
        {
          id: 'performance',
          title: 'Performance-Focused Strategy',
          description:
            'Digital assets and campaigns designed around meaningful business objectives.',
        },
        {
          id: 'ownership',
          title: 'Client Ownership',
          description:
            'Clients retain ownership of their business profiles, domains, and advertising accounts according to the agreed service terms.',
        },
      ],
    },
    about: {
      eyebrow: 'ABOUT GSP AGENCY',
      headline: 'Helping Local Businesses Compete and Grow in the Digital World.',
      paragraphs: [
        'GSP Agency was built around a simple belief: local businesses deserve access to professional digital growth solutions without unnecessary complexity.',
        'By combining Google Business Profile optimization, professional website creation, and strategic paid advertising, we help businesses create a stronger foundation for attracting and converting potential customers.',
        'Our bilingual approach allows us to support both American business owners and Brazilian entrepreneurs building their businesses in the United States.',
      ],
      remoteNote:
        'GSP Agency serves local businesses across the United States remotely, delivering structured discovery meetings, custom proposals, and ongoing execution directly.',
      missionTitle: 'Mission',
      missionText:
        'To help local businesses improve their digital presence, connect with the right customers, and create sustainable growth opportunities.',
      visionTitle: 'Vision',
      visionText:
        'To become a trusted digital growth partner for local businesses seeking visibility, credibility, and customer acquisition opportunities.',
      valuesTitle: 'Our Values',
      values: [
        'Transparency',
        'Professionalism',
        'Simplicity',
        'Strategic Thinking',
        'Continuous Improvement',
        'Client-Focused Solutions',
      ],
    },
    digitalAudit: {
      eyebrow: 'FREE DIGITAL AUDIT & STRATEGY MEETING',
      headline: 'Discover What Is Holding Your Business Back Online.',
      description:
        'Send us a message on Instagram to schedule a strategy meeting, review your free digital audit, and receive a tailored proposal for your business.',
      includesTitle: 'What We Review in Your Audit & Meeting',
      includes: [
        'Google Business Profile assessment',
        'Website evaluation',
        'Local visibility opportunities',
        'Competitor overview',
        'Advertising opportunities',
        'Custom roadmap & proposal',
      ],
      supportingMessage:
        'No obligation. No commitment. Just clarity on your next steps and a personalized quote.',
      primaryCta: 'Schedule My Strategy Meeting',
      secondaryCta: 'Request a Custom Quote',
      profileLinkLabel: 'Visit Our Instagram Profile',
      mockup: {
        exampleBadge: 'Illustrative Conversation Example',
        headerSubtitle: 'Local Business Growth Agency',
        businessMessage:
          'Hi GSP Agency! I run a local service business in the US and would like to schedule a meeting and request a quote.',
        agencyReply:
          'Welcome! We support both English and Portuguese. Share your business name and city so we can prepare your Free Digital Audit and schedule our strategy meeting.',
        agencyFollowUp:
          'In the meeting we review your opportunities and present a custom proposal with zero obligation.',
        channelNote: 'One Brand. One Contact Channel. One Conversation.',
      },
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      headline: 'Frequently Asked Questions',
      subtitle:
        'Clear answers about our scope, custom quotes, asset ownership, and how to schedule your strategy meeting via Instagram Direct.',
      items: [
        {
          id: 'what-is-gsp',
          question: 'What is GSP Agency?',
          answer:
            'GSP Agency is a local business growth agency specializing in Google Business Profile optimization, professional website creation, and paid advertising for businesses operating in the United States.',
        },
        {
          id: 'all-usa',
          question: 'Do you work with businesses throughout the United States?',
          answer:
            'Yes. Our digital services are designed for local businesses across the United States and can be delivered remotely.',
        },
        {
          id: 'portuguese',
          question: 'Do you speak Portuguese?',
          answer:
            'Yes. GSP Agency provides support and strategy meetings in English and Brazilian Portuguese.',
        },
        {
          id: 'single-service',
          question: 'Can I request a quote for only one service?',
          answer:
            'Yes. During our meeting you can request a custom proposal for an individual service, a combined Growth Combo, or our complete GSP 360° solution.',
        },
        {
          id: 'included-360',
          question: 'What is included in GSP 360°?',
          answer:
            'GSP 360° combines Google Business Profile optimization and management, professional website creation, hosting and maintenance, professional single-platform advertising management, and integrated performance reporting.',
        },
        {
          id: 'ad-budget',
          question: 'Is the advertising budget included in the management proposal?',
          answer:
            'No. Advertising budgets are paid separately by the client directly to the platforms. Agency management covers the professional strategy, setup, and ongoing campaign optimization.',
        },
        {
          id: 'gbp-free',
          question: 'Is Google Business Profile free?',
          answer:
            'Yes. Google Business Profile is a free Google service. GSP Agency provides professional setup, optimization, strategy, and ongoing management services.',
        },
        {
          id: 'first-position',
          question: 'Can you guarantee the first position on Google?',
          answer:
            'No. Search visibility depends on several factors, including location, competition, relevance, and platform algorithms. Specific rankings cannot be guaranteed.',
        },
        {
          id: 'ownership',
          question: 'Do I own my website, domain, and advertising accounts?',
          answer:
            'Clients retain ownership of their business assets according to the agreed service terms. GSP Agency receives the necessary access to perform the contracted services.',
        },
        {
          id: 'timeline',
          question: 'How long does it take to see results?',
          answer:
            'Results vary depending on the business, industry, competition, advertising budget, existing digital presence, and other factors.',
        },
        {
          id: 'how-audit',
          question: 'How do quotes and strategy meetings work?',
          answer:
            'Send us a direct message on Instagram at @gsp.digitalagency. We will schedule a meeting to understand your business, review your Free Digital Audit, and present a personalized proposal in US dollars.',
          includeDmLink: true,
          dmLinkLabel: 'Schedule a Meeting via Instagram DM',
        },
        {
          id: 'how-contact',
          question: 'How can I contact GSP Agency?',
          answer:
            'Our official initial communication channel is Instagram Direct Messages. Visit @gsp.digitalagency and send us a message to schedule your meeting.',
          includeDmLink: true,
          dmLinkLabel: 'Message @gsp.digitalagency on Instagram',
        },
        {
          id: 'currency',
          question: 'What payment currency are proposals presented in?',
          answer: 'All custom proposals and service quotes are presented in US dollars (USD).',
        },
      ],
    },
    finalCta: {
      headline: 'Ready to Take Your Local Business to the Next Level?',
      supportingText:
        'Schedule a strategy meeting to review your online presence and receive a tailored growth proposal for your business.',
      primaryCta: 'Schedule My Strategy Meeting',
      secondaryCta: 'Request a Custom Quote',
      tagline: 'Get Found. Build Trust. Grow.',
    },
    footer: {
      brandDescription: 'Local Business Growth Agency',
      tagline: 'Get Found. Build Trust. Grow.',
      servingText: 'Serving Local Businesses Across the United States.',
      bilingualText: 'English & Portuguese Support.',
      columns: {
        solutions: 'Solutions',
        plans: 'Growth Plans',
        company: 'Company',
      },
      companyLinks: {
        about: 'About Us',
        method: 'Our Method',
        faq: 'Frequently Asked Questions',
        contact: 'Schedule a Meeting',
        privacy: 'Privacy Policy',
      },
      messageUsLabel: 'Schedule via DM',
      followUsLabel: 'Follow Us on Instagram',
      disclosure:
        'GSP Agency is an independent digital marketing agency and is not affiliated with or endorsed by Google, Meta, or their respective subsidiaries.',
      copyrightSuffix: 'GSP Agency. All rights reserved.',
      privacyModal: {
        title: 'Privacy Policy — Pre-Publication Notice',
        subtitle:
          'To keep legal disclosures strictly accurate, complete privacy policy terms should be published once final entity details are configured.',
        paragraphs: [
          'GSP Agency currently directs all initial commercial inquiries and meeting requests exclusively through Instagram Direct Messages (@gsp.digitalagency) and does not collect personal contact details via website forms.',
          'Language preferences are stored locally in your browser via localStorage solely to remember your selected language (EN or PT-BR). Analytics remain disabled until valid configuration and consent management are activated.',
        ],
        checklistTitle: 'Required Pre-Publication Items Before Going Live:',
        checklist: [
          'Official custom domain and canonical URLs',
          'Verified legal entity name and registered jurisdiction details',
          'Finalized Privacy Policy and Terms of Service copy reviewed for target US states',
          'Consent banner and valid GA4 / GTM / Google Ads / Meta Pixel IDs (if tracking is enabled)',
        ],
        closeLabel: 'Close Notice',
      },
    },
  },

  'pt-BR': {
    seo: {
      title: 'GSP Agency | Marketing Digital para Empresas nos Estados Unidos',
      description:
        'Faça seu negócio crescer nos Estados Unidos com otimização do Google Business Profile, criação de sites profissionais e tráfego pago. Solicite orçamento e agende uma reunião.',
    },
    a11y: {
      skipToContent: 'Pular para o conteúdo principal',
      languageSwitcherLabel: 'Selecionar idioma do site',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      floatingInstagramLabel: 'Enviar mensagem para a GSP Agency no Instagram Direct para agendar reunião',
      floatingInstagramTooltip: 'Agendar reunião pelo Instagram',
      externalInstagramNotice: 'Abre o Instagram Direct em uma nova aba',
    },
    header: {
      nav: [
        { id: 'home', label: 'Início' },
        { id: 'solutions', label: 'Soluções' },
        { id: 'plans', label: 'Planos' },
        { id: 'method', label: 'Nosso Método' },
        { id: 'industries', label: 'Segmentos' },
        { id: 'about', label: 'Sobre' },
        { id: 'faq', label: 'FAQ' },
      ],
      ctaLabel: 'Agendar Reunião',
    },
    hero: {
      eyebrow: 'SEU PARCEIRO DE CRESCIMENTO PARA NEGÓCIOS LOCAIS',
      headlineLine1: 'Seja encontrado.',
      headlineLine2: 'Gere confiança.',
      headlineHighlight: 'Cresça.',
      supportingHeadline:
        'Ajudamos negócios locais nos Estados Unidos a atrair mais clientes.',
      description:
        'Ajudamos empresas locais a serem encontradas, construírem uma presença digital profissional e gerarem novas oportunidades de negócio por meio da otimização do Google Business Profile, criação de sites e estratégias de tráfego pago.',
      primaryCta: 'Agendar Reunião Estratégica',
      secondaryCta: 'Conhecer nossas soluções',
      microcopy: 'Auditoria digital gratuita incluída · Orçamento sob medida · Atendimento em inglês e português',
      visualCaption: 'Arquitetura Ilustrativa — Três Canais Conectados de Crescimento Local',
      visualChannels: {
        localTitle: 'GSP Local · Mapas e Busca',
        localSub: 'Área de Atendimento e Visibilidade no Perfil',
        webTitle: 'GSP Web · Desktop e Mobile',
        webSub: 'Experiência de Site Focada em Conversão',
        adsTitle: 'GSP Ads · Google e Meta',
        adsSub: 'Aquisição Local Estratégica de Clientes',
      },
    },
    trustStrip: {
      items: [
        'Atendemos empresas nos Estados Unidos',
        'Atendimento em inglês e português',
        'Especialistas em negócios locais',
        'Orçamentos personalizados em reunião',
      ],
    },
    problems: {
      eyebrow: 'DESAFIOS E OPORTUNIDADES',
      headline: 'Seus clientes estão procurando. Eles estão encontrando você?',
      supportingText:
        'Ter um ótimo negócio nem sempre é suficiente. Se potenciais clientes não conseguem encontrar sua empresa online, confiar no seu trabalho ou entrar em contato facilmente, você pode estar perdendo oportunidades para a concorrência.',
      cards: [
        {
          id: 'low-visibility',
          title: 'Baixa visibilidade no Google',
          description:
            'Sua empresa fica difícil de encontrar quando clientes locais procuram pelos serviços que você oferece.',
        },
        {
          id: 'outdated-website',
          title: 'Site desatualizado ou inexistente',
          description:
            'Potenciais clientes podem questionar a credibilidade do negócio ou escolher um concorrente com presença digital mais forte.',
        },
        {
          id: 'inconsistent-leads',
          title: 'Geração de oportunidades inconsistente',
          description:
            'Depender apenas de indicações torna o crescimento da empresa imprevisível.',
        },
        {
          id: 'competitor-attention',
          title: 'Concorrentes chamando mais atenção',
          description:
            'Empresas com maior visibilidade digital capturam oportunidades antes que o cliente chegue até você.',
        },
      ],
      conclusion:
        'A GSP Agency reúne os três pilares essenciais para o crescimento de negócios locais em uma única estratégia integrada.',
    },
    coreServices: {
      eyebrow: 'SOLUÇÕES PRINCIPAIS',
      headline: 'Três soluções poderosas. Uma estratégia de crescimento.',
      subtitle:
        'Cada solução atua em uma etapa decisiva de como clientes locais descobrem, avaliam e entram em contato com sua empresa. Fale conosco para agendar uma reunião e solicitar seu orçamento.',
      services: [
        {
          id: 'gsp-local',
          name: 'GSP Local',
          subtitle: 'Otimização do Google Business Profile',
          tagline: 'Seja encontrado.',
          description:
            'Facilite a descoberta da sua empresa quando clientes locais buscam seus serviços no Google Search e no Google Maps.',
          features: [
            'Criação do Google Business Profile',
            'Otimização de perfil existente',
            'Configuração de categorias do negócio',
            'Configuração de serviços',
            'Otimização da descrição comercial',
            'Configuração da área de atendimento',
            'Estratégia para gestão de avaliações',
            'Atualizações no perfil',
            'Estratégia de visibilidade em busca local',
            'Monitoramento de desempenho',
            'Relatório mensal',
          ],
          engagementLabel: 'Configuração e gestão mensal · Sob orçamento',
          ctaLabel: 'Solicitar orçamento para GSP Local',
        },
        {
          id: 'gsp-web',
          name: 'GSP Web',
          subtitle: 'Criação de Sites Profissionais',
          tagline: 'Gere confiança.',
          description:
            'Transforme sua presença online em uma experiência profissional pensada para transmitir credibilidade e converter visitantes em oportunidades de negócio.',
          features: [
            'Design profissional de site',
            'Layout responsivo para celular e desktop',
            'Estrutura focada em conversão',
            'Integrações para contato com clientes',
            'Fundamentos de SEO local',
            'Análise de métricas do site',
            'Páginas de serviços',
            'Opções de hospedagem',
            'Opções de manutenção',
          ],
          engagementLabel: 'Projeto de site e cuidado mensal · Sob orçamento',
          ctaLabel: 'Solicitar orçamento para GSP Web',
        },
        {
          id: 'gsp-ads',
          name: 'GSP Ads',
          subtitle: 'Tráfego Pago Estratégico',
          tagline: 'Gere oportunidades.',
          description:
            'Alcance potenciais clientes por meio de campanhas gerenciadas estrategicamente para gerar oportunidades comerciais relevantes.',
          features: [
            'Google Ads',
            'Meta Ads',
            'Segmentação geográfica local',
            'Pesquisa de público-alvo',
            'Rastreamento de conversões',
            'Otimização de campanhas',
            'Estratégia de geração de leads',
            'Monitoramento de desempenho',
            'Relatório mensal',
          ],
          engagementLabel: 'Configuração e gestão de campanhas · Sob orçamento',
          ctaLabel: 'Solicitar orçamento para GSP Ads',
        },
      ],
      globalDisclosures: [
        'O Google Business Profile é uma ferramenta gratuita do Google; a GSP Agency atua mediante proposta personalizada com serviços profissionais de configuração, otimização, estratégia e gestão contínua.',
        'A verba destinada aos anúncios é separada da gestão da agência e paga diretamente pelo cliente às plataformas de publicidade.',
      ],
    },
    growthMethod: {
      eyebrow: 'METODOLOGIA',
      headline: 'The GSP Growth Method',
      supportingHeadline:
        'Uma estrutura simples para o crescimento sustentável de negócios locais.',
      stages: [
        {
          letter: 'G',
          title: 'G — GET FOUND',
          description:
            'Ajude potenciais clientes a descobrir sua empresa por meio de uma presença mais forte nas buscas locais.',
          serviceLabel: 'Serviço associado',
          associatedService: 'GSP Local',
        },
        {
          letter: 'S',
          title: 'S — STAND OUT',
          description:
            'Construa uma presença digital profissional que diferencia seu negócio e fortalece a confiança do cliente.',
          serviceLabel: 'Serviço associado',
          associatedService: 'GSP Web',
        },
        {
          letter: 'P',
          title: 'P — POWER YOUR GROWTH',
          description:
            'Crie campanhas estratégicas de anúncios desenvolvidas para gerar oportunidades comerciais relevantes.',
          serviceLabel: 'Serviço associado',
          associatedService: 'GSP Ads',
        },
      ],
      closingMessage: 'Visibilidade + Credibilidade + Aquisição de Clientes = Crescimento.',
    },
    pricing: {
      eyebrow: 'PROPOSTAS SOB MEDIDA',
      headline: 'Encontre a solução ideal para o seu negócio.',
      subtitle:
        'Contrate serviços individuais, combine duas frentes nos Growth Combos ou escolha o GSP 360° para uma estratégia completa.',
      quoteNote:
        'Cada projeto recebe um orçamento personalizado após uma reunião estratégica para avaliar seu mercado, região e objetivos.',
      tabs: {
        individual: 'Serviços Individuais',
        combos: 'Combos de Crescimento',
        complete: 'Solução Completa',
      },
      categoryLabels: {
        local: 'GSP Local — Google Business Profile',
        web: 'GSP Web — Criação e Cuidado de Sites',
        ads: 'GSP Ads — Gestão de Tráfego Pago',
      },
      tiers: [
        {
          id: 'gsp-local-setup',
          category: 'local',
          name: 'GSP Local Setup',
          engagementType: 'Projeto único de configuração',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Criação ou otimização do Google Business Profile',
            'Auxílio na verificação',
            'Descrição comercial',
            'Configuração de categorias',
            'Configuração de serviços',
            'Configuração da área de atendimento',
            'Estratégia para aquisição de avaliações',
          ],
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-local-management',
          category: 'local',
          name: 'GSP Local Management',
          engagementType: 'Acompanhamento mensal contínuo',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Monitoramento do perfil',
            'Quatro publicações mensais',
            'Atualizações de informações comerciais',
            'Atualizações de fotos',
            'Respostas às avaliações',
            'Monitoramento de concorrentes',
            'Relatórios mensais',
          ],
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-web-starter',
          category: 'web',
          name: 'GSP Web Starter',
          engagementType: 'Projeto único de site',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Site profissional de uma página',
            'Design responsivo',
            'Layout focado em conversão',
            'Integração para contato com clientes',
            'SEO básico',
          ],
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-web-professional',
          category: 'web',
          name: 'GSP Web Professional',
          engagementType: 'Projeto único de site',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Site profissional com até cinco páginas',
            'Design personalizado',
            'Páginas de serviços',
            'Fundamentos de SEO local',
            'Analytics do site',
            'Integrações para contato com clientes',
          ],
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-web-premium',
          category: 'web',
          name: 'GSP Web Premium',
          engagementType: 'Projeto único personalizado',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Site com até dez páginas',
            'Design avançado',
            'Páginas de serviços e localidades',
            'Copywriting estratégico',
            'SEO on-page',
            'Estrutura avançada de conversão',
            'Integrações personalizadas',
          ],
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-web-care',
          category: 'web',
          name: 'GSP Web Care',
          engagementType: 'Manutenção e hospedagem mensal',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Hospedagem padrão do site',
            'Certificado SSL',
            'Backups',
            'Atualizações',
            'Monitoramento',
            'Pequenas alterações mensais de conteúdo',
          ],
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-ads-starter',
          category: 'ads',
          name: 'GSP Ads Starter',
          engagementType: 'Configuração e gestão mensal',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Uma plataforma de anúncios',
            'Campanhas essenciais',
            'Segmentação geográfica',
            'Monitoramento de campanhas',
            'Otimização periódica',
            'Relatório mensal',
          ],
          suitabilityNote: 'Indicado para empresas que estão iniciando em tráfego pago local.',
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-ads-professional',
          category: 'ads',
          name: 'GSP Ads Professional',
          engagementType: 'Configuração e otimização semanal',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Gestão avançada em uma plataforma de anúncios',
            'Pesquisa de concorrentes',
            'Estratégia de campanhas',
            'Rastreamento de conversões',
            'Testes de anúncios',
            'Otimização semanal',
            'Relatórios de desempenho',
          ],
          suitabilityNote: 'Indicado para empresas em fase de aceleração de clientes locais.',
          ctaLabel: 'Solicitar orçamento e reunião',
        },
        {
          id: 'gsp-ads-premium',
          category: 'ads',
          name: 'GSP Ads Premium',
          engagementType: 'Configuração multicanal e estratégia contínua',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Gestão de Google Ads e Meta Ads',
            'Estratégia multicanal',
            'Remarketing quando aplicável',
            'Testes A/B',
            'Monitoramento de custo por lead',
            'Reunião mensal de estratégia',
          ],
          suitabilityNote: 'Indicado para empresas que buscam campanhas integradas em múltiplos canais.',
          ctaLabel: 'Solicitar orçamento e reunião',
        },
      ],
      disclaimers: [
        'Todas as propostas são elaboradas de forma personalizada em dólares americanos (USD) após reunião estratégica para avaliar área de atendimento, número de unidades e escopo do projeto.',
        'A verba de anúncios é separada da gestão da agência. A manutenção do site é opcional para projetos individuais de site, salvo quando incluída no pacote.',
      ],
    },
    combos: {
      eyebrow: 'COMBOS DE CRESCIMENTO',
      headline: 'Melhores juntos. Criados para gerar crescimento.',
      subtitle:
        'Os pacotes combinados integram dois pilares complementares da GSP em uma proposta unificada apresentada na sua reunião estratégica.',
      idealPrefix: 'Ideal para:',
      items: [
        {
          id: 'gsp-presence',
          name: 'GSP Presence',
          combinedServices: 'GSP Local + GSP Web',
          tagline: 'Construa sua presença digital.',
          engagementType: 'Configuração combinada e gestão mensal',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Configuração e otimização do Google Business Profile',
            'Site profissional com até cinco páginas',
            'Gestão mensal do Google Business Profile',
            'Hospedagem do site',
            'Manutenção do site',
            'Fundamentos de SEO local',
            'Relatório mensal',
          ],
          idealFor:
            'Empresas que precisam fortalecer a credibilidade digital e a visibilidade local.',
          ctaLabel: 'Solicitar orçamento GSP Presence',
        },
        {
          id: 'gsp-reach',
          name: 'GSP Reach',
          combinedServices: 'GSP Local + GSP Ads',
          tagline: 'Alcance mais clientes.',
          engagementType: 'Configuração combinada e gestão mensal',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Otimização do Google Business Profile',
            'Gestão mensal do perfil',
            'Gestão profissional de anúncios em uma plataforma',
            'Rastreamento de conversões',
            'Otimização de campanhas',
            'Relatório integrado',
          ],
          idealFor:
            'Empresas que já possuem um site adequado e precisam ampliar visibilidade e aquisição de clientes.',
          ctaLabel: 'Solicitar orçamento GSP Reach',
        },
        {
          id: 'gsp-performance',
          name: 'GSP Performance',
          combinedServices: 'GSP Web + GSP Ads',
          tagline: 'Transforme cliques em clientes.',
          engagementType: 'Configuração combinada e gestão mensal',
          quoteLabel: 'Sob orçamento · Agende uma reunião',
          includes: [
            'Site profissional com até cinco páginas',
            'Gestão profissional de anúncios em uma plataforma',
            'Rastreamento de conversões',
            'Hospedagem do site',
            'Manutenção do site',
            'Otimização de campanhas',
            'Relatório de desempenho',
          ],
          idealFor:
            'Empresas que buscam estabelecer um site profissional e gerar novas oportunidades de aquisição de clientes.',
          ctaLabel: 'Solicitar orçamento GSP Performance',
        },
      ],
    },
    gsp360: {
      eyebrow: 'NOSSA SOLUÇÃO COMPLETA DE CRESCIMENTO',
      label: 'Nossa solução completa de crescimento',
      headline: 'Uma agência. Três soluções. Crescimento completo.',
      description:
        'Tudo o que seu negócio local precisa para estabelecer uma presença digital profissional, ganhar visibilidade e gerar mais oportunidades comerciais — reunido em uma estratégia integrada.',
      pillars: ['GSP Local', 'GSP Web', 'GSP Ads'],
      engagementType: 'Parceria completa de crescimento integrado',
      quoteLabel: 'Proposta personalizada apresentada na sua reunião estratégica',
      includesTitle: 'Tudo o que está incluído no GSP 360°',
      includes: [
        'Configuração e otimização completa do Google Business Profile',
        'Gestão contínua do Google Business Profile',
        'Site profissional com até cinco páginas',
        'Hospedagem do site',
        'Manutenção do site',
        'Fundamentos de SEO local',
        'Gestão profissional de tráfego pago em uma plataforma',
        'Rastreamento de conversões',
        'Estratégia de geração de leads',
        'Otimização de campanhas',
        'Relatório integrado de desempenho',
        'Reunião mensal de estratégia',
      ],
      meetingBoxTitle: 'Como funciona a sua Reunião Estratégica',
      meetingBoxSubtitle:
        'Analisamos sua presença digital atual primeiro e apresentamos um plano claro com orçamento sob medida em uma reunião individual.',
      meetingSteps: [
        {
          title: 'Envie uma mensagem no Instagram',
          description:
            'Chame no perfil @gsp.digitalagency informando o nome da empresa, segmento e cidade.',
        },
        {
          title: 'Agende sua Reunião Estratégica',
          description:
            'Escolha o melhor horário para analisarmos juntos sua auditoria gratuita em português ou inglês.',
        },
        {
          title: 'Receba sua proposta GSP 360°',
          description:
            'Receba um orçamento personalizado alinhado aos seus objetivos, concorrência local e prioridades.',
        },
      ],
      meetingHighlightLabel: 'Próximo passo',
      meetingHighlightText:
        'Agende sua reunião pelo Instagram Direct para receber sua proposta personalizada do GSP 360°.',
      primaryCta: 'Agendar Reunião para o GSP 360°',
      secondaryCta: 'Solicitar Auditoria e Reunião',
      disclaimer:
        'A verba de anúncios não está incluída. Toda proposta do GSP 360° é personalizada conforme número de localidades, integrações, escopo do site e plataformas de anúncios.',
    },
    comparison: {
      eyebrow: 'COMPARATIVO DE SOLUÇÕES',
      headline: 'Compare todas as soluções GSP lado a lado',
      subtitle:
        'Veja claramente o que faz parte de cada serviço individual, combo de crescimento e do GSP 360° antes de solicitar seu orçamento.',
      featureColumnHeader: 'Recursos incluídos',
      recommendedLabel: 'Principal',
      scrollHint: 'Deslize horizontalmente em telas menores para comparar todas as soluções.',
      columns: [
        { key: 'gsp-local', name: 'GSP Local', ctaLabel: 'Solicitar orçamento' },
        { key: 'gsp-web', name: 'GSP Web', ctaLabel: 'Solicitar orçamento' },
        { key: 'gsp-ads', name: 'GSP Ads', ctaLabel: 'Solicitar orçamento' },
        { key: 'gsp-presence', name: 'GSP Presence', ctaLabel: 'Solicitar orçamento' },
        { key: 'gsp-reach', name: 'GSP Reach', ctaLabel: 'Solicitar orçamento' },
        { key: 'gsp-performance', name: 'GSP Performance', ctaLabel: 'Solicitar orçamento' },
        { key: 'gsp-360', name: 'GSP 360°', ctaLabel: 'Agendar reunião' },
      ],
      rows: [
        {
          feature: 'Configuração do Google Business Profile',
          values: {
            'gsp-local': { included: true, label: 'Incluído no Setup' },
            'gsp-web': { included: false, label: 'Não incluído' },
            'gsp-ads': { included: false, label: 'Não incluído' },
            'gsp-presence': { included: true, label: 'Incluído' },
            'gsp-reach': { included: true, label: 'Incluído' },
            'gsp-performance': { included: false, label: 'Não incluído' },
            'gsp-360': { included: true, label: 'Incluído' },
          },
        },
        {
          feature: 'Gestão do Google Business Profile',
          values: {
            'gsp-local': { included: true, label: 'Plano mensal' },
            'gsp-web': { included: false, label: 'Não incluído' },
            'gsp-ads': { included: false, label: 'Não incluído' },
            'gsp-presence': { included: true, label: 'Incluído' },
            'gsp-reach': { included: true, label: 'Incluído' },
            'gsp-performance': { included: false, label: 'Não incluído' },
            'gsp-360': { included: true, label: 'Incluído' },
          },
        },
        {
          feature: 'Site Profissional',
          values: {
            'gsp-local': { included: false, label: 'Não incluído' },
            'gsp-web': { included: true, label: '1, 5 ou 10 pág. conforme nível' },
            'gsp-ads': { included: false, label: 'Não incluído' },
            'gsp-presence': { included: true, label: 'Até 5 páginas' },
            'gsp-reach': { included: false, label: 'Usa site existente' },
            'gsp-performance': { included: true, label: 'Até 5 páginas' },
            'gsp-360': { included: true, label: 'Até 5 páginas' },
          },
        },
        {
          feature: 'Hospedagem do Site',
          values: {
            'gsp-local': { included: false, label: 'Não incluído' },
            'gsp-web': { included: false, optional: true, label: 'Opcional (GSP Web Care)' },
            'gsp-ads': { included: false, label: 'Não incluído' },
            'gsp-presence': { included: true, label: 'Incluído' },
            'gsp-reach': { included: false, label: 'Não incluído' },
            'gsp-performance': { included: true, label: 'Incluído' },
            'gsp-360': { included: true, label: 'Incluído' },
          },
        },
        {
          feature: 'Manutenção do Site',
          values: {
            'gsp-local': { included: false, label: 'Não incluído' },
            'gsp-web': { included: false, optional: true, label: 'Opcional (GSP Web Care)' },
            'gsp-ads': { included: false, label: 'Não incluído' },
            'gsp-presence': { included: true, label: 'Incluído' },
            'gsp-reach': { included: false, label: 'Não incluído' },
            'gsp-performance': { included: true, label: 'Incluído' },
            'gsp-360': { included: true, label: 'Incluído' },
          },
        },
        {
          feature: 'Gestão de Tráfego Pago',
          values: {
            'gsp-local': { included: false, label: 'Não incluído' },
            'gsp-web': { included: false, label: 'Não incluído' },
            'gsp-ads': { included: true, label: '1 ou 2 plataformas por nível' },
            'gsp-presence': { included: false, label: 'Não incluído' },
            'gsp-reach': { included: true, label: 'Uma plataforma' },
            'gsp-performance': { included: true, label: 'Uma plataforma' },
            'gsp-360': { included: true, label: 'Uma plataforma' },
          },
        },
        {
          feature: 'Rastreamento de Conversões',
          values: {
            'gsp-local': { included: false, label: 'Não incluído' },
            'gsp-web': { included: false, optional: true, label: 'Analytics a partir do Pro' },
            'gsp-ads': { included: true, label: 'A partir do nível Pro' },
            'gsp-presence': { included: false, optional: true, label: 'Analytics do site' },
            'gsp-reach': { included: true, label: 'Incluído' },
            'gsp-performance': { included: true, label: 'Incluído' },
            'gsp-360': { included: true, label: 'Incluído' },
          },
        },
        {
          feature: 'Relatório Integrado',
          values: {
            'gsp-local': { included: true, label: 'Relatório mensal GBP' },
            'gsp-web': { included: false, label: 'Não incluído' },
            'gsp-ads': { included: true, label: 'Relatório de campanhas' },
            'gsp-presence': { included: true, label: 'Relatório mensal' },
            'gsp-reach': { included: true, label: 'Relatório integrado' },
            'gsp-performance': { included: true, label: 'Relatório de desempenho' },
            'gsp-360': { included: true, label: 'Relatório integrado completo' },
          },
        },
        {
          feature: 'Reunião Mensal de Estratégia',
          values: {
            'gsp-local': { included: false, label: 'Não incluído' },
            'gsp-web': { included: false, label: 'Não incluído' },
            'gsp-ads': { included: false, optional: true, label: 'Apenas Ads Premium' },
            'gsp-presence': { included: false, label: 'Não incluído' },
            'gsp-reach': { included: false, label: 'Não incluído' },
            'gsp-performance': { included: false, label: 'Não incluído' },
            'gsp-360': { included: true, label: 'Incluído' },
          },
        },
      ],
    },
    industries: {
      eyebrow: 'SEGMENTOS ATENDIDOS',
      headline: 'Criado para negócios locais como o seu.',
      supportingText:
        'Seja no início da sua empresa ou na expansão para novas regiões de atendimento, a GSP Agency ajuda você a construir uma presença digital mais sólida e alcançar mais potenciais clientes.',
      ctaLabel: 'Agendar Reunião para Meu Negócio',
      items: [
        { id: 'cleaning', name: 'Serviços de Limpeza', category: 'Residencial e Comercial' },
        { id: 'painting', name: 'Pintores e Empreiteiros', category: 'Melhorias e Acabamento' },
        { id: 'roofing', name: 'Empresas de Telhados', category: 'Serviços Externos' },
        { id: 'landscaping', name: 'Paisagismo', category: 'Áreas Externas' },
        { id: 'lawn-care', name: 'Manutenção de Gramados', category: 'Áreas Externas' },
        { id: 'construction', name: 'Construção Civil', category: 'Obras e Reformas' },
        { id: 'remodeling', name: 'Reformas e Remodelação', category: 'Interiores e Estruturas' },
        { id: 'flooring', name: 'Instalação de Pisos', category: 'Acabamentos' },
        { id: 'hvac', name: 'Empresas de HVAC', category: 'Climatização' },
        { id: 'plumbing', name: 'Encanamento', category: 'Serviços Essenciais' },
        { id: 'electrical', name: 'Serviços Elétricos', category: 'Serviços Essenciais' },
        { id: 'handyman', name: 'Serviços de Handyman', category: 'Manutenção Geral' },
        { id: 'moving', name: 'Empresas de Mudanças', category: 'Logística Local' },
        { id: 'auto-detailing', name: 'Estética Automotiva', category: 'Cuidados Automotivos' },
        { id: 'pressure-washing', name: 'Lavagem de Alta Pressão', category: 'Limpeza Externa' },
        { id: 'pool-services', name: 'Serviços para Piscinas', category: 'Manutenção Externa' },
        { id: 'beauty-wellness', name: 'Beleza e Bem-Estar', category: 'Cuidados Pessoais' },
        { id: 'restaurants', name: 'Restaurantes', category: 'Gastronomia Local' },
        { id: 'other-local', name: 'Outros Negócios Locais', category: 'Comércio e Serviços' },
      ],
    },
    whyChoose: {
      eyebrow: 'POR QUE ESCOLHER A GSP AGENCY',
      headline: 'Mais do que marketing. Um parceiro de crescimento.',
      cards: [
        {
          id: 'specialists',
          title: 'Especialistas em Negócios Locais',
          description:
            'Estratégias desenhadas especificamente para empresas locais e prestadores de serviço.',
        },
        {
          id: 'integrated',
          title: 'Soluções Integradas',
          description:
            'Três serviços essenciais de crescimento operando em conjunto sob uma única estratégia.',
        },
        {
          id: 'bilingual',
          title: 'Suporte Bilíngue',
          description:
            'Comunicação profissional em inglês e português brasileiro.',
        },
        {
          id: 'custom-proposals',
          title: 'Propostas Claras e Sob Medida',
          description:
            'Escopo de serviços, entregáveis e expectativas claramente definidos na sua reunião de diagnóstico.',
        },
        {
          id: 'performance',
          title: 'Estratégia Focada em Resultados',
          description:
            'Ativos digitais e campanhas planejados em torno de objetivos reais de negócio.',
        },
        {
          id: 'ownership',
          title: 'Propriedade do Cliente',
          description:
            'Os clientes mantêm a propriedade de seus perfis comerciais, domínios e contas de anúncio conforme os termos contratados.',
        },
      ],
    },
    about: {
      eyebrow: 'SOBRE A GSP AGENCY',
      headline: 'Ajudando negócios locais a competir e crescer no mundo digital.',
      paragraphs: [
        'A GSP Agency nasceu com uma convicção clara: negócios locais merecem acesso a soluções profissionais de crescimento digital sem complexidade desnecessária.',
        'Ao unir otimização do Google Business Profile, criação de sites profissionais e tráfego pago estratégico, ajudamos empresas a construir uma base mais sólida para atrair e converter potenciais clientes.',
        'Nossa atuação bilíngue permite atender tanto empresários americanos quanto empreendedores brasileiros que estão construindo e expandindo seus negócios nos Estados Unidos.',
      ],
      remoteNote:
        'A GSP Agency atende empresas em todo os Estados Unidos de forma remota, conduzindo reuniões estratégicas, propostas personalizadas e execução contínua diretamente.',
      missionTitle: 'Missão',
      missionText:
        'Ajudar negócios locais a fortalecer sua presença digital, conectar-se aos clientes certos e criar oportunidades de crescimento sustentável.',
      visionTitle: 'Visão',
      visionText:
        'Tornar-se um parceiro de confiança em crescimento digital para empresas locais que buscam visibilidade, credibilidade e aquisição de clientes.',
      valuesTitle: 'Nossos Valores',
      values: [
        'Transparência',
        'Profissionalismo',
        'Simplicidade',
        'Pensamento Estratégico',
        'Melhoria Contínua',
        'Soluções Focadas no Cliente',
      ],
    },
    digitalAudit: {
      eyebrow: 'AUDITORIA DIGITAL GRATUITA E REUNIÃO',
      headline: 'Descubra o que está impedindo seu negócio de crescer no ambiente digital.',
      description:
        'Envie uma mensagem no Instagram para agendar sua reunião estratégica, receber uma análise gratuita da sua presença online e solicitar um orçamento sob medida.',
      includesTitle: 'O que analisamos na sua auditoria e reunião',
      includes: [
        'Avaliação do Google Business Profile',
        'Análise do site atual',
        'Oportunidades de visibilidade local',
        'Visão geral da concorrência',
        'Oportunidades em anúncios pagos',
        'Plano estratégico e orçamento personalizado',
      ],
      supportingMessage:
        'Sem obrigação. Sem compromisso. Clareza sobre seus próximos passos e uma proposta feita para o seu negócio.',
      primaryCta: 'Agendar Reunião Estratégica',
      secondaryCta: 'Solicitar Orçamento',
      profileLinkLabel: 'Visite nosso perfil no Instagram',
      mockup: {
        exampleBadge: 'Exemplo ilustrativo de atendimento',
        headerSubtitle: 'Local Business Growth Agency',
        businessMessage:
          'Olá, GSP Agency! Tenho uma empresa de serviços nos EUA e gostaria de agendar uma reunião e solicitar um orçamento.',
        agencyReply:
          'Seja bem-vindo! Atendemos em português e inglês. Envie o nome da sua empresa e a cidade de atuação para prepararmos sua auditoria gratuita e agendar nossa reunião.',
        agencyFollowUp:
          'Na reunião apresentamos as oportunidades do seu negócio e um orçamento personalizado, sem compromisso.',
        channelNote: 'Uma marca. Um canal de contato. Uma conversa.',
      },
    },
    faq: {
      eyebrow: 'DÚVIDAS FREQUENTES',
      headline: 'Perguntas frequentes',
      subtitle:
        'Respostas diretas sobre escopo, solicitação de orçamento, propriedade dos ativos e agendamento da sua reunião pelo Instagram Direct.',
      items: [
        {
          id: 'what-is-gsp',
          question: 'O que é a GSP Agency?',
          answer:
            'A GSP Agency é uma agência de crescimento para negócios locais especializada em otimização do Google Business Profile, criação de sites profissionais e tráfego pago para empresas que operam nos Estados Unidos.',
        },
        {
          id: 'all-usa',
          question: 'Vocês atendem empresas em todo os Estados Unidos?',
          answer:
            'Sim. Nossos serviços digitais são estruturados para negócios locais em todo os Estados Unidos e são prestados de forma remota.',
        },
        {
          id: 'portuguese',
          question: 'Vocês oferecem atendimento em português?',
          answer:
            'Sim. A GSP Agency oferece atendimento e reuniões estratégicas em inglês e em português brasileiro.',
        },
        {
          id: 'single-service',
          question: 'Posso solicitar orçamento para apenas um serviço?',
          answer:
            'Sim. Na nossa reunião você pode solicitar uma proposta personalizada para um serviço individual, para um combo de crescimento ou para a solução completa GSP 360°.',
        },
        {
          id: 'included-360',
          question: 'O que está incluído no GSP 360°?',
          answer:
            'O GSP 360° reúne otimização e gestão do Google Business Profile, criação de site profissional, hospedagem e manutenção, gestão profissional de anúncios em uma plataforma e relatório integrado de desempenho.',
        },
        {
          id: 'ad-budget',
          question: 'O orçamento de anúncios está incluído na proposta de gestão?',
          answer:
            'Não. A verba destinada aos anúncios é paga separadamente pelo cliente diretamente às plataformas. A gestão da agência cobre a estratégia, configuração e otimização contínua das campanhas.',
        },
        {
          id: 'gbp-free',
          question: 'O Google Business Profile é gratuito?',
          answer:
            'Sim. O Google Business Profile é uma ferramenta gratuita do Google. A GSP Agency oferece os serviços profissionais de configuração, otimização, estratégia e gestão contínua.',
        },
        {
          id: 'first-position',
          question: 'Vocês garantem a primeira posição no Google?',
          answer:
            'Não. A visibilidade nos resultados de busca depende de diversos fatores, como localização, concorrência, relevância e algoritmos das plataformas. Posições específicas não podem ser garantidas.',
        },
        {
          id: 'ownership',
          question: 'Eu mantenho a propriedade do meu site, domínio e contas de anúncios?',
          answer:
            'Os clientes mantêm a propriedade dos seus ativos digitais de acordo com os termos de serviço acordados. A GSP Agency recebe apenas os acessos necessários para executar os serviços contratados.',
        },
        {
          id: 'timeline',
          question: 'Quanto tempo leva para ver resultados?',
          answer:
            'Os resultados variam de acordo com o negócio, segmento, concorrência local, orçamento de anúncios, presença digital prévia e outros fatores.',
        },
        {
          id: 'how-audit',
          question: 'Como funcionam os orçamentos e reuniões estratégicas?',
          answer:
            'Envie uma mensagem direta no Instagram para @gsp.digitalagency. Vamos agendar uma reunião para entender seu negócio, apresentar sua auditoria gratuita e enviar uma proposta personalizada em dólares americanos.',
          includeDmLink: true,
          dmLinkLabel: 'Agendar reunião pelo Instagram Direct',
        },
        {
          id: 'how-contact',
          question: 'Como posso entrar em contato com a GSP Agency?',
          answer:
            'Nosso canal oficial de contato inicial é o Instagram Direct. Acesse @gsp.digitalagency e envie sua mensagem para agendar sua reunião.',
          includeDmLink: true,
          dmLinkLabel: 'Enviar mensagem para @gsp.digitalagency',
        },
        {
          id: 'currency',
          question: 'Em qual moeda os orçamentos são apresentados?',
          answer:
            'Todas as propostas comerciais e orçamentos são apresentados em dólares americanos (USD).',
        },
      ],
    },
    finalCta: {
      headline: 'Pronto para levar seu negócio ao próximo nível?',
      supportingText:
        'Agende sua reunião estratégica para avaliarmos sua presença digital e prepararmos um orçamento personalizado para o seu negócio.',
      primaryCta: 'Agendar Reunião Estratégica',
      secondaryCta: 'Solicitar Orçamento',
      tagline: 'Seja encontrado. Gere confiança. Cresça.',
    },
    footer: {
      brandDescription: 'Agência de Crescimento para Negócios Locais',
      tagline: 'Seja encontrado. Gere confiança. Cresça.',
      servingText: 'Atendendo negócios locais em todo os Estados Unidos.',
      bilingualText: 'Atendimento em inglês e português.',
      columns: {
        solutions: 'Soluções',
        plans: 'Planos de Crescimento',
        company: 'Empresa',
      },
      companyLinks: {
        about: 'Sobre nós',
        method: 'Nosso Método',
        faq: 'Perguntas Frequentes',
        contact: 'Agendar Reunião',
        privacy: 'Política de Privacidade',
      },
      messageUsLabel: 'Agendar pelo Direct',
      followUsLabel: 'Siga no Instagram',
      disclosure:
        'A GSP Agency é uma agência independente de marketing digital e não possui afiliação ou endosso do Google, da Meta ou de suas respectivas subsidiárias.',
      copyrightSuffix: 'GSP Agency. Todos os direitos reservados.',
      privacyModal: {
        title: 'Política de Privacidade — Aviso Pré-Publicação',
        subtitle:
          'Para manter todas as informações legais estritamente verdadeiras, os termos definitivos devem ser publicados após a definição dos dados cadastrais oficiais.',
        paragraphs: [
          'Atualmente, a GSP Agency direciona todo atendimento comercial inicial e agendamento de reuniões exclusivamente pelo Instagram Direct (@gsp.digitalagency) e não coleta dados pessoais por formulários neste site.',
          'A preferência de idioma é armazenada localmente no navegador via localStorage apenas para manter a seleção entre inglês e português. O rastreamento de analytics permanece desativado até que os IDs oficiais e o consentimento estejam configurados.',
        ],
        checklistTitle: 'Itens necessários antes da publicação oficial:',
        checklist: [
          'Domínio oficial definitivo e URLs canônicas configuradas',
          'Razão social verificada e jurisdição de registro da empresa',
          'Texto definitivo de Política de Privacidade e Termos de Uso revisados',
          'Banner de consentimento e IDs válidos de GA4 / GTM / Google Ads / Meta Pixel (se ativados)',
        ],
        closeLabel: 'Fechar aviso',
      },
    },
  },
};
