export type ClauseNumber = '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'General';

export type FindingType = 'Major NC' | 'Minor NC' | 'OFI' | 'Conformity';

export interface Character {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatarColor: string;
  expressionStyle: 'hero' | 'thoughtful' | 'concerned' | 'strict' | 'happy' | 'determined';
}

export interface Dialogue {
  characterId: string;
  text: string;
  emotion?: string;
  soundEffect?: string; // e.g. "POW!", "ZAP!", "CHECK!"
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  clauseRef?: string;
  question: string;
  scenarioContext?: string;
  options: QuizOption[];
  difficulty?: 'basic' | 'intermediate' | 'expert';
}

export interface ComicPanelData {
  id: string;
  title?: string;
  bgStyle?: 'yellow' | 'cyan' | 'rose' | 'slate' | 'emerald';
  dialogues: Dialogue[];
  keyTakeaway?: string;
  clauseHighlight?: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  clause: ClauseNumber;
  estimatedMinutes: number;
  comicPanels: ComicPanelData[];
  theorySections: {
    heading: string;
    content: string;
    bulletPoints?: string[];
    isoClauseReference?: string;
    comicTip?: string;
  }[];
  interactiveExercise?: {
    type: 'clause_matching' | 'scenario_decision' | 'risk_matrix' | 'policy_builder';
    title: string;
    instruction: string;
    data: any;
  };
  quiz: QuizQuestion[];
}

export interface AuditScenario {
  id: string;
  department: string;
  auditeeName: string;
  auditeeRole: string;
  auditeeAvatar: string;
  clauseRef: string;
  scenarioDescription: string;
  documentSnippet?: {
    title: string;
    code: string;
    content: string;
  };
  interviewDialogue: Dialogue[];
  correctFinding: FindingType;
  clauseApplicable: string; // e.g., "7.1.5", "8.5.2", "9.2"
  findingOptions: {
    type: FindingType;
    rationale: string;
    isCorrect: boolean;
  }[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgress {
  currentChapterId: number;
  completedChapters: number[];
  unlockedBadges: string[];
  totalTimeSpentSeconds: number;
  auditLabCompleted: boolean;
  auditScore: number;
  rootCauseCompleted: boolean;
  examCompleted: boolean;
  examScore: number;
  userName: string;
  chapterQuizScores: Record<number, number>;
}

export interface GlossaryTerm {
  term: string;
  clause?: string;
  category: 'Principle' | 'Requirement' | 'Audit' | 'Structure' | 'Definition';
  shortDef: string;
  comicExplanation: string;
  example: string;
}
