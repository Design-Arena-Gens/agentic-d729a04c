import './globals.css';

import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { Manrope, Playfair_Display } from 'next/font/google';

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans'
});

const display = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-d729a04c.vercel.app'),
  title: 'Rushabh Sanghavi | SEO Manager | Rajkot, Gujarat',
  description:
    'Explore the portfolio of Rushabh Sanghavi, an ROI-focused SEO Manager from Rajkot helping brands dominate organic search with data-backed strategies.',
  openGraph: {
    title: 'Rushabh Sanghavi | SEO Manager',
    description:
      'ROI-focused SEO Manager from Rajkot delivering organic growth through technical, content, and analytics excellence.',
    url: 'https://agentic-d729a04c.vercel.app',
    siteName: 'Rushabh Sanghavi Portfolio',
    locale: 'en_IN',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rushabh Sanghavi | SEO Manager',
    description:
      'ROI-focused SEO Manager from Rajkot delivering organic growth through technical, content, and analytics excellence.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
