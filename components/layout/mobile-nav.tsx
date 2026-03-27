"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, BookOpen, Clock, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/browse', label: 'Browse', icon: BookOpen },
    { href: '/search', label: 'Search', icon: Search },
    { href: '/bookmarks', label: 'Bookmarks', icon: Heart },
    { href: '/history', label: 'History', icon: Clock },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 w-full z-50 glass border-t border-border-subtle bg-bg-primary/80 pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center w-full h-full text-text-secondary hover:text-text-primary transition-colors"
            >
              <div className={`relative flex flex-col items-center justify-center p-2 rounded-xl transition-all ${isActive ? 'text-accent-primary' : ''}`}>
                <Icon className={`w-6 h-6 mb-1 ${isActive ? 'fill-accent-primary/20' : ''}`} />
                <span className="text-[10px] font-medium">{item.label}</span>
                
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 bg-accent-primary/10 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
