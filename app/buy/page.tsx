// ================================================================
// app/buy/page.tsx — /buy
// ================================================================

import type { Metadata } from 'next';
import BuyClient from './BuyClient';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title:       'اشترِ الرواية | في قلب الجحيم',
  description: 'احصل على نسختك من رواية "في قلب الجحيم" لحنين سعد حايس. متاحة على BookBuzz ومعرض الكتاب المصري.',
  path:        '/buy',
});

export default function BuyPage() {
  return <BuyClient />;
}
