'use client';

import { useEffect, useRef } from 'react';

// The thread reaches this far down the screen; rows below it stay dimmed
const MARK = 0.65;

export default function ServicesBento({ content }) {
  const list = useRef(null);
  const thread = useRef(null);

  // Rows render lit, so without scripts or with reduced motion everything is readable
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const update = () => {
      const mark = innerHeight * MARK;
      const box = list.current.getBoundingClientRect();
      thread.current.style.transform = `scaleY(${Math.min(1, Math.max(0, (mark - box.top) / box.height))})`;
      for (const row of list.current.children) {
        row.toggleAttribute('data-ahead', row.getBoundingClientRect().top > mark);
      }
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [content.items]);

  return (
    <section id="services" className="bg-[var(--page)] section-spacing border-t border-[var(--line)]">
      <div className="site-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12">
          <div className="md:col-span-6">
            {content.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ink)] font-medium mb-3">
                {content.eyebrow}
              </p>
            )}
            <h2 className="font-editorial text-[32px] sm:text-[38px] text-[var(--ink)] leading-tight">{content.title}</h2>
          </div>
          <div className="md:col-span-6 md:pl-6">
            <p className="text-[var(--muted)] text-[13px] sm:text-[14px] leading-relaxed">{content.intro}</p>
          </div>
        </div>

        {/* Services on a thread */}
        <div className="relative">
          <span aria-hidden="true" className="absolute left-[6px] inset-y-0 w-px bg-[var(--line)]" />
          <span ref={thread} aria-hidden="true" className="absolute left-[6px] inset-y-0 w-px bg-[#D8B776] origin-top" />
          <ol ref={list}>
            {content.items.map((item, i) => (
              <li key={i} className="group relative pl-10 min-h-[28vh] last:min-h-0">
                <span
                  aria-hidden="true"
                  className="absolute left-[2px] top-1 size-[9px] rounded-full border border-[#D8B776] bg-[#D8B776] group-data-[ahead]:bg-[var(--page)]"
                />
                <div className="max-w-[520px] transition-[opacity,transform] duration-500 group-data-[ahead]:opacity-25 group-data-[ahead]:translate-x-6">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)] font-medium mb-2">{item.tag}</p>
                  <h3 className="font-editorial text-[24px] sm:text-[28px] text-[var(--ink)] leading-tight mb-3">{item.title}</h3>
                  <p className="text-[var(--muted)] text-[13px] sm:text-[14px] leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
