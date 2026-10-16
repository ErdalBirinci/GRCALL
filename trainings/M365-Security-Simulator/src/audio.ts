export class AtmosphereAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private activeNodes: AudioNode[] = [];
  private isMuted: boolean = false;

  constructor() {}

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.05; // Low volume background
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  mute(mute: boolean) {
    this.isMuted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.05, this.ctx.currentTime, 0.5);
    }
  }

  stopAll() {
    this.activeOscillators.forEach(osc => {
      try { osc.stop(); } catch(e) {}
    });
    this.activeNodes.forEach(node => {
      try { node.disconnect(); } catch(e) {}
    });
    this.activeOscillators = [];
    this.activeNodes = [];
  }

  playTheme(theme: string) {
    if (!this.ctx || !this.masterGain) return;
    this.stopAll();

    switch (theme) {
      case 'server-room':
        this.playServerRoom();
        break;
      case 'drone':
        this.playDrone();
        break;
      case 'static':
        this.playStatic();
        break;
      case 'rumble':
        this.playRumble();
        break;
      case 'office':
        this.playOffice();
        break;
      default:
        this.playOffice();
        break;
    }
  }

  private playServerRoom() {
    if (!this.ctx) return;
    // 50Hz and 60Hz hum
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 50;
    
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 60;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(this.masterGain!);

    osc1.start();
    osc2.start();
    
    this.activeOscillators.push(osc1, osc2);
    this.activeNodes.push(filter);
  }

  private playDrone() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.value = 55; // A1

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.2;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;

    const gain = this.ctx.createGain();
    
    lfo.connect(filter.frequency);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);

    osc.start();
    lfo.start();

    this.activeOscillators.push(osc, lfo);
    this.activeNodes.push(filter, gain);
  }
  
  private playStatic() {
     if (!this.ctx) return;
     const bufferSize = this.ctx.sampleRate * 2; // 2 seconds
     const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
     const data = buffer.getChannelData(0);
     for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
     }
     
     const noise = this.ctx.createBufferSource();
     noise.buffer = buffer;
     noise.loop = true;

     const filter = this.ctx.createBiquadFilter();
     filter.type = 'bandpass';
     filter.frequency.value = 800;
     filter.Q.value = 2;

     const lfo = this.ctx.createOscillator();
     lfo.frequency.value = 0.5;
     
     const lfoGain = this.ctx.createGain();
     lfoGain.gain.value = 400;
     
     lfo.connect(lfoGain);
     lfoGain.connect(filter.frequency);

     noise.connect(filter);
     filter.connect(this.masterGain!);

     noise.start();
     lfo.start();

     this.activeNodes.push(noise, filter, lfoGain);
     this.activeOscillators.push(lfo);
  }

  private playRumble() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 35; 

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 80;

    osc.connect(filter);
    filter.connect(this.masterGain!);

    osc.start();

    this.activeOscillators.push(osc);
    this.activeNodes.push(filter);
  }

  private playOffice() {
     if (!this.ctx) return;
     const bufferSize = this.ctx.sampleRate * 2;
     const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
     const data = buffer.getChannelData(0);
     for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.1;
     }
     
     const noise = this.ctx.createBufferSource();
     noise.buffer = buffer;
     noise.loop = true;

     const filter = this.ctx.createBiquadFilter();
     filter.type = 'lowpass';
     filter.frequency.value = 300;

     noise.connect(filter);
     filter.connect(this.masterGain!);

     noise.start();

     this.activeNodes.push(noise, filter);
  }
}

export const audioController = new AtmosphereAudio();
