import './globals.css';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import CartDrawer from '@/components/CartDrawer';

export const metadata = {
  title: 'Candle Atelier — Create Candles. Create Moments.',
  description: 'Premium candle making supplies, tools, and kits for creative makers, DIY enthusiasts, and handmade entrepreneurs.',
  metadataBase: new URL('https://candleatelier.com'),
  alternates: { canonical: 'https://candleatelier.com' },
  openGraph: {
    title: 'Candle Atelier — Create Candles. Create Moments.',
    description: 'Premium candle making supplies, tools, and kits for creative makers.',
    type: 'website',
    url: 'https://candleatelier.com',
    siteName: 'Candle Atelier',
    images: [{ url: '/products/starter-kits/candle-making-pouring-pot-larg_1.jpg', width: 1200, height: 630, alt: 'Candle Atelier' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Candle Atelier — Create Candles. Create Moments.',
    description: 'Premium candle making supplies, tools, and kits for creative makers.',
    images: ['/products/starter-kits/candle-making-pouring-pot-larg_1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport = {
  themeColor: '#FAF6F0',
  width: 'device-width',
  initialScale: 1,
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Candle Atelier LLC',
  url: 'https://candleatelier.com',
  logo: 'https://candleatelier.com/products/starter-kits/candle-making-pouring-pot-larg_1.jpg',
  description: 'Premium candle making supplies, tools, and kits for creative makers.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1247 Pearl Street',
    addressLocality: 'Denver',
    addressRegion: 'CO',
    postalCode: '80203',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-720-555-0142',
    contactType: 'customer service',
    areaServed: 'US',
    availableLanguage: 'English',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
