export interface StoryDialogue {
  speaker: string;
  avatar: string;
  role: string;
  expression: 'neutral' | 'happy' | 'thinking' | 'surprised' | 'serious' | 'warning';
  text: string;
  soundEffect?: string;
}

export interface StoryScene {
  id: string;
  title: string;
  subtitle: string;
  dialogues: StoryDialogue[];
  interactivePrompt?: {
    question: string;
    options: {
      id: string;
      text: string;
      isCorrect: boolean;
      feedback: string;
      xpReward: number;
    }[];
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeReference?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  clauseRange: string;
  summary: string;
  estimatedMinutes: number;
  scenes: StoryScene[];
  quiz: QuizQuestion[];
  caseStudy?: {
    title: string;
    description: string;
    scenario: string;
    tasks: {
      id: string;
      prompt: string;
      options: { text: string; correct: boolean; hint: string }[];
    }[];
  };
}

export interface UserProgress {
  completedChapters: number[];
  quizScores: Record<number, number>;
  caseStudyCompleted: Record<number, boolean>;
  xp: number;
  badges: string[];
  examScore?: number;
  examPassed?: boolean;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  clause: string;
}
