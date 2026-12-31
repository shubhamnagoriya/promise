import { useCallback, useEffect, useRef, useState } from 'react';
import {
  GIF_ASSETS,
  NEXT_SCREEN_PRELOAD,
  SOUND_ASSETS,
  type SoundKey,
} from '../data/assets';

/**
 * Single-channel sound playback hook:
 * - Unlocks audio only after first user interaction (browser autoplay compliance)
 * - Stops any currently playing audio before starting a new sound (no overlapping)
 * - Normalizes volume and falls back to Web Audio API synthesis if a file fails
 * - Preloads upcoming screen GIFs and audio files
 */
export function useSound() {
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const hasInteractedRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const preloadedGifsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const unlock = () => {
      if (hasInteractedRef.current) return;
      hasInteractedRef.current = true;
      setHasInteracted(true);
      if (audioCtxRef.current?.state === 'suspended') {
        void audioCtxRef.current.resume();
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const stopActiveAudio = useCallback(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
  }, []);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current?.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playSynth = useCallback(
    (key: SoundKey) => {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const tone = (
        freq: number,
        duration: number,
        type: OscillatorType = 'sine',
        delay = 0,
        gainVal = 0.07,
        endFreq?: number,
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + delay);
        if (endFreq !== undefined) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + delay + duration);
        }
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.linearRampToValueAtTime(gainVal, now + delay + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + duration + 0.02);
      };

      switch (key) {
        case 'click':
          tone(680, 0.055, 'triangle', 0, 0.07, 320);
          break;
        case 'boot':
        case 'loading':
          tone(880, 0.06, 'square', 0, 0.035);
          break;
        case 'stamp':
          tone(140, 0.14, 'triangle', 0, 0.12, 55);
          break;
        case 'alert':
          tone(587, 0.09, 'sawtooth', 0, 0.045);
          tone(440, 0.12, 'sawtooth', 0.1, 0.045);
          break;
        case 'evidence':
          tone(520, 0.07, 'sine', 0, 0.06, 760);
          break;
        case 'mandate':
          tone(220, 0.12, 'triangle', 0, 0.07, 440);
          tone(330, 0.14, 'triangle', 0.1, 0.07, 550);
          break;
        case 'celebrate':
        case 'success':
          tone(523.25, 0.12, 'triangle', 0, 0.08);
          tone(659.25, 0.12, 'triangle', 0.08, 0.08);
          tone(783.99, 0.18, 'triangle', 0.16, 0.08);
          break;
        case 'chaos1':
          tone(440, 0.1, 'triangle', 0, 0.06, 480);
          break;
        case 'chaos2':
          tone(494, 0.08, 'square', 0, 0.04);
          break;
        case 'chaos3':
          tone(392, 0.14, 'sawtooth', 0, 0.045, 220);
          break;
        case 'chaos4':
          tone(620, 0.08, 'sawtooth', 0, 0.05, 190);
          break;
        case 'chaos5':
          tone(740, 0.1, 'sawtooth', 0, 0.05, 260);
          break;
        case 'reject':
          tone(349.23, 0.14, 'triangle', 0, 0.08, 220);
          break;
        case 'closed':
        case 'shutdown':
          tone(520, 0.3, 'sine', 0, 0.07, 70);
          break;
      }
    },
    [getAudioContext],
  );

  const playSound = useCallback(
    (key: SoundKey = 'click', options?: { fromUserGesture?: boolean }) => {
      if (isMuted) return;

      if (options?.fromUserGesture && !hasInteractedRef.current) {
        hasInteractedRef.current = true;
        setHasInteracted(true);
      }

      // Respect browser autoplay restriction until user interacts
      if (!hasInteractedRef.current) return;

      stopActiveAudio();

      const asset = SOUND_ASSETS[key];
      if (asset?.enabled && typeof Audio !== 'undefined') {
        let audio = audioCacheRef.current.get(asset.path);
        if (!audio) {
          audio = new Audio(asset.path);
          audio.preload = 'auto';
          audioCacheRef.current.set(asset.path, audio);
        }
        audio.volume = asset.volume ?? 0.4;
        audio.currentTime = 0;
        activeAudioRef.current = audio;

        audio.play().catch(() => {
          playSynth(key);
        });
        return;
      }

      playSynth(key);
    },
    [isMuted, playSynth, stopActiveAudio],
  );

  const preloadForScreen = useCallback((screenId: string) => {
    const plan = NEXT_SCREEN_PRELOAD[screenId];
    if (!plan) return;

    for (const gifKey of plan.gifs) {
      const gif = GIF_ASSETS[gifKey];
      if (gif?.enabled && !preloadedGifsRef.current.has(gif.path)) {
        const img = new Image();
        img.src = gif.path;
        preloadedGifsRef.current.add(gif.path);
      }
    }

    for (const soundKey of plan.sounds) {
      const sound = SOUND_ASSETS[soundKey];
      if (sound?.enabled && !audioCacheRef.current.has(sound.path) && typeof Audio !== 'undefined') {
        const audio = new Audio(sound.path);
        audio.preload = 'auto';
        audioCacheRef.current.set(sound.path, audio);
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true;
      setHasInteracted(true);
    }
    setIsMuted((prev) => {
      if (!prev) {
        stopActiveAudio();
      }
      return !prev;
    });
  }, [stopActiveAudio]);

  return { isMuted, hasInteracted, toggleMute, playSound, preloadForScreen };
}
