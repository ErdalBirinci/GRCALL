export type Character = 'Alex' | 'ISO-Bot' | 'CEO' | 'Chaos' | 'Narrator';

export type Emotion = 'normal' | 'happy' | 'shocked' | 'determined' | 'angry' | 'thinking';

export interface Panel {
  id: string;
  character: Character;
  text: string;
  emotion?: Emotion;
}

export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Challenge {
  question: string;
  choices: Choice[];
}

export interface Dossier {
  title: string;
  content: string[];
  evidenceId?: string;
  evidenceName?: string;
}

export interface Scene {
  id: string;
  type: 'chapter_intro' | 'dossier' | 'story' | 'challenge' | 'conclusion';
  chapterNumber?: number;
  title?: string;
  description?: string;
  dossier?: Dossier;
  panels?: Panel[];
  challenge?: Challenge;
  nextSceneId?: string; // If undefined, it goes to the next index in the array linearly
}
