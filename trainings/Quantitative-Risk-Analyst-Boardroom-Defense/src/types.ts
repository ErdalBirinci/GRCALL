export interface AuditLogEntry {
  id: string;
  module: number;
  question: string;
  chosenAnswer: string;
  correct: boolean;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'advisor';
  text: string;
  timestamp: string;
}

export type IndustryType = 'fintech' | 'energy' | 'healthcare' | 'saas';

export interface GameState {
  currentModule: number; // 1 to 5
  credibility: number; // 0 to 100 (starts at 50)
  riskAccuracy: number; // 0 to 100 (starts at 50)
  budgetRemaining: number; // €100,000 starting budget
  spentBudget: number;
  completedModules: number[];
  inventory: {
    mitigationsPurchased: string[];
    insuranceSelected: boolean;
  };
  moduleScores: {
    [key: number]: {
      score: number;
      feedback: string;
      passed: boolean;
    };
  };
  soundEnabled: boolean;
  theme: 'comic' | 'dark';
  auditLog: AuditLogEntry[];
  hintsRemaining: number;
  gameStarted: boolean;
  gameCompleted: boolean;
  industry: IndustryType;
  boardTrust: {
    ceo: number;
    cfo: number;
    ciso: number;
    legal: number;
  };
  badges: string[];
  activeCrisis: {
    id: string;
    title: string;
    description: string;
    impact: string;
    solution: string;
  } | null;
  aiChat: ChatMessage[];
}

export type BoardMemberId = 'ceo' | 'cfo' | 'ciso' | 'legal';

export interface DialogueNode {
  id: string;
  speaker: BoardMemberId;
  speakerName: string;
  speakerTitle: string;
  avatar: string;
  dialogue: string;
  mood: 'skeptical' | 'aggressive' | 'curious' | 'impressed' | 'neutral';
  choices: {
    id: string;
    text: string;
    rationale: string;
    credibilityChange: number;
    accuracyChange: number;
    nextDialogueId: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface FairInputs {
  assetValue: number; // €
  tevMin: number; // Threat Event Frequency min
  tevLikely: number; // Threat Event Frequency most likely
  tevMax: number; // Threat Event Frequency max
  vulnMin: number; // Vulnerability % min
  vulnLikely: number; // Vulnerability % most likely
  vulnMax: number; // Vulnerability % max
  lossMin: number; // Loss Magnitude min (€)
  lossLikely: number; // Loss Magnitude most likely (€)
  lossMax: number; // Loss Magnitude max (€)
}

export interface MitigationOption {
  id: string;
  name: string;
  cost: number;
  riskReductionPct: number;
  description: string;
  category: 'technical' | 'architectural' | 'process' | 'insurance';
}
