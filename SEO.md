# SEO & AEO

Status as of 2026-12-14.

## Done

- `robots.txt` (`src/app/robots.js`): all crawlers, including AI ones (GPTBot, PerplexityBot, ClaudeBot), are allowed. `/admin` and `/api` are blocked.
- `sitemap.xml` (`src/app/sitemap.js`): lists `/`, `/portfolio` and `/get-started`.
- Structured data on the home page (`src/app/page.jsx`):
  - `InteriorDesigner`: founder, Barbados as the service area, and the 7 services, all read from the admin content.
  - `FAQPage`: built from the FAQ section, so AI answer engines can quote the answers.
- Meta descriptions on `/portfolio` and `/get-started`.
- Large Twitter/X preview card (`src/app/layout.jsx`).
- Deleted the unused `public/assets/hero-bg.jpg` (708 KB).
- Speed: nothing to fix. Photos go through `next/image`, phones get smaller versions and offscreen photos load lazily.

**Before launch:** set `NEXT_PUBLIC_SITE_URL` to the real domain. Without it, the sitemap and structured data point at localhost.

## Expected impact

These changes make the site easy for search engines and AI tools to read. On their own they won't move rankings much. FAQ markup helps most with AI answer engines; Google rarely shows FAQ results for business sites now. Few businesses compete for Barbados interior design searches, so once the steps below are done, a first-page result for niche and brand searches is realistic within a few months.

## To do (needs the client or you)

Roughly from biggest effect to smallest:

1. **Google Business Profile:** set it up with photos and ask clients for reviews. Google verifies by postcard or phone. This matters most, because it controls whether the business shows on the map in local searches.
2. **Contact details:** get the real address, phone, email and social links. Add them to the footer (`src/components/Footer.jsx`) and the structured data (`address`, `telephone`, `email`, `sameAs` in `src/app/page.jsx`). Keep them the same everywhere online.
3. **Links from other sites:** Barbados business directories, villa and property rental platforms, and local press and design features.
4. **Service pages:** get 2–3 paragraphs of real copy per service from the client, then build `/services/[slug]` pages and add them to the sitemap. Don't publish the current one-sentence versions: pages that thin can hurt rankings.
   - Also: project write-ups with real text for the portfolio, once there are completed projects to show.
5. **Speed check:** done 2026-12-14 on the production build. Scores, mobile and desktop alike: SEO 100, Best Practices 100, Accessibility 96, Agentic Browsing 100. On a simulated mid-range phone over slow 4G, the main content showed in 1.27 s (Google's target is under 2.5 s) and nothing on the page jumped around while loading. The one failed check (colour contrast on the service cards) was most likely caught mid fade-in. Re-run after launch on the live domain.
