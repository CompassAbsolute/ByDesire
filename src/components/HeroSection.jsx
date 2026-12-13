import { ArrowRight } from 'lucide-react';
import BeforeAfter from './BeforeAfter';

export default function HeroSection({ content }) {
  return (
    <section id="top" data-theme="dark" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[var(--page)]">
      <BeforeAfter
        before={content.before}
        beforeM={content.beforeMobile}
        after={content.after}
        afterM={content.afterMobile}
        beforeAlt={content.beforeAlt}
        afterAlt={content.afterAlt}
      />

      {/* Shade under the nav and headline, and a fade into the next section */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.5) 26%, rgba(0,0,0,0) 48%), linear-gradient(0deg, #000000 0%, rgba(0,0,0,0) 16%)',
        }}
      />

      {/* Portrait: the stacked text runs over the bright ceiling slab, so shade its full height (px, like the text) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none hidden [@media(max-aspect-ratio:1/1)]:block bg-[linear-gradient(180deg,rgba(0,0,0,0.6)_400px,rgba(0,0,0,0)_540px)]"
      />

      {/* pointer-events-none lets drags on empty space reach the compare slider */}
      <div className="site-container relative z-10 h-full pointer-events-none flex flex-col">
        <div className="pt-28 sm:pt-32 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-12">
          <h1 className="font-editorial text-[40px] sm:text-[52px] lg:text-[60px] text-[var(--ink)] leading-[1.05] whitespace-pre-line">{content.title}</h1>
          <div className="pointer-events-auto">
            <p className="text-[var(--ink-2)] text-[14px] sm:text-[15px] leading-relaxed mb-5 max-w-[420px]">{content.intro}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="/get-started" className="btn-gold-rect">
                Book a Consultation
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-[13px] text-[var(--ink)] hover:text-[var(--accent-ink)] transition-colors"
              >
                Explore our services
                <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-auto mb-7 text-[12px] text-[var(--ink-2)]">{content.note}</p>
      </div>
    </section>
  );
}
