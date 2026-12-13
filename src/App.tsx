import React, { useEffect, useRef, useState } from 'react';
import { Calculator, Camera, Code2, Landmark, Leaf, Sprout } from 'lucide-react';
import { ApiDocsModal } from './components/ApiDocsModal.tsx';
import { CostCalculator } from './components/CostCalculator.tsx';
import { CropAdvisor } from './components/CropAdvisor.tsx';
import { CropDoctor } from './components/CropDoctor.tsx';
import { SchemesDirectory } from './components/SchemesDirectory.tsx';
import { WeatherWidget } from './components/WeatherWidget.tsx';
import { DISTRICTS, HERO_IMAGE_PATH } from './data/krishiData.ts';
import { TRANSLATIONS } from './data/translations.ts';
import type { Language } from './types.ts';

const LANG_STORAGE_KEY = 'smart_krishi_language_v1';
const DISTRICT_STORAGE_KEY = 'smart_krishi_district_v1';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'hi' || saved === 'bn') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'en';
  });

  const [districtId, setDistrictId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(DISTRICT_STORAGE_KEY);
      if (saved && DISTRICTS.some((d) => d.id === saved)) return saved;
    } catch {
      // Ignore storage failures
    }
    return DISTRICTS[0].id;
  });

  const [apiModalOpen, setApiModalOpen] = useState(false);
  const fileInputTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage failures
    }
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(DISTRICT_STORAGE_KEY, districtId);
    } catch {
      // Ignore storage failures
    }
  }, [districtId]);

  const copy = TRANSLATIONS[language];
  const currentDistrict = DISTRICTS.find((d) => d.id === districtId) ?? DISTRICTS[0];

  const handlePrimaryScanClick = () => {
    const el = document.getElementById('crop-doctor');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      fileInputTriggerRef.current?.();
    }, 320);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Three-Zone Single-Row Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {copy.brand}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#crop-doctor"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navDoctor}
            </a>
            <a
              href="#crop-advisor"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navAdvisor}
            </a>
            <a
              href="#cost-calculator"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navCalculator}
            </a>
            <a
              href="#schemes"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navSchemes}
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrimaryScanClick}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{copy.ctaScan}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl space-y-12 px-4 py-8 pb-24 sm:px-6 lg:px-8 md:pb-16">
        {/* Hero Split */}
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <p className="text-xs font-medium text-emerald-800">{copy.heroEyebrow}</p>
                <h1
                  className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  {copy.heroTitle}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  {copy.heroSubtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrimaryScanClick}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                  >
                    <Camera className="h-4 w-4" />
                    <span>{copy.heroActionPrimary}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setApiModalOpen(true)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Code2 className="h-4 w-4 text-slate-500" />
                    <span>{copy.heroActionApi}</span>
                  </button>
                </div>
              </div>

              {/* Workspace Controls: Language & District Selector */}
              <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-medium text-slate-500">{copy.languageLabel}:</span>
                  <div className="inline-flex rounded-lg bg-slate-100 p-1">
                    {[
                      { code: 'en', label: 'English' },
                      { code: 'hi', label: 'हिन्दी' },
                      { code: 'bn', label: 'বাংলা' },
                    ].map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setLanguage(opt.code as Language)}
                        className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                          language === opt.code
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <label
                    htmlFor="district-selector"
                    className="text-xs font-medium text-slate-500 whitespace-nowrap"
                  >
                    {copy.districtLabel}:
                  </label>
                  <select
                    id="district-selector"
                    value={districtId}
                    onChange={(e) => setDistrictId(e.target.value)}
                    className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-emerald-700 focus:outline-none"
                  >
                    {DISTRICTS.map((dist) => (
                      <option key={dist.id} value={dist.id}>
                        {dist.name}, {dist.state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="relative min-h-[240px] bg-gradient-to-br from-emerald-900 to-slate-800 lg:col-span-5">
              <img
                src={HERO_IMAGE_PATH}
                alt="Green paddy and wheat agricultural fields in Bihar"
                className="h-full w-full object-cover lg:h-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Primary Tool: Crop Photo Doctor */}
        <CropDoctor
          language={language}
          district={`${currentDistrict.name}, ${currentDistrict.state}`}
          copy={copy}
          fileInputTriggerRef={fileInputTriggerRef}
        />

        {/* Live Weather & Spray Advisory */}
        <WeatherWidget district={currentDistrict} copy={copy} />

        {/* Crop Advisor */}
        <CropAdvisor language={language} district={currentDistrict} copy={copy} />

        {/* Farming Cost Calculator */}
        <CostCalculator language={language} copy={copy} />

        {/* Government Schemes Directory */}
        <SchemesDirectory language={language} copy={copy} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white pb-20 md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-xs text-slate-600 sm:px-6 lg:px-8">
          <p className="leading-relaxed text-slate-700">{copy.footerDisclaimer}</p>
          <p className="text-slate-500">{copy.footerTeam}</p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (56px height, <15% sticky budget) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid h-14 grid-cols-4 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      >
        <a
          href="#crop-doctor"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-emerald-700"
        >
          <Leaf className="h-4 w-4" />
          <span className="truncate max-w-[76px]">{copy.navDoctor}</span>
        </a>
        <a
          href="#crop-advisor"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-600 hover:text-slate-900"
        >
          <Sprout className="h-4 w-4" />
          <span className="truncate max-w-[76px]">{copy.navAdvisor}</span>
        </a>
        <a
          href="#cost-calculator"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-600 hover:text-slate-900"
        >
          <Calculator className="h-4 w-4" />
          <span className="truncate max-w-[76px]">{copy.navCalculator}</span>
        </a>
        <a
          href="#schemes"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-600 hover:text-slate-900"
        >
          <Landmark className="h-4 w-4" />
          <span className="truncate max-w-[76px]">{copy.navSchemes}</span>
        </a>
      </nav>

      <ApiDocsModal open={apiModalOpen} onClose={() => setApiModalOpen(false)} />
    </div>
  );
}
