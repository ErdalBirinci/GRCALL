import { Badge } from '../types';

export const BADGES_DATABASE: Badge[] = [
  {
    id: 'nesa_rookie',
    title: 'Cyber Guardian Initialized',
    description: 'Enrolled in the NESA UAE Information Assurance Standards Training Simulation.',
    iconName: 'Shield',
    color: 'bg-yellow-400 text-black',
    condition: 'Start the simulation profile'
  },
  {
    id: 'tier_architect',
    title: 'Tier Specialist (T1-T4)',
    description: 'Mastered NESA Entity Applicability Tiers and successfully calculated CNI criticality.',
    iconName: 'Layers',
    color: 'bg-cyan-400 text-black',
    condition: 'Complete the Tier Calculator Tool'
  },
  {
    id: 'governance_master',
    title: 'Governance Gladiator',
    description: 'Mastered NESA Management Controls M1-M6 (Strategy, HR, Awareness, and RTPs).',
    iconName: 'Building',
    color: 'bg-amber-400 text-black',
    condition: 'Complete Episode 1'
  },
  {
    id: 'risk_strategist',
    title: 'Risk Treatment Expert',
    description: 'Constructed an optimal Risk Treatment Plan adhering to NESA M2.2 guidelines.',
    iconName: 'Target',
    color: 'bg-purple-400 text-black',
    condition: 'Solve the Risk Matrix Mini-Game'
  },
  {
    id: 'network_shield',
    title: 'Technical Shield Sentinel',
    description: 'Mastered NESA Technical Controls T1-T8 (IAM, Asset CMDB, Physical, and Encryption).',
    iconName: 'Lock',
    color: 'bg-emerald-400 text-black',
    condition: 'Complete Episode 2'
  },
  {
    id: 'firewall_master',
    title: 'Topology Tactician',
    description: 'Designed a compliant NESA segmented DMZ and isolated SCADA OT architecture.',
    iconName: 'Network',
    color: 'bg-indigo-400 text-black',
    condition: 'Complete the Network Topology Mini-Game'
  },
  {
    id: 'incident_first_responder',
    title: 'Crisis Commander',
    description: 'Successfully contained a live CNI ransomware attack while adhering to aeCERT reporting SLAs.',
    iconName: 'Zap',
    color: 'bg-rose-400 text-black',
    condition: 'Complete Episode 3 Incident Simulator'
  },
  {
    id: 'audit_defender',
    title: 'Audit Ready Legend',
    description: 'Defended control evidence flawlessly before Auditor Mansoor in the NESA Audit Room.',
    iconName: 'CheckCircle',
    color: 'bg-teal-400 text-black',
    condition: 'Complete Episode 4 Audit Defense'
  },
  {
    id: 'knowledge_vault',
    title: 'NESA Standards Scholar',
    description: 'Explored and studied detailed requirements in the NESA IAS Control Explorer Matrix.',
    iconName: 'BookOpen',
    color: 'bg-blue-400 text-black',
    condition: 'Inspect controls in the NESA Control Matrix'
  },
  {
    id: 'certified_guardian',
    title: 'NESA Certified Guardian',
    description: 'Scored 80% or higher on the official 25-question NESA Certification Exam.',
    iconName: 'Award',
    color: 'bg-yellow-500 text-black',
    condition: 'Pass the Final NESA Exam (>=80%)'
  },
  {
    id: 'perfect_score',
    title: 'Flawless Compliance CISO',
    description: 'Achieved a perfect 100% score on the 25-Question NESA Final Certification Exam!',
    iconName: 'Crown',
    color: 'bg-amber-300 text-black',
    condition: 'Score 100% on the Final Exam'
  },
  {
    id: 'marathon_defender',
    title: '45-Min Cyber Marathoner',
    description: 'Dedicated 45+ minutes of continuous deep learning to UAE National Electronic Security.',
    iconName: 'Clock',
    color: 'bg-pink-400 text-black',
    condition: 'Reach 45 minutes of training duration'
  },
  {
    id: 'daily_champion',
    title: 'Daily Compliance Champion',
    description: 'Completed a Daily NESA Information Assurance Mission and maintained an active streak.',
    iconName: 'Zap',
    color: 'bg-amber-400 text-black',
    condition: 'Complete a Daily NESA Mission'
  }
];
