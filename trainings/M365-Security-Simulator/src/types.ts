export type Character = 'Captain Security' | 'The Hacker' | 'Narrator' | 'SysAdmin Sam' | 'User';

export type PanelType = 'story' | 'scenario' | 'quiz' | 'conclusion';

export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  nextPanelId?: string;
}

export interface PanelData {
  id: string;
  type: PanelType;
  character?: Character;
  title?: string;
  content: string;
  expertInsight?: string;
  imageIcon?: string; // Icon name string
  expression?: 'happy' | 'concerned' | 'serious' | 'angry' | 'default';
  choices?: Choice[];
  points?: number;
  nextPanelId?: string;
  secret?: { id: string; name: string; description: string };
}

export interface ModuleData {
  id: string;
  title: string;
  description: string;
  color: string; // Tailwind color class for theme
  type?: 'standard' | 'challenge';
  timeLimit?: number; // In seconds
  panels: PanelData[];
}

export interface CourseData {
  modules: ModuleData[];
}

export interface SavedMission {
  id: string; // unique id, could be timestamp
  moduleId: string;
  moduleTitle: string;
  panelIndex: number;
  panelTitle: string;
  date: string; // ISO date string
}
