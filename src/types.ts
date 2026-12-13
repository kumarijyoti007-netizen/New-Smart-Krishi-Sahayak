export type Language = 'en' | 'hi' | 'bn';

export interface CropDiagnosis {
  isPlantOrCrop: boolean;
  cropName: string;
  problemTitle: string;
  category:
    | 'Fungal'
    | 'Bacterial'
    | 'Viral'
    | 'Pest'
    | 'Nutrient Deficiency'
    | 'Water or Environmental Stress'
    | 'Healthy'
    | 'Not a Crop';
  severity: 'Healthy' | 'Low' | 'Moderate' | 'High';
  confidenceNote: string;
  observedSymptoms: string[];
  rootCause: string;
  immediateActions: string[];
  organicRemedy: {
    title: string;
    preparation: string;
    application: string;
  };
  chemicalTreatment: {
    activeIngredient: string;
    dosagePerLitre: string;
    spraySchedule: string;
    safetyPrecaution: string;
  };
  preventionNextCycle: string[];
  whenToContactExpert: string;
}

export interface DiagnosisHistoryItem {
  id: string;
  createdAt: string;
  district: string;
  language: Language;
  thumbnailDataUrl: string;
  diagnosis: CropDiagnosis;
}

export interface WeatherForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number;
  weatherCode: number;
}

export interface WeatherResponse {
  district: string;
  latitude: number;
  longitude: number;
  fetchedAt: string;
  current: {
    temperatureC: number;
    humidityPercent: number;
    windSpeedKmh: number;
    precipitationMm: number;
    weatherCode: number;
  };
  sprayAdvisory: {
    status: 'favorable' | 'caution' | 'avoid';
    reason: string;
  };
  daily: WeatherForecastDay[];
}
