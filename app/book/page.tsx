// ================================================================
// app/book/page.tsx — /book
// Book details page. Exports generateMetadata for per-page SEO.
// ================================================================

import type { Metadata } from 'next';
import BookClient from './BookClient';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title:       'الرواية | في قلب الجحيم',
  description: 'تعرّف على رواية "في قلب الجحيم" — رواية تحقيق جنائي لحنين سعد حايس. صادرة عن دار ملاذ للنشر والتوزيع في معرض القاهرة للكتاب ٢٠٢٦.',
  path:        '/book',
});

export default function BookPage() {
  return <BookClient />;
}
