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
          Original immersive style: banner fills the section,
          text anchored bottom-left, cover art bottom-right,
          thumbnail nav along the bottom edge.
      ══════════════════════════════════════════════════════════ */}
      <div className="hidden lg:block relative overflow-hidden h-[68vh] max-h-[760px] min-h-[520px]">

        {/* ── Animated banner background ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`dbg-${idx}`}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src={manga.bannerImage}
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
              aria-hidden
            />
            {/* Uniform dark veil — keeps image readable as atmosphere, not distraction */}
            <div className="absolute inset-0 bg-black/30" />
            {/* Bottom: text zone needs maximum contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            {/* Left: text column opaque, right: banner bleeds through */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            {/* Top: blends with site header chrome */}
            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* ── Thin progress bar ── */}
        <div className="absolute top-0 inset-x-0 h-[2px] z-30 bg-white/10">
          <div className="h-full bg-gradient-accent" style={{ width: `${progress}%` }} />
        </div>

        {/* ── All content anchored to bottom ── */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end container mx-auto px-6 xl:px-8 max-w-7xl">

          {/* Main row: text left · cover right */}
          <div className="flex items-end gap-10 xl:gap-14 pb-5">

            {/* ── Text column ── */}
            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`dtext-${idx}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {/* Eyebrow */}
                  <p className="text-[11px] font-bold uppercase tracking-widest text-accent-secondary mb-3">
                    Featured
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${status.cls}`}>
                      {status.label}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-accent-primary/40 bg-accent-primary/15 text-accent-primary">
                      {manga.type}
                    </span>
                    {manga.genres.slice(0, 3).map(g => (
                      <span key={g} className="text-[11px] px-2.5 py-1 rounded-lg border border-white/15 bg-white/8 text-white/65">
                        {g}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h1 className="font-heading text-4xl xl:text-5xl font-bold text-white leading-tight tracking-tight mb-3 max-w-2xl drop-shadow-lg">
                    {manga.title}
                  </h1>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center gap-5 mb-3 text-sm text-white/55">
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
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-5 max-w-xl drop-shadow-sm">
                    {manga.synopsis}
                  </p>

                  {/* CTA buttons */}
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/manga/${manga.slug}/${manga.chapters[0]?.id}`}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-accent text-white font-semibold text-sm hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-accent-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <BookOpen className="w-4 h-4 flex-shrink-0" />
                      Start Reading
                    </Link>
                    <Link
                      href={`/manga/${manga.slug}`}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-white/20 bg-white/8 text-white font-semibold text-sm hover:bg-white/15 active:scale-[0.98] transition-all backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      View Details
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ── Cover card ── */}
            <div className="flex-shrink-0 pb-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`dcover-${idx}`}
                  className="relative"
                  initial={{ opacity: 0, scale: 0.92, y: 14 }}
                  animate={{ opacity: 1, scale: 1,    y: 0  }}
                  exit={{    opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {/* Soft glow behind the book */}
                  <div className="absolute -inset-6 bg-accent-primary/20 blur-2xl rounded-full pointer-events-none" />
                  {/* Cover */}
                  <div
                    className="relative rounded-xl overflow-hidden shadow-2xl shadow-black/60 ring-1 ring-white/15"
                    style={{ width: 'clamp(148px, 13vw, 196px)', aspectRatio: '3/4' }}
                  >
                    <Image
                      src={manga.coverImage}
                      alt={manga.title}
                      fill
                      className="object-cover object-top"
                      sizes="196px"
                      priority
                    />
                    {/* Book spine shadow */}
                    <div className="absolute inset-0 shadow-[inset_6px_0_16px_rgba(0,0,0,0.45)]" />
                    {/* Status chip at bottom of cover */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent pt-8 pb-2.5 px-2.5">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-1.5 py-[3px] rounded border ${status.cls}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ── Thumbnail navigation strip ── */}
          <div className="flex items-center gap-2 pb-5">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex-shrink-0 p-1.5 rounded-lg bg-white/10 text-white/55 hover:bg-white/20 hover:text-white transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {featured.map((item, i) => (
              <button
                key={item.id}
                onClick={() => goTo(i)}
                aria-label={item.title}
                aria-current={i === idx ? 'true' : undefined}
                title={item.title}
                className={[
                  'relative flex-shrink-0 rounded-md overflow-hidden transition-all duration-300',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                  i === idx
                    ? 'ring-2 ring-white/70 shadow-lg scale-[1.07] opacity-100'
                    : 'opacity-40 hover:opacity-70 hover:scale-[1.04]',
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

            <button
              onClick={next}
              aria-label="Next"
              className="flex-shrink-0 p-1.5 rounded-lg bg-white/10 text-white/55 hover:bg-white/20 hover:text-white transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="ml-2 text-xs text-white/35 tabular-nums">
              {idx + 1} / {total}
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
