export type Role = 'CPO' | 'SDAIA_INSPECTOR' | 'DEVELOPER' | 'MARKETING_DIR' | 'CEO' | 'CUSTOMER' | 'SECURITY_ENG' | 'SYSTEM';

export interface Character {
  id: Role;
  name: string;
  title: string;
  avatar: string;
  color: string;
  bgColor: string;
  accentBorder: string;
  quote: string;
}

export interface DialogueLine {
  id: string;
  characterId: Role;
  text: string;
  soundEffect?: string; // e.g. "BOOM!", "OBJECTION!", "ALERT!", "COMPLIANT!"
  mood?: 'neutral' | 'shocked' | 'happy' | 'angry' | 'thinking' | 'authoritative';
}

export interface ChoiceImpact {
  scoreChange: number;
  fineRiskChangeSAR: number; // e.g. +500,000 or -200,000
  trustChange: number;
  badgeUnlock?: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  description: string;
  isCompliant: boolean;
  impact: ChoiceImpact;
  feedbackTitle: string;
  feedbackText: string;
  pdplArticleReference: string;
  nextPanelId?: string;
}

export interface StoryPanelData {
  id: string;
  panelTitle: string;
  panelSubtitle?: string;
  bgPattern?: 'halftone-bg' | 'halftone-green' | 'bg-amber-50' | 'bg-rose-50' | 'bg-sky-50' | 'bg-emerald-50';
  dialogues: DialogueLine[];
  choices?: ChoiceOption[];
  learningTakeaway?: {
    title: string;
    description: string;
    articleRef: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  scenarioContext?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  pdplArticle: string;
}

export type MiniGameType = 'classifier' | 'dsr_desk' | 'breach_crisis' | 'transfer_checker';

export interface ModuleData {
  id: number;
  title: string;
  shortCode: string;
  description: string;
  estimatedMinutes: number;
  badgeTitle: string;
  badgeIcon: string;
  panels: StoryPanelData[];
  hasMiniGame?: boolean;
  miniGameType?: MiniGameType;
  quizQuestions: QuizQuestion[];
}

export interface LawArticle {
  number: number;
  title: string;
  category: 'General Principles' | 'Data Rights' | 'Controller Duties' | 'Cross-Border' | 'Security & Breach' | 'Penalties & Enforcement';
  summary: string;
  fullTextSummary: string;
  practicalKeyTakeaway: string;
}

export interface UserProgress {
  currentModuleId: number;
  completedModules: number[];
  complianceScore: number; // 0 - 100
  fineRiskSAR: number; // 0 - 5,000,000 SAR
  publicTrustScore: number; // 0 - 100
  unlockedBadges: string[];
  totalTimeSpentSeconds: number;
  quizScores: Record<number, number>; // moduleId -> score %
  userName?: string;
  userOrganization?: string;
  certifiedDate?: string;
  finalExamScore?: number;
  finalExamPassed?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Story' | 'Skill' | 'Mastery';
}
