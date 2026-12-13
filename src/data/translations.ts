import type { Language } from '../types.ts';

export interface TranslationCopy {
  brand: string;
  navDoctor: string;
  navAdvisor: string;
  navCalculator: string;
  navSchemes: string;
  ctaScan: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroActionPrimary: string;
  heroActionApi: string;
  districtLabel: string;
  languageLabel: string;
  doctorTitle: string;
  doctorSubtitle: string;
  uploadDropTitle: string;
  uploadDropHint: string;
  btnChoosePhoto: string;
  btnTakePhoto: string;
  cropHintLabel: string;
  cropHintPlaceholder: string;
  symptomsNoteLabel: string;
  symptomsNotePlaceholder: string;
  btnAnalyze: string;
  btnAnalyzing: string;
  samplesHeading: string;
  recentScansHeading: string;
  clearHistory: string;
  emptyReportTitle: string;
  emptyReportSteps: string[];
  analyzingTitle: string;
  analyzingSubtitle: string;
  listenSummary: string;
  stopListening: string;
  sectionSymptoms: string;
  sectionRootCause: string;
  sectionImmediateActions: string;
  sectionOrganicRemedy: string;
  sectionChemicalTreatment: string;
  sectionPrevention: string;
  sectionExpertHelp: string;
  labelPreparation: string;
  labelApplication: string;
  labelIngredient: string;
  labelDosage: string;
  labelSchedule: string;
  labelSafety: string;
  followUpHeading: string;
  followUpPlaceholder: string;
  followUpSubmit: string;
  followUpLoading: string;
  weatherHeading: string;
  weatherTemp: string;
  weatherHumidity: string;
  weatherWind: string;
  weatherSprayTitle: string;
  advisorTitle: string;
  advisorSubtitle: string;
  soilLabel: string;
  seasonLabel: string;
  waterLabel: string;
  calculatorTitle: string;
  calculatorSubtitle: string;
  schemesTitle: string;
  schemesSubtitle: string;
  footerDisclaimer: string;
  footerTeam: string;
}

export const TRANSLATIONS: Record<Language, TranslationCopy> = {
  en: {
    brand: 'Smart Krishi Sahayak',
    navDoctor: 'Crop Doctor',
    navAdvisor: 'Crop Advisor',
    navCalculator: 'Cost Calculator',
    navSchemes: 'Schemes',
    ctaScan: 'Scan Crop Photo',
    heroEyebrow: 'Munger, Bihar · Multilingual Digital Farming Assistant',
    heroTitle: 'Upload a crop photo. Identify the problem and get a practical solution.',
    heroSubtitle:
      'Snap a picture of an affected leaf, stem, or fruit to receive clear diagnosis, low-cost organic remedies, and exact spray guidance in English, Hindi, or Bengali.',
    heroActionPrimary: 'Diagnose a Crop Photo',
    heroActionApi: 'View Diagnosis API',
    districtLabel: 'District',
    languageLabel: 'Language',
    doctorTitle: 'Crop Photo Doctor',
    doctorSubtitle:
      'Upload a close-up daylight photo of the plant part showing spots, yellowing, wilting, or pest damage.',
    uploadDropTitle: 'Drop crop photo here or choose from phone',
    uploadDropHint: 'Supports JPEG, PNG, WebP · Automatically compressed for low-bandwidth networks',
    btnChoosePhoto: 'Upload Photo',
    btnTakePhoto: 'Open Camera',
    cropHintLabel: 'Crop name (optional)',
    cropHintPlaceholder: 'e.g., Rice (Paddy), Wheat, Maize, Tomato',
    symptomsNoteLabel: 'What are you noticing? (optional)',
    symptomsNotePlaceholder: 'e.g., Leaves turning yellow at tips after rain, spots spreading fast',
    btnAnalyze: 'Identify Problem & Solution',
    btnAnalyzing: 'Analyzing crop photo...',
    samplesHeading: 'Test with field sample photos',
    recentScansHeading: 'Saved recent scans on this device',
    clearHistory: 'Clear history',
    emptyReportTitle: 'How to take a clear crop photo for accurate diagnosis',
    emptyReportSteps: [
      'Hold your phone 15–20 cm away from the affected leaf, stem, or fruit in natural daylight.',
      'Include both healthy green tissue and the diseased spots so the symptoms are easy to compare.',
      'Avoid harsh shadows or blurry motion; wipe dust or heavy water droplets if needed.',
    ],
    analyzingTitle: 'Examining leaf pattern, lesions, and nutrient signs',
    analyzingSubtitle: 'Preparing diagnosis, organic remedy, and recommended spray guidance...',
    listenSummary: 'Listen',
    stopListening: 'Stop audio',
    sectionSymptoms: 'Observed Symptoms',
    sectionRootCause: 'Likely Cause',
    sectionImmediateActions: 'Immediate Actions Today',
    sectionOrganicRemedy: 'Low-Cost / Organic Remedy',
    sectionChemicalTreatment: 'Recommended Chemical Treatment',
    sectionPrevention: 'Prevention for Next Crop Cycle',
    sectionExpertHelp: 'When to Consult Local KVK / Agri Officer',
    labelPreparation: 'Preparation',
    labelApplication: 'How to apply',
    labelIngredient: 'Active ingredient',
    labelDosage: 'Dosage per litre',
    labelSchedule: 'Spray schedule',
    labelSafety: 'Safety precaution',
    followUpHeading: 'Ask a follow-up question about this crop',
    followUpPlaceholder: 'e.g., Can I spray if light rain is expected tomorrow?',
    followUpSubmit: 'Ask Assistant',
    followUpLoading: 'Getting advice...',
    weatherHeading: 'Live Local Weather & Spray Advisory',
    weatherTemp: 'Temperature',
    weatherHumidity: 'Humidity',
    weatherWind: 'Wind',
    weatherSprayTitle: 'Field Spray Advisory',
    advisorTitle: 'Soil & Season Crop Advisor',
    advisorSubtitle:
      'Rule-based crop selection tailored for Bihar, Jharkhand, and West Bengal agricultural conditions.',
    soilLabel: 'Soil Type',
    seasonLabel: 'Cropping Season',
    waterLabel: 'Irrigation Access',
    calculatorTitle: 'Farming Cost & Return Estimator',
    calculatorSubtitle:
      'Estimate seed, fertilizer, irrigation, labor, and net return in Indian Rupees across Acre, Bigha, or Kattha.',
    schemesTitle: 'Government Farming Schemes Directory',
    schemesSubtitle:
      'Official central and Bihar state agricultural support programs with eligibility and direct portal links.',
    footerDisclaimer:
      'Advisory notice: Smart Krishi Sahayak supports informed farming decisions and does not replace certified agricultural experts or Krishi Vigyan Kendra field inspections.',
    footerTeam: 'Developed for rural farmers of Bihar, Jharkhand, and West Bengal · Seva First Innovation Challenge',
  },
  hi: {
    brand: 'Smart Krishi Sahayak',
    navDoctor: 'फसल डॉक्टर',
    navAdvisor: 'फसल सलाह',
    navCalculator: 'लागत गणना',
    navSchemes: 'सरकारी योजनाएं',
    ctaScan: 'फसल फोटो जांचें',
    heroEyebrow: 'मुंगेर, बिहार · बहुभाषी डिजिटल कृषि सहायक',
    heroTitle: 'फसल की फोटो अपलोड करें। समस्या पहचानें और तुरंत समाधान पाएं।',
    heroSubtitle:
      'प्रभावित पत्ती, तने या फल की फोटो लें और अपनी भाषा (हिन्दी, बांग्ला या अंग्रेजी) में बीमारी की पहचान, देसी उपाय और सही छिड़काव की जानकारी पाएं।',
    heroActionPrimary: 'फसल की फोटो जांचें',
    heroActionApi: 'API विवरण देखें',
    districtLabel: 'जिला',
    languageLabel: 'भाषा',
    doctorTitle: 'फसल फोटो डॉक्टर',
    doctorSubtitle:
      'दिन की रोशनी में धब्बे, पीलेपन, मुरझाने या कीट क्षति दिखाने वाले पौधे के हिस्से की स्पष्ट फोटो अपलोड करें।',
    uploadDropTitle: 'यहाँ फसल की फोटो डालें या फोन से चुनें',
    uploadDropHint: 'JPEG, PNG, WebP समर्थित · धीमे इंटरनेट के लिए फोटो स्वतः हल्की की जाती है',
    btnChoosePhoto: 'फोटो चुनें',
    btnTakePhoto: 'कैमरा खोलें',
    cropHintLabel: 'फसल का नाम (वैकल्पिक)',
    cropHintPlaceholder: 'जैसे: धान, गेहूँ, मक्का, टमाटर',
    symptomsNoteLabel: 'आप क्या लक्षण देख रहे हैं? (वैकल्पिक)',
    symptomsNotePlaceholder: 'जैसे: बारिश के बाद पत्तियों के किनारे पीले पड़ रहे हैं',
    btnAnalyze: 'समस्या और समाधान जानें',
    btnAnalyzing: 'फोटो की जांच हो रही है...',
    samplesHeading: 'नमूना खेत फोटो से तुरंत जांच करें',
    recentScansHeading: 'इस फोन में सहेजी गई पिछली जांच',
    clearHistory: 'इतिहास मिटाएं',
    emptyReportTitle: 'सटीक जांच के लिए फसल की साफ फोटो कैसे लें',
    emptyReportSteps: [
      'दिन के उजाले में फोन को प्रभावित पत्ती या तने से 15–20 सेमी दूर रखें।',
      'फोटो में स्वस्थ हरा हिस्सा और रोगग्रस्त धब्बे दोनों साफ दिखाई दें।',
      'हिलती हुई या धुंधली फोटो से बचें; जरूरत हो तो पत्ती की धूल हल्के से हटा दें।',
    ],
    analyzingTitle: 'पत्तियों के धब्बे, रंग और रोग संकेतों की जांच जारी है',
    analyzingSubtitle: 'बीमारी की पहचान, जैविक उपाय और छिड़काव की मात्रा तैयार की जा रही है...',
    listenSummary: 'सुनें',
    stopListening: 'रोकें',
    sectionSymptoms: 'दिखने वाले लक्षण',
    sectionRootCause: 'मुख्य कारण',
    sectionImmediateActions: 'आज तुरंत करने योग्य कदम',
    sectionOrganicRemedy: 'कम लागत / जैविक उपाय',
    sectionChemicalTreatment: 'अनुशंसित रासायनिक उपचार',
    sectionPrevention: 'अगली फसल के लिए बचाव',
    sectionExpertHelp: 'कृषि विज्ञान केंद्र (KVK) से कब संपर्क करें',
    labelPreparation: 'तैयारी विधि',
    labelApplication: 'उपयोग का तरीका',
    labelIngredient: 'दवा / सक्रिय तत्व',
    labelDosage: 'प्रति लीटर पानी मात्रा',
    labelSchedule: 'छिड़काव अंतराल',
    labelSafety: 'सुरक्षा सावधानी',
    followUpHeading: 'इस फसल के बारे में अगला सवाल पूछें',
    followUpPlaceholder: 'जैसे: अगर कल हल्की बारिश हो तो क्या आज छिड़काव करें?',
    followUpSubmit: 'सवाल पूछें',
    followUpLoading: 'उत्तर तैयार हो रहा है...',
    weatherHeading: 'ताजा स्थानीय मौसम और छिड़काव सलाह',
    weatherTemp: 'तापमान',
    weatherHumidity: 'नमी',
    weatherWind: 'हवा',
    weatherSprayTitle: 'खेत छिड़काव सलाह',
    advisorTitle: 'मिट्टी और मौसम आधारित फसल सलाहकार',
    advisorSubtitle: 'बिहार, झारखंड और पश्चिम बंगाल की परिस्थितियों के अनुसार उपयुक्त फसल चयन।',
    soilLabel: 'मिट्टी का प्रकार',
    seasonLabel: 'फसल मौसम',
    waterLabel: 'सिंचाई सुविधा',
    calculatorTitle: 'खेती लागत और लाभ गणक',
    calculatorSubtitle:
      'एकड़, बीघा या कट्ठा में बीज, खाद, सिंचाई, मजदूरी और संभावित शुद्ध लाभ (₹) का अनुमान लगाएं।',
    schemesTitle: 'सरकारी कृषि योजना निर्देशिका',
    schemesSubtitle: 'केंद्र और बिहार सरकार की आधिकारिक योजनाओं की पात्रता और सीधे पोर्टल लिंक।',
    footerDisclaimer:
      'सलाह सूचना: Smart Krishi Sahayak किसानों को जानकारी से सशक्त बनाने का माध्यम है; गंभीर स्थिति में नजदीकी कृषि विज्ञान केंद्र (KVK) या कृषि अधिकारी से परामर्श अवश्य लें।',
    footerTeam: 'बिहार, झारखंड और पश्चिम बंगाल के किसानों के लिए निर्मित · सेवा फर्स्ट इनोवेशन चैलेंज',
  },
  bn: {
    brand: 'Smart Krishi Sahayak',
    navDoctor: 'ফসল ডাক্তার',
    navAdvisor: 'ফসল পরামর্শ',
    navCalculator: 'খরচ হিসাব',
    navSchemes: 'সরকারি প্রকল্প',
    ctaScan: 'ফসলের ছবি দেখুন',
    heroEyebrow: 'মুঙ্গের, বিহার · বহুভাষিক ডিজিটাল কৃষি সহায়ক',
    heroTitle: 'ফসলের ছবি আপলোড করুন। সমস্যা চিনুন ও কার্যকর সমাধান পান।',
    heroSubtitle:
      'আক্রান্ত পাতা, কাণ্ড বা ফলের ছবি তুলে বাংলা, হিন্দি বা ইংরেজিতে রোগের কারণ, স্বল্প খরচের জৈব উপায় ও সঠিক স্প্রে মাত্রা জেনে নিন।',
    heroActionPrimary: 'ফসলের ছবি পরীক্ষা করুন',
    heroActionApi: 'API তথ্য দেখুন',
    districtLabel: 'জেলা',
    languageLabel: 'ভাষা',
    doctorTitle: 'ফসল ছবি ডাক্তার',
    doctorSubtitle:
      'দিনের আলোয় দাগ, হলুদ ভাব, নেতিয়ে পড়া বা পোকার ক্ষতি দেখা যাচ্ছে এমন অংশের স্পষ্ট ছবি দিন।',
    uploadDropTitle: 'এখানে ফসলের ছবি দিন বা ফোন থেকে বেছে নিন',
    uploadDropHint: 'JPEG, PNG, WebP সমর্থিত · ধীর ইন্টারনেটের জন্য ছবি স্বয়ংক্রিয়ভাবে হালকা করা হয়',
    btnChoosePhoto: 'ছবি বাছুন',
    btnTakePhoto: 'ক্যামেরা খুলুন',
    cropHintLabel: 'ফসলের নাম (ঐচ্ছিক)',
    cropHintPlaceholder: 'যেমন: ধান, গম, ভুট্টা, টমেটো',
    symptomsNoteLabel: 'কী লক্ষণ দেখছেন? (ঐচ্ছিক)',
    symptomsNotePlaceholder: 'যেমন: বৃষ্টির পর পাতার ডগা হলুদ হয়ে দাগ দ্রুত ছড়াচ্ছে',
    btnAnalyze: 'সমস্যা ও সমাধান দেখুন',
    btnAnalyzing: 'ছবি বিশ্লেষণ করা হচ্ছে...',
    samplesHeading: 'নমুনা মাঠের ছবি দিয়ে পরীক্ষা করুন',
    recentScansHeading: 'এই ডিভাইসে সংরক্ষিত সাম্প্রতিক পরীক্ষা',
    clearHistory: 'ইতিহাস মুছুন',
    emptyReportTitle: 'সঠিক রোগ নির্ণয়ের জন্য পরিষ্কার ছবি তোলার নিয়ম',
    emptyReportSteps: [
      'দিনের আলোয় আক্রান্ত পাতা বা কাণ্ড থেকে ফোন ১৫–২০ সেমি দূরে রাখুন।',
      'ছবিতে সুস্থ সবুজ অংশ ও আক্রান্ত দাগ উভয়ই স্পষ্ট থাকলে তুলনা করা সহজ হয়।',
      'ঝাপসা বা ছায়া পড়া ছবি এড়িয়ে চলুন; প্রয়োজনে ধুলো হালকা করে মুছে নিন।',
    ],
    analyzingTitle: 'পাতার দাগ, রং ও পুষ্টির লক্ষণ পরীক্ষা করা হচ্ছে',
    analyzingSubtitle: 'রোগ নির্ণয়, জৈব প্রতিকার ও সঠিক স্প্রে নির্দেশিকা তৈরি হচ্ছে...',
    listenSummary: 'শুনুন',
    stopListening: 'থামান',
    sectionSymptoms: 'দৃশ্যমান লক্ষণ',
    sectionRootCause: 'সম্ভাব্য কারণ',
    sectionImmediateActions: 'আজই করণীয় পদক্ষেপ',
    sectionOrganicRemedy: 'স্বল্প খরচের / জৈব প্রতিকার',
    sectionChemicalTreatment: 'প্রস্তাবিত রাসায়নিক চিকিৎসা',
    sectionPrevention: 'পরবর্তী মৌসুমে প্রতিরোধ',
    sectionExpertHelp: 'কখন কৃষি বিজ্ঞান কেন্দ্রের (KVK) পরামর্শ নেবেন',
    labelPreparation: 'প্রস্তুত প্রণালী',
    labelApplication: 'প্রয়োগ বিধি',
    labelIngredient: 'সক্রিয় উপাদান',
    labelDosage: 'প্রতি লিটার জলে মাত্রা',
    labelSchedule: 'স্প্রে সময়সূচি',
    labelSafety: 'নিরাপত্তা সতর্কতা',
    followUpHeading: 'এই ফসল সম্পর্কে আরও প্রশ্ন করুন',
    followUpPlaceholder: 'যেমন: আগামীকাল হালকা বৃষ্টির সম্ভাবনা থাকলে কি স্প্রে করব?',
    followUpSubmit: 'জিজ্ঞাসা করুন',
    followUpLoading: 'উত্তর তৈরি হচ্ছে...',
    weatherHeading: 'স্থানীয় আবহাওয়া ও স্প্রে পরামর্শ',
    weatherTemp: 'তাপমাত্রা',
    weatherHumidity: 'আর্দ্রতা',
    weatherWind: 'বাতাস',
    weatherSprayTitle: 'মাঠে স্প্রে পরামর্শ',
    advisorTitle: 'মাটি ও মৌসুম ভিত্তিক ফসল পরামর্শদাতা',
    advisorSubtitle: 'বিহার, ঝাড়খণ্ড ও পশ্চিমবঙ্গের মাটি ও আবহাওয়া উপযোগী ফসল নির্বাচন।',
    soilLabel: 'মাটির ধরন',
    seasonLabel: 'ফসল মৌসুম',
    waterLabel: 'সেচ সুবিধা',
    calculatorTitle: 'চাষের খরচ ও আয় হিসাব',
    calculatorSubtitle:
      'একর, বিঘা বা কাঠা অনুযায়ী বীজ, সার, সেচ, মজুরি ও সম্ভাব্য নিট আয় (₹) হিসাব করুন।',
    schemesTitle: 'সরকারি কৃষি প্রকল্প তালিকা',
    schemesSubtitle: 'কেন্দ্র ও বিহার সরকারের কৃষি সহায়তা প্রকল্পের যোগ্যতা ও সরাসরি পোর্টাল লিংক।',
    footerDisclaimer:
      'সতর্কীকরণ: Smart Krishi Sahayak চাষের সিদ্ধান্তে সহায়তা করে; গুরুতর ফসল সমস্যায় নিকটস্থ কৃষি বিজ্ঞান কেন্দ্র বা কৃষি বিশেষজ্ঞের পরামর্শ নিন।',
    footerTeam: 'বিহার, ঝাড়খণ্ড ও পশ্চিমবঙ্গের কৃষকদের জন্য নির্মিত · সেবা ফার্স্ট ইনোভেশন চ্যালেঞ্জ',
  },
};
