export type Character = 'CEO (John)' | 'You (Finance Ops)' | 'Alex (IT Security)' | 'Narrator' | 'System' | 'CFO' | 'Helpdesk' | 'Bank Fraud Dept' | 'CISO' | 'Attacker';

export interface Score {
  security: number;
  compliance: number;
}

export interface Choice {
  id: string;
  text: string;
  nextSceneId: string;
  scoreChange: Score;
  feedback: string;
}

export interface Scene {
  id: string;
  character: Character;
  dialogue: string;
  choices: Choice[];
  isEndNode?: boolean;
  endType?: 'success' | 'failure';
  isUrgent?: boolean;
  sfx?: string;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  startSceneId: string;
  scenes: Record<string, Scene>;
}

export interface GameData {
  chapters: Chapter[];
}

export interface GameState {
  status: 'intro' | 'splash' | 'playing' | 'feedback' | 'chapter_summary' | 'game_over' | 'victory';
  chapterIndex: number;
  sceneId: string;
  score: Score;
  lastChoice: Choice | null;
  history: { character: string, text: string }[];
}
