"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, BookOpen, Clock, TrendingUp, Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/browse', label: 'Browse', icon: BookOpen },
    { href: '/ranking', label: 'Ranking', icon: TrendingUp },
    { href: '/history', label: 'History', icon: Clock },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <BookOpen className="w-8 h-8 text-accent-primary group-hover:scale-105 transition-transform" />
          <span className="font-heading font-bold text-xl tracking-tight hidden sm:block">
            Manga<span className="text-gradient">Verse</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent-primary relative ${
                pathname === link.href ? 'text-accent-primary' : 'text-text-secondary'
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div 
                  layoutId="header-active"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-accent-primary rounded-full"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/search" 
            className="p-2 text-text-secondary hover:text-text-primary transition-colors hover:bg-bg-secondary rounded-full"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </Link>
          
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors hover:bg-bg-secondary rounded-full hidden sm:block"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}

          <Link 
            href="/bookmarks"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-bg-secondary border border-border-subtle hover:border-accent-primary/50 transition-colors text-sm font-medium"
          >
            <BookOpen className="w-4 h-4 text-accent-primary" />
            <span>Bookmarks</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
