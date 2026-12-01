import React from 'react';
import { Check, CircleDot, Minus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramCTA } from './InstagramCTA';

export const ComparisonTable: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="comparison"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
            {t.comparison.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#101F38] tracking-tight leading-tight mb-4 [text-wrap:balance]">
            {t.comparison.headline}
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            {t.comparison.subtitle}
          </p>
        </div>

        <p className="text-xs text-[#64748B] mb-3 lg:hidden text-center">
          {t.comparison.scrollHint}
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] shadow-sm bg-white">
          <table className="w-full min-w-[960px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0]">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-[#F8FAFC] p-4 sm:p-5 text-xs font-heading font-bold uppercase tracking-wider text-[#101F38] w-56 border-r border-[#E2E8F0]"
                >
                  {t.comparison.featureColumnHeader}
                </th>
                {t.comparison.columns.map((col) => {
                  const isFlagship = col.key === 'gsp-360';
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      className={`p-4 text-center align-bottom ${
                        isFlagship
                          ? 'bg-[#071326] text-white border-x border-[#2563EB]/40'
                          : 'bg-[#F8FAFC] text-[#101F38]'
                      }`}
                    >
                      {isFlagship && (
                        <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#60A5FA] mb-1">
                          {t.comparison.recommendedLabel}
                        </span>
                      )}
                      <span className="font-heading font-bold text-sm whitespace-nowrap">
                        {col.name}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E2E8F0]">
              {t.comparison.rows.map((row) => (
                <tr key={row.feature} className="hover:bg-[#F8FAFC]/60 transition-colors">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-white p-4 text-xs sm:text-sm font-semibold text-[#101F38] border-r border-[#E2E8F0]"
                  >
                    {row.feature}
                  </th>
                  {t.comparison.columns.map((col) => {
                    const cell = row.values[col.key];
                    const isFlagship = col.key === 'gsp-360';
                    return (
                      <td
                        key={`${row.feature}-${col.key}`}
                        className={`p-3.5 text-center align-middle ${
                          isFlagship
                            ? 'bg-[#101F38] text-white border-x border-[#2563EB]/40'
                            : ''
                        }`}
                      >
                        <div className="flex flex-col items-center justify-center gap-1">
                          {cell.included ? (
                            <Check
                              className={`w-4 h-4 ${
                                isFlagship ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                              }`}
                              aria-hidden="true"
                            />
                          ) : cell.optional ? (
                            <CircleDot
                              className="w-4 h-4 text-[#3B82F6]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Minus
                              className={`w-4 h-4 ${
                                isFlagship ? 'text-slate-500' : 'text-slate-300'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`text-[11px] leading-tight ${
                              cell.included
                                ? isFlagship
                                  ? 'text-slate-100 font-medium'
                                  : 'text-[#111827] font-medium'
                                : cell.optional
                                  ? 'text-[#2563EB] font-medium'
                                  : isFlagship
                                    ? 'text-slate-400'
                                    : 'text-[#64748B]'
                            }`}
                          >
                            {cell.label}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
                <td className="sticky left-0 z-10 bg-[#F8FAFC] p-4 border-r border-[#E2E8F0]" />
                {t.comparison.columns.map((col) => {
                  const isFlagship = col.key === 'gsp-360';
                  return (
                    <td
                      key={`cta-${col.key}`}
                      className={`p-3.5 text-center ${
                        isFlagship
                          ? 'bg-[#071326] border-x border-[#2563EB]/40'
                          : ''
                      }`}
                    >
                      <InstagramCTA
                        label={col.ctaLabel}
                        variant={isFlagship ? 'primary' : 'dark'}
                        size="sm"
                        showIcon={false}
                        ctaLocation="comparison_table_column"
                        pageSection="comparison"
                        selectedPlan={col.name}
                        eventName={
                          isFlagship ? 'gsp_360_cta_click' : 'pricing_plan_selected'
                        }
                        className="w-full"
                      />
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
};
