export interface Demographics {
  gender: Record<string, number>;
  age: Record<string, number>;
  ethnicity: Record<string, number>;
  income: Record<string, number>;
}

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Dataset {
  id: number;
  name: string;
  description: string;
  totalRows: number;
  piiRiskLevel: RiskLevel;
  baseCostToProcess: number;
  demographics: Demographics;
}

export type GamePhase = 'PII_SCRUBBING' | 'DEMOGRAPHIC_BALANCING' | 'SPRINT_SUMMARY' | 'EVENT' | 'GAME_OVER' | 'EMERGENCY_PATCH' | 'DATA_ANOMALY' | 'PR_CRISIS';

export interface GameEvent {
  title: string;
  description: string;
  budgetImpact: number;
  trustImpact?: number;
  type: 'AUDIT' | 'EVENT';
}

export interface SprintHistoryEntry {
  sprintId: number;
  datasetName: string;
  privacyScore: number;
  dataQualityScore: number;
  fairnessScore: number;
  budgetAfter: number;
  staffCount: number;
  staffMorale: number;
}

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface NewsItem {
  id: string;
  headline: string;
  costToAddress: number;
  trustImpact: number;
}

export interface ExpertInsight {
  id: string;
  text: string;
  effectType: 'SYNTHETIC_DISCOUNT' | 'PII_BONUS' | 'MORALE_BOOST' | 'NO_EFFECT';
  effectValue: number;
}

export type ObjectiveType = 'NO_SYNTHETIC' | 'HIGH_PRIVACY' | 'HIGH_FAIRNESS';

export interface DailyObjective {
  id: string;
  description: string;
  rewardType: 'BUDGET' | 'TRUST';
  rewardAmount: number;
  type: ObjectiveType;
}

export interface SprintFlags {
  usedSynthetic: boolean;
}

export interface GameState {
  difficulty: Difficulty;
  currentSprint: number;
  budget: number;
  globalFairnessScore: number;
  globalPrivacyScore: number;
  globalDataQualityScore: number;
  globalTrustScore: number;
  boardApproval: number;
  regulatorScrutiny: number;
  rivalDominance: number;
  lastSprintPrivacyScore: number;
  lastSprintDataQualityScore: number;
  lastSprintFairnessScore: number;
  isGameOver: boolean;
  gameOverSuccess?: boolean;
  gameOverReason?: string;
  sprintsCompleted: number;
  currentPhase: GamePhase;
  activeEvent?: GameEvent;
  activeNews?: NewsItem | null;
  history: SprintHistoryEntry[];
  staffCount: number;
  staffSpecialization: { privacyExperts: number; biasAnalysts: number; };
  staffMorale: number;
  upcomingAuditNextSprint: boolean;
  activeObjective: DailyObjective | null;
  activeInsight: ExpertInsight | null;
  sprintFlags: SprintFlags;
  upgrades: {
    autoRegex: boolean;
    synthDiscount: boolean;
    piiTraining: boolean;
    balanceTraining: boolean;
    efficiencyResearch: boolean;
    regulatoryForesight: boolean;
  };
}
