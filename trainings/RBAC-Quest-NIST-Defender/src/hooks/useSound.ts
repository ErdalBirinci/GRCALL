import { useCallback, useState, useEffect } from 'react';

// Use a global variable so state is shared across all component instances without needing Context
let globalIsMuted = false;
const listeners = new Set<(muted: boolean) => void>();

export function toggleMute() {
  globalIsMuted = !globalIsMuted;
  listeners.forEach(l => l(globalIsMuted));
}

export function useSound() {
  const [isMuted, setIsMuted] = useState(globalIsMuted);

  useEffect(() => {
    listeners.add(setIsMuted);
    return () => {
      listeners.delete(setIsMuted);
    };
  }, []);

  const playTone = useCallback((frequency: number, type: OscillatorType, duration: number, vol: number = 0.1) => {
    if (globalIsMuted) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(vol, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio not supported or blocked", e);
    }
  }, []);

  const playBlip = useCallback(() => playTone(600, 'square', 0.1, 0.05), [playTone]);
  
  const playSuccess = useCallback(() => {
    playTone(400, 'sine', 0.1, 0.1);
    setTimeout(() => playTone(600, 'sine', 0.2, 0.1), 100);
  }, [playTone]);
  
  const playError = useCallback(() => {
    playTone(150, 'sawtooth', 0.3, 0.1);
  }, [playTone]);
  
  const playVictory = useCallback(() => {
    [300, 400, 500, 600, 800].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 'square', 0.2, 0.1), i * 150);
    });
  }, [playTone]);

  return { playBlip, playSuccess, playError, playVictory, isMuted, toggleMute };
}
