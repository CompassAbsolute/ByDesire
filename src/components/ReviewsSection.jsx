function StarRating({ count }) {
  return (
    <div className="flex gap-1 text-[var(--accent-ink)] text-[13px] mb-3" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>&#9733;</span>
      ))}
    </div>
  );
}

export default function ReviewsSection({ content }) {
  return (
    <section id="reviews" className="bg-[var(--page)] section-spacing border-t border-[var(--line)]">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {content.items.map((review, i) => (
            <div key={i} className="bg-[var(--card)] border border-[var(--line)] rounded-[2px] p-7 sm:p-8">
              <StarRating count={review.stars} />
              <h3 className="text-[14px] font-semibold uppercase tracking-wider text-[var(--ink)] mb-3">
                {review.name}
              </h3>
              <p className="text-[var(--muted)] text-[13px] sm:text-[14px] leading-relaxed">{review.quote}</p>
            </div>
          ))}
        </div>

        {/* Section Action Button */}
        <div>
          <a href="/get-started" className="btn-gold-rect">
            Discuss your space
          </a>
        </div>
      </div>
    </section>
  );
}
