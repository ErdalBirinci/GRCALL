export type EvidenceType = 'email' | 'server_log' | 'policy_snippet';

export interface Evidence {
  type: EvidenceType;
  content: string;
  sender?: string;
  timestamp?: string;
  title?: string;
}

export interface Clue {
  id: number;
  text: string;
  anomalyString: string;
}

export interface RedHerring {
  id: number;
  text: string;
  anomalyString: string;
}

export interface LiveComm {
  id: number;
  triggerType: 'time' | 'clue';
  triggerValue: number;
  sender: string;
  message: string;
}

export interface Case {
  date: string;
  theme: string;
  evidenceDump: Evidence[];
  clues: Clue[];
  redHerrings?: RedHerring[];
  liveComms?: LiveComm[];
  verdict: string;
  remediationAdvice?: string;
}


