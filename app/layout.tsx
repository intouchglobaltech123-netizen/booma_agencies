import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import { company } from '@/lib/site';
import './globals.css';

// Self-hosted (latin, variable weight) so the build never needs to reach Google Fonts.
const manrope = localFont({ src: './fonts/manrope-latin.woff2', weight: '500 800', variable: '--font-manrope', display: 'swap' });
const dmsans = localFont({ src: './fonts/dmsans-latin.woff2', weight: '400 500', variable: '--font-dmsans', display: 'swap' });
const grotesk = localFont({ src: './fonts/spacegrotesk-latin.woff2', weight: '400 500', variable: '--font-grotesk', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://boomaagencies.in'),
  title: { default: 'Booma Agencies | P Sand, M Sand, Cement & Aggregate (Blue Metals) – Pallipalayam', template: '%s | Booma Agencies' },
  description: `${company.tagline} P sand, M sand, cement and blue metal aggregate supplier in Pallipalayam, Namakkal, Tamil Nadu.`,
  openGraph: { type: 'website', siteName: 'Booma Agencies', locale: 'en_IN' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HardwareStore',
  name: 'Booma Agencies',
  slogan: company.tagline,
  address: { '@type': 'PostalAddress', streetAddress: '9A Chinna Veethi', addressLocality: 'Pallipalayam', postalCode: '638006', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmsans.variable} ${grotesk.variable}`}>
      <body>
        <Loader />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-orange focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
