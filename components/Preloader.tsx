// ================================================================
// components/Preloader.tsx
// Production preloader with real video loading progress.
//
// Implementation:
//   - Creates hidden <video> elements for all 8 scenes
//   - Tracks loadedmetadata / canplay events per video
//   - For scene 1: waits for canplay (enough data to start)
//   - For scenes 2–8: waits for loadedmetadata (dimensions known)
//   - GSAP animates the bar smoothly between actual progress steps
//   - Scroll locked via html.scroll-locked class until complete
//   - Safety timeout: 8s max wait before forcing reveal
//   - No layout shift: preloader is position:fixed, z-index:10000
// ================================================================

'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { SCENES } from '@/lib/constants';

interface PreloaderProps {
  onComplete: () => void;
}

/* Total number of videos to track */
const TOTAL = SCENES.length;

export default function Preloader({ onComplete }: PreloaderProps) {
  const wrapperRef    = useRef<HTMLDivElement>(null);
  const barRef        = useRef<HTMLDivElement>(null);
  const percentRef    = useRef<HTMLSpanElement>(null);
  const gsapBarProxy  = useRef({ val: 0 });
  const isFinishedRef = useRef(false);

  /* ── Animate the bar to a target 0–100 ─────────────────── */
  const animateBar = useCallback((targetPct: number, onDone?: () => void) => {
    gsap.to(gsapBarProxy.current, {
      val:      targetPct,
      duration: 0.5,
      ease:     'power1.out',
      onUpdate: () => {
        const v = gsapBarProxy.current.val;
        if (barRef.current)    barRef.current.style.width = `${v}%`;
        if (percentRef.current) percentRef.current.textContent = String(Math.round(v));
      },
      onComplete: onDone,
    });
  }, []);

  /* ── Fade out and call onComplete ───────────────────────── */
  const finish = useCallback(() => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;

    animateBar(100, () => {
      // Brief pause at 100% before fading
      setTimeout(() => {
        gsap.to(wrapperRef.current, {
          opacity:    0,
          duration:   1.0,
          ease:       'power2.inOut',
          onComplete: () => {
            document.documentElement.classList.remove('scroll-locked');
            onComplete();
          },
        });
      }, 320);
    });
  }, [animateBar, onComplete]);

  /* ── Main loading logic ─────────────────────────────────── */
  useEffect(() => {
    // Lock scroll immediately
    document.documentElement.classList.add('scroll-locked');

    let loadedCount = 0;

    const onOneLoaded = () => {
      loadedCount++;
      const pct = (loadedCount / TOTAL) * 100;
      animateBar(pct);
      if (loadedCount >= TOTAL) finish();
    };

    // Safety timeout — never leave user stuck
    const safetyTimeout = setTimeout(finish, 8000);

    // Create tracking video elements
    const trackers = SCENES.map((scene, idx) => {
      const v = document.createElement('video');
      v.preload    = idx === 0 ? 'auto' : 'metadata';
      v.muted      = true;
      v.playsInline = true;

      // Scene 0: wait for enough data to play; others: just metadata
      const event = idx === 0 ? 'canplay' : 'loadedmetadata';
      v.addEventListener(event, onOneLoaded, { once: true });
      v.addEventListener('error',      onOneLoaded, { once: true }); // count failures too

      v.src = scene.videoSrc;
      v.load();
      return v;
    });

    return () => {
      clearTimeout(safetyTimeout);
      trackers.forEach(v => {
        v.src = '';
        v.remove();
      });
    };
  }, [animateBar, finish]);

  return (
    <div
      ref={wrapperRef}
      aria-label="جاري التحميل…"
      role="status"
      style={{
        position:       'fixed',
        inset:          0,
        zIndex:         10000,
        background:     '#000000',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        gap:            '2.2rem',
        direction:      'rtl',
      }}
    >
      {/* Novel title — barely visible */}
      <p
        style={{
          fontFamily:   "'Amiri', serif",
          fontSize:     'clamp(0.8rem, 2vw, 1rem)',
          color:        '#2a2a2a',
          letterSpacing: '0.4em',
        }}
      >
        في قلب الجحيم
      </p>

      {/* Progress bar track */}
      <div
        style={{
          width:    'min(260px, 52vw)',
          height:   '1px',
          background: '#111111',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          ref={barRef}
          style={{
            position:   'absolute',
            top:        0,
            right:      0,
            bottom:     0,
            width:      '0%',
            background: 'linear-gradient(to left, #8b1a1a, #5c0f0f)',
            // GSAP handles width — no CSS transition
          }}
        />
      </div>

      {/* Percentage counter */}
      <p
        style={{
          fontFamily:    'monospace',
          fontSize:      '0.58rem',
          color:         '#1e1e1e',
          letterSpacing: '0.25em',
          minWidth:      '2ch',
          textAlign:     'center',
          direction:     'ltr',
        }}
      >
        <span ref={percentRef}>0</span>
      </p>

      {/* Author credit */}
      <p
        style={{
          position:      'absolute',
          bottom:        '2rem',
          fontFamily:    "'Noto Naskh Arabic', serif",
          fontSize:      '0.6rem',
          color:         '#161616',
          letterSpacing: '0.2em',
        }}
      >
        حنين سعد حايس
      </p>
    </div>
  );
}
