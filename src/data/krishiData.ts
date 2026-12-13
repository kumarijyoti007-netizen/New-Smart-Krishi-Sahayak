import type { Language } from '../types.ts';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_bihar_farmland_1797138702725.jpg';

export interface SampleCropPhoto {
  id: string;
  imagePath: string;
  cropHint: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export const SAMPLE_CROP_PHOTOS: SampleCropPhoto[] = [
  {
    id: 'rice-blast',
    imagePath: '/src/assets/images/sample_rice_blast_1797138700929.jpg',
    cropHint: 'Rice (Paddy)',
    title: {
      en: 'Paddy Leaf Spots',
      hi: 'धान की पत्ती पर धब्बे',
      bn: 'ধানের পাতায় দাগ',
    },
    subtitle: {
      en: 'Kharif paddy sample',
      hi: 'खरीफ धान नमूना',
      bn: 'খরিফ ধানের নমুনা',
    },
  },
  {
    id: 'wheat-rust',
    imagePath: '/src/assets/images/sample_wheat_rust_1797138701084.jpg',
    cropHint: 'Wheat',
    title: {
      en: 'Wheat Orange Stripes',
      hi: 'गेहूँ पर पीली-नारंगी धारियाँ',
      bn: 'গমের পাতায় কমলা দাগ',
    },
    subtitle: {
      en: 'Rabi wheat sample',
      hi: 'रबी गेहूँ नमूना',
      bn: 'রবি গমের নমুনা',
    },
  },
  {
    id: 'tomato-blight',
    imagePath: '/src/assets/images/sample_tomato_blight_1797138703080.jpg',
    cropHint: 'Tomato',
    title: {
      en: 'Tomato Leaf Rings',
      hi: 'टमाटर की पत्ती पर गोल धब्बे',
      bn: 'টমেটো পাতায় গোল দাগ',
    },
    subtitle: {
      en: 'Vegetable crop sample',
      hi: 'सब्जी फसल नमूना',
      bn: 'সবজি ফসলের নমুনা',
    },
  },
];

export interface DistrictOption {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
  defaultSoil: SoilType;
}

export type SoilType = 'alluvial' | 'clay' | 'sandy_loam' | 'red_laterite';
export type SeasonType = 'kharif' | 'rabi' | 'zaid';
export type WaterType = 'irrigated' | 'rainfed';

export const DISTRICTS: DistrictOption[] = [
  { id: 'munger', name: 'Munger', state: 'Bihar', lat: 25.3708, lon: 86.4734, defaultSoil: 'alluvial' },
  { id: 'bhagalpur', name: 'Bhagalpur', state: 'Bihar', lat: 25.2425, lon: 86.9842, defaultSoil: 'alluvial' },
  { id: 'jamui', name: 'Jamui', state: 'Bihar', lat: 24.9277, lon: 86.2249, defaultSoil: 'red_laterite' },
  { id: 'banka', name: 'Banka', state: 'Bihar', lat: 24.8856, lon: 86.9219, defaultSoil: 'sandy_loam' },
  { id: 'patna', name: 'Patna', state: 'Bihar', lat: 25.5941, lon: 85.1376, defaultSoil: 'clay' },
  { id: 'gaya', name: 'Gaya', state: 'Bihar', lat: 24.7914, lon: 85.0002, defaultSoil: 'clay' },
  { id: 'purnia', name: 'Purnia', state: 'Bihar', lat: 25.7771, lon: 87.4753, defaultSoil: 'sandy_loam' },
  { id: 'ranchi', name: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lon: 85.3096, defaultSoil: 'red_laterite' },
  { id: 'malda', name: 'Malda', state: 'West Bengal', lat: 25.0108, lon: 88.1411, defaultSoil: 'alluvial' },
];

export interface CropRecommendation {
  id: string;
  name: Record<Language, string>;
  soils: SoilType[];
  seasons: SeasonType[];
  water: WaterType[];
  varieties: string;
  sowingWindow: string;
  seedRatePerAcre: string;
  expectedYieldPerAcre: string;
  watchOutDisease: Record<Language, string>;
}

export const CROP_RECOMMENDATIONS: CropRecommendation[] = [
  {
    id: 'paddy-swarna',
    name: { en: 'Paddy (Rice)', hi: 'धान (चावल)', bn: 'ধান' },
    soils: ['alluvial', 'clay'],
    seasons: ['kharif'],
    water: ['irrigated', 'rainfed'],
    varieties: 'Sabour Sampanna, Swarna Sub-1, Rajendra Bhagwati',
    sowingWindow: 'June 15 – July 20',
    seedRatePerAcre: '12–15 kg (transplanted)',
    expectedYieldPerAcre: '18–22 quintals',
    watchOutDisease: {
      en: 'Rice Blast & Brown Spot during humid spells',
      hi: 'नमी बढ़ने पर झोंका (ब्लास्ट) और भूरा धब्बा रोग',
      bn: 'আর্দ্র আবহাওয়ায় ব্লাস্ট ও বাদামী দাগ রোগ',
    },
  },
  {
    id: 'maize-kharif',
    name: { en: 'Maize (Makka)', hi: 'मक्का', bn: 'ভুট্টা' },
    soils: ['alluvial', 'sandy_loam', 'red_laterite'],
    seasons: ['kharif', 'rabi'],
    water: ['irrigated', 'rainfed'],
    varieties: 'Shaktiman-4, DHM-117, Suwan',
    sowingWindow: 'Kharif: June–July · Rabi: Oct–Nov',
    seedRatePerAcre: '8 kg',
    expectedYieldPerAcre: '20–28 quintals',
    watchOutDisease: {
      en: 'Fall Armyworm & Turcicum Leaf Blight',
      hi: 'फॉल आर्मीवर्म कीट और पत्ती झुलसा',
      bn: 'ফল আর্মিওয়ার্ম পোকা ও পাতা ঝলসা রোগ',
    },
  },
  {
    id: 'arhar-pigeonpea',
    name: { en: 'Pigeon Pea (Arhar)', hi: 'अरहर (तुअर दाल)', bn: 'অড়হর ডাল' },
    soils: ['sandy_loam', 'red_laterite', 'alluvial'],
    seasons: ['kharif'],
    water: ['rainfed'],
    varieties: 'Bahar, Narendra Arhar-2, IPA 203',
    sowingWindow: 'June 20 – July 25',
    seedRatePerAcre: '6–7 kg',
    expectedYieldPerAcre: '7–9 quintals',
    watchOutDisease: {
      en: 'Fusarium Wilt & Pod Borer at flowering',
      hi: 'उकठा रोग और फली छेदक कीट',
      bn: 'উইলিটিং ও শুঁটি ছিদ্রকারী পোকা',
    },
  },
  {
    id: 'wheat-hd2967',
    name: { en: 'Wheat (Gehun)', hi: 'गेहूँ', bn: 'গম' },
    soils: ['alluvial', 'clay', 'sandy_loam'],
    seasons: ['rabi'],
    water: ['irrigated'],
    varieties: 'HD-2967, DBW-187, Sabour Samriddhi',
    sowingWindow: 'November 10 – December 10',
    seedRatePerAcre: '40–45 kg',
    expectedYieldPerAcre: '16–20 quintals',
    watchOutDisease: {
      en: 'Yellow/Brown Rust & Aphid attack in Jan–Feb',
      hi: 'पीला/भूरा रतुआ और माहू (चेपा) कीट',
      bn: 'হলুদ/বাদামী মরিচা রোগ ও জাব পোকা',
    },
  },
  {
    id: 'lentil-masoor',
    name: { en: 'Lentil (Masoor)', hi: 'मसूर दाल', bn: 'মসুর ডাল' },
    soils: ['clay', 'alluvial'],
    seasons: ['rabi'],
    water: ['rainfed', 'irrigated'],
    varieties: 'HUL-57, Arun, IPL-316',
    sowingWindow: 'October 25 – November 25',
    seedRatePerAcre: '14–16 kg',
    expectedYieldPerAcre: '5–7 quintals',
    watchOutDisease: {
      en: 'Stemphylium Blight & Root Rot in cool fog',
      hi: 'झुलसा रोग और जड़ सड़न (कोहरे में)',
      bn: 'ব্লাইট ও শিকড় পচা রোগ',
    },
  },
  {
    id: 'mustard-pioneer',
    name: { en: 'Mustard (Sarson)', hi: 'सरसों', bn: 'সরিষা' },
    soils: ['alluvial', 'sandy_loam', 'red_laterite'],
    seasons: ['rabi'],
    water: ['rainfed', 'irrigated'],
    varieties: 'Pusa Bold, Varuna, Rajendra Suflam',
    sowingWindow: 'October 15 – November 10',
    seedRatePerAcre: '2–2.5 kg',
    expectedYieldPerAcre: '6–8 quintals',
    watchOutDisease: {
      en: 'Alternaria Blight & Mustard Aphid',
      hi: 'अल्टरनेरिया झुलसा और माहू कीट',
      bn: 'অল্টারনারিয়া দাগ ও জাব পোকা',
    },
  },
  {
    id: 'moong-zaid',
    name: { en: 'Summer Green Gram (Moong)', hi: 'गरमा मूंग', bn: 'গ্রীষ্মকালীন মুগ ডাল' },
    soils: ['alluvial', 'sandy_loam', 'clay'],
    seasons: ['zaid'],
    water: ['irrigated'],
    varieties: 'Samrat, HUM-16, SML-668',
    sowingWindow: 'March 1 – April 10',
    seedRatePerAcre: '8–10 kg',
    expectedYieldPerAcre: '4–5 quintals',
    watchOutDisease: {
      en: 'Yellow Mosaic Virus spread by Whitefly',
      hi: 'सफेद मक्खी से फैलने वाला पीला मोज़ेक रोग',
      bn: 'সাদা মাছি বাহিত হলুদ মোজাইক ভাইরাস',
    },
  },
  {
    id: 'vegetables-zaid',
    name: { en: 'Okra & Cucurbits (Bhindi / Bottle Gourd)', hi: 'भिंडी और लौकी', bn: 'ঢেঁড়স ও লাউ' },
    soils: ['alluvial', 'sandy_loam', 'red_laterite'],
    seasons: ['zaid', 'kharif'],
    water: ['irrigated'],
    varieties: 'Kashi Kranti (Okra), Narendra Rashmi (Lauki)',
    sowingWindow: 'Feb–March or June–July',
    seedRatePerAcre: '3–4 kg',
    expectedYieldPerAcre: '45–60 quintals',
    watchOutDisease: {
      en: 'Fruit & Shoot Borer, Powdery Mildew',
      hi: 'फल एवं तना छेदक और चूर्णिल आसिता',
      bn: 'ফল ছিদ্রকারী পোকা ও পাউডারি মিলডিউ',
    },
  },
];

export interface CropCostPreset {
  id: string;
  label: Record<Language, string>;
  seedCostPerAcre: number;
  fertilizerCostPerAcre: number;
  irrigationCostPerAcre: number;
  laborCostPerAcre: number;
  protectionCostPerAcre: number;
  harvestCostPerAcre: number;
  expectedYieldQuintalsPerAcre: number;
  expectedPricePerQuintal: number;
}

export const CROP_COST_PRESETS: CropCostPreset[] = [
  {
    id: 'paddy',
    label: { en: 'Paddy (Rice)', hi: 'धान', bn: 'ধান' },
    seedCostPerAcre: 1600,
    fertilizerCostPerAcre: 3600,
    irrigationCostPerAcre: 3200,
    laborCostPerAcre: 7500,
    protectionCostPerAcre: 1400,
    harvestCostPerAcre: 3500,
    expectedYieldQuintalsPerAcre: 20,
    expectedPricePerQuintal: 2300,
  },
  {
    id: 'wheat',
    label: { en: 'Wheat', hi: 'गेहूँ', bn: 'গম' },
    seedCostPerAcre: 2100,
    fertilizerCostPerAcre: 3400,
    irrigationCostPerAcre: 2600,
    laborCostPerAcre: 4800,
    protectionCostPerAcre: 1100,
    harvestCostPerAcre: 3200,
    expectedYieldQuintalsPerAcre: 18,
    expectedPricePerQuintal: 2425,
  },
  {
    id: 'maize',
    label: { en: 'Maize', hi: 'मक्का', bn: 'ভুট্টা' },
    seedCostPerAcre: 2400,
    fertilizerCostPerAcre: 4000,
    irrigationCostPerAcre: 2800,
    laborCostPerAcre: 5600,
    protectionCostPerAcre: 1600,
    harvestCostPerAcre: 3400,
    expectedYieldQuintalsPerAcre: 24,
    expectedPricePerQuintal: 2225,
  },
  {
    id: 'mustard',
    label: { en: 'Mustard', hi: 'सरसों', bn: 'সরিষা' },
    seedCostPerAcre: 650,
    fertilizerCostPerAcre: 2100,
    irrigationCostPerAcre: 1500,
    laborCostPerAcre: 3400,
    protectionCostPerAcre: 900,
    harvestCostPerAcre: 2200,
    expectedYieldQuintalsPerAcre: 7,
    expectedPricePerQuintal: 5950,
  },
  {
    id: 'tomato',
    label: { en: 'Tomato', hi: 'टमाटर', bn: 'টমেটো' },
    seedCostPerAcre: 4200,
    fertilizerCostPerAcre: 6200,
    irrigationCostPerAcre: 3800,
    laborCostPerAcre: 13500,
    protectionCostPerAcre: 4200,
    harvestCostPerAcre: 5500,
    expectedYieldQuintalsPerAcre: 85,
    expectedPricePerQuintal: 1400,
  },
];

export interface GovtScheme {
  id: string;
  category: 'central' | 'bihar' | 'credit_insurance';
  name: Record<Language, string>;
  benefit: Record<Language, string>;
  eligibility: Record<Language, string>;
  documents: string;
  portalUrl: string;
  portalLabel: string;
}

export const GOVT_SCHEMES: GovtScheme[] = [
  {
    id: 'pm-kisan',
    category: 'central',
    name: {
      en: 'PM-KISAN Samman Nidhi',
      hi: 'पीएम-किसान सम्मान निधि',
      bn: 'পিএম-কিসান সম্মান নিধি',
    },
    benefit: {
      en: '₹6,000 per year in three equal ₹2,000 installments directly to bank account.',
      hi: 'सालाना ₹6,000 सीधे बैंक खाते में तीन ₹2,000 की किस्तों में।',
      bn: 'প্রতি বছর ₹6,000 তিনটি ₹2,000 কিস্তিতে সরাসরি ব্যাংক অ্যাকাউন্টে।',
    },
    eligibility: {
      en: 'Landholding farmer families with valid Aadhaar-linked bank account and e-KYC.',
      hi: 'भूमिधारक किसान परिवार जिनका आधार बैंक खाते से जुड़ा हो और e-KYC पूर्ण हो।',
      bn: 'জমিধারী কৃষক পরিবার যাদের আধার ব্যাংক অ্যাকাউন্টের সাথে যুক্ত ও e-KYC সম্পন্ন।',
    },
    documents: 'Aadhaar Card, Land Record (LPC / Jamabandi), Bank Passbook',
    portalUrl: 'https://pmkisan.gov.in/',
    portalLabel: 'pmkisan.gov.in',
  },
  {
    id: 'bihar-dbt',
    category: 'bihar',
    name: {
      en: 'Bihar Krishi Input Anudan & DBT Agriculture',
      hi: 'बिहार कृषि इनपुट अनुदान एवं डीबीटी पोर्टल',
      bn: 'বিহার কৃষি ইনপুট অনুদান ও ডিবিটি পোর্টাল',
    },
    benefit: {
      en: 'Subsidized seeds, diesel subsidy, and crop loss compensation during drought or flood in Bihar.',
      hi: 'बिहार में सूखा/बाढ़ क्षति मुआवजा, डीजल अनुदान और अनुदानित बीज सहायता।',
      bn: 'বিহারে খরা/বন্যার ক্ষতিপূরণ, ডিজেল ভর্তুকি ও ভর্তুকিযুক্ত বীজ সহায়তা।',
    },
    eligibility: {
      en: 'Farmers registered on Bihar DBT Agriculture portal (13-digit Kisan Registration ID).',
      hi: 'बिहार कृषि डीबीटी पोर्टल पर पंजीकृत (13 अंकों की किसान पंजीकरण संख्या वाले) किसान।',
      bn: 'বিহার কৃষি ডিবিটি পোর্টালে নিবন্ধিত ১৩-অঙ্কের কৃষক আইডিধারী কৃষক।',
    },
    documents: '13-digit Bihar Farmer Registration, Aadhaar, Land Receipt / Swaghoshna',
    portalUrl: 'https://dbtagriculture.bihar.gov.in/',
    portalLabel: 'dbtagriculture.bihar.gov.in',
  },
  {
    id: 'bihar-fasal-sahayata',
    category: 'bihar',
    name: {
      en: 'Bihar Rajya Fasal Sahayata Yojana',
      hi: 'बिहार राज्य फसल सहायता योजना',
      bn: 'বিহার রাজ্য ফসল সহায়তা যোজনা',
    },
    benefit: {
      en: 'Zero-premium crop protection: ₹7,500/ha (up to 20% loss) or ₹10,000/ha (over 20% loss).',
      hi: 'बिना प्रीमियम फसल सुरक्षा: 20% नुकसान तक ₹7,500/हेक्टेयर और अधिक नुकसान पर ₹10,000/हेक्टेयर।',
      bn: 'প্রিমিয়াম ছাড়াই ফসল সুরক্ষা: ২০% পর্যন্ত ক্ষতিতে ₹7,500/হেক্টর ও তার বেশি ক্ষতিতে ₹10,000/হেক্টর।',
    },
    eligibility: {
      en: 'Both land-owning (Raiyat) and tenant/sharecropper (Gair-Raiyat) farmers in Bihar.',
      hi: 'बिहार के रैयत (भूमि मालिक) और गैर-रैयत (बटाईदार) दोनों प्रकार के किसान।',
      bn: 'বিহারের রায়ত ও ভাগচাষী উভয় শ্রেণির কৃষক।',
    },
    documents: 'Farmer Registration, Aadhaar, Land Possession / Ward Certificate',
    portalUrl: 'https://state.bihar.gov.in/krishi/',
    portalLabel: 'state.bihar.gov.in/krishi',
  },
  {
    id: 'pmfby',
    category: 'credit_insurance',
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      hi: 'प्रधानमंत्री फसल बीमा योजना',
      bn: 'প্রধানমন্ত্রী ফসল বিমা যোজনা',
    },
    benefit: {
      en: 'Comprehensive crop insurance at 2% premium (Kharif), 1.5% (Rabi), and 5% (horticulture).',
      hi: 'खरीफ के लिए 2%, रबी के लिए 1.5% और बागवानी के लिए 5% प्रीमियम पर पूर्ण फसल बीमा।',
      bn: 'খরিফ ২%, রবি ১.৫% এবং উদ্যানপালন ৫% প্রিমিয়ামে সম্পূর্ণ ফসল বিমা।',
    },
    eligibility: {
      en: 'All farmers including sharecroppers and tenant farmers growing notified crops.',
      hi: 'अधिसूचित फसलें उगाने वाले सभी किसान (बटाईदार और पट्टेदार सहित)।',
      bn: 'তালিকাভুক্ত ফসল চাষকারী সকল কৃষক ও ভাগচাষী।',
    },
    documents: 'Aadhaar, Bank Account, Sowing Certificate, Land Papers',
    portalUrl: 'https://pmfby.gov.in/',
    portalLabel: 'pmfby.gov.in',
  },
  {
    id: 'soil-health-card',
    category: 'central',
    name: {
      en: 'Soil Health Card Scheme',
      hi: 'मृदा स्वास्थ्य कार्ड योजना',
      bn: 'সয়েল হেলথ কার্ড প্রকল্প',
    },
    benefit: {
      en: 'Free soil nutrient testing (N, P, K, pH, micronutrients) and fertilizer dosage advice.',
      hi: 'मिट्टी में पोषक तत्वों (N, P, K, pH) की मुफ्त जांच और संतुलित खाद की सलाह।',
      bn: 'বিনামূল্যে মাটি পরীক্ষা (N, P, K, pH) ও সঠিক সার প্রয়োগের পরামর্শ।',
    },
    eligibility: {
      en: 'Every farmer via local Krishi Vigyan Kendra (KVK) or block agriculture office.',
      hi: 'नजदीकी कृषि विज्ञान केंद्र (KVK) या प्रखंड कृषि कार्यालय के माध्यम से सभी किसान।',
      bn: 'নিকটস্থ কৃষি বিজ্ঞান কেন্দ্র বা ব্লক কৃষি দপ্তরের মাধ্যমে সকল কৃষক।',
    },
    documents: 'Farmer Name, Khasra/Plot Number, Mobile Number',
    portalUrl: 'https://soilhealth.dac.gov.in/',
    portalLabel: 'soilhealth.dac.gov.in',
  },
  {
    id: 'kcc',
    category: 'credit_insurance',
    name: {
      en: 'Kisan Credit Card (KCC)',
      hi: 'किसान क्रेडिट कार्ड (KCC)',
      bn: 'কিষাণ ক্রেডিট কার্ড (KCC)',
    },
    benefit: {
      en: 'Crop loans up to ₹3 lakh at effective 4% annual interest rate with timely repayment.',
      hi: 'समय पर भुगतान करने पर 4% प्रभावी वार्षिक ब्याज पर ₹3 लाख तक का कृषि ऋण।',
      bn: 'সময়মতো পরিশোধে ৪% কার্যকর বার্ষিক সুদে ₹৩ লক্ষ পর্যন্ত কৃষি ঋণ।',
    },
    eligibility: {
      en: 'Farmers, tenant farmers, oral lessees, and animal husbandry/fishery farmers.',
      hi: 'किसान, बटाईदार, पशुपालक और मत्स्य पालक किसान।',
      bn: 'কৃষক, ভাগচাষী, পশুপালক ও মৎস্যচাষী।',
    },
    documents: 'Aadhaar, PAN, Land Records, Passport Photo',
    portalUrl: 'https://www.myscheme.gov.in/schemes/kcc',
    portalLabel: 'myscheme.gov.in/schemes/kcc',
  },
];
