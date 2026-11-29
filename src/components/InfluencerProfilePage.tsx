import React, { useState } from 'react';
import { Youtube, Users, Eye, ThumbsUp, MessageSquare, Clock, X } from 'lucide-react';
import { SafeImage } from '@/src/components/SafeImage';
import { SimulationNotice } from '@/src/components/SimulationNotice';
import {
  ASSET_IMAGES,
  INFLUENCER_PROFILE,
  SIMULATED_VIDEO_REVIEWS,
} from '@/src/data/simulationData';
import { VideoReviewItem } from '@/src/types/research';

type CategoryFilter = 'Semua' | VideoReviewItem['category'];

function formatCompactNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace('.', ',')} Jt`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace('.', ',')} Rb`;
  return n.toLocaleString('id-ID');
}

export const InfluencerProfilePage: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Semua');
  const [selectedVideo, setSelectedVideo] = useState<VideoReviewItem | null>(null);

  const filteredVideos =
    categoryFilter === 'Semua'
      ? SIMULATED_VIDEO_REVIEWS
      : SIMULATED_VIDEO_REVIEWS.filter((v) => v.category === categoryFilter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D4FC2] mb-1">Subjek Penelitian YouTube</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#121116] tracking-tight">
            Profil Influencer: Setiawan Ade
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#5E5870]">
          <Youtube className="w-4 h-4 text-[#6D4FC2]" aria-hidden="true" />
          <span>{INFLUENCER_PROFILE.channelName}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num">{INFLUENCER_PROFILE.handle}</span>
        </div>
      </div>

      {/* Profile Overview Card */}
      <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="rounded-2xl overflow-hidden bg-[#F3EEFA] aspect-[3/4] max-w-[260px] mx-auto md:max-w-none">
              <SafeImage
                src={ASSET_IMAGES.influencerPortrait}
                alt="Potret Setiawan Ade"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#121116]">{INFLUENCER_PROFILE.name}</h2>
              <p className="text-sm font-medium text-[#6D4FC2] mt-0.5">
                {INFLUENCER_PROFILE.focus}
              </p>
              <p className="mt-3 text-sm text-[#554F68] leading-relaxed">
                {INFLUENCER_PROFILE.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F1ECFA] text-xs">
              <div>
                <p className="text-[#78708C]">Domisili Studio</p>
                <p className="font-semibold text-[#121116] mt-0.5">{INFLUENCER_PROFILE.location}</p>
              </div>
              <div>
                <p className="text-[#78708C]">Aktif di YouTube</p>
                <p className="font-semibold text-[#121116] mt-0.5 font-mono-num">
                  Sejak {INFLUENCER_PROFILE.activeSince}
                </p>
              </div>
              <div>
                <p className="text-[#78708C]">Frekuensi Unggah</p>
                <p className="font-semibold text-[#121116] mt-0.5">
                  {INFLUENCER_PROFILE.uploadCadence}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SimulationNotice compact />

      {/* 4 Channel Metrics */}
      <section aria-label="Metrik Kanal YouTube" className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {[
          {
            label: 'Total Subscriber',
            value: formatCompactNumber(INFLUENCER_PROFILE.metrics.subscribers),
            raw: INFLUENCER_PROFILE.metrics.subscribers.toLocaleString('id-ID'),
            icon: Users,
          },
          {
            label: 'Total Penayangan (Views)',
            value: formatCompactNumber(INFLUENCER_PROFILE.metrics.totalViews),
            raw: INFLUENCER_PROFILE.metrics.totalViews.toLocaleString('id-ID'),
            icon: Eye,
          },
          {
            label: 'Rata-rata Likes / Video',
            value: formatCompactNumber(INFLUENCER_PROFILE.metrics.avgLikes),
            raw: 'Engagement rate ~5,8%',
            icon: ThumbsUp,
          },
          {
            label: 'Rata-rata Komentar / Video',
            value: formatCompactNumber(INFLUENCER_PROFILE.metrics.avgComments),
            raw: 'Diskusi aktif audiens',
            icon: MessageSquare,
          },
        ].map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="bg-white rounded-2xl border border-[#ECE6F8] p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#6B6480]">{metric.label}</span>
                <Icon className="w-4 h-4 text-[#7C5CBF] shrink-0" aria-hidden="true" />
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-[#121116] font-mono-num">
                  {metric.value}
                </p>
                <p className="text-xs text-[#78708C] mt-1 font-mono-num">{metric.raw}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Video Review Catalogue */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#121116]">Konten Review Parfum Pilihan</h2>
            <p className="text-xs text-[#6B6480] mt-0.5">
              Klik salah satu video untuk meninjau rincian notes aroma dan respons audiens.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori aroma"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F3EEFA]"
          >
            {(['Semua', 'Floral & Lavender', 'Woody & Oud', 'Citrus & Fresh'] as CategoryFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat
                      ? 'bg-white text-[#121116] shadow-sm'
                      : 'text-[#5E5870] hover:text-[#121116]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredVideos.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setSelectedVideo(video)}
              className="text-left bg-white rounded-2xl border border-[#ECE6F8] hover:border-[#C5B3ED] hover:shadow-[0_12px_30px_-10px_rgba(94,68,168,0.14)] transition-all overflow-hidden flex flex-col cursor-pointer group"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F3EEFA] overflow-hidden">
                <SafeImage
                  src={video.thumbnail}
                  alt={video.perfumeName}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute bottom-3 right-3 bg-[#121116]/85 text-white text-[11px] font-mono-num px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{video.duration}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B6480]">
                    <span className="font-medium text-[#6D4FC2]">{video.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{video.publishedAt}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#121116] group-hover:text-[#5E44A8] transition-colors leading-snug">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5E5870]">
                    Parfum diulas: <span className="font-semibold text-[#121116]">{video.perfumeName}</span> ({video.brand})
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F1ECFA] flex items-center justify-between text-xs text-[#615A75] font-mono-num">
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#7C5CBF]" aria-hidden="true" />
                    {formatCompactNumber(video.views)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ThumbsUp className="w-3.5 h-3.5 text-[#7C5CBF]" aria-hidden="true" />
                    {formatCompactNumber(video.likes)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#7C5CBF]" aria-hidden="true" />
                    {video.comments}
                  </span>
                  <span className="text-[#5E44A8] font-semibold">
                    {video.audienceSentimentPct}% Positif
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Video Detail Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-[#121116]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            className="bg-white rounded-2xl border border-[#ECE6F8] max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#F3EEFA]">
              <SafeImage
                src={selectedVideo.thumbnail}
                alt={selectedVideo.perfumeName}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Tutup rincian video"
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#121116] hover:bg-white shadow-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs text-[#6D4FC2] font-semibold">
                  {selectedVideo.category} · {selectedVideo.publishedAt}
                </p>
                <h3 id="video-modal-title" className="text-lg font-bold text-[#121116] mt-1">
                  {selectedVideo.title}
                </h3>
                <p className="text-xs text-[#6B6480] mt-1">
                  {selectedVideo.perfumeName} oleh {selectedVideo.brand}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-3 border-y border-[#F1ECFA] text-xs">
                <div>
                  <span className="text-[#78708C] block">Top Notes</span>
                  <span className="font-medium text-[#121116]">{selectedVideo.topNotes}</span>
                </div>
                <div>
                  <span className="text-[#78708C] block">Middle Notes</span>
                  <span className="font-medium text-[#121116]">{selectedVideo.heartNotes}</span>
                </div>
                <div>
                  <span className="text-[#78708C] block">Base Notes</span>
                  <span className="font-medium text-[#121116]">{selectedVideo.baseNotes}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="text-[#4A435C] leading-relaxed">
                  <span className="font-semibold text-[#121116]">Intisari Ulasan: </span>
                  {selectedVideo.keyTakeaway}
                </p>
                <p className="text-[#4A435C]">
                  <span className="font-semibold text-[#121116]">Ketahanan Teruji: </span>
                  {selectedVideo.longevityHours}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-[#6B6480] font-mono-num">
                <span>
                  {selectedVideo.views.toLocaleString('id-ID')} tayangan ·{' '}
                  {selectedVideo.likes.toLocaleString('id-ID')} suka ·{' '}
                  {selectedVideo.comments} komentar
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="px-4 py-2 rounded-xl bg-[#121116] text-white font-sans font-semibold cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
