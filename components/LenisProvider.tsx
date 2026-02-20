// ================================================================
// components/LenisProvider.tsx
// Initialises Lenis smooth scroll and syncs with GSAP ScrollTrigger.
//
// Key decisions:
//   - GSAP ticker drives Lenis RAF (not requestAnimationFrame directly)
//     → ensures GSAP + Lenis always share the same frame
//   - lagSmoothing(0) prevents GSAP from compensating for dropped frames,
//     which would de-sync Lenis and ScrollTrigger
//   - duration: 1.5 → slow, cinematic feel (matches The Boat)
//   - wheelMultiplier: 0.82 → slightly reduced, psychological pacing
// ================================================================

'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration:         1.5,
      // Expo ease-out — decelerates slowly, feels cinematic
      easing:           (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation:      'vertical',
      gestureOrientation: 'vertical',
      smoothWheel:      true,
      wheelMultiplier:  0.82,
      touchMultiplier:  1.1,
      infinite:         false,
    });

    // Sync Lenis scroll position → ScrollTrigger calculations
    lenis.on('scroll', () => ScrollTrigger.update());

    // Drive Lenis from GSAP ticker (same frame as all animations)
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);

    // Disable GSAP lag compensation — keeps Lenis + GSAP locked in step
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
