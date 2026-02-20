// ================================================================
// hooks/useScrollNarrative.ts
// Core narrative controller — the brain of the immersive experience.
//
// Responsibilities:
//   - Track which scene is active (1–8, 0 = intro, 9 = post)
//   - Measure scroll depth within each scene (0–1)
//   - Trigger audio transitions on scene change
//   - Detect end of immersive experience → trigger PostTransition
//   - Sync cleanly with Lenis + GSAP ScrollTrigger
//   - Expose readable state for any consuming component
// ================================================================

'use client';

import {
  useRef,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from 'react';
import type { AmbientType } from '@/hooks/useAudio';

/* ── Public API types ───────────────────────────────────────── */

export interface NarrativeState {
  /** 0 = intro, 1–8 = sections, 9 = post-transition */
  activeScene:       number;
  /** 0–1 progress within the active section */
  scrollDepth:       number;
  /** True once section 8 is 80%+ scrolled through */
  experienceEnded:   boolean;
}

export interface NarrativeActions {
  /**
   * Call this from each ImmersiveSection's onEnter / onLeave.
   * Drives the master narrative state.
   */
  reportScene: (scene: number, depth: number) => void;
  /** Register a scene change callback (audio, etc.) */
  onSceneChange: (cb: SceneChangeCb) => () => void;
  /** Register an "experience ended" callback */
  onEnd: (cb: EndCb) => () => void;
}

type SceneChangeCb = (scene: number, ambience: AmbientType) => void;
type EndCb         = () => void;

/* ── Scene-to-ambience map ──────────────────────────────────── */
// Matches SCENES in lib/constants.ts without importing the full array.
const SCENE_AMBIENCE: Record<number, AmbientType> = {
  1: 'distant-wind',
  2: 'wooden-creak',
  3: 'atmospheric-rumble',
  4: 'gravel-footsteps',
  5: 'distant-dog',
  6: 'paper-texture',
  7: 'near-silence',
  8: 'rising-tension',
};

/* ── Hook ───────────────────────────────────────────────────── */
export function useScrollNarrative(): [NarrativeState, NarrativeActions] {
  // ── State ────────────────────────────────────────────────
  const [state, setState] = useState<NarrativeState>({
    activeScene:     0,
    scrollDepth:     0,
    experienceEnded: false,
  });

  // ── Internal refs (avoid stale closures in callbacks) ────
  const sceneChangeListeners = useRef<Set<SceneChangeCb>>(new Set());
  const endListeners         = useRef<Set<EndCb>>(new Set());
  const lastScene            = useRef<number>(0);
  const endFired             = useRef<boolean>(false);

  /* ── reportScene — called by each ImmersiveSection ─────── */
  const reportScene = useCallback(
    (scene: number, depth: number) => {
      const prevScene = lastScene.current;

      // Detect scene change — fire audio transition
      if (scene !== prevScene && scene >= 1 && scene <= 8) {
        lastScene.current = scene;
        const ambience = SCENE_AMBIENCE[scene] ?? 'silence';
        sceneChangeListeners.current.forEach(cb => cb(scene, ambience));
      }

      // Detect end of experience (scene 8 at 80%+ depth)
      if (scene === 8 && depth >= 0.8 && !endFired.current) {
        endFired.current = true;
        endListeners.current.forEach(cb => cb());
      }

      // Batch state update — avoid micro re-renders on tiny scroll movements
      setState(prev => {
        const samScene = prev.activeScene === scene;
        const samDepth = Math.abs(prev.scrollDepth - depth) < 0.015;
        if (samScene && samDepth) return prev;
        return {
          activeScene:     scene,
          scrollDepth:     depth,
          experienceEnded: endFired.current,
        };
      });
    },
    [] // no deps — callbacks read from refs
  );

  /* ── Subscribe / unsubscribe helpers ─────────────────────── */
  const onSceneChange = useCallback((cb: SceneChangeCb) => {
    sceneChangeListeners.current.add(cb);
    return () => { sceneChangeListeners.current.delete(cb); };
  }, []);

  const onEnd = useCallback((cb: EndCb) => {
    endListeners.current.add(cb);
    return () => { endListeners.current.delete(cb); };
  }, []);

  /* ── Cleanup on unmount ──────────────────────────────────── */
  useEffect(() => {
    return () => {
      sceneChangeListeners.current.clear();
      endListeners.current.clear();
    };
  }, []);

  /* ── Stable actions object ───────────────────────────────── */
  const actions = useMemo<NarrativeActions>(
    () => ({ reportScene, onSceneChange, onEnd }),
    [reportScene, onSceneChange, onEnd]
  );

  return [state, actions];
}
