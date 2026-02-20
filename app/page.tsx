// ================================================================
// app/page.tsx — Home Page
// Cinematic + Structured Hybrid.
// 8-scene immersive scroll → PostTransition with book CTA.
// Navigation is injected globally via layout.tsx.
// ================================================================

'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from '@/components/Preloader';
import ImmersiveSection from '@/components/immersive/ImmersiveSection';
import PostTransition from '@/components/PostTransition';
import MuteButton from '@/components/MuteButton';
import { useAudio } from '@/hooks/useAudio';
import { useScrollNarrative } from '@/hooks/useScrollNarrative';
import { SCENES } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [preloaderDone, setPreloaderDone]   = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const [narrativeState, narrativeActions] = useScrollNarrative();
  const { initAudio, transitionTo, setScrollVolume, toggleMute, goSilent } = useAudio();

  useEffect(() => {
    const unsubScene = narrativeActions.onSceneChange((_scene, ambience) => {
      transitionTo(ambience, 0.9);
    });
    const unsubEnd = narrativeActions.onEnd(() => {
      setShowTransition(true);
    });
    return () => { unsubScene(); unsubEnd(); };
  }, [narrativeActions, transitionTo]);

  useEffect(() => {
    setScrollVolume(narrativeState.scrollDepth);
  }, [narrativeState.scrollDepth, setScrollVolume]);

  const initOnce = useRef(false);
  const handleFirstInteraction = useCallback(() => {
    if (initOnce.current) return;
    initOnce.current = true;
    initAudio();
    transitionTo('distant-wind', 1.5);
  }, [initAudio, transitionTo]);

  useEffect(() => {
    const opts = { once: true, passive: true } as const;
    window.addEventListener('scroll',     handleFirstInteraction, opts);
    window.addEventListener('touchstart', handleFirstInteraction, opts);
    window.addEventListener('click',      handleFirstInteraction, opts);
    return () => {
      window.removeEventListener('scroll',     handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('click',      handleFirstInteraction);
    };
  }, [handleFirstInteraction]);

  useEffect(() => {
    if (preloaderDone) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [preloaderDone]);

  const lastSectionRef = useRef<HTMLElement>(null);

  return (
    <>
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      <main
        aria-label="تجربة قراءة تفاعلية — في قلب الجحيم"
        style={{ background: '#060606', position: 'relative' }}
      >
        {/* Opening 100vh hero — scroll cue */}
        <div
          aria-hidden="true"
          style={{
            height:         '100vh',
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
            gap:            '1.2rem',
            direction:      'rtl',
            position:       'relative',
          }}
        >
          {/* Subtle gradient background for hero */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(92,15,15,0.07) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <p style={{
            fontFamily:    "'Amiri', serif",
            fontSize:      'clamp(0.72rem, 1.8vw, 0.92rem)',
            color:         'rgba(255,255,255,0.12)',
            letterSpacing: '0.42em',
          }}>
            حنين سعد حايس
          </p>

          <h1 style={{
            fontFamily:    "'Amiri', serif",
            fontSize:      'clamp(1.4rem, 3vw, 2rem)',
            color:         'rgba(255,255,255,0.06)',
            letterSpacing: '0.3em',
            fontWeight:    400,
          }}>
            في قلب الجحيم
          </h1>

          {/* Scroll cue */}
          <div style={{
            width:      '1px',
            height:     '70px',
            background: 'linear-gradient(to bottom, transparent 0%, rgba(92,15,15,0.6) 100%)',
            marginTop:  '2rem',
            animation:  'scrollCue 2.2s ease-in-out infinite',
          }} />

          <p style={{
            fontFamily:    'monospace',
            fontSize:      '0.5rem',
            color:         'rgba(255,255,255,0.04)',
            letterSpacing: '0.55em',
            direction:     'ltr',
          }}>
            scroll
          </p>
        </div>

        {/* 8 Narrative sections */}
        {SCENES.map((scene, idx) => {
          const isLast        = idx === SCENES.length - 1;
          const isSecondToLast = idx === SCENES.length - 2;

          return (
            <ImmersiveSection
              key={scene.id}
              scene={scene}
              preloadNext={isSecondToLast}
              reportScene={narrativeActions.reportScene}
              ref={isLast ? lastSectionRef : undefined}
            />
          );
        })}

        {/* Spacer — gives scene 8 room to reach 80% depth */}
        <div aria-hidden="true" style={{ height: '40vh', background: '#060606' }} />
      </main>

      {showTransition && (
        <PostTransition triggerRef={lastSectionRef} onSilence={goSilent} />
      )}

      {preloaderDone && <MuteButton onToggle={toggleMute} />}

      <style>{`
        @keyframes scrollCue {
          0%, 100% { opacity: 0.25; transform: scaleY(0.9); }
          50%       { opacity: 0.65; transform: scaleY(1.1); }
        }
      `}</style>
    </>
  );
}
