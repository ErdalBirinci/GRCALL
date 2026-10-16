export interface Consequences {
  budget: number;
  riskLevel: number;
  complianceScore: number;
}

export interface Choice {
  id: string;
  text: string;
  consequences: Consequences;
  feedback: string;
  unlocksSideQuestId?: string;
}

export interface ConditionalBranch {
  requiredChoiceId: string;
  nextScenarioId: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  expertTip?: string;
  tags?: string[];
  choices: Choice[];
  conditionalBranches?: ConditionalBranch[];
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  scenarios: Scenario[];
}

export interface InitialStats {
  budget: number;
  riskLevel: number;
  complianceScore: number;
}

export interface GameMetadata {
  title: string;
  description: string;
  initialStats: InitialStats;
}

export interface GameData {
  gameMetadata: GameMetadata;
  domains: Domain[];
  upgrades: Upgrade[];
  randomEvents: RandomEvent[];
  sideQuests?: Scenario[];
  alternateScenarios?: Scenario[];
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  effect: {
    budgetMultiplier?: number;
    riskMultiplier?: number;
    complianceMultiplier?: number;
  };
  icon?: string;
}

export interface RandomEvent {
  id: string;
  title: string;
  description: string;
  consequences: Consequences;
  type: 'positive' | 'negative' | 'neutral';
}

export interface RiskLogEntry {
  id: string;
  scenarioTitle: string;
  domainName: string;
  consequences: Consequences;
  choiceId: string;
  expertTip?: string;
}
