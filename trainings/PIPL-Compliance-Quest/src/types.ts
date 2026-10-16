export type CharacterMood = 'neutral' | 'happy' | 'thinking' | 'shocked' | 'angry' | 'victorious' | 'suspicious';

export interface Character {
  id: string;
  name: string;
  role: string;
  avatarColor: string;
  badge: string;
  svgIcon: 'inspector' | 'hero' | 'ceo' | 'data_officer' | 'lawyer';
}

export interface DialogueOption {
  id: string;
  text: string;
  complianceImpact: number; // e.g. +10 or -20
  xpReward: number;
  responseDialogue: {
    speakerId: string;
    text: string;
    mood: CharacterMood;
    legalReference?: string;
  };
  explanation: string;
  soundEffect?: 'correct' | 'wrong' | 'warning' | 'fanfare';
}

export interface StoryPanelData {
  id: string;
  title: string;
  subtitle?: string;
  speakerId: string;
  mood: CharacterMood;
  speechBubble: string;
  narrationBox?: string;
  badgeTag?: {
    text: string;
    color: 'red' | 'green' | 'yellow' | 'blue' | 'purple';
  };
  legalTip?: {
    article: string;
    summary: string;
  };
  options?: DialogueOption[];
}

export interface StoryChapter {
  id: number;
  title: string;
  subtitle: string;
  themeColor: string;
  estimatedMinutes: number;
  summary: string;
  panels: StoryPanelData[];
  checkpointQuiz: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  articleRef: string;
  points: number;
}

export interface CaseScenario {
  id: string;
  title: string;
  industry: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  companyProfile: string;
  dilemma: string;
  context: {
    dataTypes: string[];
    userCount: string;
    crossBorder: boolean;
    processingPurpose: string;
  };
  options: {
    id: string;
    title: string;
    description: string;
    isCorrect: boolean;
    legalConsequences: string;
    penaltyRiskRmb?: string;
    articleViolation?: string;
    xpReward: number;
  }[];
}

export interface PiplArticle {
  number: number;
  chapterNumber: number;
  chapterTitle: string;
  title: string;
  keyText: string;
  plainEnglish: string;
  gdprComparison: string;
  requiresSeparateConsent: boolean;
  penalties: string;
  tags: string[];
}

export interface UserProgress {
  currentChapterId: number;
  completedChapters: number[];
  xp: number;
  complianceScore: number; // 0 to 100
  timeSpentSeconds: number;
  completedScenarios: string[];
  quizAnswers: Record<string, number>;
  examScore: number | null;
  examCompletedAt: string | null;
  unlockedAchievements: string[];
  bookmarks: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requiredXp?: number;
  requiredChapters?: number;
  unlocked: boolean;
}
