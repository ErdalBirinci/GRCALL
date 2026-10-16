export type RiskAppetiteProfile = 'conservative' | 'moderate' | 'aggressive';

export type ModuleId = 'module1' | 'module2' | 'module3' | 'module4' | 'module5' | 'sandbox' | 'knowledge' | 'achievements' | 'reportCard';

export type CharacterMood = 'angry' | 'stressed' | 'smug' | 'skeptical' | 'relieved' | 'triumphant' | 'neutral' | 'stern' | 'thoughtful';

export interface Character {
  id: string;
  name: string;
  title: string;
  department: string;
  avatarColor: string;
  bio: string;
  motivations: string[];
}

export interface DialogueChoice {
  id: string;
  text: string;
  subtitle?: string;
  approachType: 'diplomatic' | 'strict' | 'capitulating' | 'innovative';
  impact: {
    businessScore: number;
    securityScore: number;
    auditScore: number;
    trustScore: number;
  };
  soundEffect?: 'BOOM!' | 'OBJECTION!' | 'DEAL SAVED!' | 'RISK ELEVATED!' | 'APPROVED!' | 'COMPLIANCE CLEAR!' | 'PAGE_FLIP';
  feedback: string;
  frameworkNote: string; // NIST / ISO / ISACA reference explanation
  nextStageId: string;
}

export interface ScenarioStage {
  id: string;
  chapterTitle: string;
  panelSubtitle: string;
  speaker: Character;
  speakerMood: CharacterMood;
  speechText: string;
  contextBanner?: string;
  choices: DialogueChoice[];
}

export interface ScenarioModule {
  id: ModuleId;
  title: string;
  shortName: string;
  subtitle: string;
  description: string;
  character: Character;
  stages: Record<string, ScenarioStage>;
  initialStageId: string;
}

export interface CompensatingControl {
  id: string;
  name: string;
  category: 'preventative' | 'detective' | 'corrective' | 'compensating';
  description: string;
  costFrictionScore: number; // 1 to 5 (higher = more friction for business)
  riskMitigationScore: number; // 1 to 5 (higher = better security)
  auditWeight: number; // 1 to 5 (higher = better for auditor)
  nistReference: string;
  isoReference: string;
  implementationTimeDays: number;
}

export interface ExceptionTicket {
  id: string;
  title: string;
  businessUnit: string;
  requesterName: string;
  requesterRole: string;
  policyViolated: string;
  businessJustification: string;
  inherentRiskLevel: 'Critical' | 'High' | 'Medium' | 'Low';
  selectedControls: string[]; // Control IDs
  durationDays: number; // 30, 60, 90, 180
  residualRiskLevel: 'Low' | 'Medium' | 'High' | 'Unacceptable';
  riskOwner: string;
  approvalStatus: 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Expired';
  timestamp: string;
}

export interface GameMetrics {
  businessScore: number; // 0 - 100
  securityScore: number; // 0 - 100
  auditScore: number;    // 0 - 100
  trustScore: number;    // 0 - 100
}

export interface DecisionHistoryItem {
  moduleId: ModuleId;
  stageId: string;
  choiceId: string;
  choiceText: string;
  approachType: 'diplomatic' | 'strict' | 'capitulating' | 'innovative';
  impact: GameMetrics;
  feedback: string;
  frameworkNote: string;
  timestamp: number;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  iconName: string;
  category: 'Risk Management' | 'Policy & Compliance' | 'Audit & Control' | 'Executive Leadership' | 'Specialist';
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  thresholdRequirement: {
    businessScore?: number;
    securityScore?: number;
    auditScore?: number;
    trustScore?: number;
    minAvgScore?: number;
    customCondition?: string;
  };
  unlocked: boolean;
  unlockedAt?: string;
}

export interface GRCArticle {
  id: string;
  title: string;
  framework: 'NIST SP 800-39' | 'ISO 27001' | 'ISACA Risk IT' | 'General GRC';
  category: string;
  summary: string;
  keyTakeaways: string[];
  sampleTemplate?: string;
}
