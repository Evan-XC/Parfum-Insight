import React, { useState } from 'react';
import { Download, RotateCcw, TrendingUp, Award, Users } from 'lucide-react';
import { SimulationNotice } from '@/src/components/SimulationNotice';
import {
  computeResearchAnalytics,
  getCredibilityScore,
  getPurchaseScore,
} from '@/src/data/simulationData';
import { PageKey, RespondentRecord } from '@/src/types/research';

interface ResearchResultsPageProps {
  respondents: RespondentRecord[];
  onResetSimulation: () => void;
  onNavigate: (page: PageKey) => void;
}

export const ResearchResultsPage: React.FC<ResearchResultsPageProps> = ({
  respondents,
  onResetSimulation,
  onNavigate,
}) => {
  const analytics = computeResearchAnalytics(respondents);
  const [hoveredRespondent, setHoveredRespondent] = useState<RespondentRecord | null>(null);

  // Scatter plot SVG coordinates (domain: 2.5 to 5.0 for both X and Y)
  const plotW = 540;
  const plotH = 300;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 42;
  const minVal = 2.5;
  const maxVal = 5.0;

  const toX = (val: number) =>
    padL + ((Math.max(minVal, Math.min(maxVal, val)) - minVal) / (maxVal - minVal)) * (plotW - padL - padR);
  const toY = (val: number) =>
    plotH -
    padB -
    ((Math.max(minVal, Math.min(maxVal, val)) - minVal) / (maxVal - minVal)) * (plotH - padT - padB);

  const regX1 = 2.8;
  const regX2 = 4.95;
  const regY1 = analytics.regressionSlope * regX1 + analytics.regressionIntercept;
  const regY2 = analytics.regressionSlope * regX2 + analytics.regressionIntercept;

  const sortedIndicators = [...analytics.indicators].sort(
    (a, b) => b.correlationWithPurchase - a.correlationWithPurchase
  );

  const handleExportCsv = () => {
    const header = [
      'ID',
      'Responden',
      'Usia',
      'Frekuensi',
      'Keahlian',
      'Kepercayaan',
      'Daya_Tarik',
      'Keterikatan',
      'Minat_Transaksional',
      'Minat_Referensial',
      'Minat_Preferensial',
      'Minat_Eksploratif',
      'Sumber',
    ].join(',');

    const rows = respondents.map((r) =>
      [
        r.id,
        `"${r.respondentLabel.replace(/"/g, '""')}"`,
        `"${r.ageGroup}"`,
        `"${r.watchFrequency}"`,
        r.expertise,
        r.trustworthiness,
        r.attractiveness,
        r.likeability,
        r.transactional,
        r.referential,
        r.preferential,
        r.explorative,
        r.isUserSubmission ? 'Kiriman Pengguna' : 'Simulasi Awal',
      ].join(',')
    );

    const csvContent = [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'perfume-insight-hasil-simulasi.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const strengthLabel =
    analytics.pearsonR >= 0.7
      ? 'Sangat Kuat dan Positif'
      : analytics.pearsonR >= 0.5
      ? 'Kuat dan Positif'
      : 'Sedang dan Positif';

  const latestSubmissions = [...respondents].reverse().slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D4FC2] mb-1">Sintesis Statistik Simulasi</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#121116] tracking-tight">
            Hasil Penelitian & Korelasi
          </h1>
          <p className="text-sm text-[#5E5870] mt-1">
            Ringkasan pengaruh kredibilitas Setiawan Ade terhadap minat beli parfum di YouTube.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD2F7] bg-white hover:bg-[#F7F4FC] text-[#121116] text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ekspor CSV</span>
          </button>
          {analytics.userSubmissionsCount > 0 && (
            <button
              type="button"
              onClick={onResetSimulation}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDF7] bg-[#F7F4FC] hover:bg-[#EDE6FA] text-[#4C3A7A] text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Kiriman Baru</span>
            </button>
          )}
        </div>
      </div>

      <SimulationNotice userSubmissionsCount={analytics.userSubmissionsCount} />

      {/* Top 4 Summary Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-5">
          <div className="flex items-center justify-between text-xs text-[#6B6480]">
            <span>Total Sampel</span>
            <Users className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#121116] font-mono-num mt-3">
            {analytics.totalRespondents}
          </p>
          <p className="text-xs text-[#78708C] mt-1">
            {analytics.userSubmissionsCount} kiriman Anda
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-5">
          <div className="flex items-center justify-between text-xs text-[#6B6480]">
            <span>Korelasi Pearson (r)</span>
            <TrendingUp className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#121116] font-mono-num mt-3">
            {analytics.pearsonR.toFixed(3)}
          </p>
          <p className="text-xs text-[#5E44A8] font-medium mt-1">{strengthLabel}</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-5">
          <div className="flex items-center justify-between text-xs text-[#6B6480]">
            <span>Determinasi (R²)</span>
            <TrendingUp className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#121116] font-mono-num mt-3">
            {(analytics.rSquared * 100).toFixed(1)}%
          </p>
          <p className="text-xs text-[#78708C] mt-1">Kontribusi varians Y oleh X</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-5">
          <div className="flex items-center justify-between text-xs text-[#6B6480]">
            <span>Indikator Paling Dominan</span>
            <Award className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <p className="text-lg sm:text-xl font-bold text-[#121116] mt-3 truncate">
            {analytics.topInfluentialIndicator.englishTitle}
          </p>
          <p className="text-xs text-[#6B6480] font-mono-num mt-1">
            r = {analytics.topInfluentialIndicator.correlation.toFixed(2)} · Skor{' '}
            {analytics.topInfluentialIndicator.mean.toFixed(2)}
          </p>
        </div>
      </section>

      {/* Scatter Plot & Indicator Ranking */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Scatter Plot */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#121116]">
                Grafik Hubungan Kredibilitas (X) vs Minat Beli (Y)
              </h2>
              <p className="text-xs text-[#6B6480] mt-0.5">
                Setiap titik mewakili satu responden. Garis hitam menunjukkan tren regresi linier.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#5E5870] shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B6FD9]" aria-hidden="true" />
                Simulasi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#121116]" aria-hidden="true" />
                Kiriman Anda
              </span>
            </div>
          </div>

          <div className="my-4 w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${plotW} ${plotH}`}
              className="w-full min-w-[420px] h-auto"
              role="img"
              aria-label="Scatter plot korelasi kredibilitas dan minat beli"
            >
              {/* Grid lines */}
              {[3.0, 3.5, 4.0, 4.5, 5.0].map((tick) => {
                const y = toY(tick);
                const x = toX(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={plotW - padR}
                      y2={y}
                      stroke="#F1ECFA"
                      strokeWidth="1"
                    />
                    <line
                      x1={x}
                      y1={padT}
                      x2={x}
                      y2={plotH - padB}
                      stroke="#F1ECFA"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 3}
                      textAnchor="end"
                      className="text-[10px] font-mono-num fill-[#78708C]"
                    >
                      {tick.toFixed(1)}
                    </text>
                    <text
                      x={x}
                      y={plotH - padB + 16}
                      textAnchor="middle"
                      className="text-[10px] font-mono-num fill-[#78708C]"
                    >
                      {tick.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Axes Labels */}
              <text
                x={(padL + plotW - padR) / 2}
                y={plotH - 6}
                textAnchor="middle"
                className="text-[11px] font-semibold fill-[#4A435C]"
              >
                Rata-rata Kredibilitas Influencer (X)
              </text>
              <text
                x={14}
                y={(padT + plotH - padB) / 2}
                textAnchor="middle"
                transform={`rotate(-90 14 ${(padT + plotH - padB) / 2})`}
                className="text-[11px] font-semibold fill-[#4A435C]"
              >
                Minat Beli (Y)
              </text>

              {/* Regression Line */}
              <line
                x1={toX(regX1)}
                y1={toY(regY1)}
                x2={toX(regX2)}
                y2={toY(regY2)}
                stroke="#121116"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Respondent Points */}
              {respondents.map((r) => {
                const xScore = getCredibilityScore(r);
                const yScore = getPurchaseScore(r);
                const isSelected = hoveredRespondent?.id === r.id;
                return (
                  <circle
                    key={r.id}
                    cx={toX(xScore)}
                    cy={toY(yScore)}
                    r={r.isUserSubmission ? (isSelected ? 8 : 6.5) : isSelected ? 7 : 4.8}
                    fill={r.isUserSubmission ? '#121116' : '#8B6FD9'}
                    fillOpacity={r.isUserSubmission ? 1 : 0.78}
                    stroke="white"
                    strokeWidth="1.5"
                    onMouseEnter={() => setHoveredRespondent(r)}
                    onMouseLeave={() => setHoveredRespondent(null)}
                    className="cursor-pointer transition-all"
                  />
                );
              })}
            </svg>
          </div>

          <div className="rounded-xl bg-[#FAF8FE] border border-[#EDE6FA] px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
            {hoveredRespondent ? (
              <>
                <span className="font-semibold text-[#121116]">
                  {hoveredRespondent.respondentLabel} ({hoveredRespondent.ageGroup})
                </span>
                <span className="font-mono-num text-[#5E44A8]">
                  X = {getCredibilityScore(hoveredRespondent).toFixed(2)} · Y ={' '}
                  {getPurchaseScore(hoveredRespondent).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-[#6B6480]">
                Arahkan kursor ke titik pada grafik untuk meninjau skor individu responden.
              </span>
            )}
          </div>
        </div>

        {/* Most Influential Indicator Ranking */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#121116]">
              Peringkat Indikator Paling Berpengaruh
            </h2>
            <p className="text-xs text-[#6B6480] mt-0.5">
              Diurutkan berdasarkan kekuatan korelasi parsial terhadap minat beli parfum.
            </p>
          </div>

          <div className="my-6 space-y-4">
            {sortedIndicators.map((ind, idx) => (
              <div key={ind.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#121116]">
                    0{idx + 1}. {ind.englishTitle}{' '}
                    <span className="font-normal text-[#6B6480]">({ind.title})</span>
                  </span>
                  <span className="font-mono-num font-bold text-[#5E44A8]">
                    r = {ind.correlationWithPurchase.toFixed(2)}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      idx === 0 ? 'bg-[#121116]' : 'bg-[#8B6FD9]'
                    }`}
                    style={{
                      width: `${Math.max(12, Math.min(100, ind.correlationWithPurchase * 100))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#F1ECFA] text-xs text-[#554F68] leading-relaxed">
            Indikator <strong className="text-[#121116]">{sortedIndicators[0].englishTitle}</strong>{' '}
            memiliki keterkaitan paling erat (r = {sortedIndicators[0].correlationWithPurchase.toFixed(2)})
            dalam mendorong keyakinan audiens sebelum membeli parfum.
          </div>
        </div>
      </section>

      {/* Conclusion & Latest Responses */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Dynamic Analysis Conclusion */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#ECE6F8] p-6 space-y-4">
          <h2 className="text-base font-bold text-[#121116]">Kesimpulan Analisis Simulasi</h2>
          <p className="text-sm text-[#4A435C] leading-relaxed">
            Berdasarkan pengolahan data simulasi dari{' '}
            <strong className="text-[#121116]">{analytics.totalRespondents} responden</strong>,
            variabel Kredibilitas Influencer Setiawan Ade menunjukkan rata-rata skor{' '}
            <strong className="text-[#121116] font-mono-num">
              {analytics.credibilityMean.toFixed(2)} / 5.00
            </strong>{' '}
            dan berhubungan positif dengan Minat Beli parfum sebesar{' '}
            <strong className="text-[#121116] font-mono-num">
              r = {analytics.pearsonR.toFixed(2)}
            </strong>{' '}
            (R² = {(analytics.rSquared * 100).toFixed(1)}%).
          </p>
          <p className="text-sm text-[#4A435C] leading-relaxed">
            Dimensi{' '}
            <strong className="text-[#121116]">
              {analytics.topInfluentialIndicator.englishTitle} ({analytics.topInfluentialIndicator.title})
            </strong>{' '}
            menempati posisi teratas dalam memengaruhi keputusan audiens, sementara pada sisi minat beli, audiens cenderung paling aktif pada dimensi eksploratif dan referensial setelah menonton ulasan mendalam di YouTube.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('kuesioner')}
              className="text-xs font-semibold text-[#5E44A8] hover:text-[#121116] transition-colors cursor-pointer"
            >
              Tambahkan respons kuesioner baru untuk menguji perubahan model →
            </button>
          </div>
        </div>

        {/* Recent Responses Table */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#ECE6F8] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#121116]">Respons Terbaru</h2>
            <span className="text-xs text-[#6B6480] font-mono-num">
              Menampilkan {latestSubmissions.length} terbaru
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#ECE6F8] text-[#6B6480]">
                  <th className="py-2.5 pr-3 font-medium">Responden</th>
                  <th className="py-2.5 px-3 font-medium">Frekuensi</th>
                  <th className="py-2.5 px-3 font-medium text-right">Kredibilitas (X)</th>
                  <th className="py-2.5 pl-3 font-medium text-right">Minat Beli (Y)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4EFFA]">
                {latestSubmissions.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF8FE]">
                    <td className="py-2.5 pr-3 font-medium text-[#121116]">
                      {item.respondentLabel}
                      {item.isUserSubmission && (
                        <span className="ml-1.5 text-[11px] font-semibold text-[#6D4FC2]">
                          (Baru)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-[#5E5870]">{item.watchFrequency}</td>
                    <td className="py-2.5 px-3 text-right font-mono-num text-[#121116]">
                      {getCredibilityScore(item).toFixed(2)}
                    </td>
                    <td className="py-2.5 pl-3 text-right font-mono-num font-semibold text-[#5E44A8]">
                      {getPurchaseScore(item).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
