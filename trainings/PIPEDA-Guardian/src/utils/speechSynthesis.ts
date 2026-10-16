// Speech Synthesis Utility for PIPEDA Graphic Simulator

class SpeechManager {
  private synth: SpeechSynthesis | null = null;
  private isSpeaking: boolean = false;
  private currentText: string = '';

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public speak(text: string, onEnd?: () => void) {
    if (!this.synth) return;

    // Stop current speech
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = 'en-CA'; // Canadian English preferred

    utterance.onend = () => {
      this.isSpeaking = false;
      this.currentText = '';
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.currentText = '';
    };

    this.isSpeaking = true;
    this.currentText = text;
    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeaking = false;
      this.currentText = '';
    }
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  public getCurrentText(): string {
    return this.currentText;
  }
}

export const speechManager = new SpeechManager();
