import { Inter_Tight } from 'next/font/google';
import './globals.css';

// One family for headings and body; globals.css points --font-serif at it
const sans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'Desire Collective Barbados — Barbados Luxury Living | Interior Design & Property Care',
  description:
    'Luxury interior design, bespoke furnishing, styling and attentive property care in Barbados. Founded by Adara Yarde.',
  keywords: [
    'Barbados interior design',
    'Luxury interior styling Barbados',
    'Property care Barbados',
    'Desire Collective Barbados',
    'Barbados Luxury Living',
    'Adara Yarde',
    'Vacation property turnover Barbados',
  ],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Desire Collective Barbados',
    title: 'Desire Collective Barbados — Interior Design & Property Care',
    description: 'Luxury interior design and attentive property care in Barbados.',
    images: [{ url: '/assets/space-after.jpg', width: 2560, height: 1440, alt: 'A finished double-height hall with coral stone, a floating timber stair and amber pendants' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Applies a saved light choice before first paint */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch(e){}" }} />
      </head>
      <body className="bg-[var(--page)] text-[var(--muted)] antialiased selection:bg-[#D8B776]/30">
        {children}
      </body>
    </html>
  );
}
