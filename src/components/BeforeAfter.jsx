'use client';

import { useEffect, useRef, useState } from 'react';

const HOLD_MS = 4000; // the before image stays up this long
const WIPE_MS = 1200; // then the after image wipes in, left to right

const ease = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Before for 4 s, then a gold line wipes in the after; after that the line is a drag-to-compare handle.
 * The clock runs only while the hero is on screen and the tab is visible, and only once the after
 * image has loaded. Reduced motion shows the after at once. --pos (0-100) and --hold (0-1) are
 * written straight to the DOM so the animation never re-renders React.
 */
export default function BeforeAfter({ before, beforeM, after, afterM, beforeAlt, afterAlt }) {
  const root = useRef(null);
  const afterImg = useRef(null);
  const stopped = useRef(false);
  const [pos, setPos] = useState(0);
  const [phase, setPhase] = useState('before'); // before | wipe | done
  const [afterReady, setAfterReady] = useState(false);

  useEffect(() => {
    if (afterImg.current?.complete) setAfterReady(true);
  }, []);

  useEffect(() => {
    const el = root.current;
    const set = (k, v) => el.style.setProperty(k, v);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stopped.current = true;
      set('--pos', 100);
      set('--hold', 1);
      setPos(100);
      setPhase('done');
      return;
    }
    if (!afterReady) return;

    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let inView = false;

    const tick = (now) => {
      if (stopped.current) return;
      if (last) elapsed += now - last;
      last = now;
      set('--hold', Math.min(elapsed / HOLD_MS, 1));
      if (elapsed >= HOLD_MS) {
        const t = Math.min((elapsed - HOLD_MS) / WIPE_MS, 1);
        set('--pos', ease(t) * 100);
        if (t >= 1) {
          stopped.current = true;
          setPos(100);
          setPhase('done');
          return;
        }
        setPhase('wipe');
      }
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (inView && !document.hidden && !stopped.current) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      run();
    }, { threshold: 0.4 });
    io.observe(el);
    document.addEventListener('visibilitychange', run);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', run);
      cancelAnimationFrame(raf);
    };
  }, [afterReady]);

  const onSlide = (e) => {
    const v = Number(e.target.value);
    setPos(v);
    root.current.style.setProperty('--pos', v);
  };

  const tag = phase === 'done' && pos >= 50 ? 'After' : 'Before';

  return (
    <div ref={root} className="ba absolute inset-0" style={{ '--pos': 0, '--hold': 0 }} data-phase={phase}>
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={beforeM} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={beforeAlt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover [@media(max-aspect-ratio:1/1)]:object-left" />
      </picture>
      <div className="ba-after absolute inset-0">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={afterM} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={afterImg}
            src={after}
            alt={afterAlt}
            onLoad={() => setAfterReady(true)}
            className="absolute inset-0 h-full w-full object-cover [@media(max-aspect-ratio:1/1)]:object-left"
          />
        </picture>
      </div>

      <span className="ba-line" aria-hidden="true" />
      <span className="ba-knob" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6.5 5 2.5 9l4 4M11.5 5l4 4-4 4" />
        </svg>
      </span>
      <span className="ba-hold" aria-hidden="true" />

      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={onSlide}
        disabled={phase !== 'done'}
        aria-label="Compare before and after"
        aria-valuetext={`${pos}% after`}
        className="ba-range"
      />

      <span className="ba-tag">{tag}</span>
    </div>
  );
}
