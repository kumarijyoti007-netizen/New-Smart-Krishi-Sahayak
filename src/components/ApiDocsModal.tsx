import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

interface ApiDocsModalProps {
  open: boolean;
  onClose: () => void;
}

const CURL_EXAMPLE = `curl -X POST "${typeof window !== 'undefined' ? window.location.origin : ''}/api/diagnose-crop" \\
  -H "Content-Type: application/json" \\
  -d '{
    "imageBase64": "<BASE64_ENCODED_CROP_PHOTO>",
    "mimeType": "image/jpeg",
    "language": "en",
    "cropHint": "Rice (Paddy)",
    "district": "Munger, Bihar"
  }'`;

const FETCH_EXAMPLE = `const response = await fetch("/api/diagnose-crop", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    imageBase64,
    mimeType: "image/jpeg",
    language: "hi", // "en" | "hi" | "bn"
    cropHint: "Wheat",
    symptomsNote: "Yellow stripes along leaves",
    district: "Munger, Bihar"
  })
});

const { diagnosis } = await response.json();
// diagnosis.problemTitle, diagnosis.severity,
// diagnosis.immediateActions, diagnosis.organicRemedy,
// diagnosis.chemicalTreatment`;

export const ApiDocsModal: React.FC<ApiDocsModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FETCH_EXAMPLE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-modal-title"
    >
      <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="api-modal-title" className="text-xl font-semibold text-slate-900">
              Crop Photo Diagnosis API
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Live server endpoint used by Smart Krishi Sahayak to analyze crop photos and return problems and solutions.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close API dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm">
          <div>
            <p className="font-semibold text-slate-900">Endpoint</p>
            <p className="mt-1 font-mono text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
              POST /api/diagnose-crop
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="font-semibold text-slate-900">JavaScript / Browser Fetch</p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
              <code>{FETCH_EXAMPLE}</code>
            </pre>
          </div>

          <div>
            <p className="font-semibold text-slate-900">cURL Example</p>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
              <code>{CURL_EXAMPLE}</code>
            </pre>
          </div>

          <div className="border-t border-slate-200 pt-4 text-xs text-slate-600">
            <p>
              Also available: <span className="font-mono text-slate-900">POST /api/ask-krishi</span> for follow-up crop guidance and{' '}
              <span className="font-mono text-slate-900">GET /api/weather?lat=25.37&amp;lon=86.47</span> for live local spray advisories.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
