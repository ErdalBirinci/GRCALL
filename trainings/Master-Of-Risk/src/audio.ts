export class AudioEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    this.enabled = localStorage.getItem("grc_sound") !== "off";
  }

  public toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("grc_sound", this.enabled ? "on" : "off");
    return this.enabled;
  }

  public isEnabled() {
    return this.enabled;
  }

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, vol: number = 0.1) {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio play failed", e);
    }
  }

  public playClick() {
    this.playTone(600, "sine", 0.05, 0.05);
  }

  public playSuccess() {
    if (!this.enabled) return;
    this.playTone(523.25, "sine", 0.1, 0.1); // C5
    setTimeout(() => this.playTone(659.25, "sine", 0.1, 0.1), 100); // E5
    setTimeout(() => this.playTone(783.99, "sine", 0.2, 0.1), 200); // G5
  }

  public playFail() {
    if (!this.enabled) return;
    this.playTone(300, "sawtooth", 0.1, 0.05);
    setTimeout(() => this.playTone(250, "sawtooth", 0.3, 0.05), 100);
  }
}

export const audio = new AudioEngine();
