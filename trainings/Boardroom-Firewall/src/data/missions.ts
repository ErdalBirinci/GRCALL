import { CismDomain } from '../types';

export type MissionType = 'solve_domain' | 'survive_days' | 'reach_metric' | 'keep_metric_below';

export interface Mission {
  id: string;
  description: string;
  type: MissionType;
  target: number;
  current: number;
  rewardXP: number;
  completed: boolean;
  domain?: CismDomain;
  metric?: 'executiveBuyIn' | 'budget' | 'securityPosture' | 'riskLevel';
}

export const MISSION_TEMPLATES: Omit<Mission, 'current' | 'completed'>[] = [
  {
    id: 'm_survive_5',
    description: 'Survive 5 days without getting fired',
    type: 'survive_days',
    target: 5,
    rewardXP: 100,
  },
  {
    id: 'm_survive_10',
    description: 'Survive 10 days (Complete a standard run)',
    type: 'survive_days',
    target: 10,
    rewardXP: 300,
  },
  {
    id: 'm_risk_manage',
    description: 'Correctly solve 2 Risk Management scenarios',
    type: 'solve_domain',
    domain: CismDomain.RiskManagement,
    target: 2,
    rewardXP: 150,
  },
  {
    id: 'm_gov_manage',
    description: 'Correctly solve 2 Governance scenarios',
    type: 'solve_domain',
    domain: CismDomain.Governance,
    target: 2,
    rewardXP: 150,
  },
  {
    id: 'm_inc_manage',
    description: 'Correctly solve 2 Incident Management scenarios',
    type: 'solve_domain',
    domain: CismDomain.IncidentManagement,
    target: 2,
    rewardXP: 150,
  },
  {
    id: 'm_prog_manage',
    description: 'Correctly solve 2 Program Management scenarios',
    type: 'solve_domain',
    domain: CismDomain.ProgramManagement,
    target: 2,
    rewardXP: 150,
  },
  {
    id: 'm_reach_exec',
    description: 'Reach 80% Executive Buy-In',
    type: 'reach_metric',
    metric: 'executiveBuyIn',
    target: 80,
    rewardXP: 200,
  },
  {
    id: 'm_reach_sec',
    description: 'Reach 80% Security Posture',
    type: 'reach_metric',
    metric: 'securityPosture',
    target: 80,
    rewardXP: 200,
  },
  {
    id: 'm_keep_risk',
    description: 'Finish a day with Risk Level below 20%',
    type: 'keep_metric_below',
    metric: 'riskLevel',
    target: 20,
    rewardXP: 250,
  }
];

export function getRandomMissions(count: number): Mission[] {
  const shuffled = [...MISSION_TEMPLATES].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map(m => ({
    ...m,
    current: 0,
    completed: false
  }));
}
