import Link from 'next/link';
import { Search, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4 text-center">
      <div className="relative w-64 h-64 mb-8">
        <div className="absolute inset-0 bg-accent-primary/20 blur-[100px] rounded-full" />
        <div className="relative z-10 font-heading text-[150px] font-black text-transparent bg-clip-text bg-gradient-accent leading-none select-none">
          404
        </div>
      </div>
      
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">
        Page Not Found
      </h2>
      
      <p className="text-text-secondary max-w-md mb-10 text-lg">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
        <Link
          href="/"
          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-accent text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
        >
          <Home className="w-5 h-5" />
          Go Home
        </Link>
        
        <Link
          href="/search"
          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-bg-secondary border border-border-subtle text-text-primary font-bold hover:bg-bg-tertiary transition-colors"
        >
          <Search className="w-5 h-5" />
          Search
        </Link>
      </div>
    </div>
  );
}
