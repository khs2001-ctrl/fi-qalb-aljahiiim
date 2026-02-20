// ================================================================
// components/PostTransition.tsx
// Cinematic post-immersive reveal with book cover + full CTAs.
// ================================================================

'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';

interface PostTransitionProps {
  triggerRef: React.RefObject<HTMLElement>;
  onSilence:  (duration?: number) => void;
}

export default function PostTransition({ triggerRef: _t, onSilence }: PostTransitionProps) {
  const overlayRef  = useRef<HTMLDivElement>(null);
  const taglineRef  = useRef<HTMLParagraphElement>(null);
  const coverRef    = useRef<HTMLDivElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);
  const authorRef   = useRef<HTMLParagraphElement>(null);
  const quoteRef    = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const hasRun      = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    if (overlayRef.current) {
      overlayRef.current.style.pointerEvents = 'all';
    }

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.to(overlayRef.current, {
      opacity: 1, duration: 1.4, ease: 'power2.inOut',
      onStart: () => onSilence(1.2),
    });

    tl.to({}, { duration: 0.8 });

    tl.fromTo(taglineRef.current,
      { opacity: 0, y: 10, letterSpacing: '0.06em' },
      { opacity: 1, y: 0,  letterSpacing: '0.22em', duration: 1.3 }
    );

    tl.to({}, { duration: 0.4 });

    tl.fromTo(coverRef.current,
      { opacity: 0, y: 30, scale: 0.94 },
      { opacity: 1, y: 0,  scale: 1, duration: 1.6, ease: 'power3.out' },
      '-=0.3'
    );

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 1.3 },
      '-=0.8'
    );

    tl.fromTo(authorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      '-=0.4'
    );

    tl.fromTo(quoteRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1.0 },
      '-=0.2'
    );

    tl.fromTo(ctaRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 1.0 },
      '+=0.4'
    );

  }, [onSilence]);

  const btnBase: React.CSSProperties = {
    display: 'inline-block',
    padding: '0.85rem 2.2rem',
    fontFamily: "'Noto Naskh Arabic', serif",
    fontSize: '0.9rem',
    letterSpacing: '0.1em',
    transition: 'all 0.35s ease',
    cursor: 'pointer',
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 900, pointerEvents: 'none' }}>
      {/* Black overlay */}
      <div
        ref={overlayRef}
        style={{ position: 'absolute', inset: 0, background: '#050505', opacity: 0, zIndex: 0 }}
      />

      {/* Scrollable container inside fixed overlay */}
      <div
        role="main"
        style={{
          position: 'absolute', inset: 0,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '5rem 2rem 4rem',
          textAlign: 'center',
          direction: 'rtl',
          pointerEvents: 'all',
          zIndex: 1,
          gap: '0',
        }}
      >
        {/* Tagline */}
        <p
          ref={taglineRef}
          style={{
            fontFamily: "'Amiri', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(0.8rem, 1.8vw, 1.1rem)',
            color: '#555',
            letterSpacing: '0.1em',
            opacity: 0,
            marginBottom: '3rem',
          }}
        >
          ليس كل جحيمٍ يُشبه النار…
        </p>

        {/* Book cover */}
        <div
          ref={coverRef}
          style={{
            opacity: 0,
            width: 'clamp(180px, 28vw, 320px)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.04)',
            marginBottom: '2.8rem',
          }}
        >
          <Image
            src="/images/cover.jpg"
            alt="غلاف رواية في قلب الجحيم"
            width={640}
            height={910}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            priority
          />
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          style={{
            fontFamily: "'Amiri', serif",
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            color: '#f2f2f2',
            fontWeight: 700,
            letterSpacing: '0.08em',
            lineHeight: 1.15,
            opacity: 0,
            textShadow: '0 0 80px rgba(92,15,15,0.4)',
            marginBottom: '0.7rem',
          }}
        >
          في قلب الجحيم
        </h1>

        {/* Author */}
        <p
          ref={authorRef}
          style={{
            fontFamily: "'Noto Naskh Arabic', serif",
            fontSize: '0.82rem',
            color: '#444',
            letterSpacing: '0.18em',
            opacity: 0,
            marginBottom: '2rem',
          }}
        >
          حنين سعد حايس
        </p>

        {/* Divider */}
        <div style={{ width: '36px', height: '1px', background: 'rgba(92,15,15,0.55)', marginBottom: '2rem' }} aria-hidden="true" />

        {/* Quote */}
        <p
          ref={quoteRef}
          style={{
            fontFamily: "'Amiri', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
            color: '#3a3a3a',
            maxWidth: '480px',
            lineHeight: 2.0,
            letterSpacing: '0.04em',
            opacity: 0,
            marginBottom: '3rem',
          }}
        >
          "في بعض القرى، لا يموت الناس من الجريمة — بل من الصمت الذي يليها."
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <Link
            href="/sample"
            style={{
              ...btnBase,
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#c8c8c8',
              background: 'transparent',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = 'rgba(255,255,255,0.35)'; el.style.color = '#fff'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = 'rgba(255,255,255,0.14)'; el.style.color = '#c8c8c8'; }}
          >
            اقرأ عيّنة
          </Link>

          <Link
            href="/buy"
            style={{
              ...btnBase,
              background: 'rgba(92,15,15,0.85)',
              border: '1px solid rgba(92,15,15,0.65)',
              color: '#f2f2f2',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(139,26,26,0.95)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(92,15,15,0.85)'; }}
          >
            اشترِ الآن
          </Link>

          <Link
            href="/author"
            style={{
              ...btnBase,
              border: '1px solid rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.4)',
              background: 'transparent',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = 'rgba(255,255,255,0.7)'; el.style.borderColor = 'rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = 'rgba(255,255,255,0.4)'; el.style.borderColor = 'rgba(255,255,255,0.06)'; }}
          >
            عن الكاتبة
          </Link>
        </div>
      </div>
    </div>
  );
}
