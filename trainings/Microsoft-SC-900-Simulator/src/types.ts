export type AppView = 'dashboard' | 'chapters' | 'labs' | 'exam' | 'flashcards' | 'glossary' | 'achievements';

export type CharacterId = 'apex' | 'nova' | 'byte' | 'cipher' | 'vector' | 'system';

export interface ComicPanelData {
  id: string;
  character: CharacterId;
  speakerName: string;
  avatarIcon: string; // Lucide icon or image style
  dialogue: string;
  sfxTag?: string; // e.g. "THREAT DETECTED!", "ACCESS GRANTED!"
  sfxColor?: 'red' | 'green' | 'amber' | 'blue' | 'purple';
  visualPromptDescription?: string; // Comic scene description
  examTip?: string; // SC-900 Exam nugget
}

export interface ChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
  xpReward: number;
}

export interface InteractiveDecisionNode {
  id: string;
  title: string;
  scenarioText: string;
  options: ChoiceOption[];
}

export interface MiniQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sc900Domain: 'concepts' | 'entra' | 'defender' | 'purview';
}

export interface Chapter {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  sc900Domain: 'concepts' | 'entra' | 'defender' | 'purview';
  domainPercentage: string;
  estimatedMinutes: number;
  summary: string;
  panels: ComicPanelData[];
  decisionNode?: InteractiveDecisionNode;
  quizQuestions: MiniQuizQuestion[];
  keyTakeaways: string[];
}

export interface Flashcard {
  id: string;
  term: string;
  acronym?: string;
  domain: 'concepts' | 'entra' | 'defender' | 'purview';
  definition: string;
  sc900KeyDetail: string;
  exampleScenario: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  category: 'Concepts' | 'Identity (Entra)' | 'Security (Defender/Sentinel)' | 'Compliance (Purview/Governance)';
  definition: string;
  keyExamDifference?: string; // e.g. Authentication vs Authorization
}

export interface PracticeQuestion {
  id: number;
  question: string;
  type: 'single' | 'multiple' | 'hotspot' | 'dragdrop';
  options: string[];
  correctAnswer: number | number[]; // index or array of indices
  explanation: string;
  sc900Domain: 'concepts' | 'entra' | 'defender' | 'purview';
  difficulty: 'Fundamentals' | 'Intermediate' | 'Exam-Ready';
}

export interface UserProgress {
  completedChapterIds: number[];
  labScores: Record<string, number>; // labId -> score %
  quizScores: Record<number, number>; // chapterId -> percentage
  examHighScore: number | null;
  totalXp: number;
  timeSpentSeconds: number; // study timer
  unlockedAchievements: string[];
  bookmarkedFlashcards: string[];
  dailyStreak: number;
  lastActiveDate: string | null;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  xpReward: number;
  isUnlocked: boolean;
}
