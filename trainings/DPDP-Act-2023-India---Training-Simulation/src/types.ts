export type CharacterId = 'priya' | 'aarav' | 'rohan' | 'ananya' | 'dev' | 'judge';

export type CharacterExpression = 'neutral' | 'confident' | 'shocked' | 'thinking' | 'furious' | 'triumphant' | 'explaining';

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  avatarColor: string;
  badgeBg: string;
}

export interface ComicDialogue {
  characterId: CharacterId;
  expression: CharacterExpression;
  text: string;
  soundEffect?: string; // e.g. "OBJECTION!", "BREACH ALERT!", "SECTION 6(1)!"
  side?: 'left' | 'right';
  bubbleType?: 'speech' | 'thought' | 'shout' | 'legal';
}

export interface ScenarioChoice {
  id: string;
  label: string;
  impactScore: number; // XP points or compliance score impact
  feedback: string;
  legalRationale: string;
  actSectionRef?: string;
  isCorrect?: boolean;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  contextBanner?: string;
  choices: ScenarioChoice[];
  requiredScoreToPass?: number;
}

export interface MiniGameNoticeAudit {
  id: string;
  title: string;
  description: string;
  uiWireframeText: string;
  issuesPresent: string[];
  options: {
    id: string;
    text: string;
    isFlaw: boolean;
    explanation: string;
  }[];
}

export interface ChapterPanel {
  id: string;
  title?: string;
  dialogues: ComicDialogue[];
  scenario?: Scenario;
  noticeAuditGame?: MiniGameNoticeAudit;
  breachSim?: boolean;
  courtroomSim?: boolean;
  keyTakeaways?: {
    concept: string;
    description: string;
    actReference: string;
  }[];
}

export interface Chapter {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  coverImageTheme: string;
  badgeToUnlock: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
  summary: string;
  panels: ChapterPanel[];
}

export interface ActSection {
  sectionNumber: string;
  title: string;
  chapterName: string;
  simplifiedExplanation: string;
  legalTextHighlight: string;
  keyObligations: string[];
  maxPenalty?: string;
  tags: string[];
}

export interface PenaltyScheduleItem {
  offence: string;
  sectionRef: string;
  maxFine: string;
  maxFineAmountNumericCrores: number;
  description: string;
}

export interface ExamQuestion {
  id: number;
  scenario: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  actSection: string;
}

export interface UserProgress {
  completedChapters: number[];
  currentChapter: number;
  currentPanelIndex: number;
  totalXp: number;
  complianceScore: number; // 0-100
  unlockedBadges: string[];
  timeSpentSeconds: number;
  examScore: number | null;
  examCompleted: boolean;
  candidateName: string;
  certificateId: string | null;
  certificateDate: string | null;
  scenarioAnswers: Record<string, string>;
  streakCount: number;
  longestStreak: number;
  lastLoginDate: string | null;
  lastStreakClaimDate: string | null;
  todayBonusAwarded: number;
}
