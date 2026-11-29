import React from 'react';
import { ArrowRight, ClipboardList, Users, ShieldCheck, ShoppingBag } from 'lucide-react';
import { SafeImage } from '@/src/components/SafeImage';
import { SimulationNotice } from '@/src/components/SimulationNotice';
import { ASSET_IMAGES, INFLUENCER_PROFILE } from '@/src/data/simulationData';
import { PageKey, ResearchAnalyticsSummary, UserAccount } from '@/src/types/research';

interface HomePageProps {
  user: UserAccount;
  summary: ResearchAnalyticsSummary;
  onNavigate: (page: PageKey) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ user, summary, onNavigate }) => {
  return (
    <div className="space-y-8">
      {/* Hero Split Section */}
      <section className="bg-white rounded-2xl border border-[#ECE6F8] shadow-[0_8px_30px_rgba(74,47,145,0.04)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Narrative */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#6D4FC2] mb-2">
                Selamat datang, {user.name} · {user.role}
              </p>
              <h1 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-[#121116] tracking-tight leading-[1.18] text-balance">
                Analisis Pengaruh Kredibilitas Influencer Setiawan Ade terhadap Minat Beli Parfum di YouTube
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#554F68] leading-relaxed max-w-2xl">
                Perfume Insight membantu peneliti dan pengamat industri wewangian mengevaluasi bagaimana keahlian, kejujuran ulasan, daya tarik visual, dan kedekatan persona Setiawan Ade membentuk minat beli audiens YouTube di Indonesia.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('kredibilitas')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#121116] hover:bg-[#26242E] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Mulai Analisis</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('kuesioner')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD2F7] bg-[#F7F4FC] hover:bg-[#EDE6FA] text-[#352663] font-medium text-sm px-5 py-3 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ClipboardList className="w-4 h-4" aria-hidden="true" />
                  <span>Isi Kuesioner</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B6480] pt-1">
                <span>Model Kredibilitas: 4 Indikator</span>
                <span aria-hidden="true">·</span>
                <span>Dimensi Minat Beli: 4 Faktor</span>
                <span aria-hidden="true">·</span>
                <span>Skala Pengukuran: Likert 1–5</span>
              </div>
            </div>
          </div>

          {/* Right Influencer Portrait */}
          <div className="lg:col-span-5 relative bg-[#F3EEFA] min-h-[300px] lg:min-h-full">
            <SafeImage
              src={ASSET_IMAGES.influencerPortrait}
              alt="Foto editorial Setiawan Ade, kreator ulasan parfum di YouTube"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121116]/85 via-[#121116]/40 to-transparent p-6 text-white">
              <p className="text-xs text-[#E9DFFE] font-medium">Subjek Studi YouTube</p>
              <p className="text-lg font-bold tracking-tight">{INFLUENCER_PROFILE.name}</p>
              <p className="text-xs text-white/80 mt-0.5">
                {INFLUENCER_PROFILE.channelName} · {INFLUENCER_PROFILE.focus}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simulation Notice */}
      <SimulationNotice userSubmissionsCount={summary.userSubmissionsCount} />

      {/* 3 Primary Research Summary Metrics */}
      <section aria-label="Ringkasan Metrik Penelitian" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#6B6480]">Jumlah Responden</span>
            <Users className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-[#121116] font-mono-num">
              {summary.totalRespondents}
            </p>
            <p className="mt-1.5 text-xs text-[#6B6480]">
              {summary.userSubmissionsCount > 0
                ? `24 simulasi awal + ${summary.userSubmissionsCount} respons baru`
                : 'Sampel audiens simulasi aktif'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#6B6480]">Tingkat Kredibilitas</span>
            <ShieldCheck className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-[#121116] font-mono-num">
                {summary.credibilityMean.toFixed(2)}
              </p>
              <span className="text-xs text-[#6B6480] font-mono-num">/ 5.00</span>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#7C5CBF] transition-all duration-300"
                style={{ width: `${summary.credibilityPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#6B6480] font-mono-num">
              Capaian {summary.credibilityPct.toFixed(1)}% · Kategori Tinggi
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#6B6480]">Tingkat Minat Beli</span>
            <ShoppingBag className="w-4 h-4 text-[#7C5CBF]" aria-hidden="true" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-[#121116] font-mono-num">
                {summary.purchaseIntentionPct.toFixed(1)}%
              </p>
              <span className="text-xs text-[#6B6480] font-mono-num">
                ({summary.purchaseIntentionMean.toFixed(2)} / 5.00)
              </span>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#121116] transition-all duration-300"
                style={{ width: `${summary.purchaseIntentionPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#6B6480]">
              Korelasi dengan kredibilitas:{' '}
              <span className="font-mono-num font-semibold text-[#121116]">
                r = {summary.pearsonR.toFixed(2)}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Research Pathway Strip */}
      <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#F1ECFA]">
          <div>
            <h2 className="text-lg font-bold text-[#121116]">Alur Eksplorasi Penelitian</h2>
            <p className="text-sm text-[#5E5870] mt-1">
              Telusuri profil kreator, bedah empat dimensi variabel, dan simulasikan pengisian kuesioner secara langsung.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('hasil')}
            className="text-xs font-semibold text-[#5E44A8] hover:text-[#121116] transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>Lihat Ringkasan Hasil</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {[
            {
              step: '01',
              title: 'Profil Influencer',
              desc: 'Tinjau kanal YouTube Setiawan Ade, metrik interaksi, dan arsip ulasan parfum.',
              target: 'profil' as PageKey,
            },
            {
              step: '02',
              title: 'Analisis Kredibilitas',
              desc: 'Evaluasi indikator Expertise, Trustworthiness, Attractiveness, dan Likeability.',
              target: 'kredibilitas' as PageKey,
            },
            {
              step: '03',
              title: 'Minat Beli Audiens',
              desc: 'Ukur respons transaksional, referensial, preferensial, dan eksploratif.',
              target: 'minat-beli' as PageKey,
            },
            {
              step: '04',
              title: 'Kuesioner & Hasil',
              desc: 'Kirim jawaban skala Likert 1–5 dan lihat perubahan grafik korelasi secara langsung.',
              target: 'kuesioner' as PageKey,
            },
          ].map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="text-left group rounded-xl p-3 -m-3 hover:bg-[#F8F5FD] transition-colors cursor-pointer"
            >
              <span className="text-xs font-mono-num font-semibold text-[#7C5CBF]">
                {item.step}
              </span>
              <h3 className="text-sm font-bold text-[#121116] mt-1 group-hover:text-[#5E44A8] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-[#615A75] mt-1.5 leading-relaxed">{item.desc}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
