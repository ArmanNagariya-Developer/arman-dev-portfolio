import { useCallback, useRef, useEffect } from 'react';
import { useStore } from '../store';

const createAudioContext = () => {
  if (typeof window !== 'undefined') {
    return new (window.AudioContext || window.webkitAudioContext)();
  }
  return null;
};

export const useSoundEffect = () => {
  const { soundEnabled, volume } = useStore();
  const audioCtxRef = useRef(null);

  useEffect(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = createAudioContext();
    }
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const playTone = useCallback((frequency, type, duration, volMod = 1) => {
    if (!soundEnabled || !audioCtxRef.current) return;
    
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Envelope
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume * volMod * 0.1, ctx.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }, [soundEnabled, volume]);

  const playHover = useCallback(() => {
    playTone(400, 'sine', 0.1, 0.2);
  }, [playTone]);

  const playClick = useCallback(() => {
    playTone(600, 'triangle', 0.1, 0.4);
  }, [playTone]);

  const playSuccess = useCallback(() => {
    if (!soundEnabled || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    // Play a chord
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 'sine', 0.5, 0.5), i * 100);
    });
  }, [soundEnabled, playTone]);

  const playToggle = useCallback(() => {
    playTone(300, 'square', 0.1, 0.3);
  }, [playTone]);

  return { playHover, playClick, playSuccess, playToggle };
};
