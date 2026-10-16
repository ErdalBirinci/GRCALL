export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';
export type Source = 'Entra ID' | 'Intune' | 'Purview' | 'Defender';

export interface ActionEffect {
  postureChange: number;
  productivityChange: number;
  budgetChange: number;
}

export type Department = 'HR' | 'Engineering' | 'Finance' | 'Executive' | 'IT' | 'Sales';

export interface Action {
  id: string;
  label: string;
  description: string;
  effect: ActionEffect;
  logMessage: string;
  explanation?: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  source: Source;
  timestamp: string;
  actions: Action[];
  department?: Department;
  isZeroDay?: boolean;
  timeLimit?: number;
}

export interface GlobalEvent {
  id: string;
  title: string;
  description: string;
  impact: ActionEffect;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Metrics {
  posture: number;
  productivity: number;
  budget: number;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  iconName: string;
  purchased: boolean;
  effectType: 'discount' | 'postureBoost' | 'productivityArmor';
  effectValue: number;
}

export interface GameStats {
  incidentsResolved: number;
  budgetSpent: number;
  crisesAverted: number;
  maxStreak: number;
  zeroDaysMitigated?: number;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface RunHistory {
  id: string;
  date: string;
  result: 'breach' | 'halted' | 'victory';
  difficulty: Difficulty;
  stats: GameStats;
  score: number;
}
