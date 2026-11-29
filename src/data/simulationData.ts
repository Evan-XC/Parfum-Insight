import {
  AudienceSegment,
  QuestionnaireQuestion,
  ResearchAnalyticsSummary,
  RespondentRecord,
  VideoReviewItem,
} from '@/src/types/research';

export const ASSET_IMAGES = {
  influencerPortrait: '/src/assets/images/influencer_setiawan_portrait_1795504120032.jpg',
  heroStudio: '/src/assets/images/hero_perfume_studio_1795504120398.jpg',
  thumbLavender: '/src/assets/images/review_thumb_lavender_1795504119885.jpg',
  thumbOud: '/src/assets/images/review_thumb_oud_1795504120826.jpg',
  thumbCitrus: '/src/assets/images/review_thumb_citrus_1795504120371.jpg',
};

export const INFLUENCER_PROFILE = {
  name: 'Setiawan Ade',
  channelName: 'Setiawan Ade Fragrance',
  handle: '@setiawanade.scent',
  focus: 'Review Parfum Lokal, Designer & Niche di YouTube Indonesia',
  location: 'Jakarta, Indonesia',
  activeSince: '2021',
  uploadCadence: '2–3 video per minggu',
  bio: 'Kreator konten YouTube yang berfokus pada edukasi komposisi aroma (top, middle, base notes), pengujian ketahanan parfum di iklim tropis, serta perbandingan performa parfum lokal dan internasional secara objektif.',
  metrics: {
    subscribers: 184500,
    totalViews: 14820000,
    avgLikes: 6420,
    avgComments: 485,
  },
};

export const SIMULATED_VIDEO_REVIEWS: VideoReviewItem[] = [
  {
    id: 'vid-01',
    title: 'Bedah Aroma Lavande Minimale: Apakah Tahan 8 Jam di Cuaca Panas?',
    perfumeName: 'Lavande Minimale EDP',
    brand: 'Maison Fleur',
    category: 'Floral & Lavender',
    duration: '14:22',
    publishedAt: '12 Oktober 2026',
    views: 94200,
    likes: 5840,
    comments: 412,
    thumbnail: ASSET_IMAGES.thumbLavender,
    topNotes: 'French Lavender, Bergamot',
    heartNotes: 'Iris, Violet Leaf, Clary Sage',
    baseNotes: 'White Musk, Ambroxan, Cedar',
    longevityHours: '7–8 Jam (Indoor) / 5 Jam (Outdoor)',
    keyTakeaway:
      'Setiawan menekankan keseimbangan aroma lavender yang tidak menyengat dan cocok untuk pemakaian kantor maupun acara sore hari.',
    audienceSentimentPct: 89,
  },
  {
    id: 'vid-02',
    title: 'Blind Test Parfum Amber & Oud Lokal vs Niche: Mana yang Paling Worth It?',
    perfumeName: "L'Ambre Fumé Extrait",
    brand: 'Atelier Fumée',
    category: 'Woody & Oud',
    duration: '18:05',
    publishedAt: '28 September 2026',
    views: 142800,
    likes: 8910,
    comments: 724,
    thumbnail: ASSET_IMAGES.thumbOud,
    topNotes: 'Saffron, Cardamom, Black Pepper',
    heartNotes: 'Smoky Amber, Labdanum, Incense',
    baseNotes: 'Agarwood (Oud), Sandalwood, Vanilla Bean',
    longevityHours: '10–12 Jam dengan proyeksi kuat',
    keyTakeaway:
      'Menunjukkan pengujian semprotan di kulit vs kertas blotter selama 6 jam penuh untuk membuktikan klaim ketahanan aroma.',
    audienceSentimentPct: 92,
  },
  {
    id: 'vid-03',
    title: 'Top 5 Parfum Citrus & White Floral Paling Segar untuk Aktivitas Harian',
    perfumeName: "Fleur d'Alabastre Bergamot",
    brand: 'Alabastre Studio',
    category: 'Citrus & Fresh',
    duration: '12:48',
    publishedAt: '15 September 2026',
    views: 118400,
    likes: 7120,
    comments: 538,
    thumbnail: ASSET_IMAGES.thumbCitrus,
    topNotes: 'Calabrian Bergamot, Neroli, Mandarin',
    heartNotes: 'Lily of the Valley, Jasmine Sambac',
    baseNotes: 'Vetiver, Clean Musk, Cashmeran',
    longevityHours: '5–6 Jam (Aman untuk re-apply)',
    keyTakeaway:
      'Memberikan panduan jelas untuk pemula yang menghindari parfum manis berlebih dan mencari kesegaran bersih pasca-mandi.',
    audienceSentimentPct: 87,
  },
  {
    id: 'vid-04',
    title: 'Honest Review: Parfum Lavender Unik yang Sering Ditanyakan di Komentar',
    perfumeName: 'Éclat Lavande',
    brand: 'Apothécary Botanica',
    category: 'Floral & Lavender',
    duration: '11:34',
    publishedAt: '02 September 2026',
    views: 76500,
    likes: 4390,
    comments: 319,
    thumbnail: ASSET_IMAGES.heroStudio,
    topNotes: 'Crushed Lavender, Petitgrain',
    heartNotes: 'Powdery Orris, Chamomile',
    baseNotes: 'Tonka Bean, Soft Suede',
    longevityHours: '6–7 Jam',
    keyTakeaway:
      'Menjelaskan secara jujur kekurangan pada atomizer botol serta memberikan alternatif ukuran decant sebelum membeli full bottle.',
    audienceSentimentPct: 85,
  },
];

export const INITIAL_SIMULATION_RESPONDENTS: RespondentRecord[] = [
  { id: 'sim-01', respondentLabel: 'Responden #01', ageGroup: '18–24 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 4.5, attractiveness: 4.0, likeability: 4.5, transactional: 4.5, referential: 4.0, preferential: 4.5, explorative: 4.5, submittedAt: '2026-10-01T09:15:00Z' },
  { id: 'sim-02', respondentLabel: 'Responden #02', ageGroup: '25–34 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 5.0, trustworthiness: 4.5, attractiveness: 4.5, likeability: 4.5, transactional: 4.5, referential: 4.5, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-01T11:30:00Z' },
  { id: 'sim-03', respondentLabel: 'Responden #03', ageGroup: '18–24 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'penonton-baru', expertise: 4.0, trustworthiness: 4.0, attractiveness: 3.5, likeability: 4.0, transactional: 3.5, referential: 4.0, preferential: 3.5, explorative: 4.0, submittedAt: '2026-10-02T14:20:00Z' },
  { id: 'sim-04', respondentLabel: 'Responden #04', ageGroup: '25–34 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 5.0, attractiveness: 4.0, likeability: 4.5, transactional: 4.5, referential: 4.5, preferential: 4.0, explorative: 5.0, submittedAt: '2026-10-02T16:45:00Z' },
  { id: 'sim-05', respondentLabel: 'Responden #05', ageGroup: '18–24 Tahun', watchFrequency: 'Sesekali', segment: 'penonton-baru', expertise: 3.5, trustworthiness: 3.5, attractiveness: 3.5, likeability: 3.0, transactional: 3.0, referential: 3.0, preferential: 3.5, explorative: 3.5, submittedAt: '2026-10-03T10:10:00Z' },
  { id: 'sim-06', respondentLabel: 'Responden #06', ageGroup: '25–34 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 4.5, attractiveness: 4.0, likeability: 4.0, transactional: 4.0, referential: 4.5, preferential: 4.0, explorative: 4.5, submittedAt: '2026-10-03T19:00:00Z' },
  { id: 'sim-07', respondentLabel: 'Responden #07', ageGroup: '35–44 Tahun', watchFrequency: 'Sesekali', segment: 'penonton-baru', expertise: 4.0, trustworthiness: 4.0, attractiveness: 3.5, likeability: 3.5, transactional: 3.5, referential: 3.5, preferential: 3.5, explorative: 4.0, submittedAt: '2026-10-04T08:40:00Z' },
  { id: 'sim-08', respondentLabel: 'Responden #08', ageGroup: '18–24 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 5.0, trustworthiness: 4.5, attractiveness: 4.5, likeability: 5.0, transactional: 4.5, referential: 5.0, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-04T15:15:00Z' },
  { id: 'sim-09', respondentLabel: 'Responden #09', ageGroup: '25–34 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'pembeli-aktif', expertise: 4.0, trustworthiness: 4.5, attractiveness: 4.0, likeability: 4.0, transactional: 4.0, referential: 4.0, preferential: 4.0, explorative: 4.5, submittedAt: '2026-10-05T12:00:00Z' },
  { id: 'sim-10', respondentLabel: 'Responden #10', ageGroup: '18–24 Tahun', watchFrequency: 'Sesekali', segment: 'penonton-baru', expertise: 3.5, trustworthiness: 3.0, attractiveness: 3.5, likeability: 3.5, transactional: 2.5, referential: 3.0, preferential: 3.0, explorative: 3.5, submittedAt: '2026-10-05T20:10:00Z' },
  { id: 'sim-11', respondentLabel: 'Responden #11', ageGroup: '25–34 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 5.0, attractiveness: 4.5, likeability: 4.5, transactional: 4.5, referential: 4.5, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-06T09:50:00Z' },
  { id: 'sim-12', respondentLabel: 'Responden #12', ageGroup: '18–24 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'penonton-baru', expertise: 4.0, trustworthiness: 4.0, attractiveness: 4.0, likeability: 4.0, transactional: 3.5, referential: 3.5, preferential: 4.0, explorative: 4.5, submittedAt: '2026-10-06T17:30:00Z' },
  { id: 'sim-13', respondentLabel: 'Responden #13', ageGroup: '25–34 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 5.0, trustworthiness: 5.0, attractiveness: 4.0, likeability: 4.5, transactional: 5.0, referential: 4.5, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-07T11:05:00Z' },
  { id: 'sim-14', respondentLabel: 'Responden #14', ageGroup: '35–44 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 4.0, attractiveness: 3.5, likeability: 4.0, transactional: 4.0, referential: 4.0, preferential: 3.5, explorative: 4.5, submittedAt: '2026-10-07T14:55:00Z' },
  { id: 'sim-15', respondentLabel: 'Responden #15', ageGroup: '18–24 Tahun', watchFrequency: 'Sesekali', segment: 'penonton-baru', expertise: 3.0, trustworthiness: 3.5, attractiveness: 3.0, likeability: 3.5, transactional: 3.0, referential: 3.0, preferential: 2.5, explorative: 3.5, submittedAt: '2026-10-08T10:40:00Z' },
  { id: 'sim-16', respondentLabel: 'Responden #16', ageGroup: '25–34 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 4.5, attractiveness: 4.5, likeability: 5.0, transactional: 4.5, referential: 4.5, preferential: 4.5, explorative: 4.5, submittedAt: '2026-10-08T18:20:00Z' },
  { id: 'sim-17', respondentLabel: 'Responden #17', ageGroup: '18–24 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 4.5, attractiveness: 4.0, likeability: 4.0, transactional: 4.0, referential: 4.5, preferential: 4.0, explorative: 4.5, submittedAt: '2026-10-09T09:15:00Z' },
  { id: 'sim-18', respondentLabel: 'Responden #18', ageGroup: '25–34 Tahun', watchFrequency: 'Sesekali', segment: 'penonton-baru', expertise: 4.0, trustworthiness: 3.5, attractiveness: 4.0, likeability: 3.5, transactional: 3.5, referential: 3.5, preferential: 3.0, explorative: 4.0, submittedAt: '2026-10-09T13:10:00Z' },
  { id: 'sim-19', respondentLabel: 'Responden #19', ageGroup: '18–24 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 5.0, trustworthiness: 4.5, attractiveness: 4.5, likeability: 4.5, transactional: 4.5, referential: 5.0, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-10T16:00:00Z' },
  { id: 'sim-20', respondentLabel: 'Responden #20', ageGroup: '25–34 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 4.5, attractiveness: 4.0, likeability: 4.5, transactional: 4.0, referential: 4.0, preferential: 4.5, explorative: 4.5, submittedAt: '2026-10-10T21:05:00Z' },
  { id: 'sim-21', respondentLabel: 'Responden #21', ageGroup: '35–44 Tahun', watchFrequency: 'Sesekali', segment: 'penonton-baru', expertise: 3.5, trustworthiness: 4.0, attractiveness: 3.5, likeability: 3.5, transactional: 3.0, referential: 3.5, preferential: 3.5, explorative: 4.0, submittedAt: '2026-10-11T08:30:00Z' },
  { id: 'sim-22', respondentLabel: 'Responden #22', ageGroup: '18–24 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 4.5, trustworthiness: 5.0, attractiveness: 4.0, likeability: 4.5, transactional: 4.5, referential: 4.5, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-11T15:45:00Z' },
  { id: 'sim-23', respondentLabel: 'Responden #23', ageGroup: '25–34 Tahun', watchFrequency: '2–3 Kali Sebulan', segment: 'penonton-baru', expertise: 4.0, trustworthiness: 4.0, attractiveness: 4.0, likeability: 4.0, transactional: 3.5, referential: 4.0, preferential: 3.5, explorative: 4.0, submittedAt: '2026-10-12T10:25:00Z' },
  { id: 'sim-24', respondentLabel: 'Responden #24', ageGroup: '18–24 Tahun', watchFrequency: 'Setiap Minggu', segment: 'pembeli-aktif', expertise: 5.0, trustworthiness: 5.0, attractiveness: 4.5, likeability: 5.0, transactional: 5.0, referential: 5.0, preferential: 4.5, explorative: 5.0, submittedAt: '2026-10-12T19:40:00Z' },
];

export const QUESTIONNAIRE_ITEMS: QuestionnaireQuestion[] = [
  {
    id: 'q-exp-1',
    dimension: 'expertise',
    dimensionLabel: 'Expertise (Keahlian)',
    group: 'kredibilitas',
    prompt: 'Setiawan Ade memahami komposisi aroma (top, middle, base notes) parfum dengan sangat baik.',
  },
  {
    id: 'q-exp-2',
    dimension: 'expertise',
    dimensionLabel: 'Expertise (Keahlian)',
    group: 'kredibilitas',
    prompt: 'Penjelasan mengenai ketahanan (longevity) dan proyeksi aroma oleh Setiawan Ade terasa akurat dan informatif.',
  },
  {
    id: 'q-tru-1',
    dimension: 'trustworthiness',
    dimensionLabel: 'Trustworthiness (Kepercayaan)',
    group: 'kredibilitas',
    prompt: 'Setiawan Ade menyampaikan kelebihan maupun kekurangan parfum secara jujur dan objektif.',
  },
  {
    id: 'q-tru-2',
    dimension: 'trustworthiness',
    dimensionLabel: 'Trustworthiness (Kepercayaan)',
    group: 'kredibilitas',
    prompt: 'Saya merasa ulasan parfum Setiawan Ade dapat dipercaya meskipun terdapat konten kerja sama merek.',
  },
  {
    id: 'q-att-1',
    dimension: 'attractiveness',
    dimensionLabel: 'Attractiveness (Daya Tarik)',
    group: 'kredibilitas',
    prompt: 'Penampilan, pembawaan visual, dan kualitas produksi video Setiawan Ade menarik untuk ditonton.',
  },
  {
    id: 'q-att-2',
    dimension: 'attractiveness',
    dimensionLabel: 'Attractiveness (Daya Tarik)',
    group: 'kredibilitas',
    prompt: 'Gaya penyampaian Setiawan Ade yang tenang dan rapi memperkuat citra elegan dari parfum yang diulas.',
  },
  {
    id: 'q-lik-1',
    dimension: 'likeability',
    dimensionLabel: 'Likeability (Keterikatan)',
    group: 'kredibilitas',
    prompt: 'Saya merasa dekat dan nyaman dengan gaya komunikasi Setiawan Ade yang ramah kepada penonton.',
  },
  {
    id: 'q-lik-2',
    dimension: 'likeability',
    dimensionLabel: 'Likeability (Keterikatan)',
    group: 'kredibilitas',
    prompt: 'Saya menyukai cara Setiawan Ade berinteraksi dengan audiens melalui kolom komentar YouTube.',
  },
  {
    id: 'q-tra-1',
    dimension: 'transactional',
    dimensionLabel: 'Minat Transaksional',
    group: 'minat-beli',
    prompt: 'Setelah menonton ulasan Setiawan Ade, saya terdorong untuk segera membeli parfum yang direkomendasikan.',
  },
  {
    id: 'q-ref-1',
    dimension: 'referential',
    dimensionLabel: 'Minat Referensial',
    group: 'minat-beli',
    prompt: 'Saya bersedia merekomendasikan parfum hasil ulasan Setiawan Ade kepada teman atau keluarga.',
  },
  {
    id: 'q-pre-1',
    dimension: 'preferential',
    dimensionLabel: 'Minat Preferensial',
    group: 'minat-beli',
    prompt: 'Parfum yang mendapat penilaian positif dari Setiawan Ade menjadi pilihan utama saya saat berbelanja.',
  },
  {
    id: 'q-eksp-1',
    dimension: 'explorative',
    dimensionLabel: 'Minat Eksploratif',
    group: 'minat-beli',
    prompt: 'Ulasan Setiawan Ade membuat saya aktif mencari informasi tambahan, ulasan lain, atau ukuran decant parfum tersebut.',
  },
];

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((acc, v) => acc + v, 0) / nums.length;
}

export function getCredibilityScore(r: RespondentRecord): number {
  return (r.expertise + r.trustworthiness + r.attractiveness + r.likeability) / 4;
}

export function getPurchaseScore(r: RespondentRecord): number {
  return (r.transactional + r.referential + r.preferential + r.explorative) / 4;
}

export function pearsonCorrelation(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n < 2) return 0;
  const meanX = avg(xs);
  const meanY = avg(ys);
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  const denom = Math.sqrt(denX * denY);
  return denom === 0 ? 0 : num / denom;
}

function linearRegression(xs: number[], ys: number[]): { slope: number; intercept: number } {
  const n = xs.length;
  if (n < 2) return { slope: 0, intercept: avg(ys) };
  const meanX = avg(xs);
  const meanY = avg(ys);
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    num += dx * (ys[i] - meanY);
    den += dx * dx;
  }
  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;
  return { slope, intercept };
}

export function filterRespondentsBySegment(
  respondents: RespondentRecord[],
  segment: AudienceSegment
): RespondentRecord[] {
  if (segment === 'semua') return respondents;
  return respondents.filter((r) => r.segment === segment);
}

export function computeResearchAnalytics(respondents: RespondentRecord[]): ResearchAnalyticsSummary {
  const credibilityScores = respondents.map(getCredibilityScore);
  const purchaseScores = respondents.map(getPurchaseScore);

  const credibilityMean = avg(credibilityScores);
  const purchaseIntentionMean = avg(purchaseScores);

  const expMean = avg(respondents.map((r) => r.expertise));
  const truMean = avg(respondents.map((r) => r.trustworthiness));
  const attMean = avg(respondents.map((r) => r.attractiveness));
  const likMean = avg(respondents.map((r) => r.likeability));

  const traMean = avg(respondents.map((r) => r.transactional));
  const refMean = avg(respondents.map((r) => r.referential));
  const preMean = avg(respondents.map((r) => r.preferential));
  const ekspMean = avg(respondents.map((r) => r.explorative));

  const expCorr = pearsonCorrelation(
    respondents.map((r) => r.expertise),
    purchaseScores
  );
  const truCorr = pearsonCorrelation(
    respondents.map((r) => r.trustworthiness),
    purchaseScores
  );
  const attCorr = pearsonCorrelation(
    respondents.map((r) => r.attractiveness),
    purchaseScores
  );
  const likCorr = pearsonCorrelation(
    respondents.map((r) => r.likeability),
    purchaseScores
  );

  const indicators = [
    {
      key: 'expertise' as const,
      title: 'Keahlian',
      englishTitle: 'Expertise',
      mean: expMean,
      percentage: (expMean / 5) * 100,
      correlationWithPurchase: expCorr,
      description:
        'Kemampuan Setiawan Ade menguraikan piramida aroma, karakter bahan parfum, serta ketahanan wangi secara teknikal dan mudah dipahami.',
    },
    {
      key: 'trustworthiness' as const,
      title: 'Kepercayaan',
      englishTitle: 'Trustworthiness',
      mean: truMean,
      percentage: (truMean / 5) * 100,
      correlationWithPurchase: truCorr,
      description:
        'Tingkat keyakinan audiens terhadap kejujuran ulasan, penyampaian kekurangan produk, dan independensi opini di YouTube.',
    },
    {
      key: 'attractiveness' as const,
      title: 'Daya Tarik',
      englishTitle: 'Attractiveness',
      mean: attMean,
      percentage: (attMean / 5) * 100,
      correlationWithPurchase: attCorr,
      description:
        'Daya tarik visual penyajian video, pencahayaan studio, kerapian pembawaan, serta kesesuaian persona dengan produk wewangian.',
    },
    {
      key: 'likeability' as const,
      title: 'Keterikatan',
      englishTitle: 'Likeability',
      mean: likMean,
      percentage: (likMean / 5) * 100,
      correlationWithPurchase: likCorr,
      description:
        'Kedekatan emosional dan keakraban audiens melalui gaya tutur santai, humor ringan, dan respons aktif di kolom komentar.',
    },
  ];

  const purchaseDimensions = [
    {
      key: 'transactional' as const,
      title: 'Minat Transaksional',
      mean: traMean,
      percentage: (traMean / 5) * 100,
      description:
        'Kecenderungan audiens untuk melakukan pembelian langsung parfum yang direkomendasikan Setiawan Ade.',
    },
    {
      key: 'referential' as const,
      title: 'Minat Referensial',
      mean: refMean,
      percentage: (refMean / 5) * 100,
      description:
        'Kesediaan audiens merekomendasikan parfum hasil review Setiawan Ade kepada lingkaran terdekat.',
    },
    {
      key: 'preferential' as const,
      title: 'Minat Preferensial',
      mean: preMean,
      percentage: (preMean / 5) * 100,
      description:
        'Kecenderungan menjadikan parfum pilihan Setiawan Ade sebagai preferensi utama dibanding merek lain.',
    },
    {
      key: 'explorative' as const,
      title: 'Minat Eksploratif',
      mean: ekspMean,
      percentage: (ekspMean / 5) * 100,
      description:
        'Dorongan mencari informasi lanjutan, membaca ulasan tambahan, atau mencoba decant sebelum membeli botol penuh.',
    },
  ];

  const r = pearsonCorrelation(credibilityScores, purchaseScores);
  const { slope, intercept } = linearRegression(credibilityScores, purchaseScores);

  const sortedByCorr = [...indicators].sort(
    (a, b) => b.correlationWithPurchase - a.correlationWithPurchase
  );
  const top = sortedByCorr[0];

  return {
    totalRespondents: respondents.length,
    userSubmissionsCount: respondents.filter((item) => item.isUserSubmission).length,
    credibilityMean,
    credibilityPct: (credibilityMean / 5) * 100,
    purchaseIntentionMean,
    purchaseIntentionPct: (purchaseIntentionMean / 5) * 100,
    indicators,
    purchaseDimensions,
    pearsonR: r,
    rSquared: r * r,
    regressionSlope: slope,
    regressionIntercept: intercept,
    topInfluentialIndicator: {
      title: top.title,
      englishTitle: top.englishTitle,
      correlation: top.correlationWithPurchase,
      mean: top.mean,
    },
  };
}
