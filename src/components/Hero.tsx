import React from 'react';
import {
  ArrowDown,
  Globe,
  Laptop,
  MapPin,
  Megaphone,
  Search,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramCTA } from './InstagramCTA';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const scrollToSolutions = () => {
    const el = document.getElementById('solutions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#071326] via-[#0B1931] to-[#101F38] text-white"
    >
      {/* Subtle geometric grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #60A5FA 1px, transparent 1px), linear-gradient(to bottom, #60A5FA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#2563EB]/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-4">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-white mb-5 [text-wrap:balance]">
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block">{t.hero.headlineLine2}</span>
              <span className="block text-[#3B82F6]">{t.hero.headlineHighlight}</span>
            </h1>

            <p className="font-heading font-semibold text-lg sm:text-xl text-slate-100 leading-snug mb-4 max-w-xl [text-wrap:balance]">
              {t.hero.supportingHeadline}
            </p>

            <p className="text-base text-slate-300 leading-relaxed mb-8 max-w-xl">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
              <InstagramCTA
                label={t.hero.primaryCta}
                variant="primary"
                size="lg"
                ctaLocation="hero_primary"
                pageSection="hero"
                eventName="free_digital_audit_click"
              />

              <button
                type="button"
                onClick={scrollToSolutions}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-lg border border-white/25 bg-white/5 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-300/90 font-medium">
              {t.hero.microcopy}
            </p>
          </div>

          {/* Right Interconnected Channels Visual Composition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="relative rounded-2xl border border-white/15 bg-[#071326]/90 p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-5">
                <span className="text-xs font-medium text-slate-300 tracking-wide">
                  GSP Agency · {t.hero.visualCaption}
                </span>
                <TrendingUp className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Channel 1: Local Search & Maps */}
                <div className="rounded-xl border border-white/10 bg-[#101F38]/85 p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#60A5FA]">
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.hero.visualChannels.localTitle}</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mb-4">
                      {t.hero.visualChannels.localSub}
                    </p>
                  </div>

                  {/* Clean Maps / Search Schematic (no fabricated reviews or metrics) */}
                  <div className="rounded-lg bg-[#071326] border border-white/10 p-3 space-y-2.5">
                    <div className="flex items-center gap-2 rounded-md bg-white/5 px-2.5 py-1.5 border border-white/10">
                      <Search className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                      <div className="h-2 w-24 rounded bg-slate-400/40" />
                    </div>
                    <div className="relative h-20 rounded-md bg-gradient-to-br from-[#101F38] to-[#0B1931] border border-white/10 overflow-hidden flex items-center justify-center">
                      <svg
                        viewBox="0 0 180 80"
                        className="w-full h-full opacity-50"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 24H180M0 54H180M45 0V80M125 0V80"
                          stroke="#3B82F6"
                          strokeWidth="0.75"
                          strokeOpacity="0.45"
                        />
                        <circle
                          cx="90"
                          cy="40"
                          r="24"
                          stroke="#60A5FA"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                          fill="#2563EB"
                          fillOpacity="0.12"
                        />
                      </svg>
                      <div className="absolute flex items-center justify-center w-8 h-8 rounded-full bg-[#2563EB] text-white shadow-md">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Channel 2: Website Desktop & Mobile */}
                <div className="rounded-xl border border-white/10 bg-[#101F38]/85 p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#60A5FA]">
                        <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.hero.visualChannels.webTitle}</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mb-4">
                      {t.hero.visualChannels.webSub}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#071326] border border-white/10 p-3 flex items-end gap-2.5">
                    {/* Desktop Browser Frame */}
                    <div className="flex-1 rounded-md border border-white/15 bg-[#101F38] p-2.5">
                      <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                        <Laptop className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <div className="h-1.5 w-16 rounded bg-white/15" />
                      </div>
                      <div className="h-2.5 w-3/4 rounded bg-white/80 mb-1.5" />
                      <div className="h-2 w-1/2 rounded bg-slate-400/40 mb-3" />
                      <div className="h-5 w-20 rounded bg-[#2563EB]" />
                    </div>

                    {/* Mobile Device Frame */}
                    <div className="w-14 rounded-md border border-white/20 bg-[#0B1931] p-1.5 shrink-0">
                      <div className="flex justify-center mb-1.5">
                        <Smartphone className="w-3 h-3 text-[#60A5FA]" aria-hidden="true" />
                      </div>
                      <div className="h-1.5 w-full rounded bg-white/75 mb-1" />
                      <div className="h-1.5 w-3/4 rounded bg-slate-400/40 mb-2" />
                      <div className="h-3.5 w-full rounded bg-[#3B82F6]" />
                    </div>
                  </div>
                </div>

                {/* Channel 3: Paid Advertising & Growth Trajectory (spans 2 columns) */}
                <div className="sm:col-span-2 rounded-xl border border-[#3B82F6]/30 bg-gradient-to-r from-[#101F38] to-[#13294B] p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#60A5FA]">
                        <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.hero.visualChannels.adsTitle}</span>
                      </span>
                      <p className="text-xs text-slate-300 mt-1">
                        {t.hero.visualChannels.adsSub}
                      </p>
                    </div>
                    <span className="text-xs font-heading font-bold tracking-wide text-white shrink-0">
                      GSP 360°
                    </span>
                  </div>

                  {/* Ascending Growth Bars matching GSP Brand Identity */}
                  <div className="grid grid-cols-12 gap-3 items-end pt-2">
                    <div className="col-span-7 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-300">
                        <span>G · Google Business Profile</span>
                        <span className="text-[#60A5FA]">GSP Local</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-300">
                        <span>S · Website & Conversion</span>
                        <span className="text-[#60A5FA]">GSP Web</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-11/12 rounded-full bg-[#3B82F6]" />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-300">
                        <span>P · Paid Acquisition</span>
                        <span className="text-[#60A5FA]">GSP Ads</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-full rounded-full bg-[#60A5FA]" />
                      </div>
                    </div>

                    <div className="col-span-5 flex items-end justify-end gap-2 h-20 px-2 border-b border-white/15 pb-1">
                      <div className="w-5 h-7 rounded-t bg-[#2563EB]/70" />
                      <div className="w-5 h-11 rounded-t bg-[#2563EB]" />
                      <div className="w-5 h-14 rounded-t bg-[#3B82F6]" />
                      <div className="w-5 h-[72px] rounded-t bg-[#60A5FA]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
