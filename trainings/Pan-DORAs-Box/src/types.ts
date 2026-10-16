export type GameState = {
  month: number; // 1 to 24 (e.g. 24 months to deadline)
  budget: number; // e.g. starting at 1000000
  complianceScore: number; // 0 to 100
  boardApproval: number; // 0 to 100
  staffMorale: number; // 0 to 100
  flags: Record<string, boolean | number | string>;
  currentEventId: string;
  isGameOver: boolean;
  startTime?: number;
  endTime?: number;
  volatility: {
    budgetDecayMultiplier: number;
    complianceReqMultiplier: number;
  };
  isChallengeMode?: boolean;
  returnEventId?: string;
};

export type Condition = 
  | { type: 'minBudget'; value: number }
  | { type: 'maxBudget'; value: number }
  | { type: 'minCompliance'; value: number }
  | { type: 'maxCompliance'; value: number }
  | { type: 'minBoard'; value: number }
  | { type: 'minMorale'; value: number }
  | { type: 'hasFlag'; flag: string; value: boolean | number | string }
  | { type: 'notFlag'; flag: string };

export type Consequence = {
  budgetChange?: number;
  complianceChange?: number;
  boardChange?: number;
  moraleChange?: number;
  monthsPassed?: number; // Usually 1, but some actions might take longer
  setFlags?: Record<string, boolean | number | string>;
  unlocksPolicy?: string;
};

export type Choice = {
  id: string;
  text: string;
  conditions?: Condition[];
  consequence: Consequence;
  nextEventId: string;
};

export type HistoryEntry = {
  eventId: string;
  choiceId?: string;
  timestamp?: number;
};

export type GameEvent = {
  id: string;
  title: string;
  description: string;
  choices: Choice[];
  isEnding?: boolean;
};
