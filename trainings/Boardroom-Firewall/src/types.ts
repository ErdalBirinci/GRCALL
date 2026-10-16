export enum CismDomain {
  Governance = 'Information Security Governance',
  RiskManagement = 'Information Risk Management',
  ProgramManagement = 'Information Security Program Development and Management',
  IncidentManagement = 'Information Security Incident Management',
}

export enum GameOverReason {
  None = 'None',
  RiskCritical = 'Massive Data Breach',
  Fired = 'Terminated by Board',
  Bankrupt = 'Budget Depleted',
  Win = 'CISM Certified / CISO Promotion',
}

export interface Metrics {
  securityPosture: number; // 0-100
  riskLevel: number; // 0-100
  budget: number; // In dollars
  executiveBuyIn: number; // 0-100
}

export interface MetricImpact {
  securityPosture: number;
  riskLevel: number;
  budget: number;
  executiveBuyIn: number;
}

export interface Choice {
  id: string;
  text: string;
  impact: MetricImpact;
  rationale: string;
}

export interface Scenario {
  id: string;
  domain: CismDomain;
  title: string;
  situation: string;
  choices: Choice[];
}
