let audioCtx: AudioContext | null = null;

export function initAudio() {
  if (!audioCtx) {
    audioCtx = new (
      window.AudioContext || (window as any).webkitAudioContext
    )();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

export function playSound(type: "blip" | "success" | "error" | "alert") {
  try {
    initAudio();
    if (!audioCtx) return;

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === "blip") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(800, now);
      oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.05);

      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      oscillator.start(now);
      oscillator.stop(now + 0.05);
    } else if (type === "success") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(440, now); // A4
      oscillator.frequency.setValueAtTime(554.37, now + 0.1); // C#5
      oscillator.frequency.setValueAtTime(659.25, now + 0.2); // E5

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.1, now + 0.05);
      gainNode.gain.linearRampToValueAtTime(0.05, now + 0.2);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      oscillator.start(now);
      oscillator.stop(now + 0.4);
    } else if (type === "error") {
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(150, now);
      oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.3);

      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      oscillator.start(now);
      oscillator.stop(now + 0.3);
    } else if (type === "alert") {
      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(400, now);
      oscillator.frequency.setValueAtTime(600, now + 0.15);
      oscillator.frequency.setValueAtTime(400, now + 0.3);
      oscillator.frequency.setValueAtTime(600, now + 0.45);

      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      oscillator.start(now);
      oscillator.stop(now + 0.6);
    }
  } catch (e) {
    console.error("Audio playback failed", e);
  }
}
