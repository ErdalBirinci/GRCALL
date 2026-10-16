export interface EntraIDLog {
  id: string;
  timestamp: string;
  user: string;
  ipAddress: string;
  location: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  mfaStatus: 'Success' | 'Failed' | 'Not Required' | 'Bypassed';
  event: string;
}

export interface PurviewDLPLog {
  id: string;
  timestamp: string;
  user: string;
  fileName: string;
  sensitivityLabel: string;
  fileSizeMB: number;
  action: 'Downloaded' | 'Blocked' | 'Shared';
}

export interface PolicyDecision {
  targetUsers: string;
  riskLevel: string;
  action: string;
}

export interface EvaluationResult {
  score: number;
  message: string;
  technicalFeedback: string;
  riskReduction: {
    from: number;
    to: number;
  };
}
