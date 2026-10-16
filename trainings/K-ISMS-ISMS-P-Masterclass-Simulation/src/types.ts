export interface Character {
  name: string;
  role: string;
  avatar: string; // Emoji or SVG style identifier
  color: string;
}

export interface Dialogue {
  speaker: string;
  text: string;
  emotion: 'normal' | 'happy' | 'shocked' | 'thinking' | 'angry' | 'success';
  soundEffect?: string;
}

export interface ScenarioChoice {
  id: string;
  text: string;
  complianceImpact: number; // e.g. +15 or -20
  budgetImpact: number; // e.g. -10000 or 0
  feedback: string;
  isCorrect: boolean;
  clauseReference: string;
}

export interface ChapterScenario {
  id: string;
  title: string;
  situation: string;
  dialogues: Dialogue[];
  choices: ScenarioChoice[];
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  learningObjectives: string[];
  scenarios: ChapterScenario[];
  summaryPoints: string[];
}

export interface QuizQuestion {
  id: string;
  chapterId: number;
  question: string;
  codeReference: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface UserProgress {
  currentChapterId: number;
  completedChapters: number[];
  score: number;
  budget: number;
  compliancePercentage: number;
  completedScenarios: string[];
  quizAnswers: Record<string, string>;
  completedLabs: string[];
  examCompleted: boolean;
  examScore: number;
  unlockedBadges: string[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: string;
}
