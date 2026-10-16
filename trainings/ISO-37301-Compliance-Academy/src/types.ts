export type AppView = 'dashboard' | 'chapter' | 'exam' | 'clauses' | 'cases' | 'tools' | 'certificate';

export interface StoryDialogue {
  id: string;
  speaker: string;
  avatarBg: string;
  avatarIcon: string;
  text: string;
  mood?: 'normal' | 'excited' | 'serious' | 'warning' | 'success';
}

export interface ScenarioChoice {
  id: string;
  text: string;
  feedback: string;
  isCorrect: boolean;
  xpBonus: number;
}

export interface InteractiveScenario {
  id: string;
  title: string;
  description: string;
  question: string;
  choices: ScenarioChoice[];
  isoClause: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isoClause: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  isoClauses: string;
  description: string;
  estimatedMinutes: number;
  dialogues: StoryDialogue[];
  scenarios: InteractiveScenario[];
  quiz: QuizQuestion[];
  badgeName: string;
  badgeIcon: string;
}

export interface ExamQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isoClause: string;
}

export interface UserProgress {
  completedChapters: number[];
  chapterScores: Record<number, number>;
  xp: number;
  badges: string[];
  examPassed: boolean;
  examScore: number;
  userName: string;
  completedAt?: string;
  notes?: Record<number, string>;
  bookmarks?: string[];
}

export interface ClauseInfo {
  clauseNumber: string;
  title: string;
  summary: string;
  keyRequirements: string[];
  practicalTip: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  industry: string;
  summary: string;
  isoFailurePoint: string;
  lessonLearned: string;
}
