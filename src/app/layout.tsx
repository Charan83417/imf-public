import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const display = Newsreader({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500'],
  style: ['normal', 'italic'],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3002';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Medical Facilitation — International patient coordination',
    template: '%s | Medical Facilitation',
  },
  description:
    'A consent-first coordination platform for international patients seeking treatment in India. One secure case, one coordinator, verified hospitals — with clinical decisions kept with the treating hospital.',
  applicationName: 'Medical Facilitation',
  category: 'healthcare',
  keywords: [
    'medical facilitation',
    'international patient coordination',
    'medical travel India',
    'hospital referral coordination',
    'second opinion coordination',
  ],
  authors: [{ name: 'Medical Facilitation' }],
  creator: 'Medical Facilitation',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    siteName: 'Medical Facilitation',
    locale: 'en_IN',
    url: '/',
    title: 'Medical Facilitation — International patient coordination',
    description:
      'One secure case, one named coordinator, verified hospitals. Coordination only — clinical decisions stay with the treating hospital.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Facilitation — International patient coordination',
    description:
      'Consent-first coordination for international patients seeking treatment in India. Clinical decisions stay with the treating hospital.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f5f0',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
