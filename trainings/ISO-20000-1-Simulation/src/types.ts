export type AppMode = 'quest' | 'audit' | 'clauses' | 'calculators' | 'flashcards' | 'exam' | 'map';

export type CharacterId = 'captain_iso' | 'nova' | 'dr_chaos' | 'pixel';

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  avatarColor: string;
  badgeBg: string;
  speechBorderColor: string;
}

export interface BranchOutcome {
  characterId: CharacterId;
  speechType?: 'speak' | 'think' | 'shout' | 'action';
  soundEffect?: string;
  branchTitle: string;
  narrativeText: string;
  consequenceLevel: 'success' | 'warning' | 'critical';
}

export interface ChoiceOption {
  id: string;
  text: string;
  isCorrect?: boolean;
  smsHealthImpact: number; // e.g. +10 or -15
  auditReadinessImpact: number;
  explanation: string;
  heroFeedbackTitle: string; // e.g. "CAPTAIN ISO APPROVES!" or "WARNING: NON-CONFORMITY!"
  badgeToUnlock?: string;
  branchOutcome?: BranchOutcome;
}

export interface DialoguePanel {
  id: string;
  characterId: CharacterId;
  speechType: 'speak' | 'think' | 'shout' | 'action';
  text: string;
  isoClauseRef?: string; // e.g. "ISO 20000-1:2018 Clause 8.2.1"
  options?: ChoiceOption[];
  soundEffect?: string; // e.g. "BAM!", "SLA MET!", "RISK DETECTED!"
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  clauseRef: string;
  summary: string;
  estimatedMinutes: number;
  panels: DialoguePanel[];
  badgeReward: {
    id: string;
    title: string;
    description: string;
    icon: string;
  };
}

export interface AuditCase {
  id: string;
  title: string;
  department: string;
  clauseRef: string;
  evidenceText: string;
  documentSnippet?: string;
  correctFinding: 'Conformity' | 'Minor NC' | 'Major NC' | 'OFI';
  explanation: string;
  remediationAdvice: string;
}

export interface ExamQuestion {
  id: number;
  clause: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-based index
  explanation: string;
}

export interface Flashcard {
  id: string;
  term: string;
  definition: string;
  clauseRef: string;
  example: string;
  category: 'Fundamentals' | 'Service Delivery' | 'Resolution' | 'Control' | 'Relationships';
}

export interface SortingGameItem {
  id: string;
  title: string;
  description: string;
  correctCategory: 'Incident Management' | 'Problem Management' | 'Service Request Management' | 'Change Management';
}

export interface DiagramNode {
  id: string;
  label: string;
  subtext?: string;
  type?: 'start' | 'process' | 'decision' | 'output' | 'check';
}

export interface DiagramConnection {
  from: string;
  to: string;
  label?: string;
}

export interface IsoProTip {
  hero: 'captain_iso' | 'nova' | 'pixel' | 'dr_chaos';
  tip: string;
  trapToAvoid: string;
}

export interface HeroArchiveItem {
  id: string;
  clauseRef: string;
  title: string;
  category: 'Governance' | 'Planning' | 'Operations' | 'Support' | 'Assurance';
  keyTakeaways: string[];
  diagramType: 'flowchart' | 'hierarchy' | 'lifecycle' | 'matrix' | 'pdca';
  diagramTitle: string;
  diagramNodes: DiagramNode[];
  diagramConnections?: DiagramConnection[];
  isoProTips: IsoProTip[];
  quickReferenceFormula: string;
}

export interface BossOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  smsImpact: number;
  auditImpact: number;
  clausesReferenced: string[];
}

export interface BossBattleQuestion {
  id: string;
  clauseRefs: string[];
  scenarioTitle: string;
  scenarioText: string;
  options: BossOption[];
  explanation: string;
}

export interface BossBattle {
  id: string;
  chapterId: number;
  bossName: string;
  bossTitle: string;
  bossAvatarId: CharacterId;
  bossQuote: string;
  description: string;
  requiredScorePercent: number;
  questions: BossBattleQuestion[];
  badgeRewardId: string;
  badgeRewardTitle: string;
}

export interface ClauseInfo {
  clauseNumber: string;
  title: string;
  description: string;
  mandatoryDocuments: string[];
  keyRequirements: string[];
  practicalExamples: string[];
  auditTips: string[];
}

export interface DailyMissionOption {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface DailyMission {
  id: string;
  title: string;
  clauseRef: string;
  scenario: string;
  question: string;
  options: DailyMissionOption[];
  explanation: string;
  xpReward: number;
  smsImpact: number;
  auditImpact: number;
}

export interface DailyMissionState {
  lastCompletedDate: string | null;
  currentStreak: number;
  completedToday: boolean;
  currentMissionId: string;
  history: string[];
}

export interface UserProgress {
  currentChapterId: number;
  completedChapters: number[];
  unlockedBadges: string[];
  smsHealth: number; // 0 to 100
  auditReadiness: number; // 0 to 100
  examScore: number | null;
  examCompletedDate: string | null;
  userName: string;
  auditCasesCompleted: string[];
  flashcardsMastered: string[];
  timeSpentSeconds: number;
  dailyMissionState?: DailyMissionState;
  clauseScores?: Record<string, number>;
}

export type GlossaryCategory =
  | 'General & Governance'
  | 'Service Delivery'
  | 'Relationship & Agreement'
  | 'Resolution & Control'
  | 'Risk & Audit';

export interface GlossaryItem {
  id: string;
  term: string;
  acronym?: string;
  category: GlossaryCategory;
  clauseRef: string;
  definition: string;
  auditTip?: string;
  relatedTerms?: string[];
}

