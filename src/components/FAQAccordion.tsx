import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramCTA } from './InstagramCTA';

export const FAQAccordion: React.FC = () => {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.faq.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.faq.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6]"
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-[#101F38] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#64748B] leading-relaxed border-t border-[#E2E8F0]"
                >
                  <p>{item.answer}</p>
                  {item.includeDmLink && item.dmLinkLabel && (
                    <div className="mt-3">
                      <InstagramCTA
                        label={item.dmLinkLabel}
                        variant="subtle-link"
                        ctaLocation="faq_answer_link"
                        pageSection="faq"
                        showArrow
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
