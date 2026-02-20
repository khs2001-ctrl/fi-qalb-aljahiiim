// ================================================================
// app/author/page.tsx — /author
// ================================================================

import type { Metadata } from 'next';
import AuthorClient from './AuthorClient';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title:       'حنين سعد حايس | الكاتبة',
  description: 'تعرّف على حنين سعد حايس، كاتبة رواية "في قلب الجحيم". صوت سردي جديد في الرواية البوليسية العربية.',
  path:        '/author',
});

export default function AuthorPage() {
  return <AuthorClient />;
}
