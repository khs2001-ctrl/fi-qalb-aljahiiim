// ================================================================
// app/author/AuthorClient.tsx — Client component
// ================================================================

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import Footer from '@/components/Footer';
import { AUTHOR_NAME, SOCIAL_LINKS, AUTHOR_BIO_PARAGRAPHS } from '@/lib/constants';

export default function AuthorClient() {
  const photoRef = useRef<HTMLDivElement>(null);
  const textRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(photoRef.current,
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 1.3, ease: 'power2.out', delay: 0.2 }
      );
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0,  duration: 1.2, ease: 'power2.out', delay: 0.55 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>

      <main className="inner-page" style={{
        maxWidth: '960px', margin: '0 auto',
        padding: '8rem 2rem 4rem', direction: 'rtl',
      }}>
        <p style={{
          fontFamily: 'monospace', fontSize: '0.58rem', color: '#5c0f0f',
          letterSpacing: '0.38em', marginBottom: '4rem', opacity: 0.85,
        }}>الكاتبة</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '4.5rem', alignItems: 'start',
        }}>
          {/* Photo */}
          <div ref={photoRef} style={{ opacity: 0 }}>
            <div style={{ position: 'relative', maxWidth: '340px', margin: '0 auto' }}>
              <div style={{
                position: 'absolute', inset: 0, zIndex: 2,
                boxShadow: 'inset 0 0 80px rgba(11,11,11,0.55)',
                pointerEvents: 'none',
              }} />
              <Image
                src="/images/author.jpg" alt={AUTHOR_NAME}
                width={680} height={900} priority
                style={{
                  width: '100%', height: 'auto', display: 'block',
                  filter: 'contrast(1.04) brightness(0.88)',
                }}
              />
              <div style={{
                height: '2px',
                background: 'linear-gradient(to left, #5c0f0f, transparent)',
                marginTop: '1px',
              }} />
            </div>
          </div>

          {/* Text */}
          <div ref={textRef} style={{
            opacity: 0, display: 'flex', flexDirection: 'column', gap: '2rem',
          }}>
            <div>
              <h1 style={{
                fontFamily: "'Amiri', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#f2f2f2', fontWeight: 700, lineHeight: 1.3,
                marginBottom: '0.4rem',
              }}>{AUTHOR_NAME}</h1>
              <div style={{
                width: '36px', height: '1px',
                background: 'rgba(92,15,15,0.65)', marginTop: '0.9rem',
              }} />
            </div>

            {/* Bio paragraphs — from constants, not hardcoded */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {AUTHOR_BIO_PARAGRAPHS.map((para, i) => (
                <p key={i} style={{
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: 'clamp(0.9rem, 1.5vw, 1.02rem)',
                  color: '#bdbdbd', lineHeight: 2.05,
                }}>{para}</p>
              ))}
            </div>

            {/* Social */}
            <div style={{
              display: 'flex', gap: '1.5rem', alignItems: 'center',
              paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)',
            }}>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank" rel="noopener noreferrer"
                aria-label="Instagram — حنين سعد حايس"
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace',
                  fontSize: '0.65rem', letterSpacing: '0.15em',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.65)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.28)'; }}
              >
                <IgIcon />
                <span>@hanean_saad_hayes</span>
              </a>
            </div>

            {/* Signature quote */}
            <blockquote style={{
              borderRight: '2px solid rgba(92,15,15,0.45)',
              paddingRight: '1.2rem',
            }}>
              <p style={{
                fontFamily: "'Amiri', serif", fontStyle: 'italic',
                fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
                color: '#555', lineHeight: 1.95,
              }}>
                "هذه مجرد البداية"
              </p>
            </blockquote>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function IgIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
