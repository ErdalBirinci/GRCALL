export class AudioManager {
  private muted: boolean = true;
  private sounds: Record<string, HTMLAudioElement> = {};

  constructor() {
    this.sounds = {
      // Using Google Actions public sound library for reliable, professional audio
      paper: new Audio('https://actions.google.com/sounds/v1/foley/turning_a_page.ogg'),
      stamp: new Audio('https://actions.google.com/sounds/v1/foley/box_drop.ogg'), // Heavy thud
      error: new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg') // Low buzz-like beep
    };

    // Preload sounds
    Object.values(this.sounds).forEach(audio => {
      audio.load();
    });

    // Set base volumes
    this.sounds.paper.volume = 0.5;
    this.sounds.stamp.volume = 0.8;
    this.sounds.error.volume = 0.2; // Keep error subtle
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted() {
    return this.muted;
  }

  play(sound: 'paper' | 'stamp' | 'error') {
    if (this.muted) return;
    
    const audio = this.sounds[sound];
    
    // Reset playback so rapid clicks don't stack but restart immediately
    audio.pause();
    audio.currentTime = 0;
    
    // Add subtle variation to the paper rustle to make it feel organic
    if (sound === 'paper') {
        audio.playbackRate = 0.85 + Math.random() * 0.3;
    }
    
    audio.play().catch(e => console.warn('Audio play failed:', e));
  }
}

export const audioManager = new AudioManager();
