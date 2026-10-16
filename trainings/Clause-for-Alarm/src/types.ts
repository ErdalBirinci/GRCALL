export interface PolicyDocument {
  id: string;
  title: string;
  content: string;
}

export interface Contradiction {
  id: string;
  doc1Id: string;
  doc2Id: string;
  snippet1: string;
  snippet2: string;
  explanation: string;
  codePiece: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  documents: PolicyDocument[];
  contradictions: Contradiction[];
  keypadCode: string;
}
