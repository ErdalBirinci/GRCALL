export const audioCtx = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

let isMuted = false;

export const toggleMute = () => {
  isMuted = !isMuted;
  return isMuted;
};

export const getIsMuted = () => isMuted;

function playTone(freq: number, type: OscillatorType, duration: number, vol: number = 0.05) {
  if (!audioCtx || isMuted) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

export const playClick = () => playTone(600, 'sine', 0.1, 0.02);
export const playSuccess = () => {
  playTone(400, 'square', 0.1, 0.03);
  setTimeout(() => playTone(600, 'square', 0.15, 0.03), 100);
};
export const playError = () => {
  playTone(300, 'sawtooth', 0.2, 0.03);
  setTimeout(() => playTone(200, 'sawtooth', 0.3, 0.03), 200);
};
export const playNotification = () => {
  playTone(500, 'sine', 0.1, 0.02);
  setTimeout(() => playTone(700, 'sine', 0.2, 0.02), 100);
};
