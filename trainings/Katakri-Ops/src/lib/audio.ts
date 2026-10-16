export class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private noiseNode: AudioBufferSourceNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  public analyserNode: AnalyserNode | null = null;
  private typeInterval: number | null = null;
  private doorInterval: number | null = null;
  private sectorInterval: number | null = null;
  private currentSector: 'T' | 'F' | 'I' | 'none' = 'none';

  private masterVolume: number = 0.5;

  setVolume(volume: number) {
    this.masterVolume = volume;
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(volume * 0.1, this.ctx.currentTime, 0.1);
    }
  }

  setSector(sector: 'T' | 'F' | 'I' | 'none') {
    this.currentSector = sector;
    if (this.filterNode) {
        if (sector === 'T') {
             this.filterNode.frequency.setTargetAtTime(300, this.ctx?.currentTime || 0, 0.5); // soft
        } else if (sector === 'F') {
             this.filterNode.frequency.setTargetAtTime(150, this.ctx?.currentTime || 0, 0.5); // bass heavy
        } else if (sector === 'I') {
             this.filterNode.frequency.setTargetAtTime(600, this.ctx?.currentTime || 0, 0.5); // brighter
        } else {
             this.filterNode.frequency.setTargetAtTime(400, this.ctx?.currentTime || 0, 0.5); // default
        }
    }
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.value = this.masterVolume * 0.1; // Scale down for comfort
    
    this.analyserNode = this.ctx.createAnalyser();
    this.analyserNode.fftSize = 32;

    this.gainNode.connect(this.analyserNode);
    this.analyserNode.connect(this.ctx.destination);

    // Create brown noise for general office hum
    const bufferSize = this.ctx.sampleRate * 2; // 2 seconds
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Compensate gain
    }

    this.noiseNode = this.ctx.createBufferSource();
    this.noiseNode.buffer = noiseBuffer;
    this.noiseNode.loop = true;

    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.value = 400; // Muffled hum

    this.noiseNode.connect(this.filterNode);
    this.filterNode.connect(this.gainNode);
    this.noiseNode.start();

    // Random typing sounds
    this.typeInterval = window.setInterval(() => {
      if (!this.ctx || !this.isPlaying) return;
      if (Math.random() > 0.4) { // bursts of typing
        this.playTypeKeystroke();
        if (Math.random() > 0.5) setTimeout(() => this.playTypeKeystroke(), 100);
        if (Math.random() > 0.7) setTimeout(() => this.playTypeKeystroke(), 200);
      }
    }, 400);

    // Random door/thump sounds
    this.doorInterval = window.setInterval(() => {
      if (!this.ctx || !this.isPlaying) return;
      if (Math.random() > 0.7) {
        this.playDistantDoor();
      }
    }, 5000);

    // Sector specific sounds
    this.sectorInterval = window.setInterval(() => {
      if (!this.ctx || !this.isPlaying || !this.gainNode) return;
      if (this.currentSector === 'T') {
         // Subtle paper shuffle
         if (Math.random() > 0.5) this.playPaperShuffle();
      } else if (this.currentSector === 'F') {
         // Heavy metallic thump
         if (Math.random() > 0.6) this.playMetallicClank();
      } else if (this.currentSector === 'I') {
         // Data processing bleeps
         if (Math.random() > 0.4) this.playDataBleep();
      }
    }, 4000);
  }

  private playPaperShuffle() {
    if (!this.ctx || !this.gainNode) return;
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.2, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1200;
    
    const shuffleGain = this.ctx.createGain();
    shuffleGain.gain.setValueAtTime(0, this.ctx.currentTime);
    shuffleGain.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 0.05);
    shuffleGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    noise.connect(bandpass);
    bandpass.connect(shuffleGain);
    shuffleGain.connect(this.gainNode);
    noise.start();
  }

  private playMetallicClank() {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const clankGain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.2);
    
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(450, this.ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.2);
    
    clankGain.gain.setValueAtTime(0, this.ctx.currentTime);
    clankGain.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 0.02);
    clankGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    
    osc.connect(clankGain);
    osc2.connect(clankGain);
    clankGain.connect(this.gainNode);
    osc.start();
    osc2.start();
    osc.stop(this.ctx.currentTime + 0.3);
    osc2.stop(this.ctx.currentTime + 0.3);
  }

  private playDataBleep() {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const bleepGain = this.ctx.createGain();
    
    osc.type = 'sine';
    const freq = 1000 + Math.random() * 1000;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (Math.random() > 0.5) {
      osc.frequency.setValueAtTime(freq * 1.5, this.ctx.currentTime + 0.05);
    }
    
    bleepGain.gain.setValueAtTime(0, this.ctx.currentTime);
    bleepGain.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 0.01);
    bleepGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(bleepGain);
    bleepGain.connect(this.gainNode);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  private playTypeKeystroke() {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const typeGain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(150 + Math.random() * 50, this.ctx.currentTime);
    
    typeGain.gain.setValueAtTime(0, this.ctx.currentTime);
    typeGain.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 0.01);
    typeGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
    
    const highpass = this.ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 2000; // clicky

    osc.connect(highpass);
    highpass.connect(typeGain);
    typeGain.connect(this.gainNode);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  private playDistantDoor() {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const doorGain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(60, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(20, this.ctx.currentTime + 0.3);
    
    doorGain.gain.setValueAtTime(0, this.ctx.currentTime);
    doorGain.gain.linearRampToValueAtTime(0.4, this.ctx.currentTime + 0.05);
    doorGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 150;

    osc.connect(lowpass);
    lowpass.connect(doorGain);
    doorGain.connect(this.gainNode);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playCelebration() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'square';
    osc3.type = 'sine';

    // C Major chord arpeggio
    const now = this.ctx.currentTime;
    
    // Note 1: C5
    osc1.frequency.setValueAtTime(523.25, now);
    // Note 2: E5
    osc2.frequency.setValueAtTime(659.25, now + 0.15);
    // Note 3: G5
    osc3.frequency.setValueAtTime(783.99, now + 0.3);

    gainNode.gain.setValueAtTime(0, now);
    
    // Envelopes for each note
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.1, now + 0.15);
    
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.2);
    gainNode.gain.exponentialRampToValueAtTime(0.1, now + 0.3);
    
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.35);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1.0);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    osc3.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc1.start(now);
    osc1.stop(now + 1.0);
    
    osc2.start(now + 0.15);
    osc2.stop(now + 1.0);
    
    osc3.start(now + 0.3);
    osc3.stop(now + 1.0);
  }

  stop() {
    this.isPlaying = false;
    if (this.noiseNode) {
      this.noiseNode.stop();
      this.noiseNode.disconnect();
      this.noiseNode = null;
    }
    if (this.filterNode) {
      this.filterNode.disconnect();
      this.filterNode = null;
    }
    if (this.gainNode) {
      this.gainNode.disconnect();
      this.gainNode = null;
    }
    if (this.analyserNode) {
      this.analyserNode.disconnect();
      this.analyserNode = null;
    }
    if (this.typeInterval) {
      clearInterval(this.typeInterval);
      this.typeInterval = null;
    }
    if (this.doorInterval) {
      clearInterval(this.doorInterval);
      this.doorInterval = null;
    }
    if (this.sectorInterval) {
      clearInterval(this.sectorInterval);
      this.sectorInterval = null;
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.suspend();
    }
  }
}
