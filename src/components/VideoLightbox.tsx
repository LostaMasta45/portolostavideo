import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowUpRight,
  CheckCircle2,
  Columns2,
} from 'lucide-react';
import { PortfolioVideo, buildWhatsAppLink } from '../data/portfolio';

type CompareMode = 'split' | 'after' | 'before';

interface VideoLightboxProps {
  video: PortfolioVideo | null;
  playlist: PortfolioVideo[];
  onClose: () => void;
  onChangeVideo: (video: PortfolioVideo) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export function VideoLightbox({
  video,
  playlist,
  onClose,
  onChangeVideo,
}: VideoLightboxProps) {
  const afterRef = useRef<HTMLVideoElement | null>(null);
  const beforeRef = useRef<HTMLVideoElement | null>(null);

  const hasBeforeAfter = Boolean(video?.beforeVideoUrl);
  const [compareMode, setCompareMode] = useState<CompareMode>('split');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentIndex = video ? playlist.findIndex((item) => item.id === video.id) : -1;

  // Reset default mode when switching video: Split for Talking-Head Before/After, After for others
  useEffect(() => {
    if (!video) return;
    setCompareMode(video.beforeVideoUrl ? 'split' : 'after');
    setCurrentTime(0);
    setDuration(0);
  }, [video?.id, video?.beforeVideoUrl]);

  const goPrev = () => {
    if (!playlist.length || currentIndex < 0) return;
    const nextIdx = (currentIndex - 1 + playlist.length) % playlist.length;
    onChangeVideo(playlist[nextIdx]);
  };

  const goNext = () => {
    if (!playlist.length || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % playlist.length;
    onChangeVideo(playlist[nextIdx]);
  };

  const cycleCompareMode = () => {
    if (!hasBeforeAfter) return;
    setCompareMode((prev) => (prev === 'split' ? 'after' : prev === 'after' ? 'before' : 'split'));
  };

  // Sync audio routing whenever compareMode or isMuted changes (zero double-audio echo!)
  useEffect(() => {
    const a = afterRef.current;
    const b = beforeRef.current;
    if (a) {
      a.muted = isMuted || compareMode === 'before';
    }
    if (b) {
      b.muted = isMuted || compareMode !== 'before';
    }
  }, [compareMode, isMuted, video?.id]);

  // Start playback smoothly when video changes
  useEffect(() => {
    if (!video) return;
    const a = afterRef.current;
    const b = beforeRef.current;
    if (!a) return;

    a.currentTime = 0;
    if (b) b.currentTime = 0;
    a.muted = isMuted || (video.beforeVideoUrl ? false : false);
    if (b) b.muted = true;

    const pA = a.play();
    if (b) {
      b.play().catch(() => {});
    }
    if (pA !== undefined) {
      pA
        .then(() => setIsPlaying(true))
        .catch(() => {
          a.muted = true;
          if (b) b.muted = true;
          setIsMuted(true);
          a.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          if (b) b.play().catch(() => {});
        });
    }
  }, [video?.id]);

  // Keyboard shortcuts + body scroll lock
  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key.toLowerCase() === 'b' && hasBeforeAfter) cycleCompareMode();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  });

  const togglePlay = () => {
    const a = afterRef.current;
    const b = beforeRef.current;
    if (!a) return;
    if (a.paused) {
      if (b && Math.abs(b.currentTime - a.currentTime) > 0.12) {
        b.currentTime = a.currentTime;
      }
      a.play().then(() => setIsPlaying(true)).catch(() => {});
      if (b) b.play().catch(() => {});
    } else {
      a.pause();
      if (b) b.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    if (afterRef.current) afterRef.current.currentTime = nextTime;
    if (beforeRef.current) beforeRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const t = e.currentTarget.currentTime;
    setCurrentTime(t);
    // Keep before video frame-locked with after video (drift guard > 0.18s)
    const b = beforeRef.current;
    if (b && Math.abs(b.currentTime - t) > 0.18) {
      b.currentTime = t;
    }
  };

  const waHref = video
    ? buildWhatsAppLink(
        `Halo Losta Masta! Aku suka gaya video "${video.title}" (${video.styleTag}). Mau request edit gaya kayak gini, boleh info slotnya?`
      )
    : '#';

  const isSplit = hasBeforeAfter && compareMode === 'split';

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview video ${video.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030407]/92 p-2.5 backdrop-blur-2xl sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[94vh] w-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0B0D14] shadow-[0_32px_100px_rgba(0,0,0,0.85)] lg:flex-row ${
              isSplit ? 'max-w-6xl' : 'max-w-4xl'
            }`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup preview"
              className="absolute top-3.5 right-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white/85 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Column: Video Stage (Single or Synchronized Split Before/After) */}
            <div
              className={`relative flex flex-col items-center justify-center bg-black px-3 pt-4 pb-3 sm:px-5 sm:py-5 ${
                isSplit ? 'lg:w-[62%]' : 'lg:w-[48%]'
              }`}
            >
              {/* Mode Switcher Bar for Talking-Head Before/After */}
              {hasBeforeAfter && (
                <div className="mb-3 flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] p-1">
                  {(
                    [
                      { id: 'split', label: 'Split Before / After' },
                      { id: 'after', label: 'After (60fps)' },
                      { id: 'before', label: 'Before (RAW)' },
                    ] as const
                  ).map((mode) => {
                    const active = compareMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setCompareMode(mode.id)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-all sm:px-3.5 sm:text-xs ${
                          active
                            ? 'bg-[#E6BE6C] text-[#090B10] shadow-[0_0_16px_rgba(230,190,108,0.35)]'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Video Frame(s) — Always mount both when hasBeforeAfter so switching is 0ms instant & synced! */}
              <div
                className={`relative flex w-full items-center justify-center gap-2.5 sm:gap-4 ${
                  isSplit ? 'max-w-[640px]' : 'max-w-[340px]'
                }`}
              >
                {/* BEFORE (RAW) Video Pane */}
                {hasBeforeAfter && (
                  <div
                    className={`relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/15 bg-[#050609] shadow-2xl ${
                      compareMode === 'after'
                        ? 'pointer-events-none absolute h-0 w-0 opacity-0'
                        : isSplit
                          ? 'w-1/2 max-h-[46vh] sm:max-h-[54vh] lg:max-h-[68vh]'
                          : 'w-[62%] max-w-[280px] sm:w-full sm:max-w-[340px] max-h-[50vh] lg:max-h-[70vh]'
                    }`}
                  >
                    <video
                      ref={beforeRef}
                      key={video.beforeVideoUrl}
                      src={video.beforeVideoUrl}
                      poster={video.beforePosterUrl}
                      loop
                      playsInline
                      preload="auto"
                      onClick={togglePlay}
                      className="h-full w-full cursor-pointer object-cover"
                    />
                    <span className="pointer-events-none absolute top-2 left-2 rounded-full border border-white/20 bg-black/75 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-white/90 uppercase backdrop-blur-md sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
                      BEFORE · RAW
                    </span>
                  </div>
                )}

                {/* AFTER (60FPS EDIT) Video Pane */}
                <div
                  className={`relative aspect-[9/16] overflow-hidden rounded-2xl border bg-[#050609] shadow-2xl ${
                    hasBeforeAfter && compareMode === 'before'
                      ? 'pointer-events-none absolute h-0 w-0 opacity-0'
                      : isSplit
                        ? 'w-1/2 max-h-[46vh] sm:max-h-[54vh] border-[#E6BE6C]/50 shadow-[0_0_32px_rgba(230,190,108,0.16)] lg:max-h-[68vh]'
                        : 'w-[62%] max-w-[280px] sm:w-full sm:max-w-[340px] max-h-[50vh] border-white/12 lg:max-h-[70vh]'
                  }`}
                >
                  <video
                    ref={afterRef}
                    key={video.videoUrl}
                    src={video.videoUrl}
                    poster={video.posterUrl}
                    loop
                    playsInline
                    preload="auto"
                    onClick={togglePlay}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                  {hasBeforeAfter && (
                    <span className="pointer-events-none absolute top-2 left-2 rounded-full bg-[#E6BE6C] px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-[#090B10] uppercase shadow-md sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
                      AFTER · 60FPS
                    </span>
                  )}
                  {isMuted && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMute();
                      }}
                      className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-[#E6BE6C] backdrop-blur-md hover:bg-black"
                    >
                      <VolumeX className="h-3 w-3" />
                      Nyalakan Suara
                    </button>
                  )}
                </div>
              </div>

              {/* Unified Synced Scrubber & Transport Controls */}
              <div className="mt-3 w-full max-w-[640px] rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                <input
                  type="range"
                  min={0}
                  max={duration || 1}
                  step={0.05}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Seek video timeline"
                  className="mb-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#E6BE6C]"
                />
                <div className="flex items-center justify-between text-xs text-white/85">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 transition-colors hover:bg-[#E6BE6C] hover:text-[#090B10]"
                    >
                      {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 transition-colors hover:bg-white/25"
                    >
                      {isMuted ? <VolumeX className="h-3.5 w-3.5 text-rose-400" /> : <Volume2 className="h-3.5 w-3.5 text-[#E6BE6C]" />}
                    </button>
                    <span className="font-mono text-[11px] text-white/70">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {hasBeforeAfter && (
                      <span className="hidden text-[10px] text-white/50 sm:inline">
                        Audio: {compareMode === 'before' ? 'RAW Asli' : 'Edited + SFX'}
                      </span>
                    )}
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#E6BE6C]">
                      {video.fps}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Project Specs & Conversion CTA */}
            <div className="flex flex-1 flex-col justify-between overflow-y-auto p-5 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#E6BE6C]/35 bg-[#E6BE6C]/10 px-3 py-1 text-[11px] font-semibold text-[#F6DC9D]">
                    {video.categoryLabel}
                  </span>
                  {hasBeforeAfter && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                      <Columns2 className="h-3 w-3" />
                      Synced Before/After
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {video.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#E6BE6C]/90">{video.subtitle}</p>

                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {video.description}
                </p>

                <div className="mt-5 space-y-2">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">
                    Detail Gaya Ini
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {video.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/85"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E6BE6C]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E6BE6C] px-5 py-3.5 text-sm font-bold text-[#090B10] shadow-[0_0_28px_rgba(230,190,108,0.28)] transition-all hover:bg-[#F6DC9D]"
                >
                  Mau Edit Gaya Ini? Chat Losta via WA
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                {playlist.length > 1 && (
                  <div className="mt-4 flex items-center justify-between text-xs text-white/55">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Sebelumnya
                    </button>
                    <span className="font-mono text-[11px]">
                      {currentIndex + 1} / {playlist.length}
                    </span>
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      Berikutnya
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
