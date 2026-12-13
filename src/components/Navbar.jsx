'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Menu, Moon, Sun, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { href: '/#top', label: 'Home' },
  { href: '/#services', label: 'Services' },
  { href: '/#portfolio', label: 'Portfolio' },
  { href: '/#barbados', label: 'Barbados' },
  { href: '/#about', label: 'About' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#contact', label: 'Contact' },
];

// Desktop: each pill opens a small photo card of links (after Details' nav on Collect UI)
const GROUPS = [
  {
    label: 'Studio',
    image: '/assets/space-after.jpg',
    links: [
      { href: '/#services', label: 'Services' },
      { href: '/#about', label: 'The approach' },
      { href: '/#reviews', label: 'Reviews' },
    ],
  },
  {
    label: 'Explore',
    image: '/assets/curated-1.jpg',
    links: [
      { href: '/#portfolio', label: 'Portfolio' },
      { href: '/portfolio', label: 'Full portfolio' },
      { href: '/#barbados', label: 'Barbados' },
    ],
  },
  {
    label: 'Support',
    image: '/assets/curated-3.jpg',
    links: [
      { href: '/#faq', label: 'Questions' },
      { href: '/#contact', label: 'Contact' },
      { href: '/get-started', label: 'Start a project' },
    ],
  },
];

function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), []);

  const toggle = () => {
    const theme = light ? 'dark' : 'light';
    const apply = () => {
      document.documentElement.dataset.theme = theme;
    };
    // The browser crossfades old and new page; without support, or with reduced motion, it swaps at once
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
    try {
      localStorage.theme = theme;
    } catch {
      // storage blocked: the choice lasts until the page is left
    }
    setLight(!light);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="nav-pill grid size-10 place-items-center rounded-full text-[var(--ink)] transition-colors"
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {light ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
    </button>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [open, setOpen] = useState(null);
  const pointer = useRef('');
  const panel = useRef(null);
  const group = GROUPS.find((g) => g.label === open);

  // Transparent over the hero image, solid before the hero's bottom labels reach it
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return setOverHero(false);
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), { rootMargin: '-140px 0px 0px 0px' });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const press = (label, e) => {
    const mouse = e.detail > 0 && pointer.current === 'mouse';
    setOpen(!mouse && open === label ? null : label);
    // Keyboard: go straight to the links that just opened
    if (e.detail === 0 && open !== label) setTimeout(() => panel.current?.querySelector('a')?.focus());
  };

  return (
    <header
      // Over the hero photo the bar stays dark in both themes
      data-theme={overHero && !mobileOpen ? 'dark' : undefined}
      className="fixed inset-x-3 top-3 md:top-4 z-50 mx-auto max-w-[1120px] rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--page)_72%,transparent)] backdrop-blur-md shadow-lg transition-colors duration-300"
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return;
        e.currentTarget.querySelector('[aria-expanded="true"]')?.focus();
        setOpen(null);
      }}
    >
      <div className="h-14 pl-5 pr-4 lg:pr-2 flex items-center gap-3">
        <a href="/#top" aria-label="Desire Collective Barbados, back to top" className="shrink-0">
          <BrandLogo />
        </a>

        <nav className="hidden lg:flex flex-1 justify-center gap-1" aria-label="Main Navigation">
          {GROUPS.map(({ label }) => (
            <button
              key={label}
              type="button"
              aria-expanded={open === label}
              aria-controls="nav-panel"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(label)}
              onPointerDown={(e) => {
                pointer.current = e.pointerType;
              }}
              onClick={(e) => press(label, e)}
              className="nav-pill group rounded-full px-5 py-2 text-[13px] text-[var(--ink)] transition-colors"
            >
              {/* The label rolls up on hover */}
              <span className="block h-5 overflow-hidden leading-5">
                <span className="block transition-transform duration-300 group-hover:-translate-y-5 motion-reduce:transition-none">
                  {label}
                  <span aria-hidden="true" className="block">{label}</span>
                </span>
              </span>
            </button>
          ))}
        </nav>

        <div className="ml-auto lg:ml-0 flex items-center gap-2">
          <a href="/get-started" className="nav-pill nav-pill-on hidden md:inline-flex rounded-full px-5 py-2.5 text-[13px] text-[var(--ink)]">
            Book a consultation
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="lg:hidden p-3 -mr-3 text-[var(--ink-2)] hover:text-[var(--ink)]"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div id="nav-panel" ref={panel} className="hidden lg:block">
        {group && (
          <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2">
          <div key={group.label} data-theme="dark" className="relative h-[340px] w-[600px] overflow-hidden rounded-2xl bg-[var(--page)] shadow-2xl animate-in">
            <Image src={group.image} alt="" fill sizes="600px" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.85),rgba(0,0,0,0.15))]" />
            <ul className="group/list relative flex h-full flex-col justify-end p-8">
              {group.links.map((link, i) => (
                <li key={link.label} className="animate-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(null)}
                    className="group/link inline-flex items-center py-0.5 font-editorial text-[36px] text-[var(--ink)] transition-opacity group-hover/list:opacity-45 hover:!opacity-100 focus-visible:!opacity-100"
                  >
                    <span
                      aria-hidden="true"
                      className="w-0 overflow-hidden opacity-0 transition-all group-hover/link:w-7 group-hover/link:opacity-100 group-focus-visible/link:w-7 group-focus-visible/link:opacity-100"
                    >
                      &ndash;
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </div>
        )}
      </div>

      {mobileOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full mt-2 rounded-2xl bg-[var(--card)] border border-[var(--line)] px-6 py-4 animate-in">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[13px] text-[var(--ink-2)] hover:text-[var(--accent-ink)] py-2.5 border-b border-[var(--line)] last:border-0 tracking-wide"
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
