import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'shared_responsibility_master',
    title: 'Matrix Master (ISO 27017 CLD.6.3.1)',
    description: 'Successfully mapped security duties across IaaS, PaaS, and SaaS in Chapter 1!',
    icon: '⚡',
    unlocked: false,
  },
  {
    id: 'hypervisor_guardian',
    title: 'Hypervisor Guardian (CLD.9.5.1)',
    description: 'Hardened VM instances, hypervisors, and logging isolated in Chapter 2!',
    icon: '🛡️',
    unlocked: false,
  },
  {
    id: 'pii_shield_defender',
    title: 'PII Shield Defender (ISO 27018 A.2.1)',
    description: 'Blocked unauthorized advertising traps and defended customer PII in Chapter 3!',
    icon: '🔒',
    unlocked: false,
  },
  {
    id: 'crisis_commander',
    title: 'Crisis Response Officer (A.4.2 & A.5.1)',
    description: 'Navigated sub-processor breaches and subpoena notifications in Chapter 4!',
    icon: '🚨',
    unlocked: false,
  },
  {
    id: 'lead_auditor_pro',
    title: 'ISO Lead Auditor (Case File Mastery)',
    description: 'Evaluated enterprise cloud case files and issued findings in Chapter 5!',
    icon: '🔍',
    unlocked: false,
  },
  {
    id: 'iso_27017_27018_master',
    title: 'ISO 27017 & 27018 Certified Master',
    description: 'Passed the Grand Master Certification Exam with 80%+ score!',
    icon: '🏆',
    unlocked: false,
  },
  {
    id: 'perfect_score',
    title: 'Grand Perfectionist',
    description: 'Achieved a flawless 100% score on the Grand Master Certification Exam!',
    icon: '⭐',
    unlocked: false,
  },
  {
    id: 'marathon_cloud_hero',
    title: 'Cloud Marathon Hero (45+ Min Engaged)',
    description: 'Dedicated 45+ minutes of active learning to master ISO 27017 & 27018!',
    icon: '⏳',
    unlocked: false,
  },
];
