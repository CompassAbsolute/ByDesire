import Image from 'next/image';

// With moreHref it is the home page teaser; without, it is the portfolio page itself
export default function CuratedSpaces({ content, moreHref }) {
  const Heading = moreHref ? 'h2' : 'h1';
  return (
    <section id="portfolio" className="bg-[var(--band)] section-spacing border-y border-[var(--line)]">
      <div className="site-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          {content.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ink)] font-medium mb-3">
                {content.eyebrow}
              </p>
            )}
          <Heading className="font-editorial text-[32px] sm:text-[38px] text-[var(--ink)] mb-3">{content.title}</Heading>
          <p className="text-[var(--muted)] text-[13px] sm:text-[14px] leading-relaxed">{content.intro}</p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.items.map((item, i) => (
            <article key={i} className="group">
              {/* Aspect ratio matching the rectangular tall images in Canva reference */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--card)] border border-[var(--line)] rounded-[2px] mb-4">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div>
                <h3 className="font-editorial text-[19px] sm:text-[20px] font-semibold text-[var(--ink)] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[var(--muted)] text-[12px] sm:text-[13px] leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        {moreHref && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href={moreHref} className="btn-outline-rect justify-center md:col-start-3">
              See the full portfolio
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
