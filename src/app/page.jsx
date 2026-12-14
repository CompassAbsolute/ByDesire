import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesBento from '@/components/ServicesBento';
import CuratedSpaces from '@/components/CuratedSpaces';
import EditorialHighlight from '@/components/EditorialHighlight';
import ReviewsSection from '@/components/ReviewsSection';
import FounderAndFaq from '@/components/FounderAndFaq';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { getContent } from '@/lib/siteContent';

export default async function HomePage() {
  const content = await getContent();
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  // Structured data so search and answer engines can quote the business and its FAQ directly
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'InteriorDesigner',
      name: 'Desire Collective Barbados',
      url: site,
      image: `${site}/assets/space-after.jpg`,
      description: 'Luxury interior design, bespoke furnishing, styling and property care in Barbados.',
      founder: { '@type': 'Person', name: 'Adara Yarde' },
      areaServed: { '@type': 'Country', name: 'Barbados' },
      address: { '@type': 'PostalAddress', addressCountry: 'BB' },
      makesOffer: content.services.items?.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item.title, description: item.description },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];
  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--muted)] flex flex-col selection:bg-[#D8B776]/30">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main className="flex-1">
        <HeroSection content={content.hero} />
        <ServicesBento content={content.services} />
        <CuratedSpaces content={content.portfolio} moreHref="/portfolio" />
        <EditorialHighlight content={content.barbados} />
        <ReviewsSection content={content.reviews} />
        <FounderAndFaq about={content.about} faq={content.faq} />
        <ContactSection content={content.contact} />
      </main>
      <Footer content={content.footer} />
    </div>
  );
}
