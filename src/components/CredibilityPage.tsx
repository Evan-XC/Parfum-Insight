import React, { useState } from 'react';
import { Award, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';
import { SimulationNotice } from '@/src/components/SimulationNotice';
import {
  computeResearchAnalytics,
  filterRespondentsBySegment,
} from '@/src/data/simulationData';
import { AudienceSegment, RespondentRecord } from '@/src/types/research';

interface CredibilityPageProps {
  respondents: RespondentRecord[];
}

const INDICATOR_ICONS = {
  expertise: Award,
  trustworthiness: ShieldCheck,
  attractiveness: Sparkles,
  likeability: HeartHandshake,
};

export const CredibilityPage: React.FC<CredibilityPageProps> = ({ respondents }) => {
  const [segment, setSegment] = useState<AudienceSegment>('semua');
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const filtered = filterRespondentsBySegment(respondents, segment);
  const analytics = computeResearchAnalytics(filtered);

  // SVG Radar Geometry (4 axes: Top, Right, Bottom, Left)
  const cx = 170;
  const cy = 155;
  const maxR = 105;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const getPoint = (angle: number, valueOutOf5: number) => {
    const r = (valueOutOf5 / 5) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPoints = analytics.indicators
    .map((ind, idx) => {
      const pt = getPoint(angles[idx], ind.mean);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-8">
      {/* Header + Audience Segment Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D4FC2] mb-1">Variabel Independen (X)</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#121116] tracking-tight">
            Analisis Kredibilitas Influencer
          </h1>
          <p className="text-sm text-[#5E5870] mt-1">
            Evaluasi empat indikator kredibilitas Setiawan Ade berdasarkan respons audiens YouTube.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter segmen responden"
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F3EEFA] self-start lg:self-auto"
        >
          {[
            { key: 'semua' as AudienceSegment, label: 'Semua Responden' },
            { key: 'pembeli-aktif' as AudienceSegment, label: 'Pembeli Aktif' },
            { key: 'penonton-baru' as AudienceSegment, label: 'Penonton Baru' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={segment === tab.key}
              onClick={() => setSegment(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                segment === tab.key
                  ? 'bg-white text-[#121116] shadow-sm'
                  : 'text-[#5E5870] hover:text-[#121116]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <SimulationNotice userSubmissionsCount={analytics.userSubmissionsCount} compact />

      {/* Charts Section: Radar + Horizontal Comparison */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Radar Visualization */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#121116]">Peta Profil Kredibilitas</h2>
            <p className="text-xs text-[#6B6480] mt-0.5">
              Skor rata-rata per dimensi pada skala 1,00–5,00 ({analytics.totalRespondents} responden)
            </p>
          </div>

          <div className="my-4 flex items-center justify-center">
            <svg
              viewBox="0 0 340 310"
              className="w-full max-w-[330px] h-auto overflow-visible"
              role="img"
              aria-label="Grafik radar empat indikator kredibilitas"
            >
              {/* Concentric rings (1 to 5) */}
              {[1, 2, 3, 4, 5].map((level) => {
                const pts = angles
                  .map((ang) => {
                    const p = getPoint(ang, level);
                    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <polygon
                    key={level}
                    points={pts}
                    fill={level === 5 ? '#FAF8FE' : 'none'}
                    stroke="#E5DDF7"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Axes lines */}
              {angles.map((ang, i) => {
                const end = getPoint(ang, 5);
                return (
                  <line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={end.x}
                    y2={end.y}
                    stroke="#E5DDF7"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Data Polygon */}
              <polygon
                points={polygonPoints}
                fill="rgba(124, 92, 191, 0.22)"
                stroke="#6D4FC2"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Vertices + Labels */}
              {analytics.indicators.map((ind, idx) => {
                const pt = getPoint(angles[idx], ind.mean);
                const labelOffset = getPoint(angles[idx], 5.9);
                const isHovered = hoveredKey === ind.key;
                const textAnchor =
                  idx === 1 ? 'start' : idx === 3 ? 'end' : 'middle';
                const dy = idx === 0 ? -4 : idx === 2 ? 12 : 4;

                return (
                  <g
                    key={ind.key}
                    onMouseEnter={() => setHoveredKey(ind.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 7 : 5}
                      fill={isHovered ? '#121116' : '#6D4FC2'}
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={labelOffset.x}
                      y={labelOffset.y + dy}
                      textAnchor={textAnchor}
                      className="text-[11px] font-semibold fill-[#121116]"
                    >
                      {ind.englishTitle}
                    </text>
                    <text
                      x={labelOffset.x}
                      y={labelOffset.y + dy + 13}
                      textAnchor={textAnchor}
                      className="text-[10px] font-mono-num fill-[#6D4FC2] font-semibold"
                    >
                      {ind.mean.toFixed(2)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="pt-4 border-t border-[#F1ECFA] flex items-center justify-between text-xs">
            <span className="text-[#6B6480]">Skor Kredibilitas Gabungan</span>
            <span className="font-mono-num font-bold text-[#121116]">
              {analytics.credibilityMean.toFixed(2)} / 5.00 ({analytics.credibilityPct.toFixed(1)}%)
            </span>
          </div>
        </div>

        {/* Bar Chart Comparison */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#121116]">
                Perbandingan Skor & Pengaruh Indikator
              </h2>
              <p className="text-xs text-[#6B6480] mt-0.5">
                Arahkan kursor pada batang grafik untuk melihat koefisien korelasi dengan minat beli.
              </p>
            </div>
          </div>

          <div className="my-6 space-y-5">
            {analytics.indicators.map((ind) => {
              const isHovered = hoveredKey === ind.key;
              return (
                <div
                  key={ind.key}
                  onMouseEnter={() => setHoveredKey(ind.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                  className={`rounded-xl p-3 -mx-3 transition-colors ${
                    isHovered ? 'bg-[#F7F4FC]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-bold text-[#121116]">
                        {ind.englishTitle}
                      </span>
                      <span className="text-xs text-[#6B6480]">({ind.title})</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono-num text-xs">
                      <span className="text-[#6B6480]">
                        r = {ind.correlationWithPurchase.toFixed(2)}
                      </span>
                      <span className="font-bold text-[#121116]">
                        {ind.mean.toFixed(2)} / 5.00
                      </span>
                    </div>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isHovered ? 'bg-[#121116]' : 'bg-[#8B6FD9]'
                      }`}
                      style={{ width: `${ind.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#F1ECFA] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5870]">
            <span>
              Indikator tertinggi:{' '}
              <strong className="text-[#121116]">
                {[...analytics.indicators].sort((a, b) => b.mean - a.mean)[0].englishTitle}
              </strong>
            </span>
            <span>
              Korelasi terkuat terhadap minat beli:{' '}
              <strong className="text-[#6D4FC2]">
                {analytics.topInfluentialIndicator.englishTitle} (r ={' '}
                {analytics.topInfluentialIndicator.correlation.toFixed(2)})
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* 4 Detailed Indicator Cards */}
      <section aria-label="Rincian Empat Indikator Kredibilitas" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {analytics.indicators.map((ind) => {
          const Icon = INDICATOR_ICONS[ind.key];
          return (
            <div
              key={ind.key}
              className="bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F3EEFA] text-[#5E44A8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#121116]">
                      {ind.englishTitle} ({ind.title})
                    </h3>
                    <p className="text-xs text-[#6B6480] font-mono-num">
                      Korelasi Minat Beli: r = {ind.correlationWithPurchase.toFixed(2)}
                    </p>
                  </div>
                </div>
                <span className="text-lg font-bold text-[#121116] font-mono-num">
                  {ind.percentage.toFixed(1)}%
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#7C5CBF] transition-all duration-300"
                  style={{ width: `${ind.percentage}%` }}
                />
              </div>

              <p className="text-sm text-[#554F68] leading-relaxed">{ind.description}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
};
