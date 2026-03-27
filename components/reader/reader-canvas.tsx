"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Settings, List, Maximize, Minimize, ArrowLeft, ArrowRight } from 'lucide-react';
import { MangaTitle, Chapter } from '@/lib/types';
import { useReaderSettingsStore } from '@/stores/reader-settings-store';
import { useHistoryStore } from '@/stores/history-store';
import { toast } from 'sonner';

interface ReaderCanvasProps {
  manga: MangaTitle;
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
}

export function ReaderCanvas({ manga, chapter, prevChapter, nextChapter }: ReaderCanvasProps) {
  const router = useRouter();
  const { settings, updateSettings } = useReaderSettingsStore();
  const { addHistory } = useHistoryStore();
  
  const [currentPage, setCurrentPage] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNextPage = useCallback(() => {
    if (currentPage < chapter.pages - 1) {
      setCurrentPage(p => p + 1);
    } else if (nextChapter) {
      router.push(`/manga/${manga.slug}/${nextChapter.id}`);
    }
  }, [currentPage, chapter.pages, nextChapter, manga.slug, router]);

  const handlePrevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1);
    } else if (prevChapter) {
      router.push(`/manga/${manga.slug}/${prevChapter.id}`);
    }
  }, [currentPage, prevChapter, manga.slug, router]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  }, []);

  // Save history on mount and chapter change
  useEffect(() => {
    addHistory({
      mangaId: manga.id,
      chapterId: chapter.id,
      page: currentPage,
    });
  }, [manga.id, chapter.id, currentPage, addHistory]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'd') {
        if (settings.direction === 'ltr') handleNextPage();
        else handlePrevPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        if (settings.direction === 'ltr') handlePrevPage();
        else handleNextPage();
      } else if (e.key === 'f') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        setShowControls(true);
        setShowSettings(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.direction, handleNextPage, handlePrevPage, toggleFullscreen]);

  const handleCanvasClick = (e: React.MouseEvent) => {
    const width = window.innerWidth;
    const x = e.clientX;
    
    // Middle 30% toggles controls
    if (x > width * 0.35 && x < width * 0.65) {
      setShowControls(!showControls);
      setShowSettings(false);
    } else if (x < width * 0.35) {
      // Left side click
      if (settings.direction === 'ltr') handlePrevPage();
      else handleNextPage();
    } else {
      // Right side click
      if (settings.direction === 'ltr') handleNextPage();
      else handlePrevPage();
    }
  };

  // Background color mapping
  const bgColors = {
    black: 'bg-black',
    dark: 'bg-[#12121A]',
    white: 'bg-white',
    sepia: 'bg-[#f4ecd8]',
  };

  return (
    <div 
      className={`relative w-full h-screen overflow-hidden ${bgColors[settings.background]} flex flex-col`}
      style={{ filter: `brightness(${settings.brightness}%)` }}
    >
      {/* Top Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="absolute top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md text-white p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <button 
                onClick={() => router.push(`/manga/${manga.slug}`)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="flex flex-col">
                <h1 className="font-bold text-sm sm:text-base line-clamp-1">{manga.title}</h1>
                <span className="text-xs text-white/70">Chapter {chapter.number}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={toggleFullscreen}
                className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block"
              >
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-full transition-colors ${showSettings ? 'bg-accent-primary' : 'hover:bg-white/10'}`}
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas Area */}
      <div 
        ref={containerRef}
        className={`flex-1 overflow-y-auto overflow-x-hidden ${settings.mode === 'vertical' ? 'scroll-smooth' : ''}`}
        onClick={settings.mode !== 'vertical' ? handleCanvasClick : () => setShowControls(!showControls)}
      >
        {settings.mode === 'vertical' ? (
          <div className={`flex flex-col items-center w-full max-w-3xl mx-auto ${
            settings.gap === 'small' ? 'gap-2' : settings.gap === 'medium' ? 'gap-4' : 'gap-0'
          }`}>
            {chapter.pageImages.map((src, idx) => (
              <div key={idx} className="relative w-full">
                <Image
                  src={src}
                  alt={`Page ${idx + 1}`}
                  width={800}
                  height={1200}
                  className={`w-full h-auto ${settings.fit === 'width' ? 'max-w-full' : settings.fit === 'height' ? 'max-h-screen object-contain' : ''}`}
                  priority={idx < 3}
                  unoptimized
                />
              </div>
            ))}
            
            {/* End of chapter navigation */}
            <div className="w-full py-12 flex flex-col items-center gap-6">
              <h3 className="text-xl font-bold text-white/80">End of Chapter {chapter.number}</h3>
              <div className="flex gap-4">
                {prevChapter && (
                  <button 
                    onClick={() => router.push(`/manga/${manga.slug}/${prevChapter.id}`)}
                    className="px-6 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    Previous Chapter
                  </button>
                )}
                {nextChapter ? (
                  <button 
                    onClick={() => router.push(`/manga/${manga.slug}/${nextChapter.id}`)}
                    className="px-6 py-3 rounded-xl bg-accent-primary text-white hover:bg-accent-primary/80 transition-colors"
                  >
                    Next Chapter
                  </button>
                ) : (
                  <button 
                    onClick={() => router.push(`/manga/${manga.slug}`)}
                    className="px-6 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    Back to Details
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
              <Image
                src={chapter.pageImages[currentPage]}
                alt={`Page ${currentPage + 1}`}
                width={800}
                height={1200}
                className={`w-auto h-auto max-w-full max-h-full object-contain`}
                priority
                unoptimized
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <AnimatePresence>
        {showControls && settings.mode !== 'vertical' && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="absolute bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md text-white p-4 sm:p-6"
          >
            <div className="max-w-3xl mx-auto flex flex-col gap-4">
              <div className="flex items-center justify-between text-sm text-white/70">
                <span>{currentPage + 1} / {chapter.pages}</span>
              </div>
              
              <input 
                type="range" 
                min="0" 
                max={chapter.pages - 1} 
                value={currentPage}
                onChange={(e) => setCurrentPage(parseInt(e.target.value))}
                className="w-full accent-accent-primary"
                dir={settings.direction === 'rtl' ? 'rtl' : 'ltr'}
              />
              
              <div className="flex items-center justify-between mt-2">
                <button 
                  onClick={() => router.push(`/manga/${manga.slug}/${prevChapter?.id}`)}
                  disabled={!prevChapter}
                  className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-4">
                  <button 
                    onClick={settings.direction === 'ltr' ? handlePrevPage : handleNextPage}
                    className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    Prev
                  </button>
                  <button 
                    onClick={settings.direction === 'ltr' ? handleNextPage : handlePrevPage}
                    className="px-6 py-2 rounded-lg bg-accent-primary hover:bg-accent-primary/80 transition-colors"
                  >
                    Next
                  </button>
                </div>

                <button 
                  onClick={() => router.push(`/manga/${manga.slug}/${nextChapter?.id}`)}
                  disabled={!nextChapter}
                  className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Drawer */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute bottom-0 left-0 right-0 z-50 bg-[#1A1A2E] text-white rounded-t-3xl shadow-2xl border-t border-white/10 p-6 sm:p-8 max-h-[80vh] overflow-y-auto"
          >
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Reader Settings</h2>
                <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <ChevronLeft className="w-6 h-6 rotate-[-90deg]" />
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">Reading Mode</h3>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => { updateSettings({ mode: 'vertical' }); toast.success('Changed to Vertical Scroll'); }}
                    className={`py-3 rounded-xl border transition-colors ${settings.mode === 'vertical' ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' : 'border-white/10 hover:bg-white/5'}`}
                  >
                    Vertical Scroll
                  </button>
                  <button 
                    onClick={() => { updateSettings({ mode: 'single' }); toast.success('Changed to Single Page'); }}
                    className={`py-3 rounded-xl border transition-colors ${settings.mode === 'single' ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' : 'border-white/10 hover:bg-white/5'}`}
                  >
                    Single Page
                  </button>
                </div>
              </div>

              {settings.mode !== 'vertical' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">Reading Direction</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => { updateSettings({ direction: 'ltr' }); toast.success('Changed to Left to Right'); }}
                      className={`py-3 rounded-xl border transition-colors ${settings.direction === 'ltr' ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' : 'border-white/10 hover:bg-white/5'}`}
                    >
                      Left to Right
                    </button>
                    <button 
                      onClick={() => { updateSettings({ direction: 'rtl' }); toast.success('Changed to Right to Left'); }}
                      className={`py-3 rounded-xl border transition-colors ${settings.direction === 'rtl' ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' : 'border-white/10 hover:bg-white/5'}`}
                    >
                      Right to Left
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">Background Color</h3>
                <div className="flex gap-4">
                  {(['black', 'dark', 'white', 'sepia'] as const).map(color => (
                    <button 
                      key={color}
                      onClick={() => updateSettings({ background: color })}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${settings.background === color ? 'border-accent-primary scale-110' : 'border-transparent hover:scale-105'} ${bgColors[color]}`}
                      aria-label={`Set background to ${color}`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">Brightness</h3>
                  <span className="text-sm">{settings.brightness}%</span>
                </div>
                <input 
                  type="range" 
                  min="30" 
                  max="100" 
                  value={settings.brightness}
                  onChange={(e) => updateSettings({ brightness: parseInt(e.target.value) })}
                  className="w-full accent-accent-primary"
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
