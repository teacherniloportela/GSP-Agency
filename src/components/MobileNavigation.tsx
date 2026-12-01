import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramCTA } from './InstagramCTA';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      className="lg:hidden border-t border-white/10 bg-[#071326] px-4 py-5 shadow-xl"
    >
      <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
        {t.header.nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
              onClose();
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mt-4 pt-4 border-t border-white/10">
        <InstagramCTA
          label={t.header.ctaLabel}
          variant="primary"
          size="md"
          fullWidth
          ctaLocation="mobile_navigation"
          pageSection="header"
          onClickExtra={onClose}
        />
      </div>
    </div>
  );
};
