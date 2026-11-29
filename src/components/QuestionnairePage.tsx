import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { SimulationNotice } from '@/src/components/SimulationNotice';
import { QUESTIONNAIRE_ITEMS } from '@/src/data/simulationData';
import { PageKey, RespondentRecord, UserAccount } from '@/src/types/research';

interface QuestionnairePageProps {
  user: UserAccount;
  onSubmitResponse: (record: RespondentRecord) => void;
  onNavigate: (page: PageKey) => void;
}

const LIKERT_LABELS = [
  { value: 1, short: '1', label: 'Sangat Tidak Setuju' },
  { value: 2, short: '2', label: 'Tidak Setuju' },
  { value: 3, short: '3', label: 'Netral' },
  { value: 4, short: '4', label: 'Setuju' },
  { value: 5, short: '5', label: 'Sangat Setuju' },
];

export const QuestionnairePage: React.FC<QuestionnairePageProps> = ({
  user,
  onSubmitResponse,
  onNavigate,
}) => {
  const [respondentName, setRespondentName] = useState(user.name);
  const [ageGroup, setAgeGroup] = useState<RespondentRecord['ageGroup']>('18–24 Tahun');
  const [watchFrequency, setWatchFrequency] =
    useState<RespondentRecord['watchFrequency']>('2–3 Kali Sebulan');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<RespondentRecord | null>(null);

  const answeredCount = Object.keys(answers).length;
  const totalCount = QUESTIONNAIRE_ITEMS.length;
  const completionPct = Math.round((answeredCount / totalCount) * 100);

  const handleSelect = (questionId: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleFillSample = () => {
    const sample: Record<string, number> = {};
    QUESTIONNAIRE_ITEMS.forEach((item, index) => {
      // Realistic varied 4-5 ratings
      sample[item.id] = index % 3 === 0 ? 5 : 4;
    });
    setAnswers(sample);
    setErrorMsg(null);
  };

  const handleResetForm = () => {
    setAnswers({});
    setSubmittedRecord(null);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answeredCount < totalCount) {
      const missing = totalCount - answeredCount;
      setErrorMsg(
        `Masih ada ${missing} pernyataan yang belum diisi. Mohon lengkapi seluruh skala Likert 1–5 sebelum mengirim.`
      );
      return;
    }

    const avgDim = (dim: string) => {
      const items = QUESTIONNAIRE_ITEMS.filter((q) => q.dimension === dim);
      const sum = items.reduce((acc, q) => acc + (answers[q.id] || 3), 0);
      return Number((sum / items.length).toFixed(2));
    };

    const newRecord: RespondentRecord = {
      id: `usr-sub-${Date.now()}`,
      respondentLabel: respondentName.trim() || 'Responden Baru',
      ageGroup,
      watchFrequency,
      segment: watchFrequency === 'Setiap Minggu' ? 'pembeli-aktif' : 'penonton-baru',
      expertise: avgDim('expertise'),
      trustworthiness: avgDim('trustworthiness'),
      attractiveness: avgDim('attractiveness'),
      likeability: avgDim('likeability'),
      transactional: avgDim('transactional'),
      referential: avgDim('referential'),
      preferential: avgDim('preferential'),
      explorative: avgDim('explorative'),
      submittedAt: new Date().toISOString(),
      isUserSubmission: true,
    };

    onSubmitResponse(newRecord);
    setSubmittedRecord(newRecord);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedRecord) {
    const credAvg = (
      (submittedRecord.expertise +
        submittedRecord.trustworthiness +
        submittedRecord.attractiveness +
        submittedRecord.likeability) /
      4
    ).toFixed(2);
    const purAvg = (
      (submittedRecord.transactional +
        submittedRecord.referential +
        submittedRecord.preferential +
        submittedRecord.explorative) /
      4
    ).toFixed(2);

    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#EFE8FC] text-[#5E44A8] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#6D4FC2]">Jawaban Kuesioner Tersimpan</p>
            <h1 className="text-2xl font-bold text-[#121116] mt-1">
              Terima Kasih, {submittedRecord.respondentLabel}
            </h1>
            <p className="text-sm text-[#5E5870] mt-2 leading-relaxed">
              Respons skala Likert Anda telah ditambahkan ke dataset simulasi dan langsung memperbarui grafik analisis pada halaman Hasil Penelitian.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#F1ECFA] text-left">
            <div className="p-4 rounded-xl bg-[#FAF8FE]">
              <span className="text-xs text-[#6B6480]">Skor Kredibilitas Anda</span>
              <p className="text-2xl font-bold text-[#121116] font-mono-num mt-1">
                {credAvg} <span className="text-xs font-normal text-[#6B6480]">/ 5.00</span>
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8FE]">
              <span className="text-xs text-[#6B6480]">Skor Minat Beli Anda</span>
              <p className="text-2xl font-bold text-[#121116] font-mono-num mt-1">
                {purAvg} <span className="text-xs font-normal text-[#6B6480]">/ 5.00</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('hasil')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#121116] hover:bg-[#26242E] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
            >
              <span>Lihat Hasil Penelitian</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DDD2F7] bg-white hover:bg-[#F7F4FC] text-[#121116] font-medium text-sm px-5 py-3 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Isi Kuesioner Lagi</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const credibilityQuestions = QUESTIONNAIRE_ITEMS.filter((q) => q.group === 'kredibilitas');
  const purchaseQuestions = QUESTIONNAIRE_ITEMS.filter((q) => q.group === 'minat-beli');

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D4FC2] mb-1">Instrumen Survei Interaktif</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#121116] tracking-tight">
            Kuesioner Penelitian Responden
          </h1>
          <p className="text-sm text-[#5E5870] mt-1">
            Berikan penilaian Anda terhadap kredibilitas Setiawan Ade dan minat beli parfum menggunakan skala Likert 1–5.
          </p>
        </div>

        <button
          type="button"
          onClick={handleFillSample}
          className="self-start sm:self-auto rounded-xl border border-[#DDD2F7] bg-[#F7F4FC] hover:bg-[#EDE6FA] text-[#352663] text-xs font-semibold px-4 py-2 transition-colors cursor-pointer whitespace-nowrap"
        >
          Isi Otomatis Contoh
        </button>
      </div>

      <SimulationNotice compact />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl border border-[#ECE6F8] p-5">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold text-[#121116]">
            Kelengkapan Pengisian ({answeredCount} dari {totalCount} pernyataan)
          </span>
          <span className="font-mono-num font-bold text-[#6D4FC2]">{completionPct}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#7C5CBF] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8" noValidate>
        {/* Respondent Identity */}
        <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 space-y-4">
          <h2 className="text-base font-bold text-[#121116]">01. Profil Singkat Responden</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="resp-name" className="block text-xs font-semibold text-[#2E293D] mb-1.5">
                Nama / Inisial Responden
              </label>
              <input
                id="resp-name"
                type="text"
                value={respondentName}
                onChange={(e) => setRespondentName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-3.5 py-2.5 text-sm text-[#121116] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40"
              />
            </div>

            <div>
              <label htmlFor="resp-age" className="block text-xs font-semibold text-[#2E293D] mb-1.5">
                Kelompok Usia
              </label>
              <select
                id="resp-age"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as RespondentRecord['ageGroup'])}
                className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-3.5 py-2.5 text-sm text-[#121116] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40"
              >
                <option value="18–24 Tahun">18–24 Tahun</option>
                <option value="25–34 Tahun">25–34 Tahun</option>
                <option value="35–44 Tahun">35–44 Tahun</option>
              </select>
            </div>

            <div>
              <label htmlFor="resp-freq" className="block text-xs font-semibold text-[#2E293D] mb-1.5">
                Frekuensi Menonton Setiawan Ade
              </label>
              <select
                id="resp-freq"
                value={watchFrequency}
                onChange={(e) =>
                  setWatchFrequency(e.target.value as RespondentRecord['watchFrequency'])
                }
                className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-3.5 py-2.5 text-sm text-[#121116] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40"
              >
                <option value="Setiap Minggu">Setiap Minggu</option>
                <option value="2–3 Kali Sebulan">2–3 Kali Sebulan</option>
                <option value="Sesekali">Sesekali</option>
              </select>
            </div>
          </div>
        </section>

        {/* Part 2: Credibility Questions */}
        <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 space-y-6">
          <div className="pb-4 border-b border-[#F1ECFA]">
            <h2 className="text-base font-bold text-[#121116]">
              02. Penilaian Kredibilitas Influencer Setiawan Ade
            </h2>
            <p className="text-xs text-[#6B6480] mt-1">
              1 = Sangat Tidak Setuju · 2 = Tidak Setuju · 3 = Netral · 4 = Setuju · 5 = Sangat Setuju
            </p>
          </div>

          <div className="divide-y divide-[#F3EEFA]">
            {credibilityQuestions.map((q, idx) => (
              <div key={q.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                <div>
                  <span className="text-[11px] font-semibold text-[#6D4FC2]">
                    {q.dimensionLabel}
                  </span>
                  <p className="text-sm font-medium text-[#121116] mt-0.5 leading-relaxed">
                    {idx + 1}. {q.prompt}
                  </p>
                </div>

                <div
                  role="radiogroup"
                  aria-label={q.prompt}
                  className="grid grid-cols-5 gap-2 sm:gap-3"
                >
                  {LIKERT_LABELS.map((opt) => {
                    const selected = answers[q.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleSelect(q.id, opt.value)}
                        className={`min-h-[44px] rounded-xl border px-2 py-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                          selected
                            ? 'bg-[#121116] border-[#121116] text-white shadow-sm'
                            : 'bg-[#FCFBFF] border-[#E6DDF7] text-[#3F3952] hover:border-[#8B6FD9] hover:bg-[#F5F2FB]'
                        }`}
                      >
                        <span className="text-sm font-bold font-mono-num">{opt.short}</span>
                        <span
                          className={`hidden sm:block text-[10px] mt-0.5 leading-tight ${
                            selected ? 'text-[#E9DFFE]' : 'text-[#78708C]'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Part 3: Purchase Intention Questions */}
        <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 space-y-6">
          <div className="pb-4 border-b border-[#F1ECFA]">
            <h2 className="text-base font-bold text-[#121116]">
              03. Penilaian Minat Beli Parfum di YouTube
            </h2>
            <p className="text-xs text-[#6B6480] mt-1">
              1 = Sangat Tidak Setuju · 2 = Tidak Setuju · 3 = Netral · 4 = Setuju · 5 = Sangat Setuju
            </p>
          </div>

          <div className="divide-y divide-[#F3EEFA]">
            {purchaseQuestions.map((q, idx) => (
              <div key={q.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                <div>
                  <span className="text-[11px] font-semibold text-[#6D4FC2]">
                    {q.dimensionLabel}
                  </span>
                  <p className="text-sm font-medium text-[#121116] mt-0.5 leading-relaxed">
                    {credibilityQuestions.length + idx + 1}. {q.prompt}
                  </p>
                </div>

                <div
                  role="radiogroup"
                  aria-label={q.prompt}
                  className="grid grid-cols-5 gap-2 sm:gap-3"
                >
                  {LIKERT_LABELS.map((opt) => {
                    const selected = answers[q.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleSelect(q.id, opt.value)}
                        className={`min-h-[44px] rounded-xl border px-2 py-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                          selected
                            ? 'bg-[#121116] border-[#121116] text-white shadow-sm'
                            : 'bg-[#FCFBFF] border-[#E6DDF7] text-[#3F3952] hover:border-[#8B6FD9] hover:bg-[#F5F2FB]'
                        }`}
                      >
                        <span className="text-sm font-bold font-mono-num">{opt.short}</span>
                        <span
                          className={`hidden sm:block text-[10px] mt-0.5 leading-tight ${
                            selected ? 'text-[#E9DFFE]' : 'text-[#78708C]'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800 font-medium"
          >
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-[#6B6480]">
            Data jawaban akan langsung terintegrasi ke grafik pada halaman Hasil Penelitian.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#121116] hover:bg-[#26242E] text-white font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
          >
            <span>Kirim Jawaban</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};
