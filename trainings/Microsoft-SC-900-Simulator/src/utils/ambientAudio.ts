// Pure Web Audio API Ambient Focus Generator (Zero external files/APIs required)

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private gainNode: GainNode | null = null;
  private timer: number | null = null;

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  public togglePlay(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlaying = true;
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime); // Gentle ambient volume
    this.gainNode.connect(this.ctx.destination);

    // Create a gentle pentatonic chord arpeggio loop for deep focus
    const notes = [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // A minor pentatonic
    let noteIndex = 0;

    const playChord = () => {
      if (!this.isPlaying || !this.ctx || !this.gainNode) return;

      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      // Soft sine wave oscillator for peaceful study atmosphere
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[noteIndex % notes.length], this.ctx.currentTime);

      oscGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      oscGain.gain.exponentialRampToValueAtTime(0.06, this.ctx.currentTime + 0.4);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 3.0);

      osc.connect(oscGain);
      oscGain.connect(this.gainNode);

      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + 3.1);

      noteIndex = (noteIndex + 1) % notes.length;
    };

    // Trigger every 800ms
    playChord();
    this.timer = window.setInterval(playChord, 800);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, this.ctx.currentTime);
      this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientEngine = new AmbientAudioEngine();
