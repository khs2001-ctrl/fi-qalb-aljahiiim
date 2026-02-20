// ================================================================
// components/immersive/ImmersiveText.tsx
// Scroll-driven poetic text reveal — THE core literary animation.
//
// Design decisions:
//   - scrub: true ties animation 1:1 with scroll position
//     (this is what The Boat does — text moves WITH scroll, not on timer)
//   - Each line has its own scrub range (staggered entry / shared exit)
//   - Letter-spacing opens as lines reveal for cinematic breathing
//   - Lines fade out together as section leaves (clean handoff to next)
//   - will-change: opacity, transform on all animated elements
//   - Pointer-events: none — text is atmospheric, not interactive
// ================================================================

'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ImmersiveTextProps {
  line1:       string;
  line2:       string;
  sectionRef:  React.RefObject<HTMLElement>;
  /** Horizontal offset e.g. "-3%" for slight asymmetry */
  offset?:     string;
}

export default function ImmersiveText({
  line1,
  line2,
  sectionRef,
  offset = '0%',
}: ImmersiveTextProps) {
  const wrapRef  = useRef<HTMLDivElement>(null);
  const l1Ref    = useRef<HTMLParagraphElement>(null);
  const l2Ref    = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !l1Ref.current || !l2Ref.current) return;

    const ctx = gsap.context(() => {

      // ── Line 1: enters between 20%–55% of section scroll ─────
      gsap.fromTo(l1Ref.current,
        {
          opacity:       0,
          y:             30,
          letterSpacing: '0.05em',
        },
        {
          opacity:       1,
          y:             0,
          letterSpacing: '0.15em',
          ease:          'none', // linear — scrub handles easing
          scrollTrigger: {
            trigger:   section,
            start:     'top 52%',
            end:       'top 18%',
            scrub:     1.0,        // 1s lag for smooth follow
          },
        }
      );

      // ── Line 2: enters between 30%–60% of section scroll ─────
      gsap.fromTo(l2Ref.current,
        {
          opacity:       0,
          y:             42,
          letterSpacing: '0.03em',
        },
        {
          opacity:       1,
          y:             0,
          letterSpacing: '0.09em',
          ease:          'none',
          scrollTrigger: {
            trigger:   section,
            start:     'top 38%',
            end:       'top 8%',
            scrub:     1.4,        // slightly more lag than line 1
          },
        }
      );

      // ── Both lines exit together as section leaves ────────────
      gsap.to([l1Ref.current, l2Ref.current], {
        opacity:       0,
        y:             -22,
        ease:          'none',
        scrollTrigger: {
          trigger:   section,
          start:     'bottom 68%',
          end:       'bottom 22%',
          scrub:     0.8,
        },
      });

    }, section);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true" // decorative — not semantically meaningful in sequence
      style={{
        position:      'absolute',
        top:           '50%',
        left:          `calc(50% + ${offset})`,
        transform:     'translate(-50%, -50%)',
        zIndex:        10,
        textAlign:     'center',
        width:         '90%',
        maxWidth:      '680px',
        pointerEvents: 'none',
        userSelect:    'none',
        direction:     'rtl',
      }}
    >
      {/* Line 1 — primary */}
      <p
        ref={l1Ref}
        style={{
          fontFamily:    "'Amiri', 'Noto Naskh Arabic', serif",
          fontSize:      'clamp(1.5rem, 4vw, 2.9rem)',
          lineHeight:    2.1,
          color:         '#f0f0f0',
          fontWeight:    400,
          display:       'block',
          marginBottom:  '0.1em',
          textShadow:    '0 2px 4px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,1), 0 0 100px rgba(0,0,0,0.9), 0 0 200px rgba(0,0,0,0.7)',
          willChange:    'transform, opacity',
          opacity:       0, // GSAP owns this
        }}
      >
        {line1}
      </p>

      {/* Line 2 — secondary / continuation */}
      <p
        ref={l2Ref}
        style={{
          fontFamily:    "'Amiri', 'Noto Naskh Arabic', serif",
          fontSize:      'clamp(1.2rem, 3.2vw, 2.3rem)',
          lineHeight:    2.1,
          color:         '#cbcbcb',
          fontWeight:    400,
          display:       'block',
          textShadow:    '0 2px 4px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,1), 0 0 100px rgba(0,0,0,0.9)',
          willChange:    'transform, opacity',
          opacity:       0, // GSAP owns this
        }}
      >
        {line2}
      </p>
    </div>
  );
}
