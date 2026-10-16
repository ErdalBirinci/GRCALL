export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface StoryPanelData {
  id: string;
  speaker: string;
  avatarBg: string;
  avatarIcon: string;
  text: string;
  soundEffect?: string;
  bgTint?: string;
}

export interface ScenarioChoice {
  id: string;
  text: string;
  isCompliant: boolean;
  complianceScoreImpact: number;
  riskAwarenessImpact: number;
  feedback: string;
  clauseReference: string;
}

export interface ScenarioData {
  id: string;
  title: string;
  subtitle: string;
  situation: string;
  characterName: string;
  characterRole: string;
  choices: ScenarioChoice[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  clause: string;
}

export interface ChapterData {
  id: ChapterId;
  title: string;
  subtitle: string;
  isoClause: string;
  estimatedMinutes: number;
  summary: string;
  panels: StoryPanelData[];
  scenarios: ScenarioData[];
  quiz: QuizQuestion[];
  badgeReward: {
    id: string;
    name: string;
    icon: string;
    description: string;
  };
}

export interface UserProgress {
  currentChapterId: ChapterId;
  completedChapters: ChapterId[];
  chapterScores: Record<ChapterId, number>;
  earnedBadges: string[];
  totalComplianceScore: number;
  totalRiskAwareness: number;
  timeSpentSeconds: number;
  userName: string;
  isCompleted: boolean;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  isoReference: string;
}
