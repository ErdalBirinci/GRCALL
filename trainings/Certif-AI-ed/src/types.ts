export type User = {
  firstName: string;
  lastName: string;
  role: string;
};

export type TaskStatus = 'implemented' | 'in-progress' | 'not-started';

export type Risk = {
  id: string;
  title: string;
  description: string;
  category: 'Fairness' | 'Transparency' | 'Privacy' | 'Safety' | 'Security' | 'Accountability';
  impact: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High';
  likelihood: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High';
  status: 'Open' | 'Under Review' | 'Closed';
  mitigation: string;
};

export type Control = {
  id: string;
  code: string;
  name: string;
  domain: string;
  status: 'Implemented' | 'Partially Implemented' | 'Not Implemented' | 'Not Applicable';
  evidence?: string;
};

export type Task = {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
};

export type DashboardStats = {
  complianceScore: number;
  openRisks: number;
  pendingTasks: number;
  implementedControls: number;
  totalControls: number;
};

export type DocumentVersion = {
  version: string;
  createdAt: string;
  author: string;
  changeLog: string;
};

export type Document = {
  id: string;
  title: string;
  type: 'Policy' | 'AuditLog';
  status: 'Draft' | 'Published' | 'Archived';
  versions: DocumentVersion[];
};

export type Stakeholder = {
  id: string;
  name: string;
  role: string;
  interest: 'Low' | 'Medium' | 'High';
  influence: 'Low' | 'Medium' | 'High';
};

export type AuditSchedule = {
  id: string;
  title: string;
  date: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
};

export type EvidenceStatus = 'Pending' | 'Verified' | 'Non-Conforming';

export type EventHistoryItem = {
  day: number;
  eventTitle: string;
  chosenOption: string;
  xpEffect: number;
  budgetEffect: number;
  moraleEffect: number;
};

export type GameState = {
  xp: number;
  level: number;
  budget: number;
  morale: number;
  day: number;
  achievements: string[];
  eventHistory: EventHistoryItem[];
};

export type GameEvent = {
  id: string;
  title: string;
  description: string;
  options: {
    label: string;
    xpEffect: number;
    budgetEffect: number;
    moraleEffect: number;
  }[];
};
