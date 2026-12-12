'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#barbados', label: 'Barbados' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];
// Desktop: the brand already links home and the button covers contact
const DESKTOP_LINKS = NAV_LINKS.filter((l) => l.label !== 'Home' && l.label !== 'Contact');

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  // Transparent over the hero image, solid ink before the hero's bottom labels reach it
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return setOverHero(false);
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), { rootMargin: '-140px 0px 0px 0px' });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const solid = !overHero || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? 'bg-[#131312] border-[#242421]' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="site-container h-16 flex items-center gap-3 lg:gap-10">
        <a href="#top" aria-label="Desire Collective Barbados, back to top" className="shrink-0">
          <BrandLogo />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] text-[#D6D4CE] hover:text-[#D8B776] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a href="/get-started" className="btn-outline-rect hidden md:inline-flex !py-2 !px-4">
            Book a consultation
          </a>
          <button
            type="button"
            className="lg:hidden p-3 -mr-3 text-[#CCCCCC] hover:text-[#F5F5F3]"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#181816] border-b border-[#282825] px-6 py-4 animate-in">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[13px] text-[#CCCCCC] hover:text-[#D8B776] py-2.5 border-b border-[#242421] last:border-0 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
