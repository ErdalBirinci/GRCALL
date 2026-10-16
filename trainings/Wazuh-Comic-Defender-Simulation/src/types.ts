export type ViewType = 'comic' | 'terminal' | 'quiz' | 'dashboard' | 'multi-step-dashboard';

export interface Character {
  id: string;
  name: string;
  role: 'hero' | 'villain' | 'system' | 'user';
  color: string;
  icon: string;
}

export interface Dialog {
  characterId: string;
  text: string;
  position?: 'left' | 'right' | 'center';
}

export interface PanelChoice {
  id: string;
  text: string;
  resultingDialog: Dialog[];
  difficultyModifier?: 'easy' | 'hard';
}

export interface PanelDef {
  id: string;
  imageOrIcon: string;
  bgColor: string;
  dialogs: Dialog[];
  choices?: PanelChoice[];
  caption?: string;
}

export interface TerminalTask {
  expectedCommand: string;
  successOutput: string;
  errorOutput: string;
  hint: string;
  initialLines?: string[];
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizTask {
  question: string;
  options: QuizOption[];
}

export interface DashboardTask {
  instruction: string;
  alerts: any[];
  targetAlertId: string;
  successMessage: string;
}

export interface MultiStepDashboardStep {
  instruction: string;
  alerts: any[];
  targetAlertId: string;
  remediationCommand: string; // terminal command to fix it
  successMessage: string;
}

export interface MultiStepDashboardTask {
  steps: MultiStepDashboardStep[];
}

export interface Scene {
  id: string;
  title: string;
  viewType: ViewType;
  panels?: PanelDef[];
  terminal?: TerminalTask;
  quiz?: QuizTask;
  dashboard?: DashboardTask;
  multiStepDashboard?: MultiStepDashboardTask;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  scenes: Scene[];
}
