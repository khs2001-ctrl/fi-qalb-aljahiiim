// ================================================================
// components/immersive/VideoLayer.tsx
// GPU-accelerated, lazy-loaded video background.
// Seamless crossfade: gradient blends at top/bottom of each section
// so there are no black frames or hard cuts between videos.
// ================================================================

'use client';

import { useEffect, useRef, useState } from 'react';

interface VideoLayerProps {
  src:          string;
  opacity?:     number;
  preloadNext?: boolean;
}

export default function VideoLayer({
  src,
  opacity = 0.55,
  preloadNext = false,
}: VideoLayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef     = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded]  = useState(false);
  const [hasError, setHasError]  = useState(false);
  const srcSet = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const video     = videoRef.current;
    if (!container || !video) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !srcSet.current) {
            srcSet.current = true;
            video.src = src;
            video.load();
          }
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: '400px 0px', threshold: 0 }
    );

    io.observe(container);

    if (preloadNext && !srcSet.current) {
      srcSet.current = true;
      video.src = src;
      video.load();
    }

    return () => io.disconnect();
  }, [src, preloadNext]);

  return (
    <div
      ref={containerRef}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}
    >
      {/* Atmospheric fallback gradient */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 35% 55%, #180808 0%, #0b0b0b 70%)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Main video element — NO audio, muted */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onCanPlay={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        style={{
          position:  'absolute',
          inset:     0,
          width:     '100%',
          height:    '100%',
          objectFit: 'cover',
          opacity:   isLoaded && !hasError ? opacity : 0,
          transition: 'opacity 2.2s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'transform, opacity',
          transform:  'scale(1.06) translateZ(0)',
          zIndex:     1,
        }}
      />

      {/* Top + Bottom blending gradients to eliminate hard section edges */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
          background: [
            'linear-gradient(to bottom, rgba(6,6,6,0.7) 0%, transparent 15%)',
            'linear-gradient(to top, rgba(6,6,6,0.7) 0%, transparent 15%)',
          ].join(', '),
        }}
      />
    </div>
  );
}
