"use client";

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Grid, List, LayoutGrid, X, Search } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import { GENRES, STATUS_OPTIONS, TYPE_OPTIONS, SORT_OPTIONS } from '@/lib/constants';
import { MangaGrid } from '@/components/manga/manga-grid';
import { Genre } from '@/lib/types';

export default function BrowsePage() {
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('latest');
  const [layout, setLayout] = useState<'grid' | 'list' | 'compact'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleGenre = (genre: Genre) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setSelectedType('all');
    setSelectedStatus('all');
  };

  const filteredManga = useMemo(() => {
    return MOCK_MANGA.filter(manga => {
      if (selectedType !== 'all' && manga.type !== selectedType) return false;
      if (selectedStatus !== 'all' && manga.status !== selectedStatus) return false;
      if (selectedGenres.length > 0 && !selectedGenres.every(g => manga.genres.includes(g))) return false;
      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'latest': return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
        case 'popular': return b.viewCount - a.viewCount;
        case 'rating': return b.rating - a.rating;
        case 'az': return a.title.localeCompare(b.title);
        case 'new': return new Date(b.chapters[b.chapters.length - 1]?.uploadDate || 0).getTime() - new Date(a.chapters[a.chapters.length - 1]?.uploadDate || 0).getTime();
        default: return 0;
      }
    });
  }, [selectedGenres, selectedType, selectedStatus, sortBy]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 mt-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-2">
            Browse Library
          </h1>
          <p className="text-text-secondary">
            Discover your next favorite story from our collection of {MOCK_MANGA.length} titles.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors shrink-0 ${
              isFilterOpen || selectedGenres.length > 0 || selectedType !== 'all' || selectedStatus !== 'all'
                ? 'bg-accent-primary text-white'
                : 'glass text-text-primary hover:bg-bg-secondary'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters {(selectedGenres.length > 0 || selectedType !== 'all' || selectedStatus !== 'all') && '(Active)'}
          </button>

          <div className="h-8 w-px bg-border-subtle mx-2 shrink-0" />

          <div className="flex glass rounded-xl p-1 shrink-0">
            <button
              onClick={() => setLayout('grid')}
              className={`p-1.5 rounded-lg transition-colors ${layout === 'grid' ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:text-text-primary'}`}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayout('compact')}
              className={`p-1.5 rounded-lg transition-colors ${layout === 'compact' ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:text-text-primary'}`}
              aria-label="Compact view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayout('list')}
              className={`p-1.5 rounded-lg transition-colors ${layout === 'list' ? 'bg-bg-tertiary text-accent-primary' : 'text-text-secondary hover:text-text-primary'}`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-8"
          >
            <div className="glass rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-semibold text-lg">Filters</h3>
                <button 
                  onClick={clearFilters}
                  className="text-sm text-text-secondary hover:text-error transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-text-secondary">Type</label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedType('all')}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${selectedType === 'all' ? 'bg-accent-primary text-white' : 'bg-bg-tertiary text-text-primary hover:bg-bg-secondary'}`}
                    >
                      All
                    </button>
                    {TYPE_OPTIONS.map(type => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${selectedType === type ? 'bg-accent-primary text-white' : 'bg-bg-tertiary text-text-primary hover:bg-bg-secondary'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-text-secondary">Status</label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedStatus('all')}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${selectedStatus === 'all' ? 'bg-accent-primary text-white' : 'bg-bg-tertiary text-text-primary hover:bg-bg-secondary'}`}
                    >
                      All
                    </button>
                    {STATUS_OPTIONS.map(status => (
                      <button
                        key={status}
                        onClick={() => setSelectedStatus(status)}
                        className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${selectedStatus === status ? 'bg-accent-primary text-white' : 'bg-bg-tertiary text-text-primary hover:bg-bg-secondary'}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-text-secondary">Sort By</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-bg-tertiary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent-primary"
                  >
                    {SORT_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-text-secondary">Genres</label>
                <div className="flex flex-wrap gap-2">
                  {GENRES.map(genre => {
                    const isSelected = selectedGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        onClick={() => toggleGenre(genre)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors border ${
                          isSelected 
                            ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' 
                            : 'bg-transparent border-border-subtle text-text-secondary hover:border-text-muted hover:text-text-primary'
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filters Chips */}
      {(selectedGenres.length > 0 || selectedType !== 'all' || selectedStatus !== 'all') && (
        <div className="flex flex-wrap gap-2 mb-6">
          {selectedType !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-bg-tertiary text-xs font-medium capitalize">
              Type: {selectedType}
              <button onClick={() => setSelectedType('all')} className="hover:text-error"><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedStatus !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-bg-tertiary text-xs font-medium capitalize">
              Status: {selectedStatus}
              <button onClick={() => setSelectedStatus('all')} className="hover:text-error"><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedGenres.map(genre => (
            <span key={genre} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-medium">
              {genre}
              <button onClick={() => toggleGenre(genre)} className="hover:text-error"><X className="w-3 h-3" /></button>
            </span>
          ))}
        </div>
      )}

      {filteredManga.length > 0 ? (
        <MangaGrid mangas={filteredManga} layout={layout} />
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 mb-6 rounded-full bg-bg-tertiary flex items-center justify-center">
            <Search className="w-10 h-10 text-text-muted" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">No results found</h3>
          <p className="text-text-secondary max-w-md">
            We couldn&apos;t find any titles matching your current filters. Try adjusting or clearing them.
          </p>
          <button 
            onClick={clearFilters}
            className="mt-6 px-6 py-2 rounded-xl bg-accent-primary text-white font-medium hover:bg-accent-primary/90 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
