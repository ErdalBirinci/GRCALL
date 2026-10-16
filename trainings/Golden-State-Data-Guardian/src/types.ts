export interface Impact {
  complianceScore: number;
  consumerTrust: number;
  budget: number;
  days: number;
}

export interface Choice {
  id: string;
  text: string;
  impact: Impact;
  feedback: string;
}

export interface GameEvent {
  id: string;
  sender: string;
  subject: string;
  body: string;
  read: boolean;
  handled: boolean;
  choices: Choice[];
}

export interface GameState {
  day: number;
  complianceScore: number;
  consumerTrust: number;
  budget: number;
  gameOver: boolean;
  victory: boolean;
  gameOverReason?: string;
}
