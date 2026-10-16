export type CharacterRole = 'compliance_officer' | 'sustainability_director' | 'ethical_cfo' | 'social_auditor';

export interface UserProfile {
  name: string;
  role: CharacterRole;
  avatar: string;
  ethicalScore: number; // 0 to 100
  completedChapters: string[];
  currentChapterId: string;
  quizScores: Record<string, number>;
  decisionsMade: Record<string, string>;
  startTime: number;
  totalTimeSpentSeconds: number;
}

export interface ComicPanelData {
  id: string;
  speaker: string;
  speakerRole: string;
  avatarType: 'hero' | 'villain' | 'mentor' | 'neutral' | 'worker';
  emotion: 'neutral' | 'confident' | 'shocked' | 'thinking' | 'triumph' | 'warning' | 'determined';
  dialogue: string;
  soundEffect?: string;
  backgroundMood: 'office' | 'factory' | 'boardroom' | 'community' | 'eco_lab' | 'courtroom';
}

export interface DecisionScenario {
  id: string;
  title: string;
  situation: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    ethicalImpact: number; // -15 to +20
    feedback: string;
    isoClause: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isoReference: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  description: string;
  panels: ComicPanelData[];
  scenario?: DecisionScenario;
  scenarios?: DecisionScenario[];
  quiz: QuizQuestion[];
  keyTakeaways: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: 'Principle' | 'Governance' | 'Stakeholder' | 'Environment' | 'Labor' | 'Compliance';
}

export interface AuditCase {
  id: string;
  department: string;
  findingTitle: string;
  description: string;
  evidence: string[];
  options: {
    id: string;
    action: string;
    isCorrect: boolean;
    reason: string;
  }[];
}
