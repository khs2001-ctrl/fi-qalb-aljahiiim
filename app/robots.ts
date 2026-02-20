// ================================================================
// app/robots.ts — Robots.txt configuration
// ================================================================

import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://fi-qalb-aljaheem.vercel.app/sitemap.xml',
  };
}
