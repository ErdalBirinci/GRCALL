export type CharacterType = 'hero' | 'dpo' | 'boss' | 'hacker' | 'narrator' | 'lawyer' | 'auditor';

export type EmployeeRole = 'marketing' | 'it';

export interface DialogChoice {
  text: string;
  isCorrect: boolean;
  feedback: string;
  scoreChange: number;
}

export interface DialogNode {
  id: string;
  character: CharacterType;
  speakerName: string;
  text: string;
  expression?: 'neutral' | 'happy' | 'shocked' | 'angry' | 'thinking' | 'urgent';
  bgColor?: string;
  choices?: DialogChoice[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface ArticleDeepDive {
  title: string;
  content: string;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  dialogs: DialogNode[];
  deepDive: ArticleDeepDive;
  quiz: QuizQuestion[];
  roles?: EmployeeRole[];
  recap?: string[];
}
