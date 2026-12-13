import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

// Glyph art: an arched doorway opening onto a sunset over the sea, drawn in drafting marks.
// Rows are generated once at module load (server component, no client JS).
const DOOR = (() => {
  const W = 41, H = 22, cx = 20, cy = 10, rx = 11, ry = 9, floor = 20, horizon = 14;
  const rows = [];
  for (let y = 0; y < H; y++) {
    let row = '';
    for (let x = 0; x < W; x++) {
      const dx = (x - cx) / rx;
      const dy = y < cy ? (y - cy) / ry : 0;
      const d = Math.hypot(dx, dy);
      const inside = y < floor && d <= 1;
      const frame = y < floor && !inside && d <= 1.18;
      let c = ' ';
      if (frame) c = '#';
      else if (inside) {
        const sun = Math.hypot((x - cx) / 3.4, (y - horizon) / 1.7);
        if (y < horizon) c = sun <= 1 ? '@' : sun <= 1.7 ? '*' : y > horizon - 3 ? ':' : '.';
        else if (y === horizon) c = '-';
        else c = (x + y) % 3 === 0 ? '~' : (x + y) % 3 === 1 ? '-' : ' ';
      } else if (y === floor) c = '=';
      else if (y > floor) c = Math.abs(x - cx) < 4 + (y - floor) * 6 && (x + y) % 2 === 0 ? '.' : ' ';
      else if (y % 3 === 0 && x % 4 === 0) c = '·'; // drafting grid
      row += c;
    }
    rows.push(row.replace(/\s+$/, ''));
  }
  return rows.join('\n');
})();

export const metadata = {
  title: '404 — Space Not Found | Desire Collective Barbados',
  description: 'The requested page or property space could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--muted)] flex flex-col justify-between selection:bg-[#D8B776]/30">
      {/* Top Header Bar */}
      <header className="border-b border-[var(--line)] bg-[var(--page)]">
        <div className="site-container h-16 flex items-center justify-between">
          <Link href="/" aria-label="Desire Collective Barbados home">
            <BrandLogo />
          </Link>
          <Link
            href="/"
            className="text-[12px] text-[var(--muted)] hover:text-[var(--accent-ink)] tracking-[0.05em] uppercase transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Main 404 Hero Card */}
      <main className="flex-1 flex items-center justify-center py-20 px-6">
        <div className="max-w-xl w-full text-center">
          <pre
            aria-hidden="true"
            className="inline-block text-left font-mono text-[9px] sm:text-[11px] leading-[1.15] text-[var(--accent-ink)] mb-8 select-none"
          >
            {DOOR}
          </pre>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--accent-ink)] font-medium mb-4">
            404 ERROR &bull; PAGE NOT LOCATED
          </p>

          <h1 className="font-editorial text-[38px] sm:text-[46px] text-[var(--ink)] leading-[1.12] mb-5">
            The space you are seeking does not exist.
          </h1>

          <p className="text-[var(--muted)] text-[14px] sm:text-[15px] leading-relaxed max-w-md mx-auto mb-8">
            The page you requested may have been relocated, or the URL might be mistyped. Let us guide you back to our curated interior design and property care services.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link href="/" className="btn-gold-rect">
              Return to Homepage
            </Link>
            <Link href="/get-started" className="btn-outline-rect">
              Contact Studio
            </Link>
          </div>

          {/* Helpful Navigation Links Box */}
          <div className="bg-[var(--card)] border border-[var(--line)] rounded-[2px] p-6 text-left">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-ink)] font-medium mb-3">
              Explore Our Studio
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]">
              <Link href="/#services" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                &rarr; Services
              </Link>
              <Link href="/#portfolio" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                &rarr; Portfolio
              </Link>
              <Link href="/#about" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                &rarr; The Approach
              </Link>
              <Link href="/#reviews" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                &rarr; Reviews
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-[var(--line)] py-6 text-center text-[11px] text-[var(--muted)]">
        <p>&copy; {new Date().getFullYear()} Barbados Luxury Living &bull; Desire Collective Barbados</p>
      </footer>
    </div>
  );
}

