export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'strategist', name: 'Master Strategist', description: 'Matched all ISMS terms without a single mistake.', icon: 'Brain' },
  { id: 'empath', name: 'The Empath', description: 'Showed high emotional intelligence during security training.', icon: 'Heart' },
  { id: 'speed', name: 'Speed Demon', description: 'Assessed risks in record time (under 20s).', icon: 'Zap' },
  { id: 'vigilant', name: 'Vigilant Defender', description: 'Caught all phishing attempts flawlessly.', icon: 'ShieldAlert' },
  { id: 'flawless', name: 'Flawless Auditor', description: 'Aced the ISO 27000 external audit with zero mistakes.', icon: 'Trophy' }
];

export function playDing() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) {
    console.error("Audio Context failed", e);
  }
}
