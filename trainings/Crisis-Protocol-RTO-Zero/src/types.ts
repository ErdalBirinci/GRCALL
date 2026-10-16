export type Difficulty = 'easy' | 'normal' | 'hard';

export interface Modifiers {
  rto_hours?: number;
  reputation_percent?: number;
  financial_loss_dollars?: number;
  data_loss_hours?: number;
}

export interface Choice {
  id: string;
  text: string;
  modifiers: Modifiers;
  next_node_id: string;
}

export interface GameNode {
  id: string;
  title: string;
  description: string;
  evidence_panel: string[]; // Logs, alerts, emails
  choices: Choice[];
}

export interface CrisisChoice {
  id: string;
  text: string;
  modifiers: Modifiers;
}

export interface CrisisEvent {
  id: string;
  title: string;
  description: string;
  choices: CrisisChoice[];
}

export interface GameState {
  rto_clock: number;
  reputation: number;
  financial_loss: number;
  data_loss: number;
  current_node_id: string;
  logs: string[];
  difficulty: Difficulty | null;
  history: {
    step: number;
    rto: number;
    reputation: number;
  }[];
  active_crisis: CrisisEvent | null;
}

