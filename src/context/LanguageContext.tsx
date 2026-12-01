import React, { createContext, useContext, useEffect, useState } from 'react';
import { AGENCY_CONFIG } from '../config/agency';
import { SITE_CONTENT, type SiteCopy } from '../data/content';
import type { Language } from '../types/language';
import { trackEvent } from '../utils/analytics';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: SiteCopy;
}

const STORAGE_KEY = 'gsp_agency_preferred_language';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return AGENCY_CONFIG.seo.defaultLanguage;
  }

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase();
  if (urlLang === 'pt-br' || urlLang === 'pt') {
    return 'pt-BR';
  }
  if (urlLang === 'en') {
    return 'en';
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'pt-BR' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }

  return AGENCY_CONFIG.seo.defaultLanguage;
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const t = SITE_CONTENT[language];

  const setLanguage = (nextLang: Language) => {
    if (nextLang === language) return;
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors
    }
    trackEvent('language_changed', {
      intent_classification: 'preference_update',
      selected_language: nextLang,
      cta_location: 'language_switcher',
    });
  };

  useEffect(() => {
    document.documentElement.lang = language === 'pt-BR' ? 'pt-BR' : 'en';
    document.title = t.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.seo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.seo.description);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', t.seo.title);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', t.seo.description);
  }, [language, t.seo.description, t.seo.title]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
