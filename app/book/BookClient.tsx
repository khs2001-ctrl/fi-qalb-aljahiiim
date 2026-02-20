// ================================================================
// app/book/BookClient.tsx — Book page
// Navigation injected globally via layout. No local nav needed.
// ================================================================

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '@/components/Footer';
import {
  BOOK_DESCRIPTION_PARAGRAPHS,
  PUBLISHER,
  RELEASE_EVENT,
  BOOK_TITLE,
  AUTHOR_NAME,
} from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

const BOOK_DETAILS = [
  { label: 'النوع الأدبي', value: 'رواية تحقيق جنائي' },
  { label: 'الناشر',      value: PUBLISHER },
  { label: 'الإصدار',    value: RELEASE_EVENT },
  { label: 'اللغة',       value: 'العربية' },
];

const QUOTES = [
  '"في بعض القرى، لا يموت الناس من الجريمة — بل من الصمت الذي يليها."',
  '"الخوف أداة في يد من يعرف كيف يُشغّلها."',
];

export default function BookClient() {
  const coverRef  = useRef<HTMLDivElement>(null);
  const infoRef   = useRef<HTMLDivElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(coverRef.current,
        { opacity: 0, y: 50, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: 'power3.out', delay: 0.2 }
      );
      gsap.fromTo(infoRef.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 1.3, ease: 'power2.out', delay: 0.4 }
      );
      if (quotesRef.current) {
        gsap.fromTo(quotesRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out',
            scrollTrigger: { trigger: quotesRef.current, start: 'top 80%' } }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <main style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '8rem 2rem 4rem', direction: 'rtl',
        minHeight: '100vh',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '4rem', alignItems: 'start',
        }}>
          {/* Cover */}
          <div ref={coverRef} style={{ opacity: 0 }}>
            <div style={{
              position: 'relative', maxWidth: '380px', margin: '0 auto',
              boxShadow: '0 30px 90px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.03)',
            }}>
              <Image
                src="/images/cover.jpg"
                alt={`غلاف رواية ${BOOK_TITLE}`}
                width={760} height={1080} priority
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.28) 0%, transparent 50%)',
                pointerEvents: 'none',
              }} />
            </div>
          </div>

          {/* Info */}
          <div ref={infoRef} style={{
            opacity: 0, display: 'flex', flexDirection: 'column',
            gap: '2rem', paddingTop: '0.5rem',
          }}>
            <div>
              <p style={{
                fontFamily: "'Noto Naskh Arabic', serif", fontSize: '0.72rem',
                color: '#5c0f0f', letterSpacing: '0.28em', marginBottom: '0.8rem',
              }}>رواية تحقيق جنائي</p>
              <h1 style={{
                fontFamily: "'Amiri', serif",
                fontSize: 'clamp(1.9rem, 5vw, 3.4rem)',
                color: '#f2f2f2', lineHeight: 1.2, fontWeight: 700,
              }}>{BOOK_TITLE}</h1>
              <p style={{
                fontFamily: "'Noto Naskh Arabic', serif", fontSize: '0.95rem',
                color: '#666', marginTop: '0.5rem', letterSpacing: '0.04em',
              }}>{AUTHOR_NAME}</p>
            </div>

            <div style={{ width: '44px', height: '1px', background: 'rgba(92,15,15,0.55)' }} />

            {/* Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.3rem' }}>
              {BOOK_DESCRIPTION_PARAGRAPHS.map((para, i) => (
                <p key={i} style={{
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: 'clamp(0.88rem, 1.5vw, 1.02rem)',
                  color: '#bdbdbd', lineHeight: 2.0,
                }}>{para}</p>
              ))}
            </div>

            {/* Book details */}
            <div style={{
              display: 'flex', flexDirection: 'column', gap: '0.6rem',
              borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem',
            }}>
              {BOOK_DETAILS.map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: '0.58rem', color: '#5c0f0f', letterSpacing: '0.15em', whiteSpace: 'nowrap', minWidth: '70px' }}>{label}</span>
                  <span style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: '0.82rem', color: '#555' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/sample" style={outlineBtn}
                onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = 'rgba(255,255,255,0.28)'; el.style.color = '#f2f2f2'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = 'rgba(255,255,255,0.1)';  el.style.color = '#bdbdbd'; }}>
                اقرأ العيّنة
              </Link>
              <Link href="/buy" style={solidBtn}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(139,26,26,0.9)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(92,15,15,0.8)'; }}>
                اشترِ الآن
              </Link>
            </div>
          </div>
        </div>

        {/* Quotes section */}
        <div ref={quotesRef} style={{
          opacity: 0, marginTop: '6rem',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          paddingTop: '4rem',
        }}>
          <p style={{
            fontFamily: 'monospace', fontSize: '0.55rem', color: '#5c0f0f',
            letterSpacing: '0.35em', marginBottom: '3rem', textAlign: 'center',
          }}>اقتباسات من الرواية</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {QUOTES.map((q, i) => (
              <blockquote key={i} style={{
                fontFamily: "'Amiri', serif",
                fontStyle: 'italic',
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                color: '#3a3a3a',
                lineHeight: 2.0,
                borderRight: '2px solid rgba(92,15,15,0.4)',
                paddingRight: '1.5rem',
                margin: 0,
              }}>
                {q}
              </blockquote>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

const base: React.CSSProperties = {
  padding: '0.8rem 2rem',
  fontFamily: "'Noto Naskh Arabic', serif",
  fontSize: '0.88rem',
  letterSpacing: '0.08em',
  transition: 'all 0.35s ease',
  display: 'inline-block',
};
const outlineBtn: React.CSSProperties = { ...base, border: '1px solid rgba(255,255,255,0.1)', color: '#bdbdbd', background: 'transparent' };
const solidBtn:   React.CSSProperties = { ...base, background: 'rgba(92,15,15,0.8)', border: '1px solid rgba(92,15,15,0.6)', color: '#f2f2f2' };
