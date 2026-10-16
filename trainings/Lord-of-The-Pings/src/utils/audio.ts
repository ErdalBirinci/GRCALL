class AudioManager {
  ctx: AudioContext | null = null;
  enabled: boolean = true;

  init() {
    if (!this.ctx && this.enabled) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          this.ctx = new AudioContextClass();
        }
      } catch (e) {
        console.warn("Web Audio API not supported or blocked");
        this.enabled = false;
      }
    }
  }

  playTone(freq: number, type: OscillatorType, duration: number, vol: number = 0.1) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    try {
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
      // Ignore if audio API fails in iframe
    }
  }

  playSuccess() {
    this.playTone(440, 'sine', 0.1, 0.2); // A4
    setTimeout(() => this.playTone(880, 'sine', 0.3, 0.2), 100); // A5
  }

  playError() {
    this.playTone(150, 'sawtooth', 0.2, 0.2);
    setTimeout(() => this.playTone(120, 'sawtooth', 0.3, 0.2), 150);
  }

  playClick() {
    this.playTone(600, 'sine', 0.05, 0.05);
  }

  playUnlock() {
    // A nice triumphant arpeggio
    this.playTone(523.25, 'sine', 0.1, 0.2); // C5
    setTimeout(() => this.playTone(659.25, 'sine', 0.1, 0.2), 100); // E5
    setTimeout(() => this.playTone(783.99, 'sine', 0.1, 0.2), 200); // G5
    setTimeout(() => this.playTone(1046.50, 'sine', 0.4, 0.2), 300); // C6
  }
}

export const audio = new AudioManager();
