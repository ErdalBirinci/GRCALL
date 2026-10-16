export type CharacterRole = 'narrator' | 'alex' | 'brenda' | 'arthur' | 'carl' | 'eco-bot';

export interface DialogueLine {
  id: string;
  speaker: CharacterRole;
  speakerName: string;
  avatar: string; // emoji or icon identifier
  expression: 'neutral' | 'happy' | 'surprised' | 'concerned' | 'determined' | 'genius';
  text: string;
  backgroundMood?: 'office' | 'factory' | 'audit-room' | 'warehouse' | 'nature' | 'lab';
}

export interface ScenarioChoice {
  id: string;
  text: string;
  feedback: string;
  isCorrect: boolean;
  points: number;
  explanation: string;
}

export interface StoryScene {
  id: string;
  title: string;
  subtitle: string;
  backgroundMood?: string;
  dialogues: DialogueLine[];
  interactiveChoice?: {
    question: string;
    choices: ScenarioChoice[];
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  clauseRef: string;
}

export interface Chapter {
  id: number;
  title: string;
  clauseRange: string;
  summary: string;
  estimatedMinutes: number;
  scenes: StoryScene[];
  quiz: QuizQuestion[];
  badgeName: string;
  badgeIcon: string;
}

export interface UserProgress {
  completedChapters: number[];
  chapterScores: Record<number, number>; // chapterId -> percentage
  earnedBadges: string[];
  totalPoints: number;
  timeSpentSeconds: number;
  currentChapterId: number;
  currentSceneIndex: number;
  quizAnswers: Record<number, Record<number, number>>; // chapterId -> questionIndex -> chosenOption
  scenarioDecisions: Record<number, Record<string, string>>; // chapterId -> sceneId -> choiceId
  notes: Record<number, string>; // chapterId -> user notes
  minigamesCompleted?: {
    aspect?: boolean;
    audit?: boolean;
    emergency?: boolean;
  };
}

export interface AspectItem {
  id: string;
  activity: string;
  aspect: string;
  impact: string;
  severity: number; // 1-5
  probability: number; // 1-5
  isSignificantCorrect: boolean;
}

export interface AuditItem {
  id: string;
  department: string;
  finding: string;
  description: string;
  isNonConformance: boolean;
  relatedClause: string;
  correctiveActionHint: string;
}
