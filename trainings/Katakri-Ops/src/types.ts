export interface Dialogue {
  speaker: string;
  role?: string;
  text: string;
  emotion?: 'neutral' | 'happy' | 'angry' | 'thinking' | 'alert';
}

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  approach?: 'aggressive' | 'diplomatic';
}

export interface Briefing {
  title: string;
  text: string;
  narration?: string;
}

export interface Scenario {
  id: string;
  chapter: string;
  title: string;
  briefing: Briefing;
  dialogue: Dialogue[];
  question: string;
  options: Option[];
  hint?: string;
  insight: string;
}

export interface GameState {
  currentScenarioIndex: number;
  score: number;
  isComplete: boolean;
  answeredCorrectly: boolean | null;
  selectedOption: string | null;
}
