// ================================================================
// lib/animations.ts
// Shared GSAP animation configs & helpers
// ================================================================

import { gsap } from 'gsap';

/** Fade an element in with a slight upward rise — the core literary motion */
export function fadeRise(
  target: gsap.TweenTarget,
  vars: gsap.TweenVars = {}
) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 24, letterSpacing: '0.08em' },
    {
      opacity: 1,
      y: 0,
      letterSpacing: '0.12em',
      duration: 0.95,
      ease: 'power2.out',
      ...vars,
    }
  );
}

/** Fade an element out softly downward */
export function fadeSink(
  target: gsap.TweenTarget,
  vars: gsap.TweenVars = {}
) {
  return gsap.to(target, {
    opacity: 0,
    y: -16,
    duration: 0.7,
    ease: 'power2.in',
    ...vars,
  });
}

/** Cross-dissolve between two elements */
export function crossDissolve(
  outEl: gsap.TweenTarget,
  inEl: gsap.TweenTarget,
  duration = 1.0
) {
  const tl = gsap.timeline();
  tl.to(outEl, { opacity: 0, duration: duration / 2, ease: 'none' }).fromTo(
    inEl,
    { opacity: 0 },
    { opacity: 1, duration: duration / 2, ease: 'none' }
  );
  return tl;
}

/** Cinematic fade-to-black full-screen overlay */
export function fadeToBlack(
  overlayEl: gsap.TweenTarget,
  duration = 1.2,
  onComplete?: () => void
) {
  return gsap.to(overlayEl, {
    opacity: 1,
    duration,
    ease: 'power2.inOut',
    onComplete,
  });
}

/** Reveal block — used for footer / page sections scrolling in */
export function revealBlock(
  target: gsap.TweenTarget,
  trigger: Element,
  start = 'top 80%'
) {
  return {
    from: { opacity: 0, y: 40 },
    to: {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger,
        start,
        toggleActions: 'play none none none',
      },
    },
  };
}

/** Staggered children reveal */
export function staggerReveal(
  children: gsap.TweenTarget,
  trigger: Element,
  stagger = 0.15
) {
  return gsap.fromTo(
    children,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      stagger,
      ease: 'power2.out',
      scrollTrigger: {
        trigger,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    }
  );
}
