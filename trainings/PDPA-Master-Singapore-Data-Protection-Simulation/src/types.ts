export type EpisodeId = 
  | 'episode-1'
  | 'episode-2'
  | 'episode-3'
  | 'episode-4'
  | 'episode-5'
  | 'episode-6'
  | 'episode-7'
  | 'episode-8';

export interface Character {
  id: string;
  name: string;
  role: string;
  avatarBg: string; // Tailwind color class or hex
  avatarIcon: string; // Lucide icon name or description
  borderColor: string;
}

export interface ChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
  pdpaSectionRef?: string;
  impactScore: number; // e.g. +10 compliance score
  reactionText: string;
  villainReaction?: string;
}

export interface ComicSlide {
  id: string;
  title: string;
  subtitle?: string;
  speaker?: Character;
  dialogue?: string;
  narration?: string;
  comicStyle: 'single-panel' | 'two-panel' | 'dilemma-card' | 'interactive-checklist' | 'case-investigation' | 'mini-game';
  imagePromptDescription?: string; // Descriptive visual scene cue for rendering graphic panel
  visualTheme: 'default' | 'alert' | 'success' | 'investigation' | 'dnc' | 'breach';
  choices?: ChoiceOption[];
  checklistItems?: {
    id: string;
    text: string;
    isCompliant: boolean;
    explanation: string;
  }[];
  investigationDetails?: {
    companyName: string;
    incidentDescription: string;
    evidenceFiles: { label: string; text: string }[];
    violatedObligations: string[];
    suggestedPenalty: string;
  };
}

export interface Episode {
  id: EpisodeId;
  number: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  iconName: string;
  summary: string;
  keyTakeaways: string[];
  slides: ComicSlide[];
}

export interface ExamQuestion {
  id: string;
  category: string;
  scenarioText: string;
  questionText: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  pdpaSection: string;
  difficulty: 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface UserProgress {
  userName: string;
  companyName: string;
  completedEpisodes: EpisodeId[];
  unlockedBadges: string[];
  totalTimeSpentSeconds: number;
  score: number;
  examScore?: number;
  examCompleted: boolean;
  examCompletedAt?: string;
  certificateId?: string;
}

export interface PdpaTopic {
  id: string;
  title: string;
  category: '11 Obligations' | 'DNC Rules' | 'NRIC & Guidelines' | 'Breach & Enforcement' | 'AI & Tech';
  shortSummary: string;
  detailedContent: string;
  sectionReference: string;
  doAndDonts: { do: string; dont: string }[];
  maxPenalty?: string;
}

export interface Flashcard {
  id: string;
  term: string;
  category: string;
  definition: string;
  example: string;
  pdpaRef: string;
}
