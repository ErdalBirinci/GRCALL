export interface StoryPanel {
  id: string;
  speaker: string;
  speakerRole?: string;
  avatarIcon: string;
  dialogue: string;
  caption?: string;
  soundEffect?: string;
  visualType?: 'hero' | 'warning' | 'dialogue' | 'action' | 'legal';
  legalNote?: string;
}

export interface DecisionChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  xpReward: number;
}

export interface ChapterDecisionPoint {
  question: string;
  scenario: string;
  choices: DecisionChoice[];
}

export interface TrainingChapter {
  id: string;
  issueNumber: number;
  title: string;
  subtitle: string;
  coverImageTheme: string;
  themeColor: string;
  estimatedMinutes: number;
  summary: string;
  learningObjectives: string[];
  panels: StoryPanel[];
  decisionPoint: ChapterDecisionPoint;
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  statuteRef: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
}

export interface InteractiveScenario {
  id: string;
  title: string;
  difficulty: string;
  companyName: string;
  situation: string;
  stages: {
    id: number;
    prompt: string;
    options: {
      text: string;
      outcomeText: string;
      complianceScoreDelta: number;
      isBest: boolean;
      legalTip: string;
    }[];
  }[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'chapter' | 'quiz' | 'scenario' | 'master';
  unlocked: boolean;
}

export interface UserProgress {
  completedChapters: string[];
  chapterScores: Record<string, number>;
  completedQuizzes: Record<string, boolean>;
  completedScenarios: string[];
  unlockedBadges: string[];
  totalXP: number;
  lastActiveDate: string;
  streakDays: number;
  lastStreakClaimDate: string;
}

export interface GlossaryTerm {
  term: string;
  category: 'IT Act' | 'DPDP Act' | 'General Cyber Law';
  definition: string;
  statute: string;
}
