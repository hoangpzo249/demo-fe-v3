"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, TrendingUp, Star, Eye, Flame, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import Link from 'next/link';
import Image from 'next/image';

type TimeFrame = 'daily' | 'weekly' | 'monthly' | 'all-time';
type Category = 'popular' | 'trending' | 'top-rated';

export default function RankingPage() {
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('weekly');
  const [category, setCategory] = useState<Category>('popular');

  const getRankedManga = () => {
    let sorted = [...MOCK_MANGA];
    
    switch (category) {
      case 'popular':
        sorted.sort((a, b) => b.viewCount - a.viewCount);
        break;
      case 'trending':
        sorted = sorted.filter(m => m.trending).sort((a, b) => b.viewCount - a.viewCount);
        break;
      case 'top-rated':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
    }

    return sorted.slice(0, 10); // Top 10
  };

  const rankedManga = getRankedManga();

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="w-6 h-6 text-yellow-400" />;
    if (index === 1) return <Trophy className="w-6 h-6 text-gray-400" />;
    if (index === 2) return <Trophy className="w-6 h-6 text-amber-600" />;
    return <span className="text-xl font-bold text-text-muted w-6 text-center">{index + 1}</span>;
  };

  const getTrendIcon = (index: number) => {
    // Mock trend data
    const trend = index % 3;
    if (trend === 0) return <ArrowUp className="w-4 h-4 text-green-500" />;
    if (trend === 1) return <Minus className="w-4 h-4 text-text-muted" />;
    return <ArrowDown className="w-4 h-4 text-red-500" />;
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-2 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-accent-primary" />
            Rankings
          </h1>
          <p className="text-text-secondary">
            Discover the most popular and highly-rated titles.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="flex bg-bg-secondary p-1 rounded-xl border border-border-subtle overflow-x-auto scrollbar-hide">
            {(['popular', 'trending', 'top-rated'] as Category[]).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  category === cat 
                    ? 'bg-bg-primary text-text-primary shadow-sm' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
                }`}
              >
                {cat === 'popular' && <Eye className="w-4 h-4" />}
                {cat === 'trending' && <Flame className="w-4 h-4" />}
                {cat === 'top-rated' && <Star className="w-4 h-4" />}
                {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>

          <div className="flex bg-bg-secondary p-1 rounded-xl border border-border-subtle overflow-x-auto scrollbar-hide">
            {(['daily', 'weekly', 'monthly', 'all-time'] as TimeFrame[]).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeFrame(tf)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  timeFrame === tf 
                    ? 'bg-bg-primary text-text-primary shadow-sm' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
                }`}
              >
                {tf.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-bg-secondary rounded-2xl border border-border-subtle overflow-hidden">
        <div className="hidden sm:grid grid-cols-[auto_1fr_auto] gap-4 p-4 border-b border-border-subtle text-sm font-semibold text-text-secondary uppercase tracking-wider">
          <div className="w-16 text-center">Rank</div>
          <div>Title</div>
          <div className="w-32 text-right">Score</div>
        </div>

        <div className="divide-y divide-border-subtle">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${category}-${timeFrame}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {rankedManga.map((manga, index) => (
                <Link
                  key={manga.id}
                  href={`/manga/${manga.slug}`}
                  className="group flex flex-col sm:grid sm:grid-cols-[auto_1fr_auto] gap-4 p-4 hover:bg-bg-tertiary transition-colors items-center relative"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="flex flex-col items-center justify-center w-12 sm:w-16 shrink-0">
                      {getRankIcon(index)}
                      <div className="flex items-center gap-1 mt-1 text-xs">
                        {getTrendIcon(index)}
                      </div>
                    </div>
                    <div className="relative w-16 h-24 sm:w-14 sm:h-20 rounded-lg overflow-hidden shrink-0 shadow-md sm:hidden">
                      <Image
                        src={manga.coverImage}
                        alt={manga.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full min-w-0">
                    <div className="relative w-14 h-20 rounded-lg overflow-hidden shrink-0 shadow-md hidden sm:block">
                      <Image
                        src={manga.coverImage}
                        alt={manga.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="56px"
                      />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1">
                      <h3 className="font-heading text-lg font-bold text-text-primary truncate group-hover:text-accent-primary transition-colors">
                        {manga.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-text-secondary mt-1">
                        <span className="px-2 py-0.5 rounded bg-bg-primary border border-border-subtle text-xs">
                          {manga.type}
                        </span>
                        <span className="truncate">{manga.author}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2 sm:hidden">
                        {manga.genres.slice(0, 3).map(g => (
                          <span key={g} className="text-xs text-text-muted">#{g}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-32 mt-4 sm:mt-0 border-t sm:border-t-0 border-border-subtle pt-4 sm:pt-0">
                    <div className="flex sm:hidden gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        {manga.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {(manga.viewCount / 1000000).toFixed(1)}M
                      </span>
                    </div>
                    
                    <div className="hidden sm:flex flex-col items-end">
                      {category === 'top-rated' ? (
                        <div className="flex items-center gap-1 text-lg font-bold text-text-primary">
                          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                          {manga.rating}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-lg font-bold text-text-primary">
                          <Eye className="w-5 h-5 text-accent-primary" />
                          {(manga.viewCount / 1000000).toFixed(1)}M
                        </div>
                      )}
                      <div className="text-xs text-text-muted mt-1">
                        {category === 'top-rated' ? `${(manga.viewCount / 1000).toFixed(0)}k ratings` : 'Views'}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
