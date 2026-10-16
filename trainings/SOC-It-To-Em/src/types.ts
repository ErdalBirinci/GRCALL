export interface Choice {
  text: string;
  modifiers: {
    compliance?: number;
    engineering?: number;
    budget?: number;
    salesPressure?: number;
  };
  set_flags?: Record<string, boolean>;
  require_flags?: Record<string, boolean>;
  next_node_id: string;
}

export interface Evidence {
  sender: string;
  subject: string;
  body: string;
}

export interface NarrativeNode {
  id: string;
  narrative_text: string;
  evidence_content: Evidence | null;
  choices: Choice[];
}

export interface GameState {
  compliance: number;
  engineering: number;
  budget: number;
  salesPressure: number;
  currentNodeId: string;
  turnCount: number;
  flags: Record<string, boolean>;
  history: { turn: number; text: string; choice?: string }[];
}
