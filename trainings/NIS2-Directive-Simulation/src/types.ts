export type ScreenState = 'COVER' | 'MAP' | 'STORY' | 'QUIZ' | 'CERTIFICATE';

export interface Chapter {
  id: string;
  title: string;
  description: string;
  storyNodes: StoryNode[];
  quiz: QuizQuestion[];
  isLocked: boolean;
  completed: boolean;
}

export interface StoryNode {
  id: string;
  character: string;
  dialogue: string;
  imageOrIcon: string;
  bgColor: string;
  panelStyle?: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface UserState {
  currentChapterId: string | null;
  completedChapters: string[];
  score: number;
}
