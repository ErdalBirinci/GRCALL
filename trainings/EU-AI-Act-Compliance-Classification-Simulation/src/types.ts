export type RiskTier = 'unacceptable' | 'high' | 'transparency' | 'minimal';

export interface ChoiceOption {
  id: string;
  text: string;
  comicReaction: string; // What the character says in response
  complianceImpact: number; // e.g. -15 to +20
  speedImpact: number; // e.g. -10 to +15
  budgetImpact: number; // e.g. -2M to +5M
  isCorrect: boolean;
  explanation: string;
  articleRef: string; // e.g. "Article 6 & Annex III"
}

export interface ScenarioStep {
  id: string;
  title: string;
  speaker: 'Elena (EU Auditor)' | 'Marcus (CTO)' | 'Sarah (CEO)' | 'Narrator' | 'Ethics Board';
  speakerAvatar: string;
  dialogue: string;
  comicVisualPrompt: string; // description for comic illustration box
  question?: string;
  options?: ChoiceOption[];
  // If no options, it's a narrative step with a "Continue" button
  nextActionLabel?: string;
}

export interface ModuleData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  badgeName: string;
  iconName: string;
  steps: ScenarioStep[];
}

export interface GameStats {
  complianceRating: number; // 0 - 100
  deploymentSpeed: number; // 0 - 100
  budget: number; // in Millions EUR, e.g. 10.0
  reputation: number; // 0 - 100
  currentModuleId: number;
  currentStepIndex: number;
  completedModules: number[];
  decisionsHistory: {
    moduleId: number;
    stepId: string;
    chosenOptionId: string;
    isCorrect: boolean;
    complianceDelta: number;
    speedDelta: number;
  }[];
  bookmarkedArticles: string[];
  articleNotes: Record<string, string>;
  purchasedUpgrades: string[];
  isFinished: boolean;
}

export interface LexiconArticle {
  number: string;
  title: string;
  summary: string;
  practicalTip: string;
  category: 'EU AI Act' | 'NIST AI RMF';
}

