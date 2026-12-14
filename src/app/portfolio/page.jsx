import Navbar from '@/components/Navbar';
import CuratedSpaces from '@/components/CuratedSpaces';
import Footer from '@/components/Footer';
import { getContent } from '@/lib/siteContent';

export const metadata = {
  title: 'Portfolio | Desire Collective Barbados',
  description: 'Interior design and styling projects by Desire Collective across Barbados: villas, homes and vacation rentals.',
  alternates: { canonical: '/portfolio' },
};

export default async function PortfolioPage() {
  const { portfolio, barbados, footer } = await getContent();
  // Every photo the admin holds for the portfolio and Barbados sections
  const items = [
    ...portfolio.items,
    { title: barbados.featureTitle, subtitle: barbados.featureText, image: barbados.featureImage, alt: barbados.featureAlt },
    ...barbados.items.map((item) => ({ ...item, subtitle: item.description })),
  ];
  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--muted)] flex flex-col selection:bg-[#D8B776]/30">
      <Navbar />
      <main className="flex-1 pt-20">
        <CuratedSpaces content={{ ...portfolio, items }} />
      </main>
      <Footer content={footer} />
    </div>
  );
}
