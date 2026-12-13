'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

export default function FounderAndFaq({ about, faq }) {
  // Allow toggling FAQ items independently (or open single item)
  const [openIndices, setOpenIndices] = useState([0]); // First item open by default

  const toggle = (idx) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section id="about" className="bg-[var(--band)] section-spacing border-y border-[var(--line)]">
      <div className="site-container">
        {/* ============================================================== */}
        {/* Part A: THE APPROACH (Founder Portrait & Narrative) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24">
          {/* Left Column: Founder Portrait with Dark Banner */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto lg:max-w-none overflow-hidden bg-[var(--card)] border border-[var(--line)] rounded-[2px]">
              <Image
                src={about.image}
                alt={about.alt}
                fill
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="object-cover object-top"
              />

              {/* Bottom solid dark bar overlay matching video */}
              <div className="absolute inset-x-0 bottom-0 bg-[var(--page)] border-t border-[var(--line)] px-5 py-3">
                <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[var(--ink)]">{about.caption}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Approach Narrative & Blockquote */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {about.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ink)] font-medium mb-3">
                {about.eyebrow}
              </p>
            )}
            <h2 className="font-editorial text-[32px] sm:text-[40px] text-[var(--ink)] leading-[1.12] mb-6">{about.title}</h2>

            <div className="space-y-4 mb-8">
              {about.body.split(/\n\s*\n/).map((paragraph, i) => (
                <p key={i} className="text-[var(--muted)] text-[14px] leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Blockquote with Gold Left Accent Border */}
            <div className="border-l-2 border-[#D8B776] pl-5 sm:pl-6 py-2 bg-[var(--card)] rounded-r-[2px]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-ink)] font-semibold mb-2">{about.storyTitle}</p>
              <p className="text-[var(--accent-ink)] text-[13px] sm:text-[14px] leading-relaxed italic">{about.story}</p>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* Part B: GOOD TO KNOW (Frequently asked questions) */}
        {/* ============================================================== */}
        <div id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-5">
          {faq.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ink)] font-medium mb-3">
                {faq.eyebrow}
              </p>
            )}
          <h3 className="font-editorial text-[28px] sm:text-[34px] text-[var(--ink)]">{faq.title}</h3>
          </div>

          <div className="lg:col-span-7 border-t border-[var(--line)]">
            {faq.items.map((item, idx) => {
              const isOpen = openIndices.includes(idx);
              return (
                <div key={idx} className="border-b border-[var(--line)]">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-4 text-left group"
                  >
                    <span className="flex items-center gap-3 text-[13px] sm:text-[14px] text-[var(--ink)] font-medium pr-4 group-hover:text-[var(--accent-ink)] transition-colors">
                      {/* Disclosure chevron (replaces the Canva ▶/▼ glyphs) */}
                      <ChevronRight
                        size={14}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
                      />
                      <span>{item.question}</span>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 pl-[26px] pr-4 animate-in">
                      <p className="text-[13px] text-[var(--muted)] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
