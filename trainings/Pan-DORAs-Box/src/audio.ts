export class AudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private bgOscillator: OscillatorNode | null = null;
  private bgGain: GainNode | null = null;

  constructor() {
    this.isMuted = localStorage.getItem('dora_audio_muted') === 'true';
  }

  public init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    localStorage.setItem('dora_audio_muted', this.isMuted.toString());
    
    if (this.isMuted && this.bgGain) {
      this.bgGain.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + 0.5);
    } else if (!this.isMuted && this.bgGain) {
      this.bgGain.gain.linearRampToValueAtTime(0.05, this.ctx!.currentTime + 0.5);
    }

    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playHover() {
    if (!this.ctx) this.init();
    if (this.isMuted || !this.ctx) return;
    this.playTone(400, 'sine', 0.05, 0.1);
  }

  public playClick() {
    if (!this.ctx) this.init();
    if (this.isMuted || !this.ctx) return;
    this.playTone(600, 'square', 0.1, 0.15);
    setTimeout(() => this.playTone(800, 'square', 0.1, 0.15), 50);
  }

  public playSuccess() {
    if (!this.ctx) this.init();
    if (this.isMuted || !this.ctx) return;
    this.playTone(440, 'triangle', 0.1, 0.2);
    setTimeout(() => this.playTone(554.37, 'triangle', 0.1, 0.2), 100);
    setTimeout(() => this.playTone(659.25, 'triangle', 0.2, 0.4), 200);
  }

  public playError() {
    if (!this.ctx) this.init();
    if (this.isMuted || !this.ctx) return;
    this.playTone(150, 'sawtooth', 0.2, 0.3);
    setTimeout(() => this.playTone(120, 'sawtooth', 0.3, 0.5), 150);
  }

  public startBackgroundMusic() {
    if (!this.ctx) this.init();
    if (!this.ctx || this.bgOscillator) return;

    this.bgOscillator = this.ctx.createOscillator();
    this.bgGain = this.ctx.createGain();
    
    this.bgOscillator.type = 'sine';
    this.bgOscillator.frequency.value = 55; // Low hum (A1)
    
    this.bgGain.gain.value = this.isMuted ? 0 : 0.05;
    
    this.bgOscillator.connect(this.bgGain);
    this.bgGain.connect(this.ctx.destination);
    
    this.bgOscillator.start();
    
    // Add some subtle LFO modulation
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1;
    
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 2; // +/- 2 Hz variation
    
    lfo.connect(lfoGain);
    lfoGain.connect(this.bgOscillator.frequency);
    lfo.start();
  }

  private playTone(freq: number, type: OscillatorType, vol: number, duration: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + duration);
  }
}

export const audio = new AudioEngine();
