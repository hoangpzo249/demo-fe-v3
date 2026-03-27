"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Trash2, BookOpen } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import { useBookmarkStore } from '@/stores/bookmark-store';
import { MangaGrid } from '@/components/manga/manga-grid';
import Link from 'next/link';

export default function BookmarksPage() {
  const { bookmarks, removeBookmark } = useBookmarkStore();
  const [mounted, setMounted] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'az' | 'rating'>('recent');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
        <div className="animate-pulse space-y-8">
          <div className="h-10 w-48 bg-bg-secondary rounded-xl" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-bg-secondary rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const bookmarkedManga = bookmarks
    .map(b => MOCK_MANGA.find(m => m.id === b.mangaId))
    .filter((m): m is typeof MOCK_MANGA[0] => m !== undefined)
    .sort((a, b) => {
      if (sortBy === 'recent') {
        const aDate = bookmarks.find(bk => bk.mangaId === a.id)?.addedAt || '';
        const bDate = bookmarks.find(bk => bk.mangaId === b.id)?.addedAt || '';
        return new Date(bDate).getTime() - new Date(aDate).getTime();
      }
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-2 flex items-center gap-3">
            <Heart className="w-8 h-8 text-accent-primary fill-accent-primary/20" />
            My Bookmarks
          </h1>
          <p className="text-text-secondary">
            You have {bookmarks.length} saved titles in your collection.
          </p>
        </div>

        {bookmarks.length > 0 && (
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <span className="text-sm font-medium text-text-secondary whitespace-nowrap">Sort by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-bg-tertiary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent-primary"
            >
              <option value="recent">Recently Added</option>
              <option value="az">Alphabetical (A-Z)</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        )}
      </div>

      {bookmarkedManga.length > 0 ? (
        <MangaGrid mangas={bookmarkedManga} layout="grid" />
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 mb-6 rounded-full bg-bg-tertiary flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-text-muted" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">No bookmarks yet</h3>
          <p className="text-text-secondary max-w-md mb-8">
            Start exploring our library and save your favorite titles to read them later.
          </p>
          <Link 
            href="/browse"
            className="px-8 py-3 rounded-xl bg-gradient-accent text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
          >
            Browse Library
          </Link>
        </div>
      )}
    </div>
  );
}
