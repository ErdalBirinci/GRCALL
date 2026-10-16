import { UserProgress } from '../types';

export interface PathStep {
  id: string;
  type: 'chapter' | 'lab' | 'exam';
  title: string;
  subtitle: string;
  targetChapterId?: number;
  targetLabTab?: 'ca' | 'dlp' | 'xdr' | 'kql' | 'score';
  estimatedMinutes: number;
}

export interface LearningPath {
  id: string;
  title: string;
  domainKey: 'entra' | 'defender' | 'purview' | 'all';
  examWeight: string;
  badge: string;
  badgeColor: string;
  description: string;
  iconName: 'Shield' | 'Key' | 'Lock' | 'Award';
  steps: PathStep[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'identity-path',
    title: 'Identity & Access Management Track',
    domainKey: 'entra',
    examWeight: '25-30% of SC-900',
    badge: 'ENTRA ID MASTER',
    badgeColor: 'bg-cyan-300 text-black',
    description: 'Master Microsoft Entra ID, Authentication, Conditional Access, PIM, and Identity Governance.',
    iconName: 'Key',
    steps: [
      {
        id: 'id-step-1',
        type: 'chapter',
        title: 'Zero Trust & Identity Foundations',
        subtitle: 'Chapter 1: The Zero Trust Awakening',
        targetChapterId: 1,
        estimatedMinutes: 8,
      },
      {
        id: 'id-step-2',
        type: 'chapter',
        title: 'Entra ID & Identity Protection',
        subtitle: 'Chapter 2: Microsoft Entra Identity Safeguards',
        targetChapterId: 2,
        estimatedMinutes: 10,
      },
      {
        id: 'id-step-3',
        type: 'lab',
        title: 'Conditional Access Policy Engine',
        subtitle: 'Hands-on Lab: Enforce MFA & Block High-Risk Logins',
        targetLabTab: 'ca',
        estimatedMinutes: 5,
      },
      {
        id: 'id-step-4',
        type: 'lab',
        title: 'Compliance Score Identity Controls',
        subtitle: 'Hands-on Lab: SSPR & Admin MFA Hardening',
        targetLabTab: 'score',
        estimatedMinutes: 5,
      },
    ],
  },
  {
    id: 'security-path',
    title: 'Security Operations & Threat Protection Track',
    domainKey: 'defender',
    examWeight: '25-30% of SC-900',
    badge: 'SOC DEFENDER',
    badgeColor: 'bg-emerald-300 text-black',
    description: 'Master Defender XDR, incident response playbooks, Sentinel SIEM/SOAR, and KQL query forensics.',
    iconName: 'Shield',
    steps: [
      {
        id: 'sec-step-1',
        type: 'chapter',
        title: 'Shared Responsibility & Defense-in-Depth',
        subtitle: 'Chapter 1: The Zero Trust Awakening',
        targetChapterId: 1,
        estimatedMinutes: 8,
      },
      {
        id: 'sec-step-2',
        type: 'chapter',
        title: 'Defender XDR & Sentinel Operations',
        subtitle: 'Chapter 3: Defender XDR & Sentinel Operations',
        targetChapterId: 3,
        estimatedMinutes: 12,
      },
      {
        id: 'sec-step-3',
        type: 'lab',
        title: 'Defender XDR Incident Remediation',
        subtitle: 'Hands-on Lab: Isolate Endpoint & Reset Password',
        targetLabTab: 'xdr',
        estimatedMinutes: 5,
      },
      {
        id: 'sec-step-4',
        type: 'lab',
        title: 'Sentinel KQL Forensics Console',
        subtitle: 'Hands-on Lab: Query Failed Logins & Anomaly Travels',
        targetLabTab: 'kql',
        estimatedMinutes: 6,
      },
    ],
  },
  {
    id: 'compliance-path',
    title: 'Compliance, Privacy & Governance Track',
    domainKey: 'purview',
    examWeight: '25-30% of SC-900',
    badge: 'PURVIEW GUARDIAN',
    badgeColor: 'bg-purple-300 text-black',
    description: 'Master Microsoft Purview, Sensitivity Labels, Data Loss Prevention (DLP), eDiscovery, and Audit.',
    iconName: 'Lock',
    steps: [
      {
        id: 'comp-step-1',
        type: 'chapter',
        title: 'Purview Compliance & Governance',
        subtitle: 'Chapter 4: Purview Compliance & Governance',
        targetChapterId: 4,
        estimatedMinutes: 10,
      },
      {
        id: 'comp-step-2',
        type: 'lab',
        title: 'Purview Data Loss Prevention (DLP)',
        subtitle: 'Hands-on Lab: Test Sensitive Information Type Rules',
        targetLabTab: 'dlp',
        estimatedMinutes: 5,
      },
      {
        id: 'comp-step-3',
        type: 'lab',
        title: 'Compliance Manager Score Engine',
        subtitle: 'Hands-on Lab: Implement Audit & Resource Locks',
        targetLabTab: 'score',
        estimatedMinutes: 5,
      },
    ],
  },
  {
    id: 'all-mastery-path',
    title: 'Complete SC-900 Certification Sprint',
    domainKey: 'all',
    examWeight: '100% Full Syllabus',
    badge: 'SC-900 MASTER',
    badgeColor: 'bg-amber-300 text-black',
    description: 'Follow the full official Microsoft recommended sequence covering all 4 exam domains to guarantee exam readiness.',
    iconName: 'Award',
    steps: [
      {
        id: 'master-step-1',
        type: 'chapter',
        title: 'Domain 1: Zero Trust Foundations',
        subtitle: 'Chapter 1: The Zero Trust Awakening',
        targetChapterId: 1,
        estimatedMinutes: 8,
      },
      {
        id: 'master-step-2',
        type: 'chapter',
        title: 'Domain 2: Entra ID & Identity Safeguards',
        subtitle: 'Chapter 2: Microsoft Entra Identity Safeguards',
        targetChapterId: 2,
        estimatedMinutes: 10,
      },
      {
        id: 'master-step-3',
        type: 'lab',
        title: 'Conditional Access Lab',
        subtitle: 'Hands-on Lab: Policy Simulation',
        targetLabTab: 'ca',
        estimatedMinutes: 5,
      },
      {
        id: 'master-step-4',
        type: 'chapter',
        title: 'Domain 3: Defender XDR & Sentinel Operations',
        subtitle: 'Chapter 3: Defender XDR & Sentinel Operations',
        targetChapterId: 3,
        estimatedMinutes: 12,
      },
      {
        id: 'master-step-5',
        type: 'lab',
        title: 'Defender XDR Incident Remediation Lab',
        subtitle: 'Hands-on Lab: Response Automation',
        targetLabTab: 'xdr',
        estimatedMinutes: 5,
      },
      {
        id: 'master-step-6',
        type: 'chapter',
        title: 'Domain 4: Purview Compliance & Governance',
        subtitle: 'Chapter 4: Purview Compliance & Governance',
        targetChapterId: 4,
        estimatedMinutes: 10,
      },
      {
        id: 'master-step-7',
        type: 'lab',
        title: 'Purview DLP Engine Lab',
        subtitle: 'Hands-on Lab: Data Loss Prevention',
        targetLabTab: 'dlp',
        estimatedMinutes: 5,
      },
      {
        id: 'master-step-8',
        type: 'exam',
        title: 'Official Full Practice Exam',
        subtitle: '120 Qs Timed Exam Simulator',
        estimatedMinutes: 180,
      },
    ],
  },
];

export function isStepCompleted(step: PathStep, progress: UserProgress): boolean {
  if (step.type === 'chapter' && step.targetChapterId) {
    return progress.completedChapterIds.includes(step.targetChapterId);
  }
  if (step.type === 'lab' && step.targetLabTab) {
    // Check if lab score recorded or if scores exist
    const labScore = progress.labScores[step.targetLabTab];
    return labScore !== undefined && labScore >= 70;
  }
  if (step.type === 'exam') {
    return (progress.examHighScore ?? 0) >= 70;
  }
  return false;
}

export function getPathProgress(path: LearningPath, progress: UserProgress): {
  completedSteps: number;
  totalSteps: number;
  percentage: number;
  nextStep?: PathStep;
} {
  const totalSteps = path.steps.length;
  let completedSteps = 0;
  let nextStep: PathStep | undefined = undefined;

  for (const step of path.steps) {
    if (isStepCompleted(step, progress)) {
      completedSteps++;
    } else if (!nextStep) {
      nextStep = step;
    }
  }

  const percentage = Math.round((completedSteps / totalSteps) * 100);
  return { completedSteps, totalSteps, percentage, nextStep };
}
