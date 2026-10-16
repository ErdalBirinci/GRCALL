export interface Character {
  name: string;
  role: string;
  avatar: string; // Emoji or identifier
  color: string; // Tailwind background/border color
}

export interface Dialogue {
  id: string;
  speaker: Character;
  text: string;
  expression?: 'normal' | 'happy' | 'serious' | 'shocked' | 'thinking';
}

export interface DecisionChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  xpGain: number;
}

export interface ScenarioStep {
  id: string;
  title: string;
  dialogues: Dialogue[];
  question?: string;
  choices?: DecisionChoice[];
  interactiveType?: 'risk-matrix' | 'competence-matrix' | 'car-resolver' | 'kpi-dashboard' | 'audit-check';
  interactiveData?: any;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  clauseRef: string;
  description: string;
  iconName: string;
  steps: ScenarioStep[];
  quiz: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  clause: string;
}

export interface CodexEntry {
  id: string;
  term: string;
  clause: string;
  definition: string;
  practicalExample: string;
  examTip: string;
}

export interface UserProgress {
  completedChapters: number[];
  chapterScores: Record<number, number>; // chapterId -> percentage
  unlockedBadges: string[];
  totalXp: number;
  timeSpentSeconds: number;
  quizAnswers: Record<string, number>; // questionId -> selectedOptionIndex
  favoriteCodexIds?: string[];
}
