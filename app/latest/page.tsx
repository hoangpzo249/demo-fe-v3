"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Filter, ArrowUpRight } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import { MangaGrid } from '@/components/manga/manga-grid';
import Link from 'next/link';

export default function LatestUpdatesPage() {
  const [filter, setFilter] = useState<'all' | 'manga' | 'manhwa' | 'manhua'>('all');

  // Sort by latest chapter update date (mocked by using the first chapter's releaseDate or just randomizing slightly for demo)
  const latestManga = [...MOCK_MANGA]
    .sort((a, b) => {
      const dateA = new Date(a.chapters[0]?.uploadDate || a.lastUpdated).getTime();
      const dateB = new Date(b.chapters[0]?.uploadDate || b.lastUpdated).getTime();
      return dateB - dateA;
    })
    .filter(m => filter === 'all' || m.type.toLowerCase() === filter);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-2 flex items-center gap-3">
            <Clock className="w-8 h-8 text-accent-primary" />
            Latest Updates
          </h1>
          <p className="text-text-secondary">
            Stay up-to-date with the newest chapters and releases.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <Filter className="w-5 h-5 text-text-muted mr-2 shrink-0" />
          {(['all', 'manga', 'manhwa', 'manhua'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                filter === type
                  ? 'bg-accent-primary text-white shadow-md shadow-accent-primary/20'
                  : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border border-border-subtle'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {/* Group by date (mocked for demo) */}
        {['Today', 'Yesterday', 'Earlier This Week'].map((group, groupIndex) => {
          // Distribute mock data across groups
          const groupData = latestManga.slice(groupIndex * 6, (groupIndex + 1) * 6);
          
          if (groupData.length === 0) return null;

          return (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: groupIndex * 0.1 }}
            >
              <h2 className="font-heading text-xl font-bold text-text-primary mb-4 flex items-center gap-2 border-b border-border-subtle pb-2">
                {group}
                <span className="text-sm font-normal text-text-muted bg-bg-secondary px-2 py-0.5 rounded-full">
                  {groupData.length}
                </span>
              </h2>
              <MangaGrid mangas={groupData} layout="grid" />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <button className="px-8 py-3 rounded-xl bg-bg-secondary border border-border-subtle text-text-primary font-semibold hover:bg-bg-tertiary transition-colors flex items-center gap-2 group">
          Load More Updates
          <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
