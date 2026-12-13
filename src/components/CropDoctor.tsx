import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Droplets,
  Leaf,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldAlert,
  Sprout,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SAMPLE_CROP_PHOTOS } from '../data/krishiData.ts';
import type { TranslationCopy } from '../data/translations.ts';
import type { CropDiagnosis, DiagnosisHistoryItem, Language } from '../types.ts';
import { processImageFile, processImageFromUrl, type CompressedImage } from '../utils/imageUtils.ts';

interface CropDoctorProps {
  language: Language;
  district: string;
  copy: TranslationCopy;
  fileInputTriggerRef: React.MutableRefObject<(() => void) | null>;
}

const HISTORY_STORAGE_KEY = 'smart_krishi_scan_history_v1';

function getSeverityMeta(severity: CropDiagnosis['severity']): {
  containerClass: string;
  label: string;
  Icon: typeof CheckCircle2;
} {
  switch (severity) {
    case 'Healthy':
      return {
        containerClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
        label: 'Healthy / Nominal',
        Icon: CheckCircle2,
      };
    case 'Low':
      return {
        containerClass: 'border-sky-200 bg-sky-50 text-sky-800',
        label: 'Low Severity',
        Icon: Sprout,
      };
    case 'Moderate':
      return {
        containerClass: 'border-amber-200 bg-amber-50 text-amber-900',
        label: 'Moderate Severity',
        Icon: AlertTriangle,
      };
    case 'High':
      return {
        containerClass: 'border-red-200 bg-red-50 text-red-900',
        label: 'High Severity · Act Promptly',
        Icon: ShieldAlert,
      };
  }
}

export const CropDoctor: React.FC<CropDoctorProps> = ({
  language,
  district,
  copy,
  fileInputTriggerRef,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedImage, setSelectedImage] = useState<CompressedImage | null>(null);
  const [cropHint, setCropHint] = useState('');
  const [symptomsNote, setSymptomsNote] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<CropDiagnosis | null>(null);

  const [followUpQuestion, setFollowUpQuestion] = useState('');
  const [followUpAnswer, setFollowUpAnswer] = useState<string | null>(null);
  const [followUpError, setFollowUpError] = useState<string | null>(null);
  const [isAskingFollowUp, setIsAskingFollowUp] = useState(false);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [history, setHistory] = useState<DiagnosisHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as DiagnosisHistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fileInputTriggerRef.current = () => {
      fileInputRef.current?.click();
    };
  }, [fileInputTriggerRef]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const persistHistory = (items: DiagnosisHistoryItem[]) => {
    setHistory(items);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors gracefully
    }
  };

  const runDiagnosis = async (
    image: CompressedImage,
    hintOverride?: string,
    noteOverride?: string
  ) => {
    setIsAnalyzing(true);
    setErrorMessage(null);
    setFollowUpAnswer(null);
    setFollowUpError(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    try {
      const res = await fetch('/api/diagnose-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: image.base64,
          mimeType: image.mimeType,
          language,
          district,
          cropHint: hintOverride ?? cropHint,
          symptomsNote: noteOverride ?? symptomsNote,
        }),
      });

      const payload = (await res.json()) as {
        diagnosis?: CropDiagnosis;
        error?: string;
      };

      if (!res.ok || !payload.diagnosis) {
        throw new Error(payload.error || 'Could not diagnose the uploaded crop photo.');
      }

      setDiagnosis(payload.diagnosis);

      if (payload.diagnosis.isPlantOrCrop) {
        const entry: DiagnosisHistoryItem = {
          id: `${Date.now()}`,
          createdAt: new Date().toISOString(),
          district,
          language,
          thumbnailDataUrl: image.thumbnailDataUrl,
          diagnosis: payload.diagnosis,
        };
        persistHistory([entry, ...history].slice(0, 6));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error during crop analysis.';
      setErrorMessage(msg);
      setDiagnosis(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setErrorMessage(null);
    try {
      const compressed = await processImageFile(file);
      setSelectedImage(compressed);
      await runDiagnosis(compressed);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to read image file.');
    }
  };

  const handleSampleClick = async (imagePath: string, sampleCropHint: string) => {
    setErrorMessage(null);
    setCropHint(sampleCropHint);
    try {
      const compressed = await processImageFromUrl(imagePath);
      setSelectedImage(compressed);
      await runDiagnosis(compressed, sampleCropHint, '');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load sample photo.');
    }
  };

  const handleManualReanalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedImage) return;
    await runDiagnosis(selectedImage);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    await handleFileSelected(file);
  };

  const handleReset = () => {
    setSelectedImage(null);
    setDiagnosis(null);
    setErrorMessage(null);
    setCropHint('');
    setSymptomsNote('');
    setFollowUpQuestion('');
    setFollowUpAnswer(null);
    setFollowUpError(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleSpeakToggle = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !diagnosis) {
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const speechText = [
      `${diagnosis.cropName}. ${diagnosis.problemTitle}.`,
      diagnosis.rootCause,
      ...diagnosis.immediateActions,
      `${diagnosis.organicRemedy.title}: ${diagnosis.organicRemedy.application}`,
    ].join(' ');

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleAskFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = followUpQuestion.trim();
    if (!trimmed || !diagnosis) return;

    setIsAskingFollowUp(true);
    setFollowUpError(null);
    try {
      const context = `Crop: ${diagnosis.cropName}\nProblem: ${diagnosis.problemTitle}\nCategory: ${diagnosis.category}\nOrganic Remedy: ${diagnosis.organicRemedy.title}\nChemical Treatment: ${diagnosis.chemicalTreatment.activeIngredient} (${diagnosis.chemicalTreatment.dosagePerLitre})`;
      const res = await fetch('/api/ask-krishi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          language,
          district,
          diagnosisContext: context,
        }),
      });
      const payload = (await res.json()) as { answer?: string; error?: string };
      if (!res.ok || !payload.answer) {
        throw new Error(payload.error || 'Could not answer follow-up question.');
      }
      setFollowUpAnswer(payload.answer);
    } catch (err) {
      setFollowUpError(err instanceof Error ? err.message : 'Unable to reach assistant.');
    } finally {
      setIsAskingFollowUp(false);
    }
  };

  const severityMeta = diagnosis ? getSeverityMeta(diagnosis.severity) : null;

  return (
    <section id="crop-doctor" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {copy.doctorTitle}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">{copy.doctorSubtitle}</p>
        </div>
        {selectedImage && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>New Photo</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Upload & Context Panel */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/*"
              className="hidden"
              onChange={(e) => handleFileSelected(e.target.files?.[0])}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => handleFileSelected(e.target.files?.[0])}
            />

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                isDragging
                  ? 'border-emerald-600 bg-emerald-50/70'
                  : 'border-slate-300 bg-slate-50/70 hover:border-emerald-500/70'
              }`}
            >
              {selectedImage ? (
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[4/3]">
                    <img
                      src={selectedImage.previewDataUrl}
                      alt="Uploaded crop specimen"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Upload className="h-4 w-4" />
                      <span>{copy.btnChoosePhoto}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Camera className="h-4 w-4" />
                      <span>{copy.btnTakePhoto}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-5">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Leaf className="h-6 w-6" />
                  </div>
                  <p className="text-base font-medium text-slate-900">{copy.uploadDropTitle}</p>
                  <p className="mt-1 text-xs text-slate-500">{copy.uploadDropHint}</p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <Upload className="h-4 w-4" />
                      <span>{copy.btnChoosePhoto}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Camera className="h-4 w-4" />
                      <span>{copy.btnTakePhoto}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleManualReanalyze} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="crop-hint-input"
                  className="block text-sm font-medium text-slate-700"
                >
                  {copy.cropHintLabel}
                </label>
                <input
                  id="crop-hint-input"
                  type="text"
                  value={cropHint}
                  onChange={(e) => setCropHint(e.target.value)}
                  placeholder={copy.cropHintPlaceholder}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
                />
              </div>

              <div>
                <label
                  htmlFor="symptoms-note-input"
                  className="block text-sm font-medium text-slate-700"
                >
                  {copy.symptomsNoteLabel}
                </label>
                <textarea
                  id="symptoms-note-input"
                  rows={2}
                  value={symptomsNote}
                  onChange={(e) => setSymptomsNote(e.target.value)}
                  placeholder={copy.symptomsNotePlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
                />
              </div>

              {selectedImage && (
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{copy.btnAnalyzing}</span>
                    </>
                  ) : (
                    <span>{copy.btnAnalyze}</span>
                  )}
                </button>
              )}
            </form>

            {/* Sample Field Photos */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-sm font-medium text-slate-800">{copy.samplesHeading}</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {SAMPLE_CROP_PHOTOS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => handleSampleClick(sample.imagePath, sample.cropHint)}
                    className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-lg disabled:opacity-60"
                  >
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[4/3]">
                      <img
                        src={sample.imagePath}
                        alt={sample.title[language]}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-slate-800 line-clamp-1 group-hover:text-emerald-800">
                      {sample.title[language]}
                    </p>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {sample.subtitle[language]}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Saved Recent Scans */}
            {history.length > 0 && (
              <div className="mt-6 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-slate-800">{copy.recentScansHeading}</p>
                  <button
                    type="button"
                    onClick={() => persistHistory([])}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{copy.clearHistory}</span>
                  </button>
                </div>
                <div className="mt-3 divide-y divide-slate-100">
                  {history.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setDiagnosis(item.diagnosis);
                        setErrorMessage(null);
                        setSelectedImage({
                          base64: '',
                          mimeType: 'image/jpeg',
                          previewDataUrl: item.thumbnailDataUrl,
                          thumbnailDataUrl: item.thumbnailDataUrl,
                          width: 240,
                          height: 180,
                        });
                      }}
                      className="flex w-full items-center gap-3 py-2.5 text-left hover:bg-slate-50 rounded-lg px-1.5 transition-colors"
                    >
                      <img
                        src={item.thumbnailDataUrl}
                        alt={item.diagnosis.cropName}
                        className="h-11 w-14 shrink-0 rounded-md border border-slate-200 object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-900">
                          {item.diagnosis.problemTitle}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {item.diagnosis.cropName} · {item.district}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Diagnosis & Solution Output Panel */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            {isAnalyzing && (
              <div className="space-y-5 py-4" aria-live="polite">
                <div className="flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-emerald-700" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{copy.analyzingTitle}</h3>
                    <p className="text-sm text-slate-600">{copy.analyzingSubtitle}</p>
                  </div>
                </div>
                <div className="space-y-3 pt-2">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                  <div className="h-20 w-full animate-pulse rounded-xl bg-slate-100" />
                  <div className="h-28 w-full animate-pulse rounded-xl bg-slate-100" />
                  <div className="h-24 w-full animate-pulse rounded-xl bg-slate-100" />
                </div>
              </div>
            )}

            {!isAnalyzing && errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-900" role="alert">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold">Unable to complete crop diagnosis</h3>
                    <p className="text-sm leading-relaxed">{errorMessage}</p>
                    {selectedImage && selectedImage.base64 && (
                      <button
                        type="button"
                        onClick={() => runDiagnosis(selectedImage)}
                        className="mt-2 inline-flex min-h-[40px] items-center rounded-lg bg-red-800 px-4 py-2 text-xs font-medium text-white hover:bg-red-900"
                      >
                        Retry Analysis
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {!isAnalyzing && !errorMessage && !diagnosis && (
              <div className="py-6">
                <h3 className="text-lg font-semibold text-slate-900">{copy.emptyReportTitle}</h3>
                <ol className="mt-4 space-y-4">
                  {copy.emptyReportSteps.map((step, index) => (
                    <li key={index} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-slate-50 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                        {index + 1}
                      </span>
                      <p className="pt-0.5 text-sm leading-relaxed text-slate-700">{step}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 border-t border-slate-200 pt-5 text-sm text-slate-600">
                  <p>
                    Works for Paddy, Wheat, Maize, Mustard, Lentil, Potato, Tomato, Brinjal, Banana, and common orchard crops across Bihar, Jharkhand, and West Bengal.
                  </p>
                </div>
              </div>
            )}

            {!isAnalyzing && !errorMessage && diagnosis && severityMeta && (
              <div className="space-y-6">
                {/* Report Header */}
                <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span>{diagnosis.cropName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{diagnosis.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{district}</span>
                    </div>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
                      {diagnosis.problemTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{diagnosis.confidenceNote}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${severityMeta.containerClass}`}
                    >
                      <severityMeta.Icon className="h-4 w-4 shrink-0" />
                      <span>{severityMeta.label}</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleSpeakToggle}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      {isSpeaking ? (
                        <>
                          <VolumeX className="h-4 w-4 text-emerald-700" />
                          <span>{copy.stopListening}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4 text-emerald-700" />
                          <span>{copy.listenSummary}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {!diagnosis.isPlantOrCrop ? (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                    <p>{diagnosis.rootCause}</p>
                  </div>
                ) : (
                  <>
                    {/* Observed Symptoms & Root Cause */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {copy.sectionSymptoms}
                        </h4>
                        <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                          {diagnosis.observedSymptoms.map((sym, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                              <span>{sym}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {copy.sectionRootCause}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                          {diagnosis.rootCause}
                        </p>
                      </div>
                    </div>

                    {/* Immediate Field Actions */}
                    <div className="border-t border-slate-200 pt-5">
                      <h4 className="text-sm font-semibold text-slate-900">
                        {copy.sectionImmediateActions}
                      </h4>
                      <ol className="mt-3 space-y-2.5">
                        {diagnosis.immediateActions.map((action, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-700 font-mono text-xs font-semibold text-white tabular-nums">
                              {idx + 1}
                            </span>
                            <span className="pt-0.5 leading-relaxed">{action}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Solutions: Organic vs Chemical */}
                    <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-5 md:grid-cols-2">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                        <div className="flex items-center gap-2 text-emerald-900">
                          <Sprout className="h-4 w-4 shrink-0" />
                          <h4 className="text-sm font-semibold">{copy.sectionOrganicRemedy}</h4>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {diagnosis.organicRemedy.title}
                        </p>
                        <dl className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                          <div>
                            <dt className="font-semibold text-slate-900">{copy.labelPreparation}:</dt>
                            <dd>{diagnosis.organicRemedy.preparation}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-slate-900">{copy.labelApplication}:</dt>
                            <dd>{diagnosis.organicRemedy.application}</dd>
                          </div>
                        </dl>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center gap-2 text-slate-900">
                          <Droplets className="h-4 w-4 shrink-0 text-slate-700" />
                          <h4 className="text-sm font-semibold">{copy.sectionChemicalTreatment}</h4>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {diagnosis.chemicalTreatment.activeIngredient}
                        </p>
                        <dl className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                          <div>
                            <dt className="font-semibold text-slate-900">{copy.labelDosage}:</dt>
                            <dd className="font-mono tabular-nums text-slate-900">
                              {diagnosis.chemicalTreatment.dosagePerLitre}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-slate-900">{copy.labelSchedule}:</dt>
                            <dd>{diagnosis.chemicalTreatment.spraySchedule}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-red-800">{copy.labelSafety}:</dt>
                            <dd className="text-red-900">
                              {diagnosis.chemicalTreatment.safetyPrecaution}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    {/* Prevention & KVK Help */}
                    <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-5 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {copy.sectionPrevention}
                        </h4>
                        <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                          {diagnosis.preventionNextCycle.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {copy.sectionExpertHelp}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                          {diagnosis.whenToContactExpert}
                        </p>
                      </div>
                    </div>

                    {/* Follow-Up Question */}
                    <div className="border-t border-slate-200 pt-5">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <MessageSquare className="h-4 w-4 text-emerald-700" />
                        <span>{copy.followUpHeading}</span>
                      </h4>
                      <form
                        onSubmit={handleAskFollowUp}
                        className="mt-3 flex flex-col gap-2.5 sm:flex-row"
                      >
                        <input
                          type="text"
                          value={followUpQuestion}
                          onChange={(e) => setFollowUpQuestion(e.target.value)}
                          placeholder={copy.followUpPlaceholder}
                          className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
                        />
                        <button
                          type="submit"
                          disabled={isAskingFollowUp || !followUpQuestion.trim()}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                        >
                          {isAskingFollowUp ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span>{copy.followUpLoading}</span>
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              <span>{copy.followUpSubmit}</span>
                            </>
                          )}
                        </button>
                      </form>

                      {followUpError && (
                        <p className="mt-2 text-xs text-red-700">{followUpError}</p>
                      )}
                      {followUpAnswer && (
                        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                          {followUpAnswer}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
