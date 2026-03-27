"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Heart, Share2, Check } from 'lucide-react';
import { MangaTitle } from '@/lib/types';
import { useBookmarkStore } from '@/stores/bookmark-store';
import { useHistoryStore } from '@/stores/history-store';
import { toast } from 'sonner';

interface MangaActionsProps {
  manga: MangaTitle;
}

export function MangaActions({ manga }: MangaActionsProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore();
  const { getHistory } = useHistoryStore();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const bookmarked = mounted ? isBookmarked(manga.id) : false;
  const history = mounted ? getHistory(manga.id) : undefined;

  const firstChapter = manga.chapters[manga.chapters.length - 1];
  const continueChapter = history 
    ? manga.chapters.find(c => c.id === history.chapterId) 
    : undefined;

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(manga.id);
      toast.success(`Removed ${manga.title} from bookmarks`);
    } else {
      addBookmark(manga.id);
      toast.success(`Added ${manga.title} to bookmarks`);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link', err);
      toast.error('Failed to copy link');
    }
  };

  if (!mounted) return <div className="h-12 w-full animate-pulse bg-bg-secondary rounded-xl" />;

  return (
    <div className="flex flex-wrap items-center gap-4 mt-8">
      {continueChapter ? (
        <Link 
          href={`/manga/${manga.slug}/${continueChapter.id}`}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-accent text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
        >
          <Play className="w-5 h-5 fill-current" />
          Continue Ch. {continueChapter.number}
        </Link>
      ) : (
        <Link 
          href={`/manga/${manga.slug}/${firstChapter?.id}`}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-accent text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
        >
          <Play className="w-5 h-5 fill-current" />
          Start Reading
        </Link>
      )}

      <button 
        onClick={handleBookmark}
        className={`flex items-center justify-center gap-2 px-6 py-4 rounded-xl transition-all border ${
          bookmarked 
            ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' 
            : 'glass border-border-subtle text-text-primary hover:bg-bg-secondary hover:border-text-muted'
        }`}
      >
        <Heart className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
        <span className="font-semibold hidden sm:inline">{bookmarked ? 'Saved' : 'Bookmark'}</span>
      </button>

      <button 
        onClick={handleShare}
        className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl glass border border-border-subtle text-text-primary hover:bg-bg-secondary hover:border-text-muted transition-all relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.div
              key="check"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex items-center gap-2 text-success"
            >
              <Check className="w-5 h-5" />
              <span className="font-semibold hidden sm:inline">Copied!</span>
            </motion.div>
          ) : (
            <motion.div
              key="share"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex items-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              <span className="font-semibold hidden sm:inline">Share</span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
