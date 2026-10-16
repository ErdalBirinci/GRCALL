export enum ChapterId {
  CHAPTER_1 = 'chapter_1',
  CHAPTER_2 = 'chapter_2',
  CHAPTER_3 = 'chapter_3',
  CHAPTER_4 = 'chapter_4',
  CHAPTER_5 = 'chapter_5',
  CHAPTER_6 = 'chapter_6',
}

export enum CharacterId {
  CAPTAIN_CONTINUITY = 'captain_continuity',
  ALEX_MERCER = 'alex_mercer',
  DISASTER_DAN = 'disaster_dan',
  CEO_VICTOR = 'ceo_victor',
  AUDITOR_ALICE = 'auditor_alice',
}

export enum ISOClause {
  CLAUSE_4 = 'Clause 4: Context of the Organization',
  CLAUSE_5 = 'Clause 5: Leadership',
  CLAUSE_6 = 'Clause 6: Planning',
  CLAUSE_7 = 'Clause 7: Support',
  CLAUSE_8 = 'Clause 8: Operation',
  CLAUSE_9 = 'Clause 9: Performance Evaluation',
  CLAUSE_10 = 'Clause 10: Improvement',
}

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  avatarColor: string;
  avatarBg: string;
  badge: string;
  bio: string;
  svgPreset: string;
}

export interface SimChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
  points: number;
  clauseRef?: string;
  characterReaction?: {
    characterId: CharacterId;
    dialogue: string;
    soundEffect?: string;
  };
}

export interface SimPanelData {
  id: string;
  panelNumber: number;
  title?: string;
  soundEffect?: string; // e.g. "BOOM!", "PANIC!", "SYSTEM OFFLINE!", "KA-CHING!"
  characterId: CharacterId;
  dialogue: string;
  thoughtBubble?: boolean;
  contextText?: string;
  clauseTag?: string; // e.g., "Clause 4.1"
  choices?: SimChoice[];
  interactiveMiniTask?: {
    type: 'bia_match' | 'policy_builder' | 'scope_definition' | 'nc_spotter';
    prompt: string;
    items: { id: string; label: string; category: string }[];
    solutionMap: Record<string, string>;
  };
}

export interface Chapter {
  id: ChapterId;
  number: number;
  title: string;
  subtitle: string;
  clauseCovered: string;
  estimatedMinutes: number;
  unlocked: boolean;
  completed: boolean;
  badgeReward: string;
  badgeIcon: string;
  description: string;
  panels: SimPanelData[];
}

export interface BiaProcessItem {
  id: string;
  name: string;
  department: string;
  mtpdHours: number; // Maximum Tolerable Period of Disruption
  rtoHours: number;  // Recovery Time Objective
  rpoHours: number;  // Recovery Point Objective
  mbcoLevel: string; // Minimum Business Continuity Objective
  financialLossPerHour: number;
  criticality: 'Critical' | 'High' | 'Medium' | 'Low';
  strategy: string;
}

export interface RiskItem {
  id: string;
  threatName: string;
  vulnerability: string;
  impactScore: number; // 1-5
  likelihoodScore: number; // 1-5
  riskLevel: 'Extreme' | 'High' | 'Medium' | 'Low';
  mitigationControl: string;
  isoClauseRef: string;
}

export interface ExamQuestion {
  id: number;
  question: string;
  clauseRef: string;
  scenarioText?: string;
  options: {
    key: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgress {
  userName: string;
  currentChapterId: ChapterId;
  chapterScores: Record<ChapterId, number>;
  chapterCompleted: Record<ChapterId, boolean>;
  examScore: number;
  examPassed: boolean;
  examCompletedAt?: string;
  badges: Badge[];
  totalPoints: number;
  soundEnabled: boolean;
  bookmarks: string[];
}
