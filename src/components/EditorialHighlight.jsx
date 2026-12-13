import Image from 'next/image';

export default function EditorialHighlight({ content }) {
  return (
    <section id="barbados" className="bg-[var(--page)] section-spacing">
      <div className="site-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          {content.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ink)] font-medium mb-3">
                {content.eyebrow}
              </p>
            )}
          <h2 className="font-editorial text-[32px] sm:text-[38px] text-[var(--ink)] mb-3">{content.title}</h2>
          <p className="text-[var(--muted)] text-[13px] sm:text-[14px] leading-relaxed">{content.intro}</p>
        </div>

        {/* 2-Column Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Large Hero Feature Card */}
          <div className="lg:col-span-7">
            <div data-theme="dark" className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--card)] border border-[var(--line)] rounded-[2px]">
              <Image
                src={content.featureImage}
                alt={content.featureAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />

              {/* Bottom-left text overlay matching reference */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-[#000000]/95 via-[#000000]/60 to-transparent">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--accent-ink)] font-medium mb-2">{content.featureTag}</p>
                <h3 className="font-editorial text-[20px] sm:text-[24px] text-[var(--ink)] mb-2 leading-snug">{content.featureTitle}</h3>
                <p className="text-[var(--muted)] text-[12px] sm:text-[13px] leading-relaxed max-w-md">{content.featureText}</p>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Horizontal Feature Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {content.items.map((item, i) => (
              <article
                key={i}
                className="lg:flex-1 flex flex-col sm:flex-row gap-5 items-start bg-[var(--card)] border border-[var(--line)] p-5 rounded-[2px] transition-colors hover:border-[var(--line-strong)]"
              >
                <div className="relative w-full aspect-video sm:w-[130px] sm:h-[90px] sm:aspect-auto lg:h-full shrink-0 overflow-hidden bg-[var(--card)] border border-[var(--line)] rounded-[2px]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 480px) 160px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent-ink)] font-medium mb-1.5">
                    {item.tag}
                  </p>
                  <h3 className="font-editorial text-[17px] text-[var(--ink)] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[var(--muted)] text-[12px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
