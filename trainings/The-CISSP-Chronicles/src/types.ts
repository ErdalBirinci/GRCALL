export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  scenarioText: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
}

export interface DomainBriefing {
  title: string;
  description: string;
  keyTopics: string[];
}

export interface Concept {
  term: string;
  def: string;
}

export interface Domain {
  id: string;
  title: string;
  weight: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  briefing: DomainBriefing;
  concepts: Concept[];
  questions: Question[];
  bossBattle: Question;
}

export interface GameState {
  currentView: 'INTRO' | 'DOMAIN_SELECT' | 'BRIEFING' | 'GLOSSARY' | 'FLASHCARDS' | 'MINDMAP' | 'TERM_QUIZ' | 'QUESTION' | 'FEEDBACK' | 'ACTIVE_RECALL' | 'MASTERY_QUIZ' | 'OUTRO' | 'REVIEW_MISTAKES';
  currentDomainIndex: number;
  currentQuestionIndex: number;
  isBossBattle: boolean;
  flashcardIndex: number;
  score: number;
  comboStreak: number;
  completedDomains: string[];
  domainScores: Record<string, number>;
  domainStartTimes: Record<string, number>;
  achievements: string[];
  showAchievement: { id: string, name: string, desc: string } | null;
  showBadgeUnlocked: string | null;
  lastAnswerCorrect: boolean | null;
  missedQuestions: Question[];
  timeRemaining: number;
}
