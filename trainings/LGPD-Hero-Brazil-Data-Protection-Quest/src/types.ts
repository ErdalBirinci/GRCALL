export interface UserProfile {
  name: string;
  avatar: string;
  title: string;
  xp: number;
  completedEpisodes: number[];
  badges: string[];
  examScore?: number;
  completedAt?: string;
}

export interface DialogueBubble {
  speaker: string;
  avatarMood: 'happy' | 'serious' | 'shocked' | 'thinking' | 'heroic';
  text: string;
  actionEffect?: string; // e.g. "BAM!", "ALERT!", "COMPLIANT!"
}

export interface ScenarioQuestion {
  id: string;
  question: string;
  context: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
    legalReference: string;
  }[];
}

export interface Episode {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  iconName: string;
  comicPanels: {
    title: string;
    dialogues: DialogueBubble[];
    bgGradient: string;
  }[];
  scenarios: ScenarioQuestion[];
}

export interface GlossaryTerm {
  term: string;
  ptTerm: string;
  definition: string;
  article: string;
  category: 'Core' | 'Roles' | 'Rights' | 'Principles' | 'Enforcement';
}
