export type StandardType = 'ISO27017' | 'ISO27018' | 'BOTH';

export type CharacterId = 'maya' | 'lex' | 'byte' | 'sam' | 'dr_mal' | 'auditor';

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  avatarBg: string;
  avatarIcon: string;
  quote: string;
  accentColor: string;
}

export interface ChoiceOption {
  id: string;
  text: string;
  feedback: string;
  isCorrect: boolean;
  xpAward?: number;
  standardReference?: string;
  nextPanelId?: string;
  branchLabel?: string;
  branchOutcomeText?: string;
}

export type MinigameType = 
  | 'responsibility_matrix'
  | 'vm_hardening'
  | 'subprocessor_clause'
  | 'law_enforcement_request'
  | 'pii_leak_detective'
  | 'audit_case_file';

export interface MinigameConfig {
  type: MinigameType;
  title: string;
  instructions: string;
  items: Array<{
    id: string;
    label: string;
    description: string;
    category: string;
    explanation: string;
    correctAnswer: string;
    options?: string[];
  }>;
}

export interface ScenarioPanelData {
  id: string;
  speakerId: CharacterId;
  speakerName?: string;
  expression?: 'heroic' | 'alarmed' | 'thinking' | 'triumphant' | 'explaining' | 'villainous';
  soundEffect?: string;
  narrationText?: string;
  dialogueText: string;
  standardBadge?: {
    code: string;
    title: string;
    type: StandardType;
  };
  choices?: ChoiceOption[];
  minigame?: MinigameConfig;
  branchTag?: string;
  branchTitle?: string;
  proTip?: {
    title: string;
    content: string;
    auditorAnecdote?: string;
    keyTakeaway?: string;
    clauseRef?: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptRef?: string;
}

export interface Chapter {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  coverBadge: string;
  summary: string;
  panels: ScenarioPanelData[];
  quiz?: QuizQuestion[];
}

export interface IsoControl {
  code: string;
  title: string;
  standard: StandardType;
  clauseCategory: string;
  cspResponsibility: string;
  cscResponsibility: string;
  summary: string;
  detailedGuidance: string;
  realWorldScenario: string;
  keyTakeaway: string;
  tags: string[];
}

export interface ExamQuestion {
  id: number;
  standard: StandardType;
  controlCode: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  boldTip: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgress {
  userName: string;
  currentChapterId: number;
  completedChapterIds: number[];
  xp: number;
  soundEnabled: boolean;
  chapterScores: Record<number, number>;
  examScore?: number;
  examPassed?: boolean;
  examCompletedAt?: string;
  timeSpentSeconds: number;
  unlockedAchievements: string[];
  notes: Record<string, string>;
}
