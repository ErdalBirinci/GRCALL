export type SecurityClassification =
  | 'UNCLASSIFIED'
  | 'OFFICIAL'
  | 'OFFICIAL: Sensitive'
  | 'PROTECTED'
  | 'SECRET'
  | 'TOP SECRET';

export type EssentialEightControl =
  | 'Application Control'
  | 'Patch Applications'
  | 'Configure Microsoft Office Macro Settings'
  | 'User Application Hardening'
  | 'Restrict Administrative Privileges'
  | 'Patch Operating Systems'
  | 'Multi-Factor Authentication'
  | 'Regular Backups';

export type MaturityLevel = 'ML0' | 'ML1' | 'ML2' | 'ML3';

export interface ISMControl {
  id: string; // e.g. "ISM-0041"
  revision: number;
  title: string;
  guideline: string; // e.g. "Guidelines for Cyber Security Governance"
  description: string;
  classification: SecurityClassification;
  essentialEightMapping?: EssentialEightControl;
  maturityLevel?: MaturityLevel;
  auditEvidence: string;
  commonGaps: string[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  avatar: string; // SVG icon identifier or avatar style
  bio: string;
  badge: string;
  color: string;
}

export interface ComicChoice {
  id: string;
  text: string;
  outcomeText: string;
  isCorrect: boolean;
  scoreDelta: number;
  explanation: string;
  soundEffect?: string; // e.g. "SECURE!", "ALERT!", "KABOOM!", "AUDITED!"
}

export interface ComicPanel {
  id: string;
  speaker: string; // Character name or "Narrator"
  speakerRole?: string;
  avatarId?: string; // e.g. "maya", "jack", "vance", "shadow"
  dialogue: string;
  contextBox?: string; // Top comic box text e.g. "CANBERRA - ACSC HEADQUARTERS, 09:00 AM"
  soundEffect?: string; // "ZAP!", "SECURE!", "ALERT!", "INSPECT!"
  panelImageStyle?: string; // 'office' | 'scif' | 'cloud' | 'audit' | 'threat'
  choices?: ComicChoice[];
  keyTakeaway?: string;
  ismReferenceId?: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  badgeReward: string;
  description: string;
  iconName: string;
  panels: ComicPanel[];
}

export interface AuditArtifact {
  id: string;
  title: string;
  category: string; // e.g. "Active Directory GPO", "Cloud KMS Config", "MFA Log"
  rawContent: string;
  isCompliant: boolean;
  ismControlId: string;
  vulnerabilityDescription: string;
  remediationAdvice: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  agencyName: string;
  targetClassification: SecurityClassification;
  background: string;
  objectives: string[];
  systemArchitecture: string;
  phases: {
    phaseTitle: string;
    description: string;
    question: string;
    options: {
      id: string;
      label: string;
      isCorrect: boolean;
      irapFeedback: string;
      score: number;
    }[];
  }[];
}

export interface ExamQuestion {
  id: number;
  category: 'Governance & Principles' | 'Essential Eight' | 'ISM Controls' | 'IRAP Process & Reporting' | 'Case Scenarios';
  question: string;
  scenarioContext?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  ismReference?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgress {
  characterId: string;
  userName: string;
  userRole: string;
  activeChapterId: number;
  completedChapters: number[];
  unlockedBadges: string[];
  totalScore: number;
  timeSpentSeconds: number;
  comicChoicesMade: Record<string, string>; // panelId -> choiceId
  examScore?: number;
  examCompleted?: boolean;
  notes: string[];
  bookmarks: string[];
  e8Scores: Record<EssentialEightControl, MaturityLevel>;
}

export interface GlossaryItem {
  term: string;
  fullName: string;
  category: 'Governance' | 'Framework' | 'Assessor' | 'Classification' | 'Technical';
  definition: string;
  ismContext: string;
}
