"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Info } from 'lucide-react';
import { MangaTitle } from '@/lib/types';

interface HeroCarouselProps {
  featured: MangaTitle[];
}

export function HeroCarousel({ featured }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  }, [featured.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  }, [featured.length]);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  if (!featured.length) return null;

  const current = featured[currentIndex];

  return (
    <div 
      className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[80vh] min-h-[500px] overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={current.bannerImage}
            alt={current.title}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-transparent sm:via-bg-primary/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/80 to-transparent sm:w-2/3" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-col justify-end pb-16 sm:pb-24 lg:pb-32 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-bold uppercase tracking-wider border border-accent-primary/30">
                {current.type}
              </span>
              {current.genres.slice(0, 3).map(genre => (
                <span key={genre} className="px-3 py-1 rounded-full glass text-text-primary text-xs font-medium">
                  {genre}
                </span>
              ))}
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight tracking-tight drop-shadow-lg">
              {current.title}
            </h1>

            <p className="text-text-secondary text-sm sm:text-base mb-8 line-clamp-3 sm:line-clamp-4 max-w-xl drop-shadow-md">
              {current.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href={`/manga/${current.slug}/${current.chapters[0]?.id}`}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-accent text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
              >
                <Play className="w-5 h-5 fill-current" />
                Read Now
              </Link>
              <Link 
                href={`/manga/${current.slug}`}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-colors"
              >
                <Info className="w-5 h-5" />
                Details
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex items-center gap-4 z-20 hidden sm:flex">
        <button 
          onClick={prevSlide}
          className="p-3 rounded-full glass text-white hover:bg-white/20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-2">
          {featured.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === currentIndex ? 'bg-accent-primary w-8' : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <button 
          onClick={nextSlide}
          className="p-3 rounded-full glass text-white hover:bg-white/20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
