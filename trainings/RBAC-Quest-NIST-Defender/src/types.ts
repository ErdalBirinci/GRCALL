export type Character = 'Commander Ada' | 'Rookie' | 'Hacker X' | 'System';

export type Dialogue = {
  id: string;
  character: Character;
  text: string;
  mood: 'normal' | 'excited' | 'warning' | 'thinking' | 'angry';
};

export type Quiz = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type Scene = {
  id: string;
  title: string;
  dialogues: Dialogue[];
  quiz?: Quiz;
};

export type Chapter = {
  id: string;
  title: string;
  description: string;
  scenes: Scene[];
};

export type SimulationTicket = {
  id: string;
  user: string;
  department: string;
  currentRoles: string[];
  requestedAction: string;
  targetResource: string;
  context: string;
  correctAction: 'Approve' | 'Deny';
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hint?: string;
};

export type ABACPolicy = {
  id: string;
  description: string;
  condition: string;
};

export type RBACPolicy = {
  roles: {
    id: string;
    name: string;
    permissions: string[];
    inherits?: string[];
  }[];
  sodPolicies: {
    id: string;
    type: 'Static' | 'Dynamic';
    roles: [string, string];
    description: string;
  }[];
  abacPolicies: ABACPolicy[];
};
