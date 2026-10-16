export type ImpactLevel = 'Low' | 'Moderate' | 'High' | 'LiS-SaaS';

export type CharacterId = 'alex' | 'vance' | 'cyber' | 'zhang' | 'sam' | 'vex';

export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  role: string;
  avatarSvg: string;
  badgeBg: string;
  textColor: string;
  bubbleColor: string;
}

export interface ChoiceOption {
  text: string;
  nextPanelIndex?: number;
  scoreBonus: number;
  feedback: string;
  soundEffect?: 'boom' | 'chime' | 'error' | 'click';
}

export interface ComicPanel {
  id: string;
  speakerId: CharacterId;
  speakerName?: string;
  speakerRole?: string;
  dialogue: string;
  captionText?: string;
  soundEffectText?: string;
  soundEffectType?: 'boom' | 'chime' | 'error' | 'click' | 'fanfare';
  bgGradient: string;
  learningHighlights: string[];
  nistRef?: string;
  choices?: ChoiceOption[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  detailedExplanation: string;
  nistControlRef: string;
  realWorldImpact: string;
}

export interface Episode {
  id: number;
  title: string;
  subtitle: string;
  issueNumber: string;
  coverImageSvg: string;
  estimatedMinutes: number;
  summary: string;
  panels: ComicPanel[];
  quiz: QuizQuestion[];
  labType?: 'boundary' | 'ssp_poam' | 'audit' | 'conmon';
}

export interface GlossaryTerm {
  id: string;
  term: string;
  abbreviation?: string;
  category: 'Governance' | 'Controls' | 'Authorization' | 'Technical' | 'Operations';
  definition: string;
  comicAnalogy: string;
  nistRef?: string;
}

export interface NistControl {
  id: string;
  familyCode: string;
  familyName: string;
  title: string;
  description: string;
  lowBaseline: boolean;
  moderateBaseline: boolean;
  highBaseline: boolean;
  fedrampKeyTakeaway: string;
}

export interface UserBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface UserProgress {
  userName: string;
  agencyName: string;
  currentEpisodeId: number;
  completedEpisodes: number[];
  quizScores: Record<number, number>; // episodeId -> score percentage
  badges: string[]; // badge IDs
  totalTimeSpentSeconds: number;
  soundMuted: boolean;
  securityScore: number; // 0 - 1000
  labCompleted: Record<string, boolean>;
  examCompleted: boolean;
  examScore?: number;
  dailyMissionCompletedDate?: string;
  dailyMissionStreak?: number;
  dailyMissionHistory?: Record<string, number>;
  userDecisions?: Record<string, string>; // decisionId -> chosenOptionId
}
