export interface ComicPanelData {
  speaker: string;
  avatar: string;
  dialogue: string;
  mood: 'normal' | 'alert' | 'success' | 'danger' | 'thinking';
  soundEffect?: string;
  backgroundTheme?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  clauseRef: string;
}

export interface ModuleData {
  id: string;
  clauseNumber: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  iconName: string;
  storyPanels: ComicPanelData[];
  theoryContent: {
    heading: string;
    paragraphs: string[];
    keyTakeaways: string[];
    isoStandardQuote: string;
  };
  interactiveType?: 'hazard_spotter' | 'hierarchy_puzzle' | 'root_cause' | 'audit_simulator';
  quiz: QuizQuestion[];
}

export interface UserProgress {
  completedModules: string[];
  moduleScores: Record<string, number>;
  quizAnswers: Record<string, number[]>;
  totalTimeSeconds: number;
  userName: string;
  isCertified: boolean;
  certificateDate?: string;
  certificateId?: string;
}

export interface HazardItem {
  id: string;
  title: string;
  description: string;
  xPct: number; // percentage on factory floor
  yPct: number;
  riskLevel: 'High' | 'Medium' | 'Low';
  isoCategory: string;
  correctlyFound: boolean;
}
