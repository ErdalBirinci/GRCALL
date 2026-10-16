export type CharacterId = 'lexi' | 'bytes' | 'shadowbyte' | 'buzz' | 'thorne';

export type CharacterEmotion = 'normal' | 'happy' | 'shocked' | 'thinking' | 'angry' | 'confident' | 'surprised';

export interface DialogueLine {
  id: string;
  character: CharacterId;
  emotion?: CharacterEmotion;
  text: string;
  soundEffect?: 'pop' | 'swoosh' | 'alert' | 'success' | 'chime';
  caption?: string; // e.g., "NOVA CORP HQ - 09:00 AM"
}

export interface ScenarioChoice {
  id: string;
  text: string;
  clauseReference: string; // e.g., "ISO 29151 Clause 6.2"
  isCorrect: boolean;
  scoreImpact: number;
  explanation: string;
  reactionDialogue?: DialogueLine[];
}

export interface ScenarioStep {
  id: string;
  title: string;
  comicPanels: {
    dialogues: DialogueLine[];
    imageStyle?: string;
  }[];
  question?: string;
  choices?: ScenarioChoice[];
  minigameType?: 'pii_classifier' | 'dark_pattern' | 'data_purge' | 'access_matrix' | 'incident_simulator' | 'pia_workbench' | 'audit_inspector';
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  description: string;
  badgeId: string;
  steps: ScenarioStep[];
}

export interface ExamQuestion {
  id: number;
  clause: string;
  category: string;
  scenario: string;
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface IsoClause {
  id: string;
  number: string;
  title: string;
  summary: string;
  controlObjective: string;
  implementationGuideline: string;
  examples: string[];
  relatedIso27002: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  chapterId?: number;
}

export interface UserState {
  userName: string;
  currentChapter: number;
  currentStepIndex: number;
  completedChapters: number[];
  score: number;
  totalTimeSpentSeconds: number;
  badges: string[];
  minigameScores: Record<string, number>;
  examAnswers: Record<number, string>;
  examSubmitted: boolean;
  examScore: number;
  examPassed: boolean;
  soundEnabled: boolean;
  halftoneEnabled: boolean;
  startedAt: string;
}
