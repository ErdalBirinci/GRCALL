export interface ComicDialogue {
  speaker: string;
  avatar: string; // emoji or icon identifier
  expression: 'neutral' | 'happy' | 'thinking' | 'shocked' | 'confident' | 'serious';
  text: string;
  actionCallout?: string;
}

export interface ChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  isoReference?: string;
  xpGain: number;
}

export interface ScenarioNode {
  id: string;
  title: string;
  subtitle: string;
  dialogues: ComicDialogue[];
  question?: string;
  options?: ChoiceOption[];
  interactiveType?: 'none' | 'risk_matrix' | 'risk_register' | 'context_builder' | 'treatment_selector';
  explanation?: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  summary: string;
  comicCoverQuote: string;
  badgeName: string;
  estimatedMinutes: number;
  scenarios: ScenarioNode[];
}

export interface ExamQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  clause: string;
}

export interface UserProgress {
  currentChapterId: number;
  completedChapters: number[];
  currentScenarioIndex: Record<number, number>;
  score: number;
  badges: string[];
  examAnswers: Record<number, number>;
  examSubmitted: boolean;
  examScore: number;
  userName: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  isoClause: string;
}

export interface RiskRegisterItem {
  id: string;
  riskEvent: string;
  cause: string;
  consequence: string;
  likelihood: number; // 1-5
  impact: number; // 1-5
  treatmentOption: 'avoid' | 'retain' | 'share' | 'modify';
  treatmentAction: string;
  residualLikelihood: number;
  residualImpact: number;
}
