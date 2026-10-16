export type ChapterId = 
  | 'intro'
  | 'principles'
  | 'consent_collection'
  | 'breach_crisis'
  | 'cross_border'
  | 'access_requests'
  | 'final_boss'
  | 'toolkit';

export interface Character {
  id: string;
  name: string;
  role: string;
  avatarBg: string;
  avatarEmoji: string;
  accentColor: string;
  quote: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  narration?: string;
  pipedaVerdict: 'correct' | 'partial' | 'violation';
  points: number;
  explanation: string;
  pipedaPrinciple: string;
  sectionRef?: string;
  opcTip: string;
  consequenceText: string;
}

export interface ComicPanelData {
  id: string;
  panelTitle?: string;
  characterId: string;
  speakerName?: string;
  emotion?: 'neutral' | 'shocked' | 'excited' | 'thinking' | 'angry' | 'smug' | 'worried';
  sfx?: string; // e.g., "GASP!", "BAM!", "ALERT!", "EUREKA!"
  dialogue: string;
  contextNote?: string;
  visualCue?: string;
  options?: ChoiceOption[];
}

export interface ScenarioChapter {
  id: ChapterId;
  episodeNumber: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  description: string;
  badgeToUnlock: string;
  panels: ComicPanelData[];
}

export interface PipedaPrincipleInfo {
  number: number;
  id: string;
  name: string;
  summary: string;
  fullDetails: string;
  keyRequirements: string[];
  commonMistakes: string[];
  opcExample: string;
  badgeIcon: string;
}

export interface ExamQuestion {
  id: number;
  scenario: string;
  question: string;
  options: {
    key: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  principle: string;
  sectionRef: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgress {
  completedChapters: ChapterId[];
  currentChapter: ChapterId;
  score: number;
  maxScore: number;
  timeSpentSeconds: number;
  unlockedBadges: string[];
  chapterChoices: Record<string, string>; // panelId -> choiceId
  examScore?: {
    correct: number;
    total: number;
    percentage: number;
    passed: boolean;
    date: string;
  };
  userName: string;
}

export interface RroshAssessmentState {
  dataSensitivity: 'low' | 'medium' | 'high' | 'extreme';
  misuseProbability: 'unlikely' | 'possible' | 'likely' | 'certain';
  affectedCount: number;
  dataTypes: string[];
  hasEncryption: boolean;
  isMaliciousBreach: boolean;
  result?: {
    isRrosh: boolean;
    riskScore: number;
    recommendedActions: string[];
    opcReportingRequired: boolean;
    individualNotificationRequired: boolean;
  };
}
