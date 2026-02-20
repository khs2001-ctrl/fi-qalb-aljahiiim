// ================================================================
// app/layout.tsx
// Root layout — wraps every page.
// Full Arabic SEO: lang, dir, metadata, OG, Twitter, JSON-LD.
// ================================================================

import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import Navigation from '@/components/Navigation';
import {
  BASE_METADATA,
  buildBookJsonLd,
  buildWebsiteJsonLd,
  serializeJsonLd,
} from '@/lib/seo';

/* ── Export metadata (used by all pages unless overridden) ─── */
export const metadata: Metadata = BASE_METADATA;

/* ── Viewport — explicit for Next.js 14 ────────────────────── */
export const viewport: Viewport = {
  width:        'device-width',
  initialScale: 1,
  themeColor:   '#0b0b0b',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-locked">
      <head>
        {/* ── Font preconnect — minimise FOIT ─────────────── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/*
          Amiri: elegant Arabic serif for display / headings
          Noto Naskh Arabic: clean Arabic for body text
          Both subsetted to Arabic + Latin by Google Fonts
        */}
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* ── Favicon placeholder ─────────────────────────── */}
        <link rel="icon" href="/favicon.ico" sizes="any" />

        {/* ── JSON-LD: Book structured data ───────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildBookJsonLd()),
          }}
        />

        {/* ── JSON-LD: WebSite structured data ────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildWebsiteJsonLd()),
          }}
        />
      </head>
      <body>
        {/*
          LenisProvider initialises Lenis smooth scroll and
          syncs it with GSAP's ticker for frame-perfect animations.
        */}
        <LenisProvider>
          <Navigation />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
