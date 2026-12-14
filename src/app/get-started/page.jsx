import BrandLogo from '@/components/BrandLogo';
import GetStartedFlow from '@/components/GetStartedFlow';
import { getContent } from '@/lib/siteContent';

export const metadata = {
  title: 'Get started | Desire Collective Barbados',
  description: 'Tell Desire Collective about your Barbados property and get a tailored interior design or property care proposal.',
  alternates: { canonical: '/get-started' },
};

export default async function GetStartedPage() {
  const { contact, services } = await getContent();
  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--muted)] selection:bg-[#D8B776]/30">
      <header className="site-container flex items-center justify-between h-16">
        <a href="/" aria-label="Desire Collective home" className="py-2"><BrandLogo /></a>
        <a href="/" className="text-[13px] text-[var(--ink-2)] hover:text-[var(--ink)] py-3">Close</a>
      </header>
      <main className="mx-auto w-full max-w-2xl px-5 pt-10 pb-20 sm:pt-16">
        <GetStartedFlow services={services.items.map((s) => s.title)} thanksTitle={contact.thanksTitle} thanksText={contact.thanksText} />
      </main>
    </div>
  );
}
