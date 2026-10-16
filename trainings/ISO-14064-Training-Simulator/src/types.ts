export interface Character {
  name: string;
  role: string;
  avatar: string; // Emoji or image descriptor
  color: string;
}

export interface ScenarioDialogue {
  id: string;
  speaker: string;
  avatar: string;
  text: string;
  soundEffect?: string;
  emotion?: 'neutral' | 'excited' | 'thinking' | 'warning' | 'success';
  explanation?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterScenario {
  id: string;
  title: string;
  subtitle: string;
  heroImageKeyword: string;
  dialogues: ScenarioDialogue[];
  interactivePrompt?: {
    question: string;
    options: {
      text: string;
      isCorrect: boolean;
      feedback: string;
    }[];
  };
  quiz?: QuizQuestion[];
}

export interface Chapter {
  id: number;
  title: string;
  code: string; // e.g. "ISO 14064-1 Module 1"
  description: string;
  estimatedMinutes: number;
  iconName: string;
  scenarios: ChapterScenario[];
}

export interface UserProgress {
  completedChapters: number[];
  currentChapterId: number;
  currentScenarioIndex: number;
  quizScores: Record<string, number>;
  inventoryGamePassed: boolean;
  auditGamePassed: boolean;
  examPassed: boolean;
  examScore: number;
  totalXp: number;
  badges: string[];
}

export interface InventoryItem {
  id: string;
  sourceName: string;
  description: string;
  category: 'Scope 1' | 'Scope 2' | 'Scope 3' | 'Excluded';
  correctCategory: 'Scope 1' | 'Scope 2' | 'Scope 3' | 'Excluded';
  tCo2e: number;
  explanation: string;
}

export interface AuditCase {
  id: string;
  section: string;
  documentSnippet: string;
  issueDescription: string;
  isNonConformity: boolean;
  isoClause: string;
  explanation: string;
}
