"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Star, Eye, Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';
import { MangaTitle } from '@/lib/types';

interface HeroCarouselProps {
  featured: MangaTitle[];
}

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

const STATUS: Record<string, { label: string; cls: string }> = {
  ongoing:   { label: 'Ongoing',   cls: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30' },
  completed: { label: 'Completed', cls: 'text-sky-400 bg-sky-400/10 border-sky-400/30' },
  hiatus:    { label: 'On Hiatus', cls: 'text-amber-400 bg-amber-400/10 border-amber-400/30' },
};

const INTERVAL = 6000;
const TICK     = 40;

export function HeroCarousel({ featured }: HeroCarouselProps) {
  const [idx, setIdx]       = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);

  const total = featured.length;

  const goTo = useCallback((i: number) => { setIdx(i); setProgress(0); }, []);
  const next  = useCallback(() => { setIdx(c => (c + 1) % total); setProgress(0); }, [total]);
  const prev  = useCallback(() => { setIdx(c => (c - 1 + total) % total); setProgress(0); }, [total]);

  useEffect(() => {
    if (paused) return;
    setProgress(0);
    const step = (TICK / INTERVAL) * 100;
    const pi = setInterval(() => setProgress(v => Math.min(v + step, 100)), TICK);
    const ti = setInterval(next, INTERVAL);
    return () => { clearInterval(pi); clearInterval(ti); };
  }, [paused, next, idx]);

  if (!total) return null;

  const manga  = featured[idx];
  const status = STATUS[manga.status] ?? STATUS.ongoing;

  return (
    <section
      className="w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={e => setTouchX(e.touches[0].clientX)}
      onTouchEnd={e => {
        if (touchX === null) return;
        const d = touchX - e.changedTouches[0].clientX;
        if (Math.abs(d) > 44) d > 0 ? next() : prev();
        setTouchX(null);
      }}
    >

      {/* ══════════════════════════════════════════════════════════
          MOBILE / TABLET  (below lg)
          The cover IS the hero. Info overlays the bottom via gradient.
          Feels like a native manga reading app.
      ══════════════════════════════════════════════════════════ */}
      <div
        className="lg:hidden relative overflow-hidden bg-black"
        style={{ height: '82svh', minHeight: '500px', maxHeight: '760px' }}
      >
        {/* Thin progress bar along the top edge */}
        <div className="absolute top-0 inset-x-0 h-[2px] z-30 bg-white/10">
          <div className="h-full bg-white/70" style={{ width: `${progress}%` }} />
        </div>

        {/* Cover image — fills the entire card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`mc-${idx}`}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <Image
              src={manga.coverImage}
              alt={manga.title}
              fill
              className="object-cover object-top"
              sizes="100vw"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient — transparent top → opaque black bottom */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.60) 28%, rgba(0,0,0,0.08) 52%, rgba(0,0,0,0.28) 100%)',
          }}
        />

        {/* Info overlay — pinned to the bottom */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`minfo-${idx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-[3px] rounded-md border ${status.cls}`}>
                  {status.label}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-[3px] rounded-md border border-white/25 bg-white/10 text-white/90">
                  {manga.type}
                </span>
                {manga.genres.slice(0, 2).map(g => (
                  <span key={g} className="text-[10px] px-2 py-[3px] rounded-md border border-white/15 bg-black/20 text-white/60">
                    {g}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="font-heading text-[1.4rem] sm:text-2xl font-bold text-white leading-snug mb-1.5 line-clamp-2 drop-shadow-md">
                {manga.title}
              </h1>

              {/* Stats */}
              <div className="flex items-center gap-3.5 mb-4 text-[11px] text-white/55">
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-3 h-3 fill-current" />
                  {manga.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  {manga.totalChapters} ch
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {fmt(manga.viewCount)}
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2.5 mb-4">
                <Link
                  href={`/manga/${manga.slug}/${manga.chapters[0]?.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-white/90 active:scale-[0.97] transition-all"
                >
                  <BookOpen className="w-4 h-4 flex-shrink-0" />
                  Read Now
                </Link>
                <Link
                  href={`/manga/${manga.slug}`}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-white/25 bg-black/25 text-white font-semibold text-sm hover:bg-white/15 active:scale-[0.97] transition-all backdrop-blur-sm"
                >
                  Details
                </Link>
              </div>

              {/* Slide indicator dots */}
              <div className="flex items-center justify-center gap-2">
                {featured.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === idx ? 'true' : undefined}
                    className={`rounded-full transition-all duration-300 ${
                      i === idx
                        ? 'w-5 h-1.5 bg-white'
                        : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Side arrow buttons — subtle, always reachable */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-2 top-[42%] -translate-y-1/2 z-20 p-2 rounded-full bg-black/20 text-white/50 hover:bg-black/45 hover:text-white transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-2 top-[42%] -translate-y-1/2 z-20 p-2 rounded-full bg-black/20 text-white/50 hover:bg-black/45 hover:text-white transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════════
          DESKTOP  (lg and up)
          Left: single tall cover card with nav arrows.
          Right: structured info + cover thumbnail strip.
          No blurred banner noise — clean and editorial.
      ══════════════════════════════════════════════════════════ */}
      <div className="hidden lg:grid lg:grid-cols-[auto_1fr] items-center gap-10 xl:gap-14 container mx-auto px-6 xl:px-8 max-w-7xl py-10">

        {/* ── Cover card ── */}
        <div
          className="relative flex-shrink-0"
          style={{ width: 'clamp(210px, 18vw, 268px)' }}
        >
          {/* Soft ambient glow behind the card */}
          <div className="absolute -inset-10 bg-accent-primary/10 blur-3xl rounded-full -z-10 pointer-events-none" />

          {/* Progress bar sits on top of the card */}
          <div className="absolute top-0 inset-x-0 h-[2px] z-20 rounded-t-2xl overflow-hidden bg-white/10">
            <div className="h-full bg-accent-primary" style={{ width: `${progress}%` }} />
          </div>

          {/* Card itself */}
          <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/35 ring-1 ring-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`dc-${idx}`}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <Image
                  src={manga.coverImage}
                  alt={manga.title}
                  fill
                  className="object-cover object-top"
                  sizes="268px"
                  priority
                />
                {/* Book spine depth */}
                <div className="absolute inset-0 shadow-[inset_6px_0_18px_rgba(0,0,0,0.38)]" />
                {/* Status badge inside the cover at the bottom */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent pt-8 pb-3 px-3">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-[3px] rounded-md border ${status.cls}`}>
                    {status.label}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next floating on either side of the card */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full glass text-text-secondary hover:text-text-primary hover:bg-white/10 transition-all shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full glass text-text-secondary hover:text-text-primary hover:bg-white/10 transition-all shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* ── Info panel ── */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`dinfo-${idx}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Eyebrow label */}
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent-primary mb-3">
                Featured
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${status.cls}`}>
                  {status.label}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-accent-primary/30 bg-accent-primary/10 text-accent-primary">
                  {manga.type}
                </span>
                {manga.genres.slice(0, 3).map(g => (
                  <span key={g} className="text-[11px] px-2.5 py-1 rounded-lg border border-border-subtle bg-bg-tertiary text-text-muted">
                    {g}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="font-heading text-[1.85rem] xl:text-[2.15rem] font-bold text-text-primary leading-tight tracking-tight mb-3 max-w-lg">
                {manga.title}
              </h1>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-text-muted">
                <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {manga.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  {manga.totalChapters} chapters
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  {fmt(manga.viewCount)} views
                </span>
                <span className="flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5" />
                  {fmt(manga.bookmarkCount)}
                </span>
              </div>

              {/* Synopsis */}
              <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-5 max-w-lg">
                {manga.synopsis}
              </p>

              {/* CTA buttons */}
              <div className="flex items-center gap-3 mb-7">
                <Link
                  href={`/manga/${manga.slug}/${manga.chapters[0]?.id}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-semibold text-sm hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-accent-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  <BookOpen className="w-4 h-4 flex-shrink-0" />
                  Start Reading
                </Link>
                <Link
                  href={`/manga/${manga.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl glass text-text-primary font-semibold text-sm hover:bg-white/10 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  View Details
                </Link>
              </div>

              {/* Cover thumbnail strip — the natural navigation for a reading site */}
              <div className="flex items-center gap-2.5">
                {featured.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => goTo(i)}
                    aria-label={item.title}
                    aria-current={i === idx ? 'true' : undefined}
                    title={item.title}
                    className={[
                      'relative flex-shrink-0 rounded-lg overflow-hidden transition-all duration-300',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary',
                      i === idx
                        ? 'ring-2 ring-accent-primary shadow-md shadow-accent-primary/20 scale-105 opacity-100'
                        : 'opacity-40 hover:opacity-75 hover:scale-[1.05]',
                    ].join(' ')}
                    style={{ width: '48px', aspectRatio: '3/4' }}
                  >
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      className="object-cover object-top"
                      sizes="48px"
                    />
                  </button>
                ))}
                <span className="ml-1 text-xs text-text-muted tabular-nums">
                  {idx + 1} / {total}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
