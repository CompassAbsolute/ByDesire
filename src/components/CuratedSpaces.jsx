import Image from 'next/image';

export default function CuratedSpaces({ content }) {
  return (
    <section id="portfolio" className="bg-[#1B1A18] section-spacing border-y border-[#262522]">
      <div className="site-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          {content.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D8B776] font-medium mb-3">
                {content.eyebrow}
              </p>
            )}
          <h2 className="font-editorial text-[32px] sm:text-[38px] text-[#F5F5F3] mb-3">{content.title}</h2>
          <p className="text-[#A0A09C] text-[13px] sm:text-[14px] leading-relaxed">{content.intro}</p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.items.map((item, i) => (
            <article key={i} className="group">
              {/* Aspect ratio matching the rectangular tall images in Canva reference */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#161614] border border-[#282825] rounded-[2px] mb-4">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div>
                <h3 className="font-editorial text-[19px] sm:text-[20px] font-semibold text-[#F5F5F3] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[#8C8B85] text-[12px] sm:text-[13px] leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
