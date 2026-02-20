// ================================================================
// hooks/useAudio.ts
// Production-grade Web Audio API ambient sound engine.
//
// Architecture:
//   - Singleton AudioContext (one per page lifecycle)
//   - One GainNode per scene for isolated volume control
//   - Smooth crossfade with linearRampToValueAtTime
//   - Procedural noise generation — no external audio files needed
//   - Global mute toggle preserving scene state
//   - AudioContext resumed on first user interaction (browser policy)
//   - Full cleanup on unmount
// ================================================================

'use client';

import { useRef, useCallback, useEffect } from 'react';
import type { AmbientType } from '@/lib/constants';

/* ── Internal audio graph node bundle ─────────────────────────
   Each active "layer" is a collection of connected Web Audio nodes
   that together produce one section's ambient soundscape.
──────────────────────────────────────────────────────────────── */
interface AudioLayer {
  nodes:    AudioNode[];   // all nodes belonging to this layer (for cleanup)
  gainNode: GainNode;      // the master gain for this layer
}

/* ── Module-level singleton ─────────────────────────────────── */
// Kept outside the hook so multiple hook instances share one context.
let _ctx: AudioContext | null = null;
let _masterGain: GainNode | null = null;

function getContext(): AudioContext {
  if (!_ctx) {
    _ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    _masterGain = _ctx.createGain();
    _masterGain.gain.value = 0.18;
    _masterGain.connect(_ctx.destination);
  }
  return _ctx;
}

function getMaster(): GainNode {
  getContext();
  return _masterGain!;
}

/* ── White / Brown noise buffer factory ────────────────────── */
function createNoiseBuffer(
  ctx: AudioContext,
  durationSec: number,
  tint: 'white' | 'brown' = 'white'
): AudioBuffer {
  const sr  = ctx.sampleRate;
  const buf = ctx.createBuffer(1, sr * durationSec, sr);
  const ch  = buf.getChannelData(0);

  if (tint === 'white') {
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  } else {
    // Integrate white noise → brown / red noise
    let acc = 0;
    for (let i = 0; i < ch.length; i++) {
      acc += (Math.random() * 2 - 1) * 0.02;
      acc *= 0.99;
      ch[i] = acc * 3.5;
    }
  }
  return buf;
}

/* ── Noise source factory ───────────────────────────────────── */
function makeNoise(
  ctx: AudioContext,
  tint: 'white' | 'brown' = 'white'
): AudioBufferSourceNode {
  const src = ctx.createBufferSource();
  src.buffer = createNoiseBuffer(ctx, 4, tint);
  src.loop   = true;
  return src;
}

/* ── Oscillator factory ─────────────────────────────────────── */
function makeOsc(
  ctx: AudioContext,
  type: OscillatorType,
  freq: number,
  gainVal: number
): { osc: OscillatorNode; gain: GainNode } {
  const osc  = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type           = type;
  osc.frequency.value = freq;
  gain.gain.value    = gainVal;
  osc.connect(gain);
  osc.start();
  return { osc, gain };
}

/* ── Build ambient layer per section ───────────────────────── */
function buildLayer(ctx: AudioContext, type: AmbientType): AudioLayer {
  const master = ctx.createGain();
  master.gain.value = 0; // start silent; ramped in externally
  master.connect(getMaster());

  const nodes: AudioNode[] = [master];

  const add = (...ns: AudioNode[]) => ns.forEach(n => nodes.push(n));

  switch (type) {

    /* Scene 1 — distant wind */
    case 'distant-wind': {
      const noise = makeNoise(ctx, 'white');
      const lpf   = ctx.createBiquadFilter();
      lpf.type              = 'lowpass';
      lpf.frequency.value   = 340;
      lpf.Q.value           = 0.6;

      // Slow LFO modulates filter cutoff — creates breathing wind texture
      const lfo     = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value  = 0.07;
      lfoGain.gain.value   = 80;
      lfo.connect(lfoGain);
      lfoGain.connect(lpf.frequency);
      lfo.start();

      noise.connect(lpf);
      lpf.connect(master);
      noise.start();
      add(noise, lpf, lfo, lfoGain);
      break;
    }

    /* Scene 2 — wooden creak */
    case 'wooden-creak': {
      const noise = makeNoise(ctx, 'white');
      const bpf   = ctx.createBiquadFilter();
      bpf.type            = 'bandpass';
      bpf.frequency.value = 680;
      bpf.Q.value         = 3.0;

      const { osc, gain: og } = makeOsc(ctx, 'sine', 58, 0.012);
      og.connect(master);

      noise.connect(bpf);
      bpf.connect(master);
      noise.start();
      add(noise, bpf, osc, og);
      break;
    }

    /* Scene 3 — atmospheric rumble */
    case 'atmospheric-rumble': {
      const noise = makeNoise(ctx, 'brown');
      const lpf   = ctx.createBiquadFilter();
      lpf.type            = 'lowpass';
      lpf.frequency.value = 160;
      lpf.Q.value         = 1.4;

      const { osc, gain: og } = makeOsc(ctx, 'sawtooth', 36, 0.018);
      og.connect(master);

      noise.connect(lpf);
      lpf.connect(master);
      noise.start();
      add(noise, lpf, osc, og);
      break;
    }

    /* Scene 4 — gravel footsteps */
    case 'gravel-footsteps': {
      const noise = makeNoise(ctx, 'white');
      const hpf   = ctx.createBiquadFilter();
      hpf.type            = 'highpass';
      hpf.frequency.value = 2400;
      hpf.Q.value         = 0.4;

      const eq = ctx.createBiquadFilter();
      eq.type            = 'peaking';
      eq.frequency.value = 1200;
      eq.gain.value      = -8;

      noise.connect(hpf);
      hpf.connect(eq);
      eq.connect(master);
      noise.start();
      add(noise, hpf, eq);
      break;
    }

    /* Scene 5 — distant dog */
    case 'distant-dog': {
      const noise = makeNoise(ctx, 'white');
      const bpf   = ctx.createBiquadFilter();
      bpf.type            = 'bandpass';
      bpf.frequency.value = 1100;
      bpf.Q.value         = 2.2;

      const shelf = ctx.createBiquadFilter();
      shelf.type            = 'lowshelf';
      shelf.frequency.value = 300;
      shelf.gain.value      = -6;

      noise.connect(bpf);
      bpf.connect(shelf);
      shelf.connect(master);
      noise.start();
      add(noise, bpf, shelf);
      break;
    }

    /* Scene 6 — paper texture */
    case 'paper-texture': {
      const noise = makeNoise(ctx, 'white');
      const shelf = ctx.createBiquadFilter();
      shelf.type            = 'highshelf';
      shelf.frequency.value = 5000;
      shelf.gain.value      = 9;

      const lpf = ctx.createBiquadFilter();
      lpf.type            = 'lowpass';
      lpf.frequency.value = 12000;

      noise.connect(shelf);
      shelf.connect(lpf);
      lpf.connect(master);
      noise.start();
      add(noise, shelf, lpf);
      break;
    }

    /* Scene 7 — near silence with low hum */
    case 'near-silence': {
      const { osc, gain: og } = makeOsc(ctx, 'sine', 60, 0.006);
      og.connect(master);

      const noise = makeNoise(ctx, 'brown');
      const lpf   = ctx.createBiquadFilter();
      lpf.type            = 'lowpass';
      lpf.frequency.value = 70;
      const ng = ctx.createGain();
      ng.gain.value = 0.4;

      noise.connect(lpf);
      lpf.connect(ng);
      ng.connect(master);
      noise.start();
      add(osc, og, noise, lpf, ng);
      break;
    }

    /* Scene 8 — rising tension */
    case 'rising-tension': {
      const noise = makeNoise(ctx, 'white');
      const bpf   = ctx.createBiquadFilter();
      bpf.type            = 'bandpass';
      bpf.frequency.value = 420;
      bpf.Q.value         = 4;
      // Slow sweep upward over 25s
      bpf.frequency.linearRampToValueAtTime(
        1800,
        ctx.currentTime + 25
      );

      const { osc, gain: og } = makeOsc(ctx, 'sawtooth', 42, 0.022);
      osc.frequency.linearRampToValueAtTime(56, ctx.currentTime + 25);
      og.connect(master);

      noise.connect(bpf);
      bpf.connect(master);
      noise.start();
      add(noise, bpf, osc, og);
      break;
    }

    /* Silence layer */
    case 'silence':
    default: {
      // Just a master gain node going to 0 — nothing playing
      break;
    }
  }

  return { nodes, gainNode: master };
}

/* ── Hook state ref ─────────────────────────────────────────── */
interface EngineState {
  isInit:      boolean;
  isMuted:     boolean;
  activeLayer: AudioLayer | null;
  activeType:  AmbientType | null;
}

/* ================================================================
   useAudio hook
   Returns: { initAudio, transitionTo, setScrollVolume,
              toggleMute, goSilent }
================================================================ */
export function useAudio() {
  const stateRef = useRef<EngineState>({
    isInit:      false,
    isMuted:     false,
    activeLayer: null,
    activeType:  null,
  });

  /* ── Resume / initialise AudioContext on first interaction ── */
  const initAudio = useCallback(() => {
    if (stateRef.current.isInit) return;
    stateRef.current.isInit = true;

    const ctx = getContext();
    // Chrome requires resume() after user gesture
    if (ctx.state === 'suspended') ctx.resume();
  }, []);

  /* ── Crossfade from current layer to new one ────────────────
     fadeDuration: ramp time in seconds for each side of crossfade
  ────────────────────────────────────────────────────────────── */
  const transitionTo = useCallback(
    (type: AmbientType, fadeDuration = 0.8) => {
      if (stateRef.current.isMuted) return;

      const ctx    = getContext();
      const now    = ctx.currentTime;
      const state  = stateRef.current;

      // Skip if same type already playing
      if (state.activeType === type) return;
      state.activeType = type;

      // Build the new layer (starts at gain 0)
      const nextLayer = buildLayer(ctx, type);

      // Fade in new layer
      nextLayer.gainNode.gain.setValueAtTime(0, now);
      nextLayer.gainNode.gain.linearRampToValueAtTime(1, now + fadeDuration);

      // Fade out old layer then disconnect
      if (state.activeLayer) {
        const old = state.activeLayer;
        old.gainNode.gain.setValueAtTime(
          old.gainNode.gain.value,
          now
        );
        old.gainNode.gain.linearRampToValueAtTime(0, now + fadeDuration);

        // Disconnect after fade completes to free resources
        setTimeout(() => {
          try {
            old.nodes.forEach(n => {
              try { (n as AudioBufferSourceNode).stop?.(); } catch (_) {}
              try { n.disconnect(); }                         catch (_) {}
            });
          } catch (_) {}
        }, (fadeDuration + 0.1) * 1000);
      }

      state.activeLayer = nextLayer;
    },
    []
  );

  /* ── Modulate master volume based on scroll progress ───────
     depth: 0 (section top) → 1 (section bottom)
     Maps to 0.06 – 0.22 for atmospheric feel.
  ────────────────────────────────────────────────────────────── */
  const setScrollVolume = useCallback((depth: number) => {
    if (stateRef.current.isMuted) return;
    const ctx  = getContext();
    const gain = getMaster();
    const vol  = 0.06 + depth * 0.16;
    // Smooth target approach — avoids zipper noise
    gain.gain.setTargetAtTime(vol, ctx.currentTime, 0.4);
  }, []);

  /* ── Global mute toggle ─────────────────────────────────── */
  const toggleMute = useCallback((): boolean => {
    const state = stateRef.current;
    state.isMuted = !state.isMuted;

    const ctx  = getContext();
    const gain = getMaster();
    const now  = ctx.currentTime;

    if (state.isMuted) {
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.4);
    } else {
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.5);
    }
    return state.isMuted;
  }, []);

  /* ── Complete silence before final title reveal ─────────── */
  const goSilent = useCallback((duration = 1.2) => {
    const ctx  = getContext();
    const gain = getMaster();
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);
  }, []);

  /* ── Cleanup ────────────────────────────────────────────── */
  useEffect(() => {
    return () => {
      const state = stateRef.current;
      if (state.activeLayer) {
        state.activeLayer.nodes.forEach(n => {
          try { (n as AudioBufferSourceNode).stop?.(); } catch (_) {}
          try { n.disconnect(); }                         catch (_) {}
        });
      }
      // Don't close singleton ctx — other instances may still use it
    };
  }, []);

  return { initAudio, transitionTo, setScrollVolume, toggleMute, goSilent };
}

/* Re-export type so consumers don't need a separate import */
export type { AmbientType };
