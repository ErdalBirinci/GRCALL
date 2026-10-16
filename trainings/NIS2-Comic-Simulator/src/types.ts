export type SceneType = 'dialogue' | 'quiz' | 'info' | 'title' | 'decision' | 'dashboard';

export interface SceneImpact {
  budget?: number;
  reputation?: number;
  compliance?: number;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect?: boolean;
  feedback: string;
  nextSceneId: string;
  impact?: SceneImpact;
  phaseId?: string;
  isBoss?: boolean;
}

export interface Scene {
  id: string;
  type: SceneType;
  title?: string;
  content: string;
  speaker?: string;
  icon?: string;
  options?: QuizOption[];
  nextSceneId?: string;
  backgroundClass?: string;
}

export interface SimulationState {
  currentSceneId: string;
  score: number;
  history: string[];
  maxScore: number;
  budget: number;
  reputation: number;
  compliance: number;
  completedPhases: string[];
}
