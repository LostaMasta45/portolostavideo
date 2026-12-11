import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowUpRight, Film, ChevronDown, Columns2, Volume2 } from 'lucide-react';
import {
  CATEGORY_TABS,
  PORTFOLIO_VIDEOS,
  PortfolioVideo,
  VideoCategory,
} from '../data/portfolio';

interface PortfolioShowcaseProps {
  onSelectVideo: (video: PortfolioVideo, currentList: PortfolioVideo[]) => void;
}

const INITIAL_BATCH = 16;

function VideoCard({
  video,
  index,
  onClick,
  canHoverPreview,
}: {
  video: PortfolioVideo;
  index: number;
  onClick: () => void;
  canHoverPreview: boolean;
}) {
  const [isHovering, setIsHovering] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasBeforeAfter = Boolean(video.beforeVideoUrl);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isHovering && canHoverPreview) {
      el.currentTime = 0;
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else {
      el.pause();
      el.currentTime = 0;
      setVideoReady(false);
    }
  }, [isHovering, canHoverPreview]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.02, 0.18), ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => canHoverPreview && setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        aria-label={`Tonton ${video.title} (${video.categoryLabel})`}
        className="relative block w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0D0F15] text-left shadow-[0_10px_28px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6BE6C] dark:shadow-[0_14px_38px_rgba(0,0,0,0.45)] sm:rounded-[22px]"
      >
        <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0A0C12]">
          <img
            src={video.posterUrl}
            alt={`${video.title} — ${video.styleTag}`}
            width={432}
            height={768}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          {canHoverPreview && isHovering && (
            <video
              ref={videoRef}
              src={video.videoUrl}
              muted
              loop
              playsInline
              preload="auto"
              onCanPlay={() => setVideoReady(true)}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Top Pills */}
          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1.5 sm:inset-x-3 sm:top-3">
            <span className="max-w-[56%] truncate rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
              {video.styleTag}
            </span>
            {hasBeforeAfter ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6BE6C] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#090B10] shadow-md sm:px-2.5 sm:text-[10px]">
                <Columns2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                BEFORE/AFTER
              </span>
            ) : (
              <span className="rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[10px] font-bold text-[#E6BE6C] backdrop-blur-md">
                {video.fps}
              </span>
            )}
          </div>

          {/* Center Play Button */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white opacity-90 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#E6BE6C] group-hover:bg-[#E6BE6C] group-hover:text-[#090B10] group-hover:opacity-100 sm:h-12 sm:w-12">
              <Play className="h-4 w-4 translate-x-0.5 fill-current sm:h-5 sm:w-5" />
            </span>
          </div>

          {/* Bottom Vignette */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050609]/95 via-[#050609]/60 to-transparent p-3 pt-16 sm:p-4 sm:pt-20">
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold tracking-tight text-white sm:text-[15px]">
                  {video.title}
                </h3>
                <p className="mt-0.5 truncate text-[11px] text-white/70 sm:text-xs">
                  {hasBeforeAfter ? 'Klik buat lihat Before RAW vs After' : video.subtitle}
                </p>
              </div>
              <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 transition-colors group-hover:border-[#E6BE6C] group-hover:bg-[#E6BE6C]/20 group-hover:text-[#E6BE6C] sm:flex">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function PortfolioShowcase({ onSelectVideo }: PortfolioShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const [canHoverPreview, setCanHoverPreview] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
      setCanHoverPreview(mq.matches);
    }
  }, []);

  const spotlightPair = useMemo(
    () =>
      PORTFOLIO_VIDEOS.find((v) => v.id === 'th-rrush-sell-orig' && v.beforeVideoUrl) ??
      PORTFOLIO_VIDEOS.find((v) => v.category === 'talking-head' && v.beforeVideoUrl),
    []
  );

  // Balanced interleave for "all" tab (putting original skill works first, applied skills at the very end)
  const filteredVideos = useMemo(() => {
    if (activeCategory !== 'all') {
      return PORTFOLIO_VIDEOS.filter((v) => v.category === activeCategory);
    }
    const groups: PortfolioVideo[][] = [
      PORTFOLIO_VIDEOS.filter((v) => v.category === 'talking-head'),
      PORTFOLIO_VIDEOS.filter((v) => v.category === 'motion'),
      PORTFOLIO_VIDEOS.filter((v) => v.category === 'storytelling'),
      PORTFOLIO_VIDEOS.filter((v) => v.category === 'stickman'),
      PORTFOLIO_VIDEOS.filter((v) => v.category === 'brand-3d'),
    ];
    const mixed: PortfolioVideo[] = [];
    let round = 0;
    let added = true;
    while (added) {
      added = false;
      for (const g of groups) {
        if (round < g.length) {
          mixed.push(g[round]);
          added = true;
        }
      }
      round++;
    }
    return mixed;
  }, [activeCategory]);

  const visibleVideos = showAll ? filteredVideos : filteredVideos.slice(0, INITIAL_BATCH);
  const remainingCount = filteredVideos.length - visibleVideos.length;

  const handleCategoryChange = (cat: VideoCategory) => {
    setActiveCategory(cat);
    setShowAll(false);
  };

  const countByCategory = (cat: VideoCategory) =>
    cat === 'all'
      ? PORTFOLIO_VIDEOS.length
      : PORTFOLIO_VIDEOS.filter((v) => v.category === cat).length;

  return (
    <section id="showreel" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Clean Modern Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div
              style={{ color: 'var(--accent)' }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase"
            >
              <Film className="h-3.5 w-3.5" />
              Portofolio Lengkap · {PORTFOLIO_VIDEOS.length} Video Nyata
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              Pilih kategori, lihat langsung bedanya.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            Semua video <strong className="font-semibold text-[var(--text-primary)]">Talking-Head</strong> dilengkapi perbandingan langsung{' '}
            <strong className="font-semibold text-[var(--text-primary)]">Before (RAW) vs After (60fps)</strong>. Karya asli ditampilkan di awal.
          </p>
        </div>

        {/* 6 Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2 sm:mt-10">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id)}
                style={isActive ? { color: 'var(--accent-ink)' } : undefined}
                className={`relative isolate rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4.5 sm:py-2.5 sm:text-sm ${
                  isActive ? '' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePortfolioTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{ backgroundColor: 'var(--accent)' }}
                    className="absolute inset-0 z-0 rounded-full shadow-md"
                  />
                )}
                {!isActive && (
                  <span className="surface-pill absolute inset-0 z-0 rounded-full" />
                )}
                <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                  {tab.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-black/15 text-current'
                        : 'bg-black/[0.06] text-[var(--text-muted)] dark:bg-white/[0.08]'
                    }`}
                  >
                    {countByCategory(tab.id)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Side-by-Side Before vs After Spotlight (Shown on Talking-Head tab) */}
        {activeCategory === 'talking-head' && spotlightPair && spotlightPair.beforeVideoUrl && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="surface-card mt-8 overflow-hidden rounded-3xl p-5 shadow-sm sm:p-7"
          >
            <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md text-center lg:text-left">
                <span
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold tracking-wider uppercase"
                >
                  <Columns2 className="h-3.5 w-3.5" />
                  Live Before vs After RAW
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Rekaman mentah vs hasil edit 60fps.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Semua {countByCategory('talking-head')} video Talking-Head di bawah bisa langsung dibandingkan pakai mode{' '}
                  <strong className="font-semibold text-[var(--text-primary)]">Split Screen</strong> atau toggle{' '}
                  <strong className="font-semibold text-[var(--text-primary)]">RAW ↔ Edited</strong> lengkap dengan suaranya.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectVideo(spotlightPair, filteredVideos)}
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-90"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Buka Full-Screen + Audio
                </button>
              </div>

              {/* Dual Synced Live Preview Phones */}
              <button
                type="button"
                onClick={() => onSelectVideo(spotlightPair, filteredVideos)}
                aria-label="Buka perbandingan Before After full-screen"
                className="group flex items-center gap-3 focus:outline-none sm:gap-4"
              >
                <div className="relative w-32 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-black sm:w-40">
                  <div className="aspect-[9/16]">
                    <video
                      src={spotlightPair.beforeVideoUrl}
                      poster={spotlightPair.beforePosterUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="absolute top-2 left-2 rounded-full bg-black/75 px-2 py-0.5 text-[9px] font-extrabold text-white backdrop-blur-md">
                    BEFORE · RAW
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[10px] font-black"
                >
                  VS
                </div>

                <div className="relative w-32 overflow-hidden rounded-2xl border-2 border-[#E6BE6C] bg-black shadow-lg transition-transform duration-300 group-hover:scale-[1.03] sm:w-40">
                  <div className="aspect-[9/16]">
                    <video
                      src={spotlightPair.videoUrl}
                      poster={spotlightPair.posterUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="absolute top-2 left-2 rounded-full bg-[#E6BE6C] px-2 py-0.5 text-[9px] font-extrabold text-[#090B10]">
                    AFTER · 60FPS
                  </span>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* 9:16 Responsive Video Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleVideos.map((video, idx) => (
              <VideoCard
                key={video.id}
                video={video}
                index={idx}
                canHoverPreview={canHoverPreview}
                onClick={() => onSelectVideo(video, filteredVideos)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Smooth Expand All Button */}
        {remainingCount > 0 && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
              className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-bold transition-opacity hover:opacity-85"
            >
              Tampilkan {remainingCount} Video Lainnya
              <ChevronDown className="h-4 w-4" />
            </button>
            <p className="text-xs text-[var(--text-muted)]">
              Menampilkan {visibleVideos.length} dari {filteredVideos.length} video di kategori ini
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
