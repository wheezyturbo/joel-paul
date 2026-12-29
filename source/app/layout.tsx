import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Critter } from '@/components/art/critter';
import { Eyes } from '@/components/Eyes';
import { Nav } from '@/components/Nav';
import { Turn } from '@/components/Turn';
import { BASE, SITE } from '@/content/me';
import '@/styles/paper.css';
import '@/styles/pages.css';

const shantell = localFont({ src: '../assets/fonts/shantell.woff2', weight: '300 800', display: 'swap', variable: '--shantell', adjustFontFallback: 'Arial' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE + '/'),
  icons: {
    icon: [
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${BASE}/favicon.png`, sizes: '96x96' },
    ],
    apple: `${BASE}/apple-touch-icon.png`,
  },
};
export const viewport: Viewport = { themeColor: '#ffb9cf', width: 'device-width', initialScale: 1, minimumScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={shantell.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav mark={<Critter i={0} />} />
        {children}
        <footer className="foot">
          <p>Joel Paul. No trackers, no cookies, and no letters were harmed.</p>
        </footer>
        <Eyes />
        <Turn />
      </body>
    </html>
  );
}
