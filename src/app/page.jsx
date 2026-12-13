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
  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--muted)] flex flex-col selection:bg-[#D8B776]/30">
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
