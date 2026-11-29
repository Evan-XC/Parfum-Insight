import React, { useState } from 'react';
import { ShoppingBag, Share2, Star, Compass } from 'lucide-react';
import { SimulationNotice } from '@/src/components/SimulationNotice';
import { computeResearchAnalytics } from '@/src/data/simulationData';
import { RespondentRecord } from '@/src/types/research';

interface PurchaseIntentionPageProps {
  respondents: RespondentRecord[];
}

const DIMENSION_COLORS = ['#121116', '#6D4FC2', '#9D83E4', '#C4B5FD'];

const DIMENSION_ICONS = {
  transactional: ShoppingBag,
  referential: Share2,
  preferential: Star,
  explorative: Compass,
};

export const PurchaseIntentionPage: React.FC<PurchaseIntentionPageProps> = ({ respondents }) => {
  const analytics = computeResearchAnalytics(respondents);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const totalSumMeans = analytics.purchaseDimensions.reduce((acc, d) => acc + d.mean, 0);
  const radius = 72;
  const circumference = 2 * Math.PI * radius;

  // Calculate SVG donut segments
  let cumulativePct = 0;
  const segments = analytics.purchaseDimensions.map((dim, idx) => {
    const share = totalSumMeans > 0 ? dim.mean / totalSumMeans : 0.25;
    const strokeLength = share * circumference;
    const dashOffset = -cumulativePct * circumference;
    cumulativePct += share;
    return {
      ...dim,
      sharePct: share * 100,
      color: DIMENSION_COLORS[idx],
      strokeLength,
      dashOffset,
    };
  });

  const activeDim = segments[selectedIndex] || segments[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold text-[#6D4FC2] mb-1">Variabel Dependen (Y)</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#121116] tracking-tight">
          Analisis Minat Beli Audiens
        </h1>
        <p className="text-sm text-[#5E5870] mt-1">
          Pemetaan kecenderungan pembelian parfum audiens YouTube setelah menonton ulasan Setiawan Ade.
        </p>
      </div>

      <SimulationNotice userSubmissionsCount={analytics.userSubmissionsCount} compact />

      {/* Main Visualization Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Donut Chart */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#121116]">Proporsi Dimensi Minat Beli</h2>
            <p className="text-xs text-[#6B6480] mt-0.5">
              Klik segmen atau daftar legenda untuk menyorot kontribusi masing-masing dimensi.
            </p>
          </div>

          <div className="my-6 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-6">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#F3EEFA"
                  strokeWidth="22"
                />
                {segments.map((seg, idx) => (
                  <circle
                    key={seg.key}
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={selectedIndex === idx ? 26 : 22}
                    strokeDasharray={`${seg.strokeLength} ${circumference}`}
                    strokeDashoffset={seg.dashOffset}
                    onClick={() => setSelectedIndex(idx)}
                    className="cursor-pointer transition-all duration-200"
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                <span className="text-[11px] font-medium text-[#6B6480]">
                  {activeDim.title.replace('Minat ', '')}
                </span>
                <span className="text-2xl font-bold text-[#121116] font-mono-num">
                  {activeDim.percentage.toFixed(1)}%
                </span>
                <span className="text-[11px] font-mono-num text-[#6D4FC2]">
                  {activeDim.mean.toFixed(2)} / 5.00
                </span>
              </div>
            </div>

            <div className="w-full space-y-2">
              {segments.map((seg, idx) => (
                <button
                  key={seg.key}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    selectedIndex === idx
                      ? 'bg-[#F3EEFA] text-[#121116] font-semibold'
                      : 'hover:bg-[#FAF8FE] text-[#554F68]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span>{seg.title}</span>
                  </span>
                  <span className="font-mono-num font-semibold text-[#121116]">
                    {seg.percentage.toFixed(1)}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical & Horizontal Percentage Comparison */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#121116]">
              Capaian Persentase per Dimensi Minat Beli
            </h2>
            <p className="text-xs text-[#6B6480] mt-0.5">
              Dihitung dari skor rata-rata Skala Likert (1–5) pada {analytics.totalRespondents} responden.
            </p>
          </div>

          <div className="my-6 grid grid-cols-4 gap-3 sm:gap-6 items-end h-56 pt-4 px-2 border-b border-[#ECE6F8]">
            {segments.map((seg, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={seg.key}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="h-full flex flex-col justify-end items-center gap-2 group cursor-pointer"
                >
                  <span className="text-xs font-mono-num font-bold text-[#121116]">
                    {seg.percentage.toFixed(1)}%
                  </span>
                  <div className="w-full max-w-[64px] bg-[#F5F2FB] rounded-t-xl h-40 flex items-end overflow-hidden">
                    <div
                      className="w-full rounded-t-xl transition-all duration-300"
                      style={{
                        height: `${seg.percentage}%`,
                        backgroundColor: isSelected ? '#121116' : seg.color,
                      }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[#554F68] text-center pb-2 leading-tight">
                    {seg.title.replace('Minat ', '')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#FAF8FE] border border-[#EDE6FA] p-4">
            <p className="text-xs font-semibold text-[#5E44A8]">{activeDim.title}</p>
            <p className="text-sm text-[#3F3952] mt-1 leading-relaxed">{activeDim.description}</p>
          </div>
        </div>
      </section>

      {/* 4 Dimension Breakdown Cards */}
      <section aria-label="Detail Empat Dimensi Minat Beli" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {segments.map((dim, idx) => {
          const Icon = DIMENSION_ICONS[dim.key];
          return (
            <div
              key={dim.key}
              className="bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F3EEFA] text-[#5E44A8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#121116]">{dim.title}</h3>
                    <p className="text-xs text-[#6B6480] font-mono-num">
                      Skor rata-rata: {dim.mean.toFixed(2)} / 5.00
                    </p>
                  </div>
                </div>
                <span className="text-lg font-bold text-[#121116] font-mono-num">
                  {dim.percentage.toFixed(1)}%
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${dim.percentage}%`,
                    backgroundColor: DIMENSION_COLORS[idx],
                  }}
                />
              </div>

              <p className="text-sm text-[#554F68] leading-relaxed">{dim.description}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
};
