import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import type { CropDiagnosis, Language } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_LENGTH = 16_000_000; // ~12MB binary image

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getLanguageInstruction(language: Language): string {
  if (language === 'hi') {
    return 'Respond completely in clear, simple rural-friendly Hindi (Devanagari script, हिन्दी), keeping chemical ingredient names readable alongside Hindi explanations.';
  }
  if (language === 'bn') {
    return 'Respond completely in clear, simple rural-friendly Bengali (Bengali script, বাংলা), keeping chemical ingredient names readable alongside Bengali explanations.';
  }
  return 'Respond completely in clear, plain, farmer-friendly English.';
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      const msg = error instanceof Error ? error.message : String(error);
      const isTransient = msg.includes('503') || msg.includes('500') || msg.includes('ECONNRESET');
      if (!isTransient || attempt === maxAttempts) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }
  throw lastError;
}

function formatGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  if (raw === 'MISSING_GEMINI_API_KEY') {
    return {
      status: 500,
      message:
        'GEMINI_API_KEY is not configured. Please set GEMINI_API_KEY in Settings > Secrets to enable crop photo analysis.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message:
        'Gemini API key was rejected or invalid. Please check your key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Analysis quota temporarily reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 502,
    message: `Could not complete crop analysis: ${raw}`,
  };
}

const app = express();
app.use(express.json({ limit: '16mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'smart-krishi-sahayak' });
});

app.post('/api/diagnose-crop', async (req, res) => {
  try {
    const body = req.body as {
      imageBase64?: string;
      mimeType?: string;
      language?: Language;
      cropHint?: string;
      symptomsNote?: string;
      district?: string;
    };

    const rawBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
    const cleanedBase64 = rawBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : 'image/jpeg';
    const language: Language =
      body.language === 'hi' || body.language === 'bn' || body.language === 'en' ? body.language : 'en';

    if (!cleanedBase64 || cleanedBase64.length < 100) {
      res.status(400).json({ error: 'Please upload a valid crop photo.' });
      return;
    }
    if (cleanedBase64.length > MAX_BASE64_LENGTH) {
      res.status(413).json({ error: 'Image is too large. Please upload a photo under 10 MB.' });
      return;
    }
    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      res.status(400).json({
        error: 'Unsupported image format. Please upload a JPEG, PNG, or WebP photo.',
      });
      return;
    }

    const ai = getAiClient();
    const cropHint = typeof body.cropHint === 'string' ? body.cropHint.trim().slice(0, 120) : '';
    const symptomsNote =
      typeof body.symptomsNote === 'string' ? body.symptomsNote.trim().slice(0, 400) : '';
    const district =
      typeof body.district === 'string' && body.district.trim()
        ? body.district.trim().slice(0, 80)
        : 'Munger, Bihar';

    const promptText = [
      `You are an experienced Indian agronomist and Krishi Vigyan Kendra (KVK) crop pathologist supporting farmers in ${district}.`,
      'Examine the uploaded photograph carefully.',
      'First verify if the photo shows a plant, leaf, stem, root, fruit, grain, or agricultural soil.',
      'If it is NOT a plant or crop photo, set isPlantOrCrop to false, category to "Not a Crop", severity to "Low", and gently ask the farmer to upload a clear photo of the affected crop leaf or stem.',
      'If it IS a crop/plant photo, diagnose the most likely problem (disease, pest, nutrient deficiency, or water/heat stress), or confirm if the plant looks healthy.',
      'Provide practical, safe, actionable solutions suited to small and marginal farmers in Eastern India (Bihar, Jharkhand, West Bengal): include both an affordable organic/local remedy AND a standard ICAR-recommended chemical treatment with exact dosage per litre of water and safety precautions.',
      cropHint ? `Farmer crop note: ${cropHint}` : '',
      symptomsNote ? `Farmer symptom description: ${symptomsNote}` : '',
      getLanguageInstruction(language),
      'Keep every string concise, practical, and easy to act on in the field.',
    ]
      .filter(Boolean)
      .join('\n');

    const response = await withRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: cleanedBase64,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          systemInstruction:
            'You are Smart Krishi Sahayak, a reliable agricultural crop-health diagnostic engine. Return strictly valid JSON matching the requested schema. Never invent impossible chemical dosages; keep guidance responsible and aligned with standard Indian agricultural extension practices.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isPlantOrCrop: {
                type: Type.BOOLEAN,
                description: 'True if image shows a crop, plant, leaf, fruit, seed, or soil.',
              },
              cropName: {
                type: Type.STRING,
                description: 'Detected crop or plant name.',
              },
              problemTitle: {
                type: Type.STRING,
                description: 'Name of the crop disease, pest, deficiency, or healthy status.',
              },
              category: {
                type: Type.STRING,
                enum: [
                  'Fungal',
                  'Bacterial',
                  'Viral',
                  'Pest',
                  'Nutrient Deficiency',
                  'Water or Environmental Stress',
                  'Healthy',
                  'Not a Crop',
                ],
              },
              severity: {
                type: Type.STRING,
                enum: ['Healthy', 'Low', 'Moderate', 'High'],
              },
              confidenceNote: {
                type: Type.STRING,
                description: 'One short sentence on visual clarity and diagnostic certainty.',
              },
              observedSymptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 concrete visual symptoms visible in the image.',
              },
              rootCause: {
                type: Type.STRING,
                description: 'Why this problem develops (pathogen, weather, nutrition, or pest).',
              },
              immediateActions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 immediate steps the farmer should take today.',
              },
              organicRemedy: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  preparation: { type: Type.STRING },
                  application: { type: Type.STRING },
                },
                required: ['title', 'preparation', 'application'],
              },
              chemicalTreatment: {
                type: Type.OBJECT,
                properties: {
                  activeIngredient: { type: Type.STRING },
                  dosagePerLitre: { type: Type.STRING },
                  spraySchedule: { type: Type.STRING },
                  safetyPrecaution: { type: Type.STRING },
                },
                required: ['activeIngredient', 'dosagePerLitre', 'spraySchedule', 'safetyPrecaution'],
              },
              preventionNextCycle: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 3 preventive measures for future crops.',
              },
              whenToContactExpert: {
                type: Type.STRING,
                description: 'Guidance on consulting local Krishi Vigyan Kendra or agri officer.',
              },
            },
            required: [
              'isPlantOrCrop',
              'cropName',
              'problemTitle',
              'category',
              'severity',
              'confidenceNote',
              'observedSymptoms',
              'rootCause',
              'immediateActions',
              'organicRemedy',
              'chemicalTreatment',
              'preventionNextCycle',
              'whenToContactExpert',
            ],
          },
        },
      })
    );

    const jsonText = (response.text ?? '').trim();
    if (!jsonText) {
      res.status(502).json({ error: 'The diagnostic service returned an empty response.' });
      return;
    }

    const diagnosis = JSON.parse(jsonText) as CropDiagnosis;
    res.json({
      diagnosis,
      meta: {
        language,
        district,
        analyzedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    const formatted = formatGeminiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/ask-krishi', async (req, res) => {
  try {
    const body = req.body as {
      question?: string;
      language?: Language;
      district?: string;
      diagnosisContext?: string;
    };

    const question = typeof body.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 600) {
      res.status(400).json({ error: 'Please enter a valid farming question (max 600 characters).' });
      return;
    }

    const language: Language =
      body.language === 'hi' || body.language === 'bn' || body.language === 'en' ? body.language : 'en';
    const district =
      typeof body.district === 'string' && body.district.trim()
        ? body.district.trim().slice(0, 80)
        : 'Munger, Bihar';
    const diagnosisContext =
      typeof body.diagnosisContext === 'string' ? body.diagnosisContext.trim().slice(0, 1200) : '';

    const ai = getAiClient();
    const prompt = [
      `District / Region: ${district}`,
      diagnosisContext ? `Current crop diagnosis context:\n${diagnosisContext}` : '',
      `Farmer question: ${question}`,
      getLanguageInstruction(language),
      'Answer concisely in 3-5 clear bullet points or short sentences. Remind the farmer to verify dosage with a local Krishi Vigyan Kendra or dealer if using chemical sprays.',
    ]
      .filter(Boolean)
      .join('\n\n');

    const response = await withRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are Smart Krishi Sahayak, a helpful multilingual agricultural guide for rural farmers in Bihar, Jharkhand, and West Bengal.',
        },
      })
    );

    const answer = (response.text ?? '').trim();
    if (!answer) {
      res.status(502).json({ error: 'Could not generate an answer. Please try again.' });
      return;
    }

    res.json({ answer });
  } catch (error) {
    const formatted = formatGeminiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.get('/api/weather', async (req, res) => {
  try {
    const lat = Number(req.query.lat) || 25.3708;
    const lon = Number(req.query.lon) || 86.4734;
    const district =
      typeof req.query.district === 'string' && req.query.district.trim()
        ? req.query.district.trim().slice(0, 60)
        : 'Munger, Bihar';

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
      `&longitude=${encodeURIComponent(lon)}` +
      '&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
      '&timezone=Asia%2FKolkata&forecast_days=4';

    const weatherRes = await fetch(url);
    if (!weatherRes.ok) {
      res.status(502).json({ error: 'Weather service unavailable right now.' });
      return;
    }

    const raw = (await weatherRes.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        wind_speed_10m?: number;
        precipitation?: number;
        weather_code?: number;
      };
      daily?: {
        time?: string[];
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
        precipitation_probability_max?: number[];
        weather_code?: number[];
      };
    };

    const temp = raw.current?.temperature_2m ?? 26;
    const humidity = raw.current?.relative_humidity_2m ?? 65;
    const wind = raw.current?.wind_speed_10m ?? 6;
    const precip = raw.current?.precipitation ?? 0;
    const code = raw.current?.weather_code ?? 0;

    const todayRainChance = raw.daily?.precipitation_probability_max?.[0] ?? 0;
    let sprayStatus: 'favorable' | 'caution' | 'avoid' = 'favorable';
    let sprayReason = 'Calm wind and dry foliage conditions are suitable for morning or evening spraying.';

    if (precip > 0.2 || todayRainChance >= 65) {
      sprayStatus = 'avoid';
      sprayReason = 'Active rain or high rainfall chance today. Delay foliar spraying to prevent wash-off.';
    } else if (wind > 15 || temp > 36) {
      sprayStatus = 'caution';
      sprayReason =
        wind > 15
          ? 'Gusty wind (>15 km/h) can cause spray drift. Wait for calm early morning hours.'
          : 'High heat (>36 °C) increases leaf scorch risk. Spray only after sunset or early morning.';
    }

    const days = (raw.daily?.time ?? []).slice(0, 4).map((date, idx) => ({
      date,
      tempMax: Math.round(raw.daily?.temperature_2m_max?.[idx] ?? temp),
      tempMin: Math.round(raw.daily?.temperature_2m_min?.[idx] ?? temp - 8),
      precipitationProbability: raw.daily?.precipitation_probability_max?.[idx] ?? 0,
      weatherCode: raw.daily?.weather_code?.[idx] ?? 0,
    }));

    res.json({
      district,
      latitude: lat,
      longitude: lon,
      fetchedAt: new Date().toISOString(),
      current: {
        temperatureC: Math.round(temp * 10) / 10,
        humidityPercent: Math.round(humidity),
        windSpeedKmh: Math.round(wind * 10) / 10,
        precipitationMm: Math.round(precip * 10) / 10,
        weatherCode: code,
      },
      sprayAdvisory: {
        status: sprayStatus,
        reason: sprayReason,
      },
      daily: days,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to fetch weather forecast.';
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Krishi Sahayak server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
