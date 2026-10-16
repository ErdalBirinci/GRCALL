import { CharacterId } from '../types';

export interface TTSVoiceConfig {
  pitch: number;
  rate: number;
  volume: number;
}

const CHARACTER_VOICE_MAP: Record<CharacterId, TTSVoiceConfig> = {
  lexi: { pitch: 1.2, rate: 1.05, volume: 1.0 },
  thorne: { pitch: 0.8, rate: 0.9, volume: 1.0 },
  buzz: { pitch: 1.1, rate: 1.2, volume: 1.0 },
  bytes: { pitch: 1.4, rate: 1.15, volume: 1.0 },
  shadowbyte: { pitch: 0.7, rate: 0.95, volume: 1.0 },
};

class TTSService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private activeId: string | null = null;
  private listeners: Set<() => void> = new Set();
  private autoNarrateEnabled: boolean = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public isSupported(): boolean {
    return !!this.synth;
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  public getActiveId(): string | null {
    return this.activeId;
  }

  public isSpeaking(): boolean {
    return !!(this.synth && this.synth.speaking);
  }

  public setAutoNarrate(enabled: boolean) {
    this.autoNarrateEnabled = enabled;
    localStorage.setItem('iso29151_auto_narrate', JSON.stringify(enabled));
    if (!enabled) {
      this.stop();
    }
    this.notify();
  }

  public isAutoNarrateEnabled(): boolean {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('iso29151_auto_narrate') : null;
    if (saved !== null) {
      this.autoNarrateEnabled = JSON.parse(saved);
    }
    return this.autoNarrateEnabled;
  }

  public cleanText(text: string): string {
    return text
      .replace(/\[/g, '')
      .replace(/\]/g, '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/<[^>]*>?/gm, '')
      .replace(/📍/g, '')
      .trim();
  }

  public speak(
    id: string,
    text: string,
    character?: CharacterId,
    onEnd?: () => void
  ) {
    if (!this.synth) return;

    // Stop current speech
    this.stop();

    const cleaned = this.cleanText(text);
    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);

    const config = character ? CHARACTER_VOICE_MAP[character] : { pitch: 1.0, rate: 1.0, volume: 1.0 };
    utterance.pitch = config.pitch;
    utterance.rate = config.rate;
    utterance.volume = config.volume;

    // Try finding an English voice if available
    const voices = this.synth.getVoices();
    if (voices.length > 0) {
      const enVoice = voices.find((v) => v.lang.startsWith('en')) || voices[0];
      utterance.voice = enVoice;
    }

    this.activeId = id;
    this.currentUtterance = utterance;

    utterance.onend = () => {
      this.activeId = null;
      this.currentUtterance = null;
      this.notify();
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.activeId = null;
      this.currentUtterance = null;
      this.notify();
    };

    this.synth.speak(utterance);
    this.notify();
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.activeId = null;
    this.currentUtterance = null;
    this.notify();
  }

  public speakPanelSequence(
    panelId: string,
    dialogues: { id: string; character: CharacterId; text: string }[],
    onComplete?: () => void
  ) {
    if (dialogues.length === 0) return;

    let index = 0;
    const playNext = () => {
      if (index >= dialogues.length) {
        if (onComplete) onComplete();
        return;
      }
      const item = dialogues[index];
      index++;
      this.speak(`${panelId}-${item.id}`, item.text, item.character, () => {
        // short delay between speech bubbles
        setTimeout(playNext, 300);
      });
    };

    playNext();
  }
}

export const ttsService = new TTSService();
