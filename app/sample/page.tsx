// ================================================================
// app/sample/page.tsx — /sample
// ================================================================

import type { Metadata } from 'next';
import SampleClient from './SampleClient';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title:       'اقرأ عيّنة مجانية | في قلب الجحيم',
  description: 'اقرأ الفصل الأول من رواية "في قلب الجحيم" لحنين سعد حايس مجاناً قبل الشراء.',
  path:        '/sample',
});

export default function SamplePage() {
  return <SampleClient />;
}
