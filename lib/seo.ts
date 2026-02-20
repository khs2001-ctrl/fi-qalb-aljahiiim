// ================================================================
// lib/seo.ts
// SEO utilities: metadata generator, JSON-LD structured data,
// dynamic OG builder. Import from any page to generate rich SEO.
// ================================================================

import type { Metadata } from 'next';

/* ── Site constants ─────────────────────────────────────────── */
export const SITE_CONFIG = {
  url:       'https://fi-qalb-aljaheem.vercel.app',
  title:     'في قلب الجحيم | حنين سعد حايس',
  titleShort: 'في قلب الجحيم',
  description:
    'رواية تحقيق جنائي تدور داخل قرية غامضة تتوالى فيها الجرائم في ظروف غير مفهومة. حنين سعد حايس. دار ملاذ للنشر والتوزيع — معرض القاهرة الدولي للكتاب ٢٠٢٦.',
  author:    'حنين سعد حايس',
  publisher: 'دار ملاذ للنشر والتوزيع',
  ogImage:   '/images/og-image.jpg',
  locale:    'ar_EG',
  keywords: [
    'في قلب الجحيم',
    'حنين سعد حايس',
    'رواية جريمة',
    'رواية تحقيق جنائي',
    'رواية عربية',
    'دار ملاذ',
    'معرض القاهرة للكتاب 2026',
    'روايات عربية 2026',
    'رواية بوليسية عربية',
  ],
} as const;

/* ── Base metadata (used in root layout) ───────────────────── */
export const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),

  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.titleShort}`,
  },
  description: SITE_CONFIG.description,
  keywords:    SITE_CONFIG.keywords,
  authors:     [{ name: SITE_CONFIG.author }],
  creator:     'Khaled Hassan',
  publisher:   SITE_CONFIG.publisher,

  // ── Canonical ──────────────────────────────────────────────
  alternates: {
    canonical: SITE_CONFIG.url,
  },

  // ── OpenGraph ──────────────────────────────────────────────
  openGraph: {
    type:        'website',
    locale:      SITE_CONFIG.locale,
    url:         SITE_CONFIG.url,
    siteName:    SITE_CONFIG.titleShort,
    title:       SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url:    SITE_CONFIG.ogImage,
        width:  1200,
        height: 630,
        alt:    'غلاف رواية في قلب الجحيم — حنين سعد حايس',
      },
    ],
  },

  // ── Twitter card ───────────────────────────────────────────
  twitter: {
    card:        'summary_large_image',
    title:       SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images:      [SITE_CONFIG.ogImage],
  },

  // ── Robots ─────────────────────────────────────────────────
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },

  // ── Icons ──────────────────────────────────────────────────
  icons: {
    icon:  '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  // ── Verification (add your tokens when deploying) ──────────
  // verification: { google: 'YOUR_TOKEN' },
};

/* ── Per-page metadata generator ───────────────────────────── */
export function generatePageMetadata(overrides: {
  title?:       string;
  description?: string;
  path?:        string;
  ogImage?:     string;
}): Metadata {
  const pageUrl = overrides.path
    ? `${SITE_CONFIG.url}${overrides.path}`
    : SITE_CONFIG.url;

  const ogImg = overrides.ogImage ?? SITE_CONFIG.ogImage;

  return {
    title:       overrides.title       ?? SITE_CONFIG.title,
    description: overrides.description ?? SITE_CONFIG.description,
    alternates:  { canonical: pageUrl },
    openGraph: {
      url:    pageUrl,
      title:  overrides.title       ?? SITE_CONFIG.title,
      description: overrides.description ?? SITE_CONFIG.description,
      images: [{ url: ogImg, width: 1200, height: 630 }],
    },
    twitter: {
      title:  overrides.title       ?? SITE_CONFIG.title,
      description: overrides.description ?? SITE_CONFIG.description,
      images: [ogImg],
    },
  };
}

/* ── JSON-LD: Book schema ───────────────────────────────────── */
export function buildBookJsonLd() {
  return {
    '@context':    'https://schema.org',
    '@type':       'Book',
    name:          'في قلب الجحيم',
    author: {
      '@type': 'Person',
      name:    'حنين سعد حايس',
    },
    publisher: {
      '@type': 'Organization',
      name:    'دار ملاذ للنشر والتوزيع',
    },
    inLanguage:    'ar',
    genre:         'Mystery, Crime Fiction',
    datePublished: '2026-01-01',
    url:            SITE_CONFIG.url,
    image:          `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
    description:
      'رواية تحقيق جنائي تدور داخل قرية غامضة تتوالى فيها الجرائم في ظروف غير مفهومة.',
    workExample: {
      '@type': 'Book',
      bookFormat: 'https://schema.org/Paperback',
      potentialAction: {
        '@type':  'ReadAction',
        target:   `${SITE_CONFIG.url}/sample`,
      },
    },
    offers: [
      {
        '@type':       'Offer',
        url:           'https://bookbuzz.store',
        availability:  'https://schema.org/InStock',
        priceCurrency: 'EGP',
      },
    ],
  };
}

/* ── JSON-LD: WebSite schema ────────────────────────────────── */
export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type':    'WebSite',
    url:        SITE_CONFIG.url,
    name:       'في قلب الجحيم',
    inLanguage: 'ar',
    author: {
      '@type': 'Person',
      name:    'حنين سعد حايس',
    },
  };
}

/* ── JSON-LD serialiser (use in <script> tags) ──────────────── */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data);
}
