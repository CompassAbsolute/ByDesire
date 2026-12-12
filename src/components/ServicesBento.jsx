// Four cards a row on wide screens; the last card stretches to finish its row
const LAST_SPAN = ['lg:col-span-3', 'lg:col-span-12', 'lg:col-span-9', 'lg:col-span-6'];

function span(i, count) {
  if (i < count - 1) return 'col-span-12 sm:col-span-6 lg:col-span-3';
  return `col-span-12 ${count % 2 ? '' : 'sm:col-span-6'} ${LAST_SPAN[count % 4]}`;
}

export default function ServicesBento({ content }) {
  return (
    <section id="services" className="bg-[#131312] section-spacing border-t border-[#1F1E1C]">
      <div className="site-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12">
          <div className="md:col-span-6">
            {content.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D8B776] font-medium mb-3">
                {content.eyebrow}
              </p>
            )}
            <h2 className="font-editorial text-[32px] sm:text-[38px] text-[#F5F5F3] leading-tight">{content.title}</h2>
          </div>
          <div className="md:col-span-6 md:pl-6">
            <p className="text-[#A0A09C] text-[13px] sm:text-[14px] leading-relaxed">{content.intro}</p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-12 gap-4">
          {content.items.map((item, i) => (
            <article
              key={i}
              className={`${span(i, content.items.length)} bg-[#161615] border border-[#282824] rounded-[2px] p-6 flex flex-col justify-start min-h-[190px] transition-colors hover:border-[#3D3D39]`}
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#D8B776] font-medium mb-4">
                {item.tag}
              </p>
              <h3 className="font-editorial text-[17px] font-semibold text-[#F5F5F3] mb-3">
                {item.title}
              </h3>
              <p className="text-[#A0A09C] text-[13px] leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
