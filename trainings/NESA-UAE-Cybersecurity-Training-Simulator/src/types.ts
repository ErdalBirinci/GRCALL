/**
 * NESA UAE Cybersecurity Training Simulation Types
 */

export type NesaDomainType = 'Management' | 'Technical';

export interface NesaControl {
  id: string; // e.g. 'M1.1', 'T2.3'
  domain: NesaDomainType;
  category: string; // e.g. 'Governance', 'Access Control'
  title: string;
  description: string;
  tiers: ('T1' | 'T2' | 'T3' | 'T4')[];
  keyRequirements: string[];
  evidenceRequired: string;
  auditCheckTip: string;
}

export type CharacterId = 'saeed' | 'maya' | 'tariq' | 'hacker' | 'auditor';

export interface StoryCharacter {
  id: CharacterId;
  name: string;
  title: string;
  role: string;
  avatarBg: string;
  badgeBg: string;
  quote: string;
  description: string;
  accentColor: string;
}

export interface KnowledgeCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  nesaRef?: string;
  xpReward?: number;
}

export interface StoryPanel {
  id: number;
  characterId: CharacterId;
  expression: 'speaking' | 'excited' | 'serious' | 'warning' | 'victorious';
  speechBubbleText: string;
  narrationText?: string;
  soundFx?: string; // e.g. 'BAM!', 'SECURED!', 'ALERT!'
  panelBgGradient: string;
  knowledgeCheck?: KnowledgeCheckQuestion;
}

export interface ScenarioChoice {
  id: string;
  text: string;
  characterReaction: {
    characterId: CharacterId;
    text: string;
    expression: 'speaking' | 'excited' | 'serious' | 'warning' | 'victorious';
  };
  complianceScoreDelta: number; // -10 to +25
  securityScoreDelta: number;
  isOptimal: boolean;
  nesaControlRef: string; // e.g. 'M1.2 & T2.1'
  explanation: string;
  feedbackSoundFx: string;
}

export interface Scenario {
  id: string;
  title: string;
  nesaCategory: string;
  prologuePanels: StoryPanel[];
  question: string;
  choices: ScenarioChoice[];
}

export type MiniGameType = 'tier_calc' | 'risk_matrix' | 'network_seg' | 'incident_clock';

export interface Episode {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  nesaFocus: string;
  bannerColor: string;
  introPanels: StoryPanel[];
  scenarios: Scenario[];
  hasMiniGame?: boolean;
  miniGameType?: MiniGameType;
  quizQuestions?: ExamQuestion[];
}

export interface ExamQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  nesaControlRef: string;
  domain: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
  unlockedAt?: string;
  condition: string;
}

export interface DailyMission {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  nesaRef: string;
  xpReward: number;
  characterId: CharacterId;
  taskType: 'quiz' | 'mini_game' | 'inspect_controls' | 'complete_scenario';
  targetTab?: string;
  quizQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface PlayerState {
  name: string;
  title: string;
  organization: string;
  selectedCharacter: CharacterId;
  assignedTier: 'T1' | 'T2' | 'T3' | 'T4';
  level: number;
  xp: number;
  complianceScore: number; // 0 to 100
  securityScore: number; // 0 to 100
  timeSpentSeconds: number;
  currentEpisodeId: number;
  completedScenarioIds: string[];
  completedEpisodeIds: number[];
  unlockedBadgeIds: string[];
  examCompleted: boolean;
  examScore: number;
  examTotal: number;
  examAnswers: Record<number, number>;
  certificateHash?: string;
  certificateDate?: string;
  dailyStreak?: number;
  lastCompletedDailyDate?: string | null;
  dailyCompletedDates?: string[];
  selectedTrackId?: string;
  completedElectiveIds?: string[];
}
