export type ModuleId = 'module1' | 'module2' | 'module3' | 'module4' | 'module5' | 'reportCard' | 'sandbox';

export interface Character {
  id: string;
  name: string;
  role: string;
  avatarBg: string;
  avatarIcon: string; // Lucide icon or emoji/svg representation
  badgeColor: string;
}

export interface DialogueLine {
  characterId: string;
  text: string;
  expression?: 'neutral' | 'shocked' | 'suspicious' | 'confident' | 'angry' | 'pleased';
  soundFx?: 'pop' | 'objection' | 'alarm' | 'success' | 'page' | 'fanfare' | 'badge';
  badgeText?: string;
}

// Module 1 Types: SIG/CAIQ Questionnaire
export interface QuestionnaireItem {
  id: string;
  domain: 'Access Control' | 'Data Security' | 'Incident Response' | 'Third-Party Risk' | 'Encryption' | 'SDLC Security';
  question: string;
  claimedAnswer: 'Yes' | 'No' | 'N/A';
  vendorNote: string;
  attachedEvidenceTitle: string;
  attachedEvidenceContent: string;
  isDiscrepancy: boolean;
  discrepancyExplanation: string;
  recommendedAction: 'Approve' | 'Require CAPA' | 'Reject Control';
  explanationDetail: string;
  securityImpact: number; // e.g. +10 or -15
  velocityImpact: number; // e.g. +5 or -10
}

// Module 2 Types: SOC 2 Detective
export interface Soc2Section {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  highlightableFindings: {
    id: string;
    text: string;
    findingType: 'Qualified Opinion' | 'Testing Window Gap' | 'Unmanaged Subservice' | 'Missing CUEC' | 'Clean Control';
    severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Informational';
    explanation: string;
    securityImpact: number;
    velocityImpact: number;
  }[];
}

// Module 3 Types: Key Management & Cloud Residency
export interface CloudArchitectureNode {
  id: string;
  name: string;
  type: 'Client' | 'API Gateway' | 'App Server' | 'KMS / Encryption' | 'Database' | '4th Party AI Service' | 'Backup Region';
  region: string;
  jurisdiction: string;
  encryptionStatus: string;
  riskFlag?: string;
  description: string;
}

export interface CloudChoiceOption {
  id: string;
  title: string;
  description: string;
  securityImpact: number;
  velocityImpact: number;
  complianceOutcome: string;
  feedbackDialogue: DialogueLine[];
}

export interface CloudIssue {
  id: string;
  title: string;
  category: 'Encryption Keys' | 'Data Residency' | 'Multi-Tenancy Isolation';
  description: string;
  options: CloudChoiceOption[];
}

// Module 4 Types: NIST SP 800-161 Risk Scoring
export interface RiskFindingItem {
  id: string;
  title: string;
  category: string;
  defaultLikelihood: number; // 1-5
  defaultImpact: number; // 1-5
  correctLikelihood: number;
  correctImpact: number;
  mitigationOptions: {
    id: string;
    label: string;
    type: 'Pre-Onboarding Blocker' | '60-Day Post-Onboarding Milestone' | 'Accept Risk with SLA' | 'Reject Vendor';
    securityImpact: number;
    velocityImpact: number;
    explanation: string;
  }[];
}

// Module 5 Types: DPA & Security Addendum
export interface ContractClause {
  id: string;
  clauseName: string;
  category: 'Incident Notification' | 'Subprocessor Rights' | 'Data Return & Deletion' | 'Audit Rights' | 'Liability & Indemnity';
  vendorProposedText: string;
  counterOptions: {
    id: string;
    optionLabel: string;
    clauseText: string;
    strictnessLevel: 'Vendor-Favorable' | 'Balanced / Standard' | 'Ironclad Enterprise';
    securityImpact: number;
    velocityImpact: number;
    vendorReactionText: string;
    vendorAcceptanceProbability: number; // 0-100%
  }[];
}

// Badge Definition
export interface BadgeDefinition {
  id: string;
  title: string;
  moduleId: ModuleId | 'overall';
  moduleName: string;
  icon: string;
  badgeBg: string;
  textColor: string;
  description: string;
  thresholdDescription: string;
  checkUnlocked: (state: GameState) => boolean;
}

export interface ScoreHistoryPoint {
  stageId: string;
  stageName: string;
  shortLabel: string;
  securityScore: number;
  velocityScore: number;
}

// Overall Game State
export interface GameState {
  currentModule: ModuleId;
  securityScore: number; // 0 - 100
  velocityScore: number; // 0 - 100
  audioEnabled: boolean;
  userPlayerName: string;
  completedModules: Record<ModuleId, boolean>;
  
  // Score History Progression across modules
  scoreHistory?: ScoreHistoryPoint[];
  
  // Module 1 selections
  m1AuditedItems: Record<string, { userFlagged: boolean; chosenAction?: string }>;
  
  // Module 2 selections
  m2FoundFindings: string[]; // finding IDs highlighted
  m2Decisions: Record<string, string>;
  
  // Module 3 selections
  m3ChosenOptions: Record<string, string>;
  
  // Module 4 selections
  m4RiskScores: Record<string, { likelihood: number; impact: number; mitigationId: string }>;
  
  // Module 5 selections
  m5ClauseChoices: Record<string, string>;

  // Badges Earned
  badges: string[];
  
  // Game start timestamp
  startTime: number;
}
