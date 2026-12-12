import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const serif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const sans = Inter({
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
};

export const viewport = {
  themeColor: '#131312',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-[#131312] text-[#9E9D99] antialiased selection:bg-[#D8B776]/30">
        {children}
      </body>
    </html>
  );
}
