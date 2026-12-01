import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  tone = 'dark',
  className = '',
}) => {
  const { language, setLanguage, t } = useLanguage();

  const containerClasses =
    tone === 'dark'
      ? 'bg-white/10 border border-white/15'
      : 'bg-[#F8FAFC] border border-[#E2E8F0]';

  const getBtnClasses = (active: boolean) => {
    if (tone === 'dark') {
      return active
        ? 'bg-[#2563EB] text-white shadow-sm'
        : 'text-slate-300 hover:text-white';
    }
    return active
      ? 'bg-[#101F38] text-white shadow-sm'
      : 'text-[#64748B] hover:text-[#101F38]';
  };

  return (
    <div
      role="group"
      aria-label={t.a11y.languageSwitcherLabel}
      className={`inline-flex items-center p-0.5 rounded-lg shrink-0 ${containerClasses} ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${getBtnClasses(
          language === 'en'
        )}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('pt-BR')}
        aria-pressed={language === 'pt-BR'}
        className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${getBtnClasses(
          language === 'pt-BR'
        )}`}
      >
        PT-BR
      </button>
    </div>
  );
};
