import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { KeyboardShortcuts } from '@/components/keyboard-shortcuts';

export function Footer() {
  return (
    <footer className="w-full border-t border-border-subtle bg-bg-secondary py-12 mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <BookOpen className="w-8 h-8 text-accent-primary group-hover:scale-105 transition-transform" />
              <span className="font-heading font-bold text-xl tracking-tight">
                Manga<span className="text-gradient">Verse</span>
              </span>
            </Link>
            <p className="text-text-secondary text-sm max-w-md leading-relaxed">
              Read the latest manga, manhwa, and manhua online for free. High quality, fast updates, mobile-friendly reader.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><Link href="/browse" className="hover:text-accent-primary transition-colors">Browse</Link></li>
              <li><Link href="/ranking" className="hover:text-accent-primary transition-colors">Ranking</Link></li>
              <li><Link href="/latest" className="hover:text-accent-primary transition-colors">Latest Updates</Link></li>
              <li><Link href="/search" className="hover:text-accent-primary transition-colors">Search</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><Link href="/terms" className="hover:text-accent-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-accent-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/dmca" className="hover:text-accent-primary transition-colors">DMCA</Link></li>
              <li><Link href="/contact" className="hover:text-accent-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} MangaVerse. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <KeyboardShortcuts />
            <div className="flex items-center gap-2 text-sm text-text-muted">
              Made with <span className="text-error">♥</span> for readers
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
