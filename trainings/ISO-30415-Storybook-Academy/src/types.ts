export interface StoryPanel {
  id: string;
  speaker: string;
  avatarBg: string;
  speakerRole: string;
  dialogue: string;
  expression: 'smile' | 'serious' | 'thinking' | 'surprised' | 'heroic';
  actionNote?: string;
}

export interface ScenarioChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  isoClause: string;
}

export interface Scenario {
  id: string;
  title: string;
  department: string;
  context: string;
  question: string;
  choices: ScenarioChoice[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isoClause: string;
}

export interface ModuleData {
  id: number;
  title: string;
  subtitle: string;
  isoClauses: string;
  estimatedMinutes: number;
  iconName: string;
  storyPanels: StoryPanel[];
  theoryContent: {
    heading: string;
    paragraphs: string[];
    keyTakeaways: string[];
  };
  interactiveScenario: Scenario;
  quiz: QuizQuestion[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  isoReference: string;
}

export interface AuditItem {
  id: string;
  department: string;
  itemTitle: string;
  description: string;
  status: 'compliant' | 'non-compliant' | 'needs-review';
  correctiveAction: string;
  clause: string;
}

export interface UserProgress {
  completedModules: number[];
  quizScores: Record<number, number>; // moduleId -> score
  auditCompleted: boolean;
  notes: string;
  examPassed: boolean;
  examScore?: number;
  userName?: string;
  completionDate?: string;
}
