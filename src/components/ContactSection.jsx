const STEPS = ['Your focus', 'Your timing', 'Your space', 'Your details'];

export default function ContactSection({ content }) {
  return (
    <section id="contact" className="bg-[var(--page)] section-spacing border-t border-[var(--line)]">
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
        <div className="lg:col-span-6">
          {content.eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ink)] font-medium mb-3">{content.eyebrow}</p>
          )}
          <h2 className="font-editorial text-[34px] sm:text-[42px] text-[var(--ink)] leading-[1.12] mb-5">{content.title}</h2>
          <p className="text-[var(--muted)] text-[13px] sm:text-[14px] leading-relaxed max-w-md mb-8">{content.intro}</p>
          <a href="/get-started" className="btn-gold-rect min-h-[44px]">Get started</a>
        </div>
        <ol className="lg:col-span-6 border-t border-[var(--line)]">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-baseline gap-5 py-4 border-b border-[var(--line)]">
              <span className="text-[12px] text-[var(--accent-ink)] tabular-nums">0{i + 1}</span>
              <span className="font-editorial text-[20px] text-[var(--ink)]">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
