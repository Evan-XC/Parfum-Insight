export type PageKey =
  | 'beranda'
  | 'profil'
  | 'kredibilitas'
  | 'minat-beli'
  | 'kuesioner'
  | 'hasil'
  | 'pengaturan';

export type AudienceSegment = 'semua' | 'pembeli-aktif' | 'penonton-baru';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'Peneliti' | 'Responden' | 'Mahasiswa Riset';
  createdAt: string;
}

export interface VideoReviewItem {
  id: string;
  title: string;
  perfumeName: string;
  brand: string;
  category: 'Floral & Lavender' | 'Woody & Oud' | 'Citrus & Fresh';
  duration: string;
  publishedAt: string;
  views: number;
  likes: number;
  comments: number;
  thumbnail: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevityHours: string;
  keyTakeaway: string;
  audienceSentimentPct: number;
}

export interface RespondentRecord {
  id: string;
  respondentLabel: string;
  ageGroup: '18–24 Tahun' | '25–34 Tahun' | '35–44 Tahun';
  watchFrequency: 'Setiap Minggu' | '2–3 Kali Sebulan' | 'Sesekali';
  segment: 'pembeli-aktif' | 'penonton-baru';
  expertise: number; // 1 - 5
  trustworthiness: number; // 1 - 5
  attractiveness: number; // 1 - 5
  likeability: number; // 1 - 5
  transactional: number; // 1 - 5
  referential: number; // 1 - 5
  preferential: number; // 1 - 5
  explorative: number; // 1 - 5
  submittedAt: string;
  isUserSubmission?: boolean;
}

export interface QuestionnaireQuestion {
  id: string;
  dimension:
    | 'expertise'
    | 'trustworthiness'
    | 'attractiveness'
    | 'likeability'
    | 'transactional'
    | 'referential'
    | 'preferential'
    | 'explorative';
  dimensionLabel: string;
  group: 'kredibilitas' | 'minat-beli';
  prompt: string;
}

export interface ResearchAnalyticsSummary {
  totalRespondents: number;
  userSubmissionsCount: number;
  credibilityMean: number;
  credibilityPct: number;
  purchaseIntentionMean: number;
  purchaseIntentionPct: number;
  indicators: {
    key: 'expertise' | 'trustworthiness' | 'attractiveness' | 'likeability';
    title: string;
    englishTitle: string;
    mean: number;
    percentage: number;
    correlationWithPurchase: number;
    description: string;
  }[];
  purchaseDimensions: {
    key: 'transactional' | 'referential' | 'preferential' | 'explorative';
    title: string;
    mean: number;
    percentage: number;
    description: string;
  }[];
  pearsonR: number;
  rSquared: number;
  regressionSlope: number;
  regressionIntercept: number;
  topInfluentialIndicator: {
    title: string;
    englishTitle: string;
    correlation: number;
    mean: number;
  };
}
