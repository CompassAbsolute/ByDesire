import { ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

const LINK_GROUPS = [
  {
    title: 'Explore',
    links: [
      { href: '#top', label: 'Home' },
      { href: '#portfolio', label: 'Portfolio' },
      { href: '#barbados', label: 'Barbados' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '#services', label: 'Services' },
      { href: '#about', label: 'About' },
      { href: '#reviews', label: 'Reviews' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '#faq', label: 'FAQ' },
      { href: '#contact', label: 'Contact' },
    ],
  },
];

// Coast photo as the whole footer: land on the left (at the foot on phones), everything readable over the water.
// Both crops are cut from editorial-beach.jpg. Add email, phone and social links here once supplied.
// Text and photos come from the admin (src/lib/content.js).
export default function Footer({ content }) {
  return (
    <footer className="relative overflow-hidden bg-[#06303F] text-[#F5F5F3]">
      <picture>
        <source media="(max-width: 599px)" srcSet={content.imageMobile} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={content.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-bottom md:object-[60%_50%]"
        />
      </picture>

      {/* Deepens the water behind the text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,28,38,0.6)_66%,rgba(4,28,38,0)_84%)] md:bg-[linear-gradient(90deg,rgba(4,28,38,0)_22%,rgba(4,28,38,0.6)_48%)]"
      />

      <div className="site-container relative">
        <div className="md:ml-[40%] lg:ml-[44%] md:min-h-[560px] flex flex-col pt-14 pb-[260px] md:pb-10">
          <a href="#top" className="flex flex-col gap-5 self-start group">
            <span className="relative self-start">
              <BrandLogo size={122} />
              {/* Sits where it does in the logo: under "desire", right of the y's tail */}
              <span className="absolute left-[29%] right-0 top-[88%] flex justify-between text-[10px] leading-none uppercase tracking-[0.1em] text-[#D8B776]">
                <span>Design</span><span aria-hidden="true">&bull;</span><span>Manage</span><span aria-hidden="true">&bull;</span><span>Maintain</span>
              </span>
            </span>
            <span className="font-editorial text-[20px] sm:text-[22px] group-hover:text-[#D8B776] transition-colors">{content.title}</span>
          </a>

          <a
            href="/get-started"
            className="group mt-10 inline-flex items-center gap-6 self-start border-b border-[#F5F5F3]/50 pb-2 text-[16px] sm:text-[18px] hover:text-[#D8B776] hover:border-[#D8B776] transition-colors"
          >
            {content.cta}
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <nav aria-label="Footer" className="mt-12 grid grid-cols-3 gap-4 text-[13px]">
            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="font-semibold mb-2">{group.title}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="inline-block py-1.5 text-[#D9E2E3] hover:text-[#D8B776] transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-12 md:mt-auto md:pt-12 max-w-md text-[12px] leading-relaxed text-[#D9E2E3]">
            <p className="text-[14px] text-[#F5F5F3] mb-4">{content.tagline}</p>
            <p className="mb-2">{content.privacy}</p>
            <p>{content.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
