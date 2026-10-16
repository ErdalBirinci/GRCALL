export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface DeepDive {
  id: string;
  title: string;
  content: string[];
}

export interface Choice {
  id: string;
  text: string;
  consequenceText: string;
  scoreChange: number;
  nextSceneId: string | 'NEXT_CHAPTER' | 'GAME_OVER' | 'VICTORY';
}

export interface Scene {
  id: string;
  characterEmoji: string;
  characterName: string;
  dialogue: string;
  narration: string;
  backgroundClass: string;
  choices: Choice[];
  deepDiveId?: string;
  takeaway?: string;
  hint?: string;
}

export interface KnowledgeCheck {
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  scenes: Scene[];
  knowledgeCheck?: KnowledgeCheck;
}

export interface GameEvent {
  sceneId: string;
  chapterTitle: string;
  choiceText: string;
  consequenceText: string;
  scoreChange: number;
  timeLogged: number;
}

export interface GameState {
  status: 'intro' | 'playing' | 'knowledge_check' | 'game_over' | 'victory';
  currentChapterIndex: number;
  currentSceneId: string;
  score: number;
  readDeepDives: string[];
  unlockedAchievements: string[];
  completedScenes: string[];
  events: GameEvent[];
  completedMilestones: string[];
}
