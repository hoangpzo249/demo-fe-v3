"use client";

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import { MangaGrid } from '@/components/manga/manga-grid';
import Link from 'next/link';
import Image from 'next/image';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('manga-recent-searches');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      if (query.trim() && !recentSearches.includes(query.trim())) {
        const newSearches = [query.trim(), ...recentSearches].slice(0, 5);
        setRecentSearches(newSearches);
        localStorage.setItem('manga-recent-searches', JSON.stringify(newSearches));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [query, recentSearches]);

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    const q = debouncedQuery.toLowerCase();
    return MOCK_MANGA.filter(manga => 
      manga.title.toLowerCase().includes(q) ||
      manga.alternativeTitles.some(t => t.toLowerCase().includes(q)) ||
      manga.author.toLowerCase().includes(q) ||
      manga.genres.some(g => g.toLowerCase().includes(q))
    );
  }, [debouncedQuery]);

  const trending = MOCK_MANGA.filter(m => m.trending).slice(0, 4);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16 min-h-[calc(100vh-4rem)]">
      <div className="max-w-3xl mx-auto mb-12">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-6 text-center">
          Search Library
        </h1>
        
        <div className="relative">
          <div className={`relative flex items-center w-full h-14 sm:h-16 rounded-2xl border-2 transition-colors bg-bg-secondary ${isFocused ? 'border-accent-primary shadow-lg shadow-accent-primary/10' : 'border-border-subtle hover:border-text-muted'}`}>
            <Search className={`absolute left-4 w-6 h-6 transition-colors ${isFocused ? 'text-accent-primary' : 'text-text-muted'}`} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              placeholder="Search by title, author, or genre..."
              className="w-full h-full pl-14 pr-12 bg-transparent text-text-primary placeholder-text-muted outline-none text-lg"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-4 p-1 rounded-full hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {isFocused && !query && (recentSearches.length > 0 || trending.length > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl p-4 shadow-xl z-50 border border-border-subtle"
              >
                {recentSearches.length > 0 && (
                  <div className="mb-6">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
                      <Clock className="w-4 h-4" /> Recent Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map(term => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-3 py-1.5 rounded-lg bg-bg-tertiary hover:bg-bg-secondary text-text-primary text-sm transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4" /> Trending Now
                  </h3>
                  <div className="flex flex-col gap-2">
                    {trending.map(manga => (
                      <Link
                        key={manga.id}
                        href={`/manga/${manga.slug}`}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-bg-tertiary transition-colors"
                      >
                        <div className="w-10 h-14 rounded bg-bg-secondary overflow-hidden shrink-0 relative">
                          <Image src={manga.coverImage} alt={manga.title} fill className="object-cover" sizes="40px" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium text-text-primary line-clamp-1">{manga.title}</span>
                          <span className="text-xs text-text-muted">{manga.type} • {manga.rating} ★</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {debouncedQuery && (
        <div className="space-y-6">
          <h2 className="font-heading text-xl font-semibold text-text-primary">
            Results for <span className="text-accent-primary">&quot;{debouncedQuery}&quot;</span>
            <span className="text-text-muted text-sm ml-2 font-normal">({results.length} found)</span>
          </h2>

          {results.length > 0 ? (
            <MangaGrid mangas={results} layout="grid" />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-24 h-24 mb-6 rounded-full bg-bg-tertiary flex items-center justify-center">
                <Search className="w-10 h-10 text-text-muted" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">No results found</h3>
              <p className="text-text-secondary max-w-md">
                We couldn&apos;t find any titles matching your search. Try checking for typos or using different keywords.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
