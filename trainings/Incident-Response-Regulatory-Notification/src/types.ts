export type Role = "Tech" | "Legal" | "PR" | "CEO" | "DPA" | "System" | "Player";

export interface DecisionOption {
  id: string;
  text: string;
  complianceDelta: number;
  reputationDelta: number;
  feedback: string;
  nextSceneId: string | null; // if null, go to next module
}

export interface Scene {
  id: string;
  speaker: string;
  speakerRole: Role;
  dialogue: string;
  options?: DecisionOption[]; // if omitted, it's just a narrative beat, user clicks "Next"
  nextSceneId?: string | null; // used if options is omitted
  isActionable?: boolean;
}

export interface Module {
  id: string;
  title: string;
  scenes: Scene[];
}

export interface GameState {
  currentModuleIndex: number;
  currentSceneId: string;
  complianceScore: number;
  reputationScore: number;
  history: string[]; // array of chosen option ids
  isFinished: boolean;
}
