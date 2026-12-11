import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Volume2 } from 'lucide-react';
import {
  MARQUEE_STYLES,
  PORTFOLIO_VIDEOS,
  PortfolioVideo,
  SITE_CONFIG,
  buildWhatsAppLink,
} from '../data/portfolio';

interface HeroSectionProps {
  onSelectVideo: (video: PortfolioVideo) => void;
}

export function HeroSection({ onSelectVideo }: HeroSectionProps) {
  const [enableHeroVideo, setEnableHeroVideo] = useState(false);

  // Poster-first LCP: defer ultra-light hero video loops until after initial paint & idle
  useEffect(() => {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const timer = window.setTimeout(() => setEnableHeroVideo(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const featuredVideos = PORTFOLIO_VIDEOS.filter((v) => v.featuredOrder)
    .sort((a, b) => (a.featuredOrder ?? 9) - (b.featuredOrder ?? 9))
    .slice(0, 3);

  const waHref = buildWhatsAppLink(
    `Halo Losta Masta! Aku lagi cari editor buat video kontenku. Boleh ngobrol dulu soal gaya & kebutuhannya?`
  );

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16">
      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
        style={{ background: 'var(--hero-glow)' }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Clean Modern Personal Intro */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="surface-pill mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{SITE_CONFIG.availabilityBadge}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.04 }}
            style={{ color: 'var(--accent)' }}
            className="text-sm font-bold tracking-[0.18em] uppercase sm:text-base"
          >
            Hi, I&apos;m {SITE_CONFIG.creatorName}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl lg:text-[68px] lg:leading-[1.06]"
          >
            Kamu butuh editor yang bikin video{' '}
            <span style={{ color: 'var(--accent)' }}>susah di-skip?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base md:text-lg"
          >
            Kirim footage mentah atau naskahmu. Aku bantu olah jadi video vertikal 60fps — dari{' '}
            <strong className="font-semibold text-[var(--text-primary)]">Talking-Head Before/After</strong>,{' '}
            <strong className="font-semibold text-[var(--text-primary)]">Motion Sederhana</strong>,{' '}
            <strong className="font-semibold text-[var(--text-primary)]">Animasi &amp; Stickman</strong>, sampai{' '}
            <strong className="font-semibold text-[var(--text-primary)]">Video Brand &amp; 3D</strong>. Semua yang ada di bawah ini karya asli yang sudah aku edit.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#showreel"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold shadow-lg transition-opacity duration-200 hover:opacity-90 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" />
              Lihat {PORTFOLIO_VIDEOS.length} Karya Asli
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-border)] sm:w-auto"
            >
              Chat Pribadi via WA
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
            </a>
          </motion.div>
        </div>

        {/* Interactive 3D Tilted 3-Phone Showreel Stage */}
        {featuredVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="relative mx-auto mt-12 max-w-4xl sm:mt-16"
          >
            <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-7">
              {featuredVideos.map((video, idx) => {
                const isCenter = idx === 1;
                const tiltClass =
                  idx === 0
                    ? '-rotate-6 translate-y-4 sm:-rotate-8 sm:translate-y-6'
                    : idx === 2
                      ? 'rotate-6 translate-y-4 sm:rotate-8 sm:translate-y-6'
                      : 'z-20 -translate-y-1';

                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => onSelectVideo(video)}
                    aria-label={`Putar karya ${video.title} dengan audio`}
                    className={`group relative overflow-hidden rounded-[22px] bg-[#0D0F15] text-left transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6BE6C] sm:rounded-[28px] ${tiltClass} ${
                      isCenter
                        ? 'w-[44%] max-w-[265px] border-2 border-[#E6BE6C]/70 shadow-[0_24px_70px_rgba(0,0,0,0.32)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] hover:-translate-y-3 hover:scale-[1.03]'
                        : 'w-[30%] max-w-[215px] border border-black/15 opacity-90 shadow-[0_18px_50px_rgba(0,0,0,0.22)] dark:border-white/12 dark:opacity-85 dark:shadow-[0_20px_60px_rgba(0,0,0,0.75)] hover:z-30 hover:-translate-y-2 hover:rotate-0 hover:scale-105 hover:opacity-100 hover:border-[#E6BE6C]/50'
                    }`}
                  >
                    <div className="relative aspect-[9/16] w-full overflow-hidden">
                      <img
                        src={video.posterUrl}
                        alt={video.title}
                        width={432}
                        height={768}
                        fetchPriority={isCenter ? 'high' : 'auto'}
                        decoding={isCenter ? 'sync' : 'async'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      {enableHeroVideo && (
                        <video
                          src={video.heroVideoUrl ?? video.videoUrl}
                          poster={video.posterUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      )}

                      <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1 sm:inset-x-3.5 sm:top-3.5">
                        <span className="truncate rounded-full border border-white/15 bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md sm:px-2.5 sm:py-1">
                          {video.styleTag}
                        </span>
                        <span className="hidden rounded-full bg-[#E6BE6C] px-2 py-0.5 text-[10px] font-extrabold text-[#090B10] sm:inline-block">
                          {video.fps}
                        </span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`flex items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#E6BE6C] group-hover:bg-[#E6BE6C] group-hover:text-[#090B10] ${
                            isCenter ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-9 w-9 sm:h-11 sm:w-11'
                          }`}
                        >
                          <Play className="h-4 w-4 translate-x-0.5 fill-current sm:h-5 sm:w-5" />
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-2.5 pt-10 sm:p-4 sm:pt-14">
                        <p className="truncate text-xs font-bold text-white sm:text-sm">{video.title}</p>
                        <p className="mt-0.5 hidden truncate text-[11px] text-white/70 sm:block">
                          {video.categoryLabel}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-[var(--text-muted)] sm:mt-9">
              <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" />
              Klik salah satu video di atas buat dengerin audio &amp; lihat perbandingan Before/After-nya
            </p>
          </motion.div>
        )}

        {/* Concrete Numbers Strip */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4">
          {SITE_CONFIG.stats.map((stat) => (
            <div
              key={stat.label}
              className="surface-card rounded-2xl px-4 py-4 text-center shadow-sm sm:px-5 sm:py-5"
            >
              <div className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--text-muted)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Smoothly Gliding Infinite Slider Strip */}
      <div className="relative mt-14 overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-4 sm:mt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
          style={{
            background: 'linear-gradient(to right, var(--marquee-fade), transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
          style={{
            background: 'linear-gradient(to left, var(--marquee-fade), transparent)',
          }}
        />

        <div className="marquee-track flex items-center">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex shrink-0 items-center gap-8 pr-8">
              {MARQUEE_STYLES.map((item) => (
                <div
                  key={`${dupIdx}-${item}`}
                  className="flex items-center gap-8 text-xs font-bold tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                >
                  <span className="flex items-center gap-3 whitespace-nowrap">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    {item}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
