import { Control, DashboardStats, Risk, Task } from '../types';

export const mockDashboardStats: DashboardStats = {
  complianceScore: 68,
  openRisks: 12,
  pendingTasks: 8,
  implementedControls: 24,
  totalControls: 39,
};

export const mockRisks: Risk[] = [
  {
    id: 'RSK-001',
    title: 'Biased Dataset Usage',
    description: 'Demographic imbalances in the training dataset leading to discrimination in model results.',
    category: 'Fairness',
    impact: 'Very High',
    likelihood: 'Medium',
    status: 'Open',
    mitigation: 'Regularly balancing and auditing datasets for demographic representation.',
  },
  {
    id: 'RSK-002',
    title: 'Lack of Black Box Model Transparency',
    description: 'The decision-making processes of the deep learning model used are not explainable.',
    category: 'Transparency',
    impact: 'High',
    likelihood: 'High',
    status: 'Under Review',
    mitigation: 'Integration of XAI (Explainable AI) techniques and use of model decision reporting trees.',
  },
  {
    id: 'RSK-003',
    title: 'Data Poisoning',
    description: 'Malicious actors feeding manipulated data to the model during continuous learning.',
    category: 'Security',
    impact: 'High',
    likelihood: 'Low',
    status: 'Closed',
    mitigation: 'Training data anomaly detection and data source validation processes.',
  },
  {
    id: 'RSK-004',
    title: 'Personal Data Breach',
    description: 'Personal data exposed during or as a result of AI system processing.',
    category: 'Privacy',
    impact: 'Very High',
    likelihood: 'Medium',
    status: 'Open',
    mitigation: 'Implementing data anonymization and differential privacy techniques.',
  },
];

export const mockControls: Control[] = [
  {
    id: 'CTRL-A2',
    code: 'A.2',
    name: 'AI System Development',
    domain: 'AI System Lifecycle',
    status: 'Partially Implemented',
    evidence: 'Development principles document is in draft stage.',
  },
  {
    id: 'CTRL-A3',
    code: 'A.3',
    name: 'Data and Information',
    domain: 'Data Governance',
    status: 'Implemented',
    evidence: 'Data governance policy v1.2 published.',
  },
  {
    id: 'CTRL-A4',
    code: 'A.4',
    name: 'Transparency and Explainability',
    domain: 'Operational Controls',
    status: 'Not Implemented',
    evidence: '',
  },
  {
    id: 'CTRL-A5',
    code: 'A.5',
    name: 'AI System Security',
    domain: 'Cybersecurity',
    status: 'Implemented',
    evidence: 'Regular security testing reports.',
  },
  {
    id: 'CTRL-A6',
    code: 'A.6',
    name: 'AI System Supplier Management',
    domain: 'Supply Chain',
    status: 'Partially Implemented',
    evidence: 'SLA updates ongoing.',
  },
];

export const mockTasks: Task[] = [
  {
    id: 'TSK-001',
    title: 'Preparation of AI System Impact Assessment (AISIA) Report',
    assignee: 'Ahmet Yilmaz',
    dueDate: '2026-07-01',
    status: 'In Progress',
    priority: 'High',
  },
  {
    id: 'TSK-002',
    title: 'AI Ethics Committee Meeting',
    assignee: 'Ayse Kaya',
    dueDate: '2026-06-20',
    status: 'Pending',
    priority: 'Medium',
  },
  {
    id: 'TSK-003',
    title: 'Audit of Dataset Anonymization Processes',
    assignee: 'Mehmet Demir',
    dueDate: '2026-06-18',
    status: 'Completed',
    priority: 'High',
  },
];

export const mockComplianceTrend = [
  { month: 'Jan', score: 30 },
  { month: 'Feb', score: 45 },
  { month: 'Mar', score: 52 },
  { month: 'Apr', score: 61 },
  { month: 'May', score: 65 },
  { month: 'Jun', score: 68 },
];
