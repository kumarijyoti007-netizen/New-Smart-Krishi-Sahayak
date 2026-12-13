import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GOVT_SCHEMES } from '../data/krishiData.ts';
import type { TranslationCopy } from '../data/translations.ts';
import type { Language } from '../types.ts';

interface SchemesDirectoryProps {
  language: Language;
  copy: TranslationCopy;
}

type SchemeFilter = 'all' | 'bihar' | 'central' | 'credit_insurance';

export const SchemesDirectory: React.FC<SchemesDirectoryProps> = ({ language, copy }) => {
  const [filter, setFilter] = useState<SchemeFilter>('all');

  const visibleSchemes =
    filter === 'all' ? GOVT_SCHEMES : GOVT_SCHEMES.filter((s) => s.category === filter);

  return (
    <section id="schemes" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {copy.schemesTitle}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">
            {copy.schemesSubtitle}
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1 self-start">
          {[
            { id: 'all', label: 'All Schemes' },
            { id: 'bihar', label: 'Bihar State' },
            { id: 'central', label: 'Central' },
            { id: 'credit_insurance', label: 'Insurance & Credit' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as SchemeFilter)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleSchemes.map((scheme) => (
          <article
            key={scheme.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">
                {scheme.category === 'bihar'
                  ? 'Bihar Government'
                  : scheme.category === 'central'
                    ? 'Government of India'
                    : 'Insurance & Credit'}
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-slate-900">
                {scheme.name[language]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {scheme.benefit[language]}
              </p>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <p>
                  <span className="font-semibold text-slate-800">Eligibility: </span>
                  {scheme.eligibility[language]}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Documents: </span>
                  {scheme.documents}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-3">
              <a
                href={scheme.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                <span>Official Portal: {scheme.portalLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
