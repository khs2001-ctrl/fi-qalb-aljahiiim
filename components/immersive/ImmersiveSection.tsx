// ================================================================
// components/immersive/ImmersiveSection.tsx
// Full immersive section: video + overlays + poetic text.
// Crossfade handled by blending gradients in VideoLayer.
// Overlay darkens dynamically for text contrast.
// ================================================================

'use client';

import { forwardRef, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoLayer from './VideoLayer';
import ImmersiveText from './ImmersiveText';
import type { Scene } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

interface ImmersiveSectionProps {
  scene:        Scene;
  preloadNext?: boolean;
  reportScene:  (scene: number, depth: number) => void;
}

const ImmersiveSection = forwardRef<HTMLElement, ImmersiveSectionProps>(
  function ImmersiveSection({ scene, preloadNext = false, reportScene }, ref) {
    const innerRef   = useRef<HTMLElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    const setRef = (el: HTMLElement | null) => {
      innerRef.current = el!;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
    };

    useEffect(() => {
      const section = innerRef.current;
      if (!section) return;

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger:  section,
          start:    'top bottom',
          end:      'bottom top',
          onUpdate: (self) => reportScene(scene.id, self.progress),
        });

        ScrollTrigger.create({
          trigger: section,
          start:   'top 55%',
          onEnter:     () => reportScene(scene.id, 0.01),
          onEnterBack: () => reportScene(scene.id, 0.99),
        });

        // Parallax on video
        const video = section.querySelector('video');
        if (video) {
          gsap.fromTo(video,
            { y: '0%' },
            { y: '-10%', ease: 'none',
              scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } }
          );
        }

        // Overlay: darkens for text contrast
        if (overlayRef.current) {
          gsap.fromTo(overlayRef.current,
            { opacity: 0.30 },
            { opacity: 0.62, ease: 'none',
              scrollTrigger: { trigger: section, start: 'top center', end: 'bottom center', scrub: true } }
          );
        }
      }, section);

      return () => ctx.revert();
    }, [scene.id, reportScene]);

    return (
      <section
        ref={setRef}
        data-scene={scene.id}
        style={{
          position: 'relative',
          height:   '145vh',
          overflow: 'hidden',
          contain:  'layout style',
        }}
      >
        <VideoLayer
          src={scene.videoSrc}
          opacity={0.55}
          preloadNext={preloadNext}
        />

        {/* Dynamic dark overlay */}
        <div
          ref={overlayRef}
          aria-hidden="true"
          style={{
            position:      'absolute',
            inset:         0,
            background:    'rgba(0,0,0,0.30)',
            zIndex:        2,
            pointerEvents: 'none',
          }}
        />

        {/* Strong gradient under text to guarantee readability */}
        <div
          aria-hidden="true"
          style={{
            position:      'absolute',
            inset:         0,
            background:    'radial-gradient(ellipse 70% 40% at 50% 50%, rgba(0,0,0,0.45) 0%, transparent 100%)',
            zIndex:        3,
            pointerEvents: 'none',
          }}
        />

        {/* Scene watermark */}
        <span
          aria-hidden="true"
          style={{
            position:      'absolute',
            bottom:        '2.4rem',
            left:          '50%',
            transform:     'translateX(-50%)',
            zIndex:        5,
            fontFamily:    'monospace',
            fontSize:      '0.52rem',
            letterSpacing: '0.55em',
            color:         'rgba(255,255,255,0.06)',
            userSelect:    'none',
          }}
        >
          0{scene.id}
        </span>

        <ImmersiveText
          line1={scene.line1}
          line2={scene.line2}
          sectionRef={innerRef}
          offset={scene.textOffset}
        />
      </section>
    );
  }
);

export default ImmersiveSection;
