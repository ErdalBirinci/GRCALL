export type ChapterId = 
  | 'ch1-breach'
  | 'ch2-zones-conduits'
  | 'ch3-foundational-reqs'
  | 'ch4-risk-sl'
  | 'ch5-vendor-patch'
  | 'ch6-component-security'
  | 'ch7-incident-command'
  | 'ch8-final-exam';

export type IECPart = '1-1' | '2-1' | '2-3' | '2-4' | '3-1' | '3-2' | '3-3' | '4-1' | '4-2';

export interface Character {
  id: string;
  name: string;
  title: string;
  avatarBg: string;
  avatarIcon: string; // lucide icon identifier or custom SVG identifier
  textColor: string;
}

export interface StoryChoice {
  id: string;
  text: string;
  outcomeText: string;
  isCorrect: boolean;
  explanation: string;
  iecReference: string; // e.g. "IEC 62443-3-2 Clause 5.3"
  points: number;
}

export interface PanelHotspot {
  id: string;
  x: number; // percentage horizontal position (0 to 100)
  y: number; // percentage vertical position (0 to 100)
  title: string;
  category?: string;
  trivia: string;
  iecReference?: string;
}

export interface StoryPanel {
  id: string;
  speakerId?: string; // character id
  speakerName?: string;
  caption?: string;
  speechBubble?: string;
  bubbleType?: 'speech' | 'thought' | 'shout' | 'system';
  actionSound?: string; // "BZZZT!", "KABOOM!", "ACCESS DENIED!"
  location?: string; // "Titan Water Treatment Plant - Control Room"
  bgTone?: 'normal' | 'danger' | 'success' | 'warning' | 'night';
  illustrationType?: 'scada-screen' | 'network-diagram' | 'hmi-alarm' | 'plc-cabinet' | 'firewall-log' | 'meeting' | 'attack-map' | 'audit-report';
  hotspots?: PanelHotspot[];
  choices?: StoryChoice[];
}

export interface Chapter {
  id: ChapterId;
  title: string;
  subtitle: string;
  estimatedTimeMinutes: number;
  partReference: IECPart[];
  coverSummary: string;
  badgeName: string;
  panels: StoryPanel[];
  interactiveTool?: 'zone-builder' | 'sl-calculator' | 'fr-auditor' | 'incident-command' | 'exam';
}

export interface ZoneNode {
  id: string;
  name: string;
  purdueLevel: number; // 0..5
  description: string;
  targetSL: number; // 1..4
  assets: string[];
  x?: number;
  y?: number;
}

export interface ConduitEdge {
  id: string;
  fromZoneId: string;
  toZoneId: string;
  protocol: string;
  securityControl: 'firewall' | 'data-diode' | 'jump-host' | 'vpn' | 'none';
  status: 'secure' | 'vulnerable' | 'blocked';
}

export interface FoundationalRequirement {
  id: 'FR1' | 'FR2' | 'FR3' | 'FR4' | 'FR5' | 'FR6' | 'FR7';
  number: number;
  name: string;
  description: string;
  keyControls: string[];
  sl1Requirements: string;
  sl2Requirements: string;
  sl3Requirements: string;
  sl4Requirements: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  iecPart: IECPart;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  detailedRationale: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  type?: 'chapter' | 'mastery' | 'exam';
  subDomain?: string;
  requiredQuestionIds?: string[];
}

export interface SubDomainMastery {
  id: string;
  title: string;
  subDomainName: string;
  iecClause: string;
  icon: string;
  questionIds: string[];
  achievementId: string;
  description: string;
}

export interface UserProgress {
  currentChapterId: ChapterId;
  completedChapters: ChapterId[];
  scores: Record<string, number>;
  totalScore: number;
  timeSpentSeconds: number;
  unlockedAchievements: string[];
  correctKnowledgeCheckIds?: string[];
  examAnswers: Record<string, number>;
  examCompleted: boolean;
  userName: string;
  createdAt: string;
}

export interface GlossaryItem {
  term: string;
  acronym?: string;
  iecPart: IECPart;
  definition: string;
  example: string;
}
