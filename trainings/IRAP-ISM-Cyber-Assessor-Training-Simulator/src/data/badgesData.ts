import { Badge } from '../types';

export const ALL_BADGES: Badge[] = [
  {
    id: 'badge-recruit',
    title: 'ACSC Recruit',
    description: 'Completed Chapter 1: Introduction to ASD, ACSC, and Protective Security Classifications.',
    icon: 'Shield',
    unlocked: false
  },
  {
    id: 'badge-e8',
    title: 'E8 Strategist',
    description: 'Mastered the Essential Eight mitigation strategies and Maturity Levels ML1-ML3.',
    icon: 'Zap',
    unlocked: false
  },
  {
    id: 'badge-ism',
    title: 'ISM Detective',
    description: 'Explored deep-dive ISM control domains across Governance, Physical, Personnel, and Cryptography.',
    icon: 'FileSearch',
    unlocked: false
  },
  {
    id: 'badge-audit',
    title: 'Audit Lead',
    description: 'Mastered Phase 1 and Phase 2 IRAP assessment lifecycles.',
    icon: 'CheckCircle2',
    unlocked: false
  },
  {
    id: 'badge-hero',
    title: 'Aussie Cyber Hero',
    description: 'Successfully navigated real-world Australian government case study missions.',
    icon: 'Award',
    unlocked: false
  },
  {
    id: 'badge-inspector',
    title: 'Master IRAP Inspector',
    description: 'Completed the Evidence Analysis Workbench and verified technical audit artifacts.',
    icon: 'SearchCheck',
    unlocked: false
  },
  {
    id: 'badge-cert',
    title: 'IRAP Certified Assessor',
    description: 'Passed the final IRAP Master Exam with a score of 80% or higher.',
    icon: 'GraduationCap',
    unlocked: false
  }
];
