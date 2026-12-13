import React, { useEffect, useState } from 'react';
import {
  CROP_RECOMMENDATIONS,
  type DistrictOption,
  type SeasonType,
  type SoilType,
  type WaterType,
} from '../data/krishiData.ts';
import type { TranslationCopy } from '../data/translations.ts';
import type { Language } from '../types.ts';

interface CropAdvisorProps {
  language: Language;
  district: DistrictOption;
  copy: TranslationCopy;
}

const SOIL_LABELS: Record<SoilType, Record<Language, string>> = {
  alluvial: { en: 'Alluvial / Doab', hi: 'जलोढ़ / दोआब मिट्टी', bn: 'পলি মাটি' },
  clay: { en: 'Clay / Karail', hi: 'चिकनी / करैल मिट्टी', bn: 'এঁটেল মাটি' },
  sandy_loam: { en: 'Sandy Loam', hi: 'बलुई दोमट', bn: 'বেলে দোআঁশ মাটি' },
  red_laterite: { en: 'Red / Upland', hi: 'लाल / ऊपरी जमीन', bn: 'লাল কাঁকুড়ে মাটি' },
};

const SEASON_LABELS: Record<SeasonType, Record<Language, string>> = {
  kharif: { en: 'Kharif (Monsoon)', hi: 'खरीफ (मानसून)', bn: 'খরিফ (বর্ষা)' },
  rabi: { en: 'Rabi (Winter)', hi: 'रबी (सर्दी)', bn: 'রবি (শীত)' },
  zaid: { en: 'Zaid (Summer)', hi: 'जायद (गरमा)', bn: 'জায়েদ (গ্রীষ্ম)' },
};

const WATER_LABELS: Record<WaterType, Record<Language, string>> = {
  irrigated: { en: 'Irrigated (Canal / Tubewell)', hi: 'सिंचित (नहर / बोरिंग)', bn: 'সেচযুক্ত' },
  rainfed: { en: 'Rainfed', hi: 'वर्षा आधारित', bn: 'বৃষ্টি নির্ভর' },
};

export const CropAdvisor: React.FC<CropAdvisorProps> = ({ language, district, copy }) => {
  const [soil, setSoil] = useState<SoilType>(district.defaultSoil);
  const [season, setSeason] = useState<SeasonType>('rabi');
  const [water, setWater] = useState<WaterType>('irrigated');

  useEffect(() => {
    setSoil(district.defaultSoil);
  }, [district]);

  const matches = CROP_RECOMMENDATIONS.filter(
    (crop) =>
      crop.soils.includes(soil) && crop.seasons.includes(season) && crop.water.includes(water)
  );

  return (
    <section id="crop-advisor" className="scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {copy.advisorTitle}
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">{copy.advisorSubtitle}</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 border-b border-slate-200 pb-6 md:grid-cols-3">
          <div>
            <p className="mb-2 text-xs font-semibold text-slate-600">{copy.soilLabel}</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(SOIL_LABELS) as SoilType[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSoil(key)}
                  className={`min-h-[42px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    soil === key
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {SOIL_LABELS[key][language]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-slate-600">{copy.seasonLabel}</p>
            <div className="flex flex-col gap-2">
              {(Object.keys(SEASON_LABELS) as SeasonType[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSeason(key)}
                  className={`min-h-[40px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    season === key
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {SEASON_LABELS[key][language]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-slate-600">{copy.waterLabel}</p>
            <div className="flex flex-col gap-2">
              {(Object.keys(WATER_LABELS) as WaterType[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setWater(key)}
                  className={`min-h-[42px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    water === key
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {WATER_LABELS[key][language]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          {matches.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
              No exact match for this soil, season, and water combination. Try switching irrigation access or season.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {matches.map((crop) => (
                <article
                  key={crop.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {SEASON_LABELS[season][language]} · {district.name}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900">
                      {crop.name[language]}
                    </h3>

                    <dl className="mt-3 space-y-2 text-xs text-slate-700">
                      <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1.5">
                        <dt className="text-slate-500">Varieties</dt>
                        <dd className="text-right font-medium text-slate-900">{crop.varieties}</dd>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1.5">
                        <dt className="text-slate-500">Sowing Window</dt>
                        <dd className="text-right font-medium text-slate-900">
                          {crop.sowingWindow}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1.5">
                        <dt className="text-slate-500">Seed Rate</dt>
                        <dd className="text-right font-mono font-medium text-slate-900 tabular-nums">
                          {crop.seedRatePerAcre}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-500">Typical Yield</dt>
                        <dd className="text-right font-mono font-medium text-slate-900 tabular-nums">
                          {crop.expectedYieldPerAcre}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-amber-900">
                    <span className="font-semibold">Watch out: </span>
                    {crop.watchOutDisease[language]}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
