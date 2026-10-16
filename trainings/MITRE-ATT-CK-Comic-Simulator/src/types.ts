export type SceneType = 'narrative' | 'investigation' | 'quiz' | 'conclusion';

export interface Character {
  name: string;
  avatar: string; // URL or emoji/icon reference
  role: string;
}

export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
  mitreRef?: string; // e.g., T1566
}

export interface Scene {
  id: string;
  type: SceneType;
  title: string;
  content: string; // The dialogue or briefing
  speaker?: Character;
  
  // For investigation scenes
  logData?: string; 
  logType?: 'syslog' | 'eventlog' | 'network' | 'code';
  
  // For quiz scenes
  question?: string;
  choices?: Choice[];
  
  // For UI flavor
  backgroundStyle?: string;
  soundEffectText?: string; // e.g., "BZZZT!", "KABOOM!"
}

export interface Mission {
  id: string;
  title: string;
  tactic: string; // e.g., "Initial Access"
  tacticId: string; // e.g., "TA0001"
  description: string;
  scenes: Scene[];
}

export interface Course {
  title: string;
  missions: Mission[];
}
