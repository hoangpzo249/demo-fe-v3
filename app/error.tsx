"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-bg-secondary border border-border-subtle rounded-3xl p-8 text-center shadow-2xl">
        <div className="w-20 h-20 bg-accent-danger/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-accent-danger" />
        </div>
        
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-3">
          Something went wrong!
        </h2>
        
        <p className="text-text-secondary mb-8">
          We apologize for the inconvenience. An unexpected error has occurred.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-bg-tertiary hover:bg-bg-primary border border-border-subtle text-text-primary font-semibold transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            Try again
          </button>
          
          <Link
            href="/"
            className="flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-accent text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-accent-primary/25"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
