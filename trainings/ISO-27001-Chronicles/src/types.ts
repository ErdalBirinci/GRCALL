export type StatChange = { security: number; budget: number; morale: number };

export type Choice = {
  id: string;
  text: string;
  nextSceneId: string;
  statChange?: StatChange;
  feedback?: string; // Shown after selecting
  isoRef?: string; // E.g., "Clause 4.1"
};

export type SceneType = 'dialogue' | 'decision' | 'investigation' | 'document-review' | 'title' | 'end';

export type Character = 'Alex' | 'Boss' | 'Hacker' | 'Auditor' | 'Employee' | 'Narrator';

export type Scene = {
  id: string;
  type: SceneType;
  character?: Character;
  text: string;
  nextSceneId?: string; // For dialogue/title scenes
  choices?: Choice[]; // For decision/document-review scenes
  investigationItems?: {
    id: string;
    label: string;
    icon: string;
    isViolation: boolean;
    feedback: string;
    isoRef: string;
  }[]; // For investigation scenes
  isoKnowledge?: {
    title: string;
    content: string;
  }; // Educational popup content based on the PDF
  background?: string; // CSS class for background color
};

export interface GameState {
  currentSceneId: string;
  security: number;
  budget: number;
  morale: number;
  history: string[];
  investigatedItems: string[];
}
