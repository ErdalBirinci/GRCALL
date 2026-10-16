export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ComicPanelData {
  id: number;
  text: string;
  character: 'hero' | 'villain' | 'narrator' | 'boss';
  action?: string;
}

export interface Chapter {
  id: number;
  requirementNumber: number;
  title: string;
  shortDesc: string;
  story: ComicPanelData[];
  learningContent: string[];
  quiz: QuizQuestion[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GameState {
  currentChapterId: number | null;
  completedChapters: number[];
  score: number;
  view: 'dashboard' | 'story' | 'learning' | 'quiz' | 'completion';
  quizIndex: number;
  quizScore: number;
  achievements: string[];
  combo: number;
  maxCombo: number;
}

