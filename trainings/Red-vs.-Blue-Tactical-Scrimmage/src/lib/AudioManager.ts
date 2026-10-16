export class AudioManager {
  private static instance: AudioManager;
  public isMuted: boolean = false;

  private sounds: Record<string, HTMLAudioElement> = {};

  private constructor() {
    // Placeholder Data URIs for modern SaaS sounds
    this.sounds = {
      place: new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='), // Thud
      attack: new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='), // Blip
      klaxon: new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='), // Klaxon
    };
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (mute && this.sounds.klaxon) {
      this.sounds.klaxon.pause();
    }
  }

  public toggleMute(): boolean {
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  public play(sound: 'place' | 'attack' | 'klaxon') {
    if (this.isMuted) return;
    
    const audio = this.sounds[sound];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.warn('Audio play prevented by browser policy', e));
    }
  }
}
