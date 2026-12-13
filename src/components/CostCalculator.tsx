import React, { useState } from 'react';
import { CROP_COST_PRESETS } from '../data/krishiData.ts';
import type { TranslationCopy } from '../data/translations.ts';
import type { Language } from '../types.ts';

interface CostCalculatorProps {
  language: Language;
  copy: TranslationCopy;
}

type LandUnit = 'acre' | 'bigha' | 'kattha';

const UNIT_TO_ACRE: Record<LandUnit, number> = {
  acre: 1,
  bigha: 0.625, // Standard Bihar/Eastern UP Bigha (~20 kattha)
  kattha: 0.03125, // 1/32 acre (~1361 sq ft)
};

function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({ language, copy }) => {
  const [selectedPresetId, setSelectedPresetId] = useState(CROP_COST_PRESETS[0].id);
  const [landArea, setLandArea] = useState(1);
  const [landUnit, setLandUnit] = useState<LandUnit>('acre');

  const preset =
    CROP_COST_PRESETS.find((p) => p.id === selectedPresetId) ?? CROP_COST_PRESETS[0];

  const [seedCost, setSeedCost] = useState(preset.seedCostPerAcre);
  const [fertilizerCost, setFertilizerCost] = useState(preset.fertilizerCostPerAcre);
  const [irrigationCost, setIrrigationCost] = useState(preset.irrigationCostPerAcre);
  const [laborCost, setLaborCost] = useState(preset.laborCostPerAcre);
  const [protectionCost, setProtectionCost] = useState(preset.protectionCostPerAcre);
  const [harvestCost, setHarvestCost] = useState(preset.harvestCostPerAcre);
  const [yieldPerAcre, setYieldPerAcre] = useState(preset.expectedYieldQuintalsPerAcre);
  const [pricePerQuintal, setPricePerQuintal] = useState(preset.expectedPricePerQuintal);

  const handlePresetChange = (id: string) => {
    setSelectedPresetId(id);
    const next = CROP_COST_PRESETS.find((p) => p.id === id);
    if (next) {
      setSeedCost(next.seedCostPerAcre);
      setFertilizerCost(next.fertilizerCostPerAcre);
      setIrrigationCost(next.irrigationCostPerAcre);
      setLaborCost(next.laborCostPerAcre);
      setProtectionCost(next.protectionCostPerAcre);
      setHarvestCost(next.harvestCostPerAcre);
      setYieldPerAcre(next.expectedYieldQuintalsPerAcre);
      setPricePerQuintal(next.expectedPricePerQuintal);
    }
  };

  const acres = Math.max(0, landArea) * UNIT_TO_ACRE[landUnit];
  const perAcreCost =
    seedCost + fertilizerCost + irrigationCost + laborCost + protectionCost + harvestCost;
  const totalCost = perAcreCost * acres;
  const totalYieldQuintals = yieldPerAcre * acres;
  const grossRevenue = totalYieldQuintals * pricePerQuintal;
  const netReturn = grossRevenue - totalCost;

  return (
    <section id="cost-calculator" className="scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {copy.calculatorTitle}
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">
          {copy.calculatorSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
            {CROP_COST_PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePresetChange(item.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedPresetId === item.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.label[language]}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="land-area" className="block text-xs font-medium text-slate-600">
                Cultivated Area
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="land-area"
                  type="number"
                  min={0.1}
                  step={0.5}
                  value={landArea}
                  onChange={(e) => setLandArea(Math.max(0, Number(e.target.value)))}
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-emerald-700 focus:outline-none"
                />
                <select
                  aria-label="Land unit"
                  value={landUnit}
                  onChange={(e) => setLandUnit(e.target.value as LandUnit)}
                  className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-700 focus:outline-none"
                >
                  <option value="acre">Acre</option>
                  <option value="bigha">Bigha</option>
                  <option value="kattha">Kattha</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="market-price" className="block text-xs font-medium text-slate-600">
                Expected Price (₹ / Quintal)
              </label>
              <input
                id="market-price"
                type="number"
                min={0}
                step={50}
                value={pricePerQuintal}
                onChange={(e) => setPricePerQuintal(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-emerald-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { id: 'seed', label: 'Seed (₹/acre)', val: seedCost, set: setSeedCost },
              {
                id: 'fert',
                label: 'Fertilizer (₹/acre)',
                val: fertilizerCost,
                set: setFertilizerCost,
              },
              {
                id: 'irrig',
                label: 'Irrigation (₹/acre)',
                val: irrigationCost,
                set: setIrrigationCost,
              },
              { id: 'labor', label: 'Labor (₹/acre)', val: laborCost, set: setLaborCost },
              {
                id: 'prot',
                label: 'Pest / Disease (₹/acre)',
                val: protectionCost,
                set: setProtectionCost,
              },
              { id: 'harv', label: 'Harvesting (₹/acre)', val: harvestCost, set: setHarvestCost },
            ].map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={`calc-${field.id}`}
                  className="block text-xs font-medium text-slate-600"
                >
                  {field.label}
                </label>
                <input
                  id={`calc-${field.id}`}
                  type="number"
                  min={0}
                  step={100}
                  value={field.val}
                  onChange={(e) => field.set(Math.max(0, Number(e.target.value)))}
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-emerald-700 focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="mt-4">
            <label htmlFor="expected-yield" className="block text-xs font-medium text-slate-600">
              Expected Yield (Quintals / Acre)
            </label>
            <input
              id="expected-yield"
              type="number"
              min={0}
              step={1}
              value={yieldPerAcre}
              onChange={(e) => setYieldPerAcre(Math.max(0, Number(e.target.value)))}
              className="mt-1.5 min-h-[42px] w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-emerald-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {preset.label[language]} · {landArea} {landUnit} ({acres.toFixed(2)} acres)
            </p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">Season Financial Summary</h3>

            <dl className="mt-5 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Estimated Total Input Cost</dt>
                <dd className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatINR(totalCost)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Expected Production</dt>
                <dd className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {totalYieldQuintals.toFixed(1)} quintals
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Estimated Gross Revenue</dt>
                <dd className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatINR(grossRevenue)}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-4">
                <dt className="font-semibold text-slate-900">Estimated Net Margin</dt>
                <dd
                  className={`font-mono text-2xl font-semibold tabular-nums ${
                    netReturn >= 0 ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {formatINR(netReturn)}
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
            Estimates are illustrative planning baselines. Actual expenses and harvest prices vary by seed quality, diesel/electricity irrigation rates, and mandi demand.
          </p>
        </div>
      </div>
    </section>
  );
};
