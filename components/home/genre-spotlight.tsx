"use client";

import Link from 'next/link';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { MangaTitle, Genre } from '@/lib/types';
import { MangaCard } from '@/components/manga/manga-card';

interface GenreSpotlightProps {
  mangas: MangaTitle[];
  genre: Genre;
}

export function GenreSpotlight({ mangas, genre }: GenreSpotlightProps) {
  const filtered = mangas.filter(m => m.genres.includes(genre)).slice(0, 6);

  if (!filtered.length) return null;

  return (
    <section className="py-8 sm:py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-success/10 text-success">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
              Spotlight: <span className="text-gradient">{genre}</span>
            </h2>
          </div>
          <Link 
            href={`/browse?genre=${genre}`} 
            className="flex items-center gap-1 text-sm font-medium text-success hover:text-success/80 transition-colors group"
          >
            Explore More
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
          {filtered.map((manga, index) => (
            <motion.div 
              key={manga.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <MangaCard manga={manga} layout="compact" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
