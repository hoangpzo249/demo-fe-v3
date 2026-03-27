"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Trash2, History as HistoryIcon, ArrowRight } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import { useHistoryStore } from '@/stores/history-store';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';

export default function HistoryPage() {
  const { history, clearHistory, removeHistoryEntry } = useHistoryStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
        <div className="animate-pulse space-y-8">
          <div className="h-10 w-48 bg-bg-secondary rounded-xl" />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 bg-bg-secondary rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const historyEntries = history
    .map(entry => {
      const manga = MOCK_MANGA.find(m => m.id === entry.mangaId);
      if (!manga) return null;
      const chapter = manga.chapters.find(c => c.id === entry.chapterId);
      const progress = chapter ? (entry.page / chapter.pages) * 100 : 0;
      return { ...entry, manga, chapter, progress };
    })
    .filter((e): e is NonNullable<typeof e> => e !== null)
    .sort((a, b) => new Date(b.readAt).getTime() - new Date(a.readAt).getTime());

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-2 flex items-center gap-3">
            <Clock className="w-8 h-8 text-accent-primary" />
            Reading History
          </h1>
          <p className="text-text-secondary">
            Pick up right where you left off.
          </p>
        </div>

        {historyEntries.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your reading history?')) {
                clearHistory();
              }
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border-subtle text-text-secondary hover:text-accent-danger hover:border-accent-danger transition-colors text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" />
            Clear History
          </button>
        )}
      </div>

      {historyEntries.length > 0 ? (
        <div className="space-y-4">
          <AnimatePresence>
            {historyEntries.map((entry, index) => (
              <motion.div
                key={`${entry.mangaId}-${entry.chapterId}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-bg-secondary border border-border-subtle hover:border-accent-primary/50 transition-colors"
              >
                <Link href={`/manga/${entry.manga.slug}`} className="shrink-0 relative w-16 h-24 sm:w-20 sm:h-28 rounded-xl overflow-hidden shadow-md">
                  <Image
                    src={entry.manga.coverImage}
                    alt={entry.manga.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 64px, 80px"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link href={`/manga/${entry.manga.slug}`}>
                    <h3 className="font-heading text-lg font-bold text-text-primary truncate hover:text-accent-primary transition-colors">
                      {entry.manga.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-text-secondary mt-1">
                    {entry.chapter ? `Chapter ${entry.chapter.number}: ${entry.chapter.title}` : 'Unknown Chapter'}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(entry.readAt), { addSuffix: true })}
                    </span>
                    {entry.progress > 0 && (
                      <span className="flex items-center gap-1">
                        <div className="w-16 h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent-primary rounded-full" 
                            style={{ width: `${entry.progress}%` }}
                          />
                        </div>
                        {Math.round(entry.progress)}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                  <Link
                    href={`/manga/${entry.manga.slug}/${entry.chapterId}`}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-accent-primary/10 text-accent-primary hover:bg-accent-primary hover:text-white font-semibold transition-colors"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => removeHistoryEntry(entry.mangaId)}
                    className="p-2.5 rounded-xl text-text-muted hover:text-accent-danger hover:bg-accent-danger/10 transition-colors"
                    title="Remove from history"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 mb-6 rounded-full bg-bg-tertiary flex items-center justify-center">
            <HistoryIcon className="w-10 h-10 text-text-muted" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">No reading history</h3>
          <p className="text-text-secondary max-w-md mb-8">
            You haven&apos;t read any chapters yet. Start reading to see your history here.
          </p>
          <Link 
            href="/browse"
            className="px-8 py-3 rounded-xl bg-gradient-accent text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
          >
            Find Something to Read
          </Link>
        </div>
      )}
    </div>
  );
}
