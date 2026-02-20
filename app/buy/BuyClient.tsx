// ================================================================
// app/buy/BuyClient.tsx — Client component
// Minimal, elegant, conversion-focused. Cinematic pacing.
// ================================================================

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import Footer from '@/components/Footer';
import { BUY_LINKS, PUBLISHER, RELEASE_EVENT } from '@/lib/constants';

export default function BuyClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 1.3, ease: 'power2.out', delay: 0.25 }
      );
      gsap.fromTo(btnsRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power2.out', delay: 0.75 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>

      <main className="inner-page" style={{
        maxWidth: '760px', margin: '0 auto',
        padding: '8rem 2rem 4rem',
        direction: 'rtl', textAlign: 'center',
      }}>
        {/* Hero */}
        <div ref={heroRef} style={{ opacity: 0 }}>
          {/* Book cover */}
          <div style={{
            width: 'min(220px, 55vw)', margin: '0 auto 3rem',
            boxShadow: '0 40px 110px rgba(0,0,0,0.82), 0 0 0 1px rgba(255,255,255,0.03)',
          }}>
            <Image
              src="/images/cover.jpg" alt="غلاف رواية في قلب الجحيم"
              width={440} height={640} priority
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          <h1 style={{
            fontFamily: "'Amiri', serif",
            fontSize: 'clamp(1.7rem, 5vw, 3rem)',
            color: '#f2f2f2', fontWeight: 700, lineHeight: 1.22,
            marginBottom: '0.5rem',
          }}>في قلب الجحيم</h1>
          <p style={{
            fontFamily: "'Noto Naskh Arabic', serif",
            fontSize: '0.88rem', color: '#585858', marginBottom: '0.25rem',
          }}>حنين سعد حايس</p>
          <p style={{
            fontFamily: "'Noto Naskh Arabic', serif",
            fontSize: '0.68rem', color: '#333', letterSpacing: '0.06em',
          }}>{PUBLISHER} — {RELEASE_EVENT}</p>

          {/* Divider */}
          <div style={{
            width: '1px', height: '52px',
            background: 'linear-gradient(to bottom, rgba(92,15,15,0.5), transparent)',
            margin: '2.5rem auto',
          }} />
        </div>

        {/* Purchase options */}
        <div ref={btnsRef} style={{
          opacity: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '1.1rem',
        }}>
          <p style={{
            fontFamily: "'Amiri', serif", fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
            color: '#444', marginBottom: '0.5rem',
          }}>متاحة للشراء عبر</p>

          {/* BookBuzz */}
          <a
            href={BUY_LINKS.bookbuzz}
            target="_blank" rel="noopener noreferrer"
            style={primaryBuyBtn}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background   = 'rgba(92,15,15,0.38)';
              el.style.borderColor  = 'rgba(139,26,26,0.7)';
              el.style.color        = '#f2f2f2';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background   = 'rgba(92,15,15,0.14)';
              el.style.borderColor  = 'rgba(92,15,15,0.42)';
              el.style.color        = '#e0e0e0';
            }}
          >
            <CartIcon /> <span>BookBuzz Store</span>
          </a>

          {/* EG Book Fair */}
          <a
            href={BUY_LINKS.egbookfair}
            target="_blank" rel="noopener noreferrer"
            style={secondaryBuyBtn}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background   = 'rgba(255,255,255,0.04)';
              el.style.borderColor  = 'rgba(255,255,255,0.18)';
              el.style.color        = '#d0d0d0';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background   = 'transparent';
              el.style.borderColor  = 'rgba(255,255,255,0.07)';
              el.style.color        = '#777';
            }}
          >
            <BookIcon /> <span>معرض الكتاب المصري</span>
          </a>

          {/* Gentle preview link */}
          <Link href="/sample"
            style={{
              marginTop: '0.6rem', fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: '0.75rem', color: 'rgba(255,255,255,0.16)',
              letterSpacing: '0.08em', transition: 'color 0.3s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.42)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.16)'; }}
          >
            أو اقرأ عيّنة مجانية أولاً ←
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

/* ── Button styles ──────────────────────────────────────────── */
const buyBtnBase: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  gap: '0.8rem', width: 'min(380px, 100%)', padding: '1.1rem 1.8rem',
  fontFamily: "'Noto Naskh Arabic', serif", fontSize: '1rem',
  letterSpacing: '0.08em', cursor: 'pointer',
  transition: 'background 0.35s, border-color 0.35s, color 0.35s',
};

const primaryBuyBtn: React.CSSProperties = {
  ...buyBtnBase,
  background:  'rgba(92,15,15,0.14)',
  border:      '1px solid rgba(92,15,15,0.42)',
  color:       '#e0e0e0',
};

const secondaryBuyBtn: React.CSSProperties = {
  ...buyBtnBase,
  background:  'transparent',
  border:      '1px solid rgba(255,255,255,0.07)',
  color:       '#777',
};

function CartIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  );
}
function BookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  );
}
