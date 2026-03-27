"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ChevronRight, Flame } from 'lucide-react';
import { MangaTitle } from '@/lib/types';
import { MangaCard } from '@/components/manga/manga-card';

interface TrendingSectionProps {
  trending: MangaTitle[];
}

export function TrendingSection({ trending }: TrendingSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!trending.length) return null;

  return (
    <section className="py-8 sm:py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-accent-primary/10 text-accent-primary">
              <Flame className="w-4 h-4 fill-current" />
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
              Trending Now
            </h2>
          </div>
          <Link 
            href="/ranking" 
            className="flex items-center gap-1 text-sm font-medium text-accent-primary hover:text-accent-secondary transition-colors group"
          >
            View All
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="relative -mx-4 sm:mx-0">
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-3 sm:gap-4 pb-4 px-4 sm:px-0 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {trending.map((manga, index) => (
              <motion.div 
                key={manga.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="w-[148px] sm:w-[176px] lg:w-[200px] shrink-0 snap-start"
              >
                <MangaCard manga={manga} showRank={index + 1} />
              </motion.div>
            ))}
          </div>
          
          {/* Gradient fades for scroll area */}
          <div className="absolute top-0 bottom-8 left-0 w-8 bg-gradient-to-r from-bg-primary to-transparent pointer-events-none sm:hidden" />
          <div className="absolute top-0 bottom-8 right-0 w-12 bg-gradient-to-l from-bg-primary to-transparent pointer-events-none sm:hidden" />
        </div>
      </div>
    </section>
  );
}
