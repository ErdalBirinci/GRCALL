export type CharacterId = 'vance' | 'elena' | 'dave' | 'maya';

export type CharacterExpression = 'neutral' | 'skeptical' | 'stern' | 'impressed' | 'angry' | 'panicked' | 'encouraging' | 'confident';

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  avatarColor: string;
  badgeBg: string;
}

export type ComplianceFramework = 'ISO 27001:2022' | 'SOC 2 Type II' | 'TISAX AL3';

export type FindingSeverity = 'CONFORMITY' | 'OFI' | 'MINOR_NC' | 'MAJOR_NC';

export interface EvidenceDocument {
  id: string;
  title: string;
  type: 'log' | 'ticket' | 'screenshot' | 'policy' | 'report' | 'register';
  description: string;
  isStrong: boolean;
  hotspots?: {
    x: number; // percentage
    y: number; // percentage
    label: string;
    description: string;
    isFlaw: boolean;
  }[];
  contentSnippet: string;
  flawReason?: string;
}

export interface DefenseOption {
  id: string;
  title: string;
  strategy: 'direct_proof' | 'compensating_control' | 'bluff' | 'capa_remediation';
  dialogue: string;
  auditorResponse: string;
  credibilityChange: number; // e.g. +10, -20
  scoreChange: number; // e.g. +100, -150
  finding: FindingSeverity;
  feedback: string;
  mitigationTips: string[];
}

export interface ScenarioStep {
  id: string;
  phase: 'interrogation' | 'evidence_select' | 'auditor_objection' | 'defense_select' | 'ruling';
  auditorStatement: string;
  auditorExpression: CharacterExpression;
  mentorTip?: string;
  clauseReference: string;
  framework: ComplianceFramework;
  evidenceOptions: EvidenceDocument[];
  // Map of selected evidence ID to the objection step
  objections: Record<string, {
    objectionText: string;
    auditorExpression: CharacterExpression;
    defenseOptions: DefenseOption[];
  }>;
}

export interface ModuleScenario {
  id: string;
  title: string;
  subtitle: string;
  framework: ComplianceFramework;
  clause: string;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  bgGradient: string;
  badgeColor: string;
  summary: string;
  steps: ScenarioStep[];
}

export interface GameState {
  complianceScore: number; // 0 - 1000
  credibilityMeter: number; // 0 - 100%
  currentModuleIndex: number;
  currentStepIndex: number;
  selectedEvidenceId: string | null;
  selectedDefenseId: string | null;
  phase: 'interrogation' | 'evidence_select' | 'auditor_objection' | 'defense_select' | 'ruling';
  completedModules: string[];
  findingsLog: {
    moduleId: string;
    moduleTitle: string;
    clause: string;
    finding: FindingSeverity;
    scoreDelta: number;
    credibilityDelta: number;
    evidenceUsed: string;
    defenseStrategyUsed: string;
    timestamp: string;
  }[];
  soundEnabled: boolean;
  gameMode: 'home' | 'campaign' | 'module_select' | 'tisax_challenge' | 'evidence_sandbox' | 'report_card';
  pressureModeEnabled?: boolean;
  annotatedEvidenceIds?: string[];
  screenShake?: boolean;
}

export interface TisaxQuestion {
  id: string;
  category: 'Prototype Protection' | 'Third Party Connections' | 'Data Protection' | 'Physical Security';
  question: string;
  clause: string;
  options: {
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}
