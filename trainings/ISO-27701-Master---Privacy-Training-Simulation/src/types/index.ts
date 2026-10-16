export type Role = 'controller' | 'processor' | 'both' | 'auditor';

export interface Character {
  id: string;
  name: string;
  roleTitle: string;
  avatarColor: string;
  iconName: string;
  quote: string;
  description: string;
}

export interface ComicDialogue {
  characterId: string;
  text: string;
  mood?: 'confident' | 'concerned' | 'victorious' | 'suspicious' | 'explanatory';
  soundEffect?: string;
}

export interface ComicPanelData {
  id: string;
  title: string;
  subtitle?: string;
  bgGradient: string;
  soundBadge?: string;
  dialogues: ComicDialogue[];
  decisionPrompt?: {
    question: string;
    options: {
      id: string;
      text: string;
      clauseRef: string;
      isCorrect: boolean;
      feedback: string;
      impactPoints: number;
    }[];
  };
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  clauseRef: string;
  explanation: string;
}

export interface Question {
  id: string;
  question: string;
  options: QuestionOption[];
  clauseRef: string;
  difficulty: 'easy' | 'medium' | 'hard';
  scenarioText?: string;
}

export interface SubTopic {
  id: string;
  title: string;
  clauseNumber: string;
  summary: string;
  deepDive: string[];
  keyTakeaways: string[];
  realWorldExample: {
    title: string;
    company: string;
    scenario: string;
    isoSolution: string;
  };
}

export interface ModuleData {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  clauseNumber: string;
  color: string;
  icon: string;
  badgeText: string;
  comicPanels: ComicPanelData[];
  subTopics: SubTopic[];
  questions: Question[];
}

export interface AuditFindingOption {
  id: string;
  type: 'conformity' | 'minor_nc' | 'major_nc' | 'ofi';
  title: string;
  clauseRef: string;
  justification: string;
  scoreDelta: number;
}

export interface AuditEvidence {
  id: string;
  title: string;
  category: 'document' | 'interview' | 'system_check' | 'observation';
  snippet: string;
  details: string;
  isComplianceGap: boolean;
  clauseRef: string;
}

export interface AuditStation {
  id: string;
  title: string;
  locationName: string;
  department: string;
  interviewee: {
    name: string;
    title: string;
    avatarColor: string;
  };
  introDialogue: string;
  evidences: AuditEvidence[];
  auditChallenge: {
    prompt: string;
    options: AuditFindingOption[];
  };
}

export interface GlossaryItem {
  term: string;
  isoRef: string;
  definition: string;
  simpleExplanation: string;
  comicMetaphor: string;
  category: 'general' | 'clause5' | 'clause6' | 'clause7' | 'clause8';
}

export interface ROPARecord {
  id: string;
  activityName: string;
  purpose: string;
  piiCategories: string[];
  dataSubjectTypes: string[];
  recipientTypes: string[];
  retentionPeriod: string;
  lawfulBasis: string;
  crossBorderTransfer: boolean;
  securityMeasures: string;
}

export interface DPIAStep {
  id: string;
  title: string;
  description: string;
  fields: {
    key: string;
    label: string;
    placeholder: string;
    type: 'text' | 'textarea' | 'select';
    options?: string[];
  }[];
}

export interface UserProgress {
  currentModuleId: number;
  completedModules: number[];
  quizScores: Record<number, number>;
  auditScore: number;
  auditCompleted: boolean;
  examCompleted: boolean;
  examScore: number;
  timeSpentSeconds: number;
  userName: string;
  userRole: Role;
  bookmarks: string[];
  notes: Record<string, string>;
  soundEnabled: boolean;
  unlockedBadges: string[];
}
