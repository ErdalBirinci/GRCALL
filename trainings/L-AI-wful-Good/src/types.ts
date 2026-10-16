export type DifficultyMode = 'easy' | 'moderate' | 'hard';

export interface User {
  firstName: string;
  lastName: string;
  role: string;
  isTimedMode?: boolean;
  dailyBonusXP?: number;
  difficulty: DifficultyMode;
}

export interface Impact {
  budget: number;
  motivation?: number;
  compliance: number;
  reputation?: number;
}

export interface DocumentOption {
  id: string;
  type?: string;
  title: string;
  description: string;
  impacts: Impact;
  feedback: string;
  annexRef?: string;
}

export interface Dialogue {
  id: number;
  name: string;
  role: string;
  text: string;
  avatarColor: string;
}

export interface CommitteeOption {
  id: string;
  title: string;
  description: string;
  impacts: Impact;
  feedback: string;
}

export interface EvidenceOption {
  id: string;
  title: string;
  impacts: Impact;
  feedback: string;
  isCorrect: boolean;
}

export interface Scenario {
  id: number | string;
  name: string;
  title: string;
  description: string;
  clauseContext?: string;
  
  documentDraft: {
    title: string;
    content: string;
    flawHint: string;
    options: DocumentOption[];
  };
  
  committeeMeeting: {
    topic: string;
    dialogues: Dialogue[];
    options: CommitteeOption[];
  };
  
  evidenceCollection: {
    question: string;
    options: EvidenceOption[];
  };
}

export interface HistoryRecord {
  scenarioTitle: string;
  selectedChoice: string;
  isCorrect?: boolean;
  effect: Impact;
  timeBonus?: number;
  phaseId: number | string;
  stage: 'document' | 'committee' | 'evidence' | 'quiz';
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  role: string;
  score: number;
  date: string;
  difficulty?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconType: 'star' | 'shield' | 'zap' | 'award';
}

export interface UserAchievement extends Achievement {
  unlockedAt: string;
}

export interface QuizEvent {
  id: string;
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  explanation: string;
  rewardXP: number;
}

export interface Metrics {
  compliance: number;
  budget: number;
  reputation: number;
  score: number;
}

export type GamePhase = 'intro' | 'playing' | 'ended';

export type StageType = 'document' | 'committee' | 'evidence' | 'quiz' | 'feedback';
