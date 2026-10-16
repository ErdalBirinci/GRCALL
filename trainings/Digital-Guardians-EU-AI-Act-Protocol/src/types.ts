export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Scene {
  id: string;
  character?: 'Lex' | 'Nova' | 'Narrator';
  title?: string;
  content: string[]; // Array of paragraphs to simulate long reading
  articleReference?: string;
  question?: string;
  choices?: Choice[];
}

export interface Chapter {
  id: string;
  title: string;
  scenes: Scene[];
}

export interface Course {
  title: string;
  description: string;
  chapters: Chapter[];
}

export interface UserState {
  name: string;
  role: string;
  score: number;
  chapterIndex: number;
  sceneIndex: number;
}
