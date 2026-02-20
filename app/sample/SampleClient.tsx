// ================================================================
// app/sample/SampleClient.tsx
// Custom book reader — no iframe, no PDF embed.
// Features: dark/light mode, pagination, font size control,
// two-column desktop, localStorage position saving.
// ================================================================

'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';

// ── Sample content pages ──────────────────────────────────────────
// In production: load from a data file or API. Here inline for demo.
const PAGES: string[][] = [
  // Page 1
  [
    'الفصل الأول',
    '',
    'كانت قرية «الوادي الغامض» تنام على سر ثقيل.',
    '',
    'لم يكن الأمر مجرد شائعات يتناقلها الرجال في المجالس، ولا همسات النساء خلف الأبواب المغلقة — بل كانت حقيقةً راسخةً في الذاكرة الجمعية لكل من وُلد في تلك الأرض الجرداء، ونشأ بين جبالها الصمّاء.',
    '',
    'في خريف عام ٢٠٢١، حين بدأت الجثة الأولى تطفو على سطح بئر مهجورة في أطراف القرية، لم يُفاجأ أحد.',
    '',
    'ولعل ذلك هو الأمر المثير للقلق حقاً.',
  ],
  // Page 2
  [
    'وصول المحققة',
    '',
    'وصلت ريم العتيبي إلى «الوادي الغامض» في صبيحة يوم الجمعة، وكانت الضباب لا يزال يلف التلال المحيطة كعمامة رجل نسيها الزمن.',
    '',
    'لم تكن تعرف أنها ستقضي هنا ثلاثة أشهر من حياتها — ثلاثة أشهر ستغير فيها نظرتها إلى العدالة، وإلى الإنسان، وإلى الحقيقة نفسها.',
    '',
    'كانت ريم محققةً في الثلاثينيات من عمرها، بعيون تحمل حدة المشرط وهدوء من رأى كثيراً مما لا ينبغي أن يُرى. انتُدبت من إدارة التحقيقات الجنائية في المدينة بعد أن أصبح الملف أكثر تعقيداً مما توقعته الشرطة المحلية.',
    '',
    'استقبلها العمدة «أبو سلمان» عند مدخل القرية.',
  ],
  // Page 3
  [
    'الشاهد الأول',
    '',
    'قال أبو سلمان وهو يسير إلى جانبها بخطوات متثاقلة:',
    '',
    '"الناس هنا يؤمنون بالجني. يقولون إنه يسكن البئر منذ أجداد الأجداد. وأنه يأخذ من يستحق."',
    '',
    'ردت ريم دون أن تلتفت إليه:',
    '"ومن يحدد من يستحق؟"',
    '',
    'لم يُجب.',
    '',
    'كانت الإجابة في صمته أبلغ من أي كلام.',
    '',
    'توقفا أمام البئر. كانت الحبال الصفراء لإدارة الجريمة لا تزال تطوق المكان، ترفرف في هواء الصباح الثقيل. نظرت ريم إلى القاع المظلم، وشعرت أن القاع ينظر إليها أيضاً.',
  ],
  // Page 4
  [
    'أسرار القرية',
    '',
    'لم تكن الجريمة الأولى — هذا ما أخبرتها به سجلات الشرطة المحلية.',
    '',
    'في السنوات العشر الماضية، اختفى خمسة أشخاص من القرية. بعضهم عُثر عليهم لاحقاً في المدن المجاورة — قالوا إنهم هربوا من ضغوط الحياة. والبعض الآخر لم يُعثر عليهم قط.',
    '',
    'لكن ما لفت انتباه ريم هو شيء آخر تماماً:',
    '',
    'كل المختفين كانوا على معرفة بـ «الشيخ ناصر» — رجل الدين الذي يسكن في الطرف الشمالي من القرية، والذي يُقال إنه يملك القدرة على قراءة الأرواح.',
    '',
    'بدأت ريم ترسم خريطة العلاقات في دفترها الصغير.',
  ],
];

const TOTAL_PAGES = PAGES.length;
const STORAGE_KEY = 'fqj_reader_page';

export default function SampleClient() {
  const [currentPage, setCurrentPage] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [isDesktop, setIsDesktop] = useState(false);

  // Restore saved page
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const n = parseInt(saved, 10);
        if (!isNaN(n) && n >= 0 && n < TOTAL_PAGES) setCurrentPage(n);
      }
    } catch (_) {}
  }, []);

  // Save page on change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, String(currentPage)); } catch (_) {}
  }, [currentPage]);

  // Detect desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const goNext = useCallback(() => setCurrentPage(p => Math.min(p + 1, TOTAL_PAGES - 1)), []);
  const goPrev = useCallback(() => setCurrentPage(p => Math.max(p - 1, 0)), []);

  // Two-page spread for desktop
  const leftPageIdx  = isDesktop ? currentPage * 2 : currentPage;
  const rightPageIdx = isDesktop ? currentPage * 2 + 1 : null;
  const totalDisplayPages = isDesktop ? Math.ceil(TOTAL_PAGES / 2) : TOTAL_PAGES;

  const bg        = darkMode ? '#0e0e0e' : '#f8f4ef';
  const text       = darkMode ? '#e0d8cf' : '#2a1f14';
  const textMuted  = darkMode ? '#666'    : '#888';
  const border     = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.1)';
  const pageBg     = darkMode ? '#111'    : '#fff';
  const navBg      = darkMode ? 'rgba(10,10,10,0.95)' : 'rgba(248,244,239,0.95)';

  const fontSizeMap = { sm: '0.92rem', md: '1.06rem', lg: '1.2rem' };
  const lineHeight  = '2.2';

  const PageContent = ({ pageIdx }: { pageIdx: number }) => {
    if (pageIdx >= PAGES.length) return null;
    const lines = PAGES[pageIdx];
    return (
      <div style={{ padding: '2.5rem 2rem', minHeight: '400px' }}>
        {lines.map((line, i) => {
          if (i === 0 && line) {
            return (
              <h2 key={i} style={{
                fontFamily: "'Amiri', serif",
                fontSize: '1.25rem',
                color: darkMode ? '#f2f2f2' : '#1a0f0a',
                marginBottom: '1.8rem',
                letterSpacing: '0.06em',
                borderBottom: `1px solid ${darkMode ? 'rgba(92,15,15,0.4)' : 'rgba(92,15,15,0.2)'}`,
                paddingBottom: '1rem',
              }}>{line}</h2>
            );
          }
          if (!line) return <div key={i} style={{ height: '1rem' }} />;
          return (
            <p key={i} style={{
              fontFamily: "'Noto Naskh Arabic', 'Amiri', serif",
              fontSize: fontSizeMap[fontSize],
              lineHeight,
              color: text,
              marginBottom: '0',
              textAlign: 'justify',
            }}>{line}</p>
          );
        })}
      </div>
    );
  };

  return (
    <div style={{ background: bg, minHeight: '100vh', direction: 'rtl', transition: 'background 0.4s ease' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.9rem 2rem',
        background: navBg,
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${border}`,
        flexWrap: 'wrap', gap: '0.5rem',
      }}>
        <Link href="/" style={{ fontFamily: "'Amiri', serif", fontSize: '0.95rem', color: text, opacity: 0.8 }}>
          ← في قلب الجحيم
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Font size */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {(['sm', 'md', 'lg'] as const).map(s => (
              <button key={s} onClick={() => setFontSize(s)} style={{
                padding: '3px 8px',
                border: `1px solid ${fontSize === s ? 'rgba(92,15,15,0.7)' : border}`,
                background: fontSize === s ? 'rgba(92,15,15,0.3)' : 'transparent',
                color: text, borderRadius: '2px', cursor: 'pointer',
                fontSize: s === 'sm' ? '0.65rem' : s === 'md' ? '0.78rem' : '0.9rem',
                transition: 'all 0.25s',
              }}>أ</button>
            ))}
          </div>

          {/* Dark/Light toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: '0.35rem 0.9rem',
              border: `1px solid ${border}`,
              background: 'transparent',
              color: text,
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              transition: 'all 0.3s',
              borderRadius: '2px',
            }}
          >
            {darkMode ? '☀ فاتح' : '☾ داكن'}
          </button>
        </div>
      </nav>

      {/* Main reader */}
      <main style={{ paddingTop: '80px', maxWidth: '1200px', margin: '0 auto', padding: '80px 1.5rem 4rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem', paddingTop: '1rem' }}>
          <p style={{ fontFamily: 'monospace', fontSize: '0.55rem', color: 'rgba(92,15,15,0.8)', letterSpacing: '0.35em', marginBottom: '0.6rem' }}>
            قراءة مجانية
          </p>
          <h1 style={{ fontFamily: "'Amiri', serif", fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: text, fontWeight: 400 }}>
            عيّنة من الرواية
          </h1>
          <p style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: '0.75rem', color: textMuted, marginTop: '0.4rem' }}>
            الفصول الأولى — في قلب الجحيم
          </p>
        </div>

        {/* Page display */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop && rightPageIdx !== null && rightPageIdx < PAGES.length ? '1fr 1fr' : '1fr',
          gap: '1px',
          background: border,
          border: `1px solid ${border}`,
          boxShadow: darkMode
            ? '0 20px 80px rgba(0,0,0,0.7)'
            : '0 20px 60px rgba(0,0,0,0.12)',
          marginBottom: '2.5rem',
        }}>
          <div style={{ background: pageBg, transition: 'background 0.4s ease' }}>
            <PageContent pageIdx={leftPageIdx} />
          </div>
          {isDesktop && rightPageIdx !== null && rightPageIdx < PAGES.length && (
            <div style={{ background: pageBg, borderRight: `1px solid ${border}`, transition: 'background 0.4s ease' }}>
              <PageContent pageIdx={rightPageIdx} />
            </div>
          )}
        </div>

        {/* Pagination controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.5rem',
          marginBottom: '3rem',
          flexWrap: 'wrap',
        }}>
          <button
            onClick={goPrev}
            disabled={currentPage === 0}
            style={{
              padding: '0.7rem 1.6rem',
              border: `1px solid ${border}`,
              background: 'transparent',
              color: currentPage === 0 ? textMuted : text,
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: '0.82rem',
              letterSpacing: '0.06em',
              cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
              opacity: currentPage === 0 ? 0.35 : 1,
              transition: 'all 0.25s',
            }}
          >
            ← الصفحة السابقة
          </button>

          {/* Page select */}
          <select
            value={currentPage}
            onChange={e => setCurrentPage(Number(e.target.value))}
            style={{
              padding: '0.55rem 1rem',
              background: pageBg,
              border: `1px solid ${border}`,
              color: text,
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: '0.78rem',
              cursor: 'pointer',
              appearance: 'none',
              textAlign: 'center',
              direction: 'rtl',
            }}
          >
            {Array.from({ length: totalDisplayPages }, (_, i) => (
              <option key={i} value={i}>صفحة {i + 1} من {totalDisplayPages}</option>
            ))}
          </select>

          <button
            onClick={goNext}
            disabled={currentPage >= totalDisplayPages - 1}
            style={{
              padding: '0.7rem 1.6rem',
              border: `1px solid ${border}`,
              background: currentPage >= totalDisplayPages - 1 ? 'transparent' : 'rgba(92,15,15,0.7)',
              borderColor: currentPage >= totalDisplayPages - 1 ? border : 'rgba(92,15,15,0.6)',
              color: currentPage >= totalDisplayPages - 1 ? textMuted : '#f2f2f2',
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: '0.82rem',
              letterSpacing: '0.06em',
              cursor: currentPage >= totalDisplayPages - 1 ? 'not-allowed' : 'pointer',
              opacity: currentPage >= totalDisplayPages - 1 ? 0.35 : 1,
              transition: 'all 0.25s',
            }}
          >
            الصفحة التالية ←
          </button>
        </div>

        {/* CTA after last page */}
        {currentPage >= totalDisplayPages - 1 && (
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{
              fontFamily: "'Amiri', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1rem, 2vw, 1.3rem)',
              color: textMuted,
              marginBottom: '2rem',
            }}>
              أعجبتك البداية؟
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href="/buy"
                style={{
                  display: 'inline-block',
                  padding: '1rem 3rem',
                  background: 'rgba(92,15,15,0.85)',
                  border: '1px solid rgba(92,15,15,0.6)',
                  color: '#f2f2f2',
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: '0.95rem',
                  letterSpacing: '0.1em',
                  transition: 'background 0.35s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(139,26,26,0.95)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(92,15,15,0.85)'; }}
              >
                احصل على نسختك الآن
              </Link>
              <Link
                href="/book"
                style={{
                  display: 'inline-block',
                  padding: '1rem 2rem',
                  border: `1px solid ${border}`,
                  color: textMuted,
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                }}
              >
                عن الرواية
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
