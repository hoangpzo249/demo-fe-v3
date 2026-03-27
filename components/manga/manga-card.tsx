"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Star, Clock, BookOpen } from 'lucide-react';
import { MangaTitle } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

interface MangaCardProps {
  manga: MangaTitle;
  showRank?: number;
  layout?: 'grid' | 'list' | 'compact';
}

export function MangaCard({ manga, showRank, layout = 'grid' }: MangaCardProps) {
  const isList = layout === 'list';
  const isCompact = layout === 'compact';

  if (isList) {
    return (
      <Link href={`/manga/${manga.slug}`}>
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="flex gap-4 p-4 rounded-2xl bg-bg-secondary border border-border-subtle hover:border-accent-primary/30 transition-all shadow-sm hover:shadow-md group"
        >
          <div className="relative w-24 sm:w-32 aspect-[3/4] shrink-0 rounded-xl overflow-hidden shadow-md">
            <Image
              src={manga.coverImage}
              alt={manga.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 96px, 128px"
            />
            {showRank && (
              <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-accent flex items-center justify-center text-white font-bold rounded-br-xl z-10">
                {showRank}
              </div>
            )}
          </div>
          
          <div className="flex flex-col flex-1 min-w-0 py-1">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-text-primary truncate group-hover:text-accent-primary transition-colors">
              {manga.title}
            </h3>
            
            <div className="flex items-center gap-3 mt-1 text-xs sm:text-sm text-text-secondary">
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                {manga.rating}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                {manga.totalChapters} Ch
              </span>
              <span className="flex items-center gap-1 hidden sm:flex">
                <Clock className="w-3.5 h-3.5" />
                {formatDistanceToNow(new Date(manga.lastUpdated), { addSuffix: true })}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-1.5 mt-3">
              <span className="px-2 py-0.5 rounded-md bg-bg-tertiary text-text-primary text-[10px] sm:text-xs font-medium uppercase tracking-wider">
                {manga.type}
              </span>
              {manga.genres.slice(0, 2).map(genre => (
                <span key={genre} className="px-2 py-0.5 rounded-md bg-bg-tertiary/50 text-text-secondary text-[10px] sm:text-xs font-medium">
                  {genre}
                </span>
              ))}
            </div>
            
            <p className="mt-3 text-sm text-text-muted line-clamp-2 hidden sm:block">
              {manga.synopsis}
            </p>
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link href={`/manga/${manga.slug}`} className="group block">
      <motion.div 
        whileHover={{ y: -4 }}
        className="relative flex flex-col h-full"
      >
        <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 border border-border-subtle group-hover:border-accent-primary/30">
          <Image
            src={manga.coverImage}
            alt={manga.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
          
          {showRank && (
            <div className="absolute top-2 left-2 w-8 h-8 bg-gradient-accent flex items-center justify-center text-white font-bold rounded-lg shadow-lg z-10">
              {showRank}
            </div>
          )}
          
          <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider z-10">
            {manga.type}
          </div>
          
          <div className="absolute bottom-0 left-0 w-full p-3 z-10 flex justify-between items-end">
            <div className="flex flex-col gap-1">
              <span className="flex items-center gap-1 text-white text-xs font-medium">
                <Star className="w-3 h-3 text-warning fill-warning" />
                {manga.rating}
              </span>
            </div>
            <span className="text-white/80 text-[10px] font-medium bg-black/40 px-1.5 py-0.5 rounded backdrop-blur-sm">
              Ch {manga.totalChapters}
            </span>
          </div>
        </div>
        
        <div className="mt-3 flex flex-col flex-1">
          <h3 className="font-heading font-semibold text-sm sm:text-base text-text-primary line-clamp-2 group-hover:text-accent-primary transition-colors leading-tight">
            {manga.title}
          </h3>
          {!isCompact && (
            <p className="text-xs text-text-muted mt-1.5 line-clamp-1">
              {manga.genres.slice(0, 2).join(', ')}
            </p>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
