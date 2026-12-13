'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    // Log unexpected runtime error
    console.error('App runtime error caught by boundary:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--muted)] flex flex-col justify-between selection:bg-[#D8B776]/30">
      <header className="border-b border-[var(--line)] bg-[var(--page)]">
        <div className="site-container h-16 flex items-center justify-between">
          <Link href="/" aria-label="Desire Collective Barbados home">
            <BrandLogo />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-20 px-6">
        <div className="max-w-xl w-full text-center">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--accent-ink)] font-medium mb-4">
            APPLICATION NOTICE &bull; SYSTEM RECOVERY
          </p>

          <h1 className="font-editorial text-[36px] sm:text-[42px] text-[var(--ink)] leading-[1.15] mb-5">
            Something interrupted this view.
          </h1>

          <p className="text-[var(--muted)] text-[14px] leading-relaxed max-w-md mx-auto mb-8">
            An unexpected error occurred while rendering the page. You can attempt to refresh this section or return safely to the home sanctuary.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => reset()}
              className="btn-gold-rect cursor-pointer"
            >
              Attempt Refresh
            </button>
            <Link href="/" className="btn-outline-rect">
              Return Home
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--line)] py-6 text-center text-[11px] text-[var(--muted)]">
        <p>&copy; {new Date().getFullYear()} Barbados Luxury Living &bull; Desire Collective Barbados</p>
      </footer>
    </div>
  );
}

