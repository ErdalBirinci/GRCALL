export const playSound = (() => {
  let audioCtx: AudioContext | null = null;

  const initCtx = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  };

  const playTone = (frequency: number, type: OscillatorType, duration: number, vol = 0.1) => {
    try {
      const ctx = initCtx();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(vol, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio not supported or context failed to initialize.");
    }
  };

  return {
    select: () => {
      playTone(440, 'sine', 0.1, 0.05);
      setTimeout(() => playTone(554, 'sine', 0.15, 0.05), 100);
    },
    success: () => {
      playTone(523.25, 'sine', 0.1, 0.05);
      setTimeout(() => playTone(659.25, 'sine', 0.1, 0.05), 100);
      setTimeout(() => playTone(783.99, 'sine', 0.2, 0.05), 200);
      setTimeout(() => playTone(1046.50, 'sine', 0.4, 0.05), 300);
    },
    danger: () => {
      playTone(200, 'sawtooth', 0.2, 0.05);
      setTimeout(() => playTone(200, 'sawtooth', 0.3, 0.05), 250);
    },
    fail: () => {
      playTone(300, 'square', 0.2, 0.05);
      setTimeout(() => playTone(250, 'square', 0.3, 0.05), 200);
      setTimeout(() => playTone(200, 'square', 0.4, 0.05), 400);
    }
  };
})();
