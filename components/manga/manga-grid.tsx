"use client";

import { motion } from 'motion/react';
import { MangaTitle } from '@/lib/types';
import { MangaCard } from './manga-card';

interface MangaGridProps {
  mangas: MangaTitle[];
  layout?: 'grid' | 'list' | 'compact';
  showRank?: boolean;
}

export function MangaGrid({ mangas, layout = 'grid', showRank = false }: MangaGridProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  if (layout === 'list') {
    return (
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4"
      >
        {mangas.map((manga, index) => (
          <motion.div key={manga.id} variants={item}>
            <MangaCard manga={manga} layout="list" showRank={showRank ? index + 1 : undefined} />
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className={`grid gap-4 sm:gap-6 lg:gap-8 ${
        layout === 'compact' 
          ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8' 
          : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
      }`}
    >
      {mangas.map((manga, index) => (
        <motion.div key={manga.id} variants={item}>
          <MangaCard manga={manga} layout={layout} showRank={showRank ? index + 1 : undefined} />
        </motion.div>
      ))}
    </motion.div>
  );
}
