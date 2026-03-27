"use client";

import Link from 'next/link';
import { motion } from 'motion/react';
import { Clock, ChevronRight } from 'lucide-react';
import { MangaTitle } from '@/lib/types';
import { MangaGrid } from '@/components/manga/manga-grid';

interface RecentUpdatesProps {
  updates: MangaTitle[];
}

export function RecentUpdates({ updates }: RecentUpdatesProps) {
  if (!updates.length) return null;

  return (
    <section className="py-8 sm:py-10 bg-bg-secondary/50 border-y border-border-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-accent-secondary/10 text-accent-secondary">
              <Clock className="w-4 h-4" />
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
              Latest Updates
            </h2>
          </div>
          <Link 
            href="/latest" 
            className="flex items-center gap-1 text-sm font-medium text-accent-secondary hover:text-accent-primary transition-colors group"
          >
            View All
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <MangaGrid mangas={updates.slice(0, 8)} layout="grid" />
      </div>
    </section>
  );
}
