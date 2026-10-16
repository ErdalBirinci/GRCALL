export interface Metrics {
  performance: number;     // Value Creation & Objectives
  riskResilience: number;  // Risk Readiness
  integrity: number;       // Compliance & Trust
  cultureAgility: number;  // Transformation & Motivation
}

export type OptionImpact = { 
  performance: number; 
  riskResilience: number; 
  integrity: number; 
  cultureAgility: number; 
};

export interface BaseOption {
  id: string;
  title: string;
  description?: string;
  impacts: OptionImpact;
  feedback: string;
  annexRef?: string;
}

export interface DocumentOption extends BaseOption {
  type: 'approve' | 'revise' | 'stricter';
}

export interface DocumentDraft {
  title: string;
  content: string;
  flawHint: string;
  codeSnippet?: {
    code: string;
    language: string;
    highlightLines?: number[];
  };
  options: DocumentOption[];
}

export interface CommitteeMeeting {
  topic: string;
  dialogues: { id: number; name: string; role: string; text: string; avatarColor: string }[];
  options: BaseOption[];
}

export interface EvidenceCollection {
  question: string;
  options: (BaseOption & { isCorrect: boolean })[];
}

export interface RiskEvent {
  id: string;
  title: string;
  description: string;
  options: BaseOption[];
}

export interface Phase {
  id: number;
  name: string;
  title: string;
  description: string;
  clauseContext: string;
  documentDraft: DocumentDraft;
  committeeMeeting: CommitteeMeeting;
  evidenceCollection: EvidenceCollection;
}

export interface AuditQuestion {
  id: string;
  annexRef: string;
  question: string;
  auditorDialogue: string;
  options: BaseOption[];
}

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  rewardPoints: number;
  completed: boolean;
}

export interface LeaderboardEntry {
  playerName: string;
  companyName: string;
  points: number;
  difficulty: 'Beginner' | 'Professional' | 'Expert';
  date: string;
}

export interface GameState {
  isSetupComplete: boolean;
  framework: 'ISO27001' | 'NIS2' | 'EU_AI_ACT' | 'GDPR' | 'OCEG_GRCP';
  companyName: string;
  playerName: string;
  currentPhaseIndex: number;
  currentPhaseStep: 'document' | 'committee' | 'evidence';
  metrics: Metrics;
  history: { phaseName: string; decision: string; feedback: string; complianceImpact?: number; severity?: 'Major' | 'Minor' | 'None'; currentMetrics?: Metrics }[];
  isGameOver: boolean;
  activeRiskEvent: RiskEvent | null;
  triggeredEvents: string[];
  unlockedAchievements: string[];
  justUnlockedAchievements: Achievement[];
  isAuditPart: boolean;
  auditQuestionsAnswered: number;
  currentAuditQuestion: AuditQuestion | null;
  hasSeenTour?: boolean;
  difficulty: 'Beginner' | 'Professional' | 'Expert';
  points: number;
  level: number;
  auditReadiness: number;
  companyMaturity: number;
  dailyTasks: DailyTask[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

