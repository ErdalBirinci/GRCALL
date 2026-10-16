export type Metric = 'Risk Mitigation' | 'Business Enablement' | 'Trust';

export type Mood = 'happy' | 'neutral' | 'angry';

export interface Character {
  id: string;
  name: string;
  role: string;
  color: string;
}

export type SoundEffectType = 'BAM' | 'POW' | 'ZAP' | 'CRASH' | 'WHOOSH';

export interface Option {
  id: string;
  text: string;
  feedback: string;
  metricImpacts: Record<Metric, number>;
  nextSceneId?: string; // If undefined, moves to next chapter or ends chapter
  setFlags?: string[];
  requiredFlags?: string[];
  soundEffect?: SoundEffectType;
}

export interface Scene {
  id: string;
  characterId: string;
  dialogue: string;
  options: Option[];
  isHighTension?: boolean;
  timeLimit?: number; // In seconds
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  scenes: Scene[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GameSettings {
  textSpeed: 'fast' | 'normal' | 'instant';
  timersEnabled: boolean;
}

export interface GameState {
  currentChapterIndex: number;
  currentSceneIndex: number;
  scores: Record<Metric, number>;
  flags: string[];
  achievements: string[];
  isComplete: boolean;
  settings: GameSettings;
  characterMoods: Record<string, Mood>;
  history: {
    chapterId: string;
    sceneId: string;
    optionId: string;
  }[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}
