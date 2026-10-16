export type AuditPhase =
  | "Setup"
  | "Stage 1 Document Review"
  | "Stage 2 Interviews"
  | "Audit Complete";

export interface Score {
  conformities: number;
  minorNCs: number;
  majorNCs: number;
  points: number;
}

export interface Evidence {
  id: string;
  title: string;
  description: string;
  type: "document" | "interview" | "observation";
  phaseCollected: AuditPhase;
  correctClause?: string;
  correctSeverity?: "conformity" | "minorNC" | "majorNC";
  isFlawed?: boolean;
}

export interface Note {
  id: string;
  timestampMinutes: number;
  content: string;
}

export interface RecordedFinding {
  id: string;
  evidenceId: string;
  evidenceTitle: string;
  severity: "conformity" | "minorNC" | "majorNC";
  clause: string;
  isCorrect: boolean;
  feedbackMessage: string;
}

export interface GameState {
  currentPhase: AuditPhase;
  elapsedTimeMinutes: number; // Virtual elapsed time in minutes
  maxTimeMinutes: number; // Maximum virtual time for the audit
  auditeePatience: number; // 0 to 100
  score: Score;
  collectedEvidence: Evidence[];
  notes: Note[];
  recordedFindings: RecordedFinding[];
  playerName: string;
  companyName: string;
  personalNotes: string;
  stressHistory: { time: number; stress: number }[];
}
