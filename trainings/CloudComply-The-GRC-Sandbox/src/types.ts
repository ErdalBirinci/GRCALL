export interface ComplianceScores {
  soc2: number;
  hipaa: number;
  iso27001: number;
}

export interface Vulnerability {
  id: string;
  title: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Discovered' | 'Remediated';
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  frameworks?: string[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  detail: string;
  status: 'success' | 'warning' | 'error' | 'info';
}


export interface ScenarioHistoryEntry {
  id: string;
  scenarioName: string;
  startTime: number;
  endTime: number;
  durationMs: number;
  finalScores: ComplianceScores;
  pointsEarned: number;
}


export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: 'award' | 'shield' | 'trophy' | 'zap' | 'star' | 'lock';
  earnedAt: number;
}

export interface GameState {
  activeScenario: string | null;
  scenarioStatus: 'idle' | 'in-progress' | 'completed';
  scenarioStartTime: number | null;
  scenarioEndTime: number | null;
  complianceScores: ComplianceScores;
  vulnerabilities: Vulnerability[];
  tasks: Task[];
  sessionPoints: number;
  auditLogs: AuditLog[];
  scenarioHistory: ScenarioHistoryEntry[];
  badges: Badge[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}
