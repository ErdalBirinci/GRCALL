/**
 * NESA UAE Daily Missions Database
 * Rotating daily tasks for information assurance compliance training
 */

import { DailyMission } from '../types';

export const DAILY_MISSIONS_DATABASE: DailyMission[] = [
  {
    id: 'daily_m1_governance',
    title: 'M1 Governance & Strategy Check',
    subtitle: 'Management Controls — Information Security Policy',
    description: 'Verify your entity\'s security governance alignment with NESA IAS Section M1.',
    nesaRef: 'NESA M1.1 & M1.2',
    xpReward: 100,
    characterId: 'saeed',
    taskType: 'quiz',
    quizQuestion: {
      question: 'According to NESA IAS M1.1, how frequently must an entity\'s Information Security Policy be formally reviewed and approved by Senior Management?',
      options: [
        'Every 3 years or after major infrastructure changes',
        'At least annually, or when significant organizational changes occur',
        'Only when audited by the UAE Cyber Security Council',
        'Every 5 years during corporate restructuring'
      ],
      correctIndex: 1,
      explanation: 'NESA M1.1 requires Information Security Policies to be formally reviewed at least annually or when significant security/operational changes occur.'
    }
  },
  {
    id: 'daily_t2_access_control',
    title: 'T2 Access Control & Multi-Factor Guard',
    subtitle: 'Technical Controls — Identity & Access Management',
    description: 'Ensure privileged access control enforcement across CNI systems.',
    nesaRef: 'NESA T2.1 & T2.3',
    xpReward: 100,
    characterId: 'maya',
    taskType: 'quiz',
    quizQuestion: {
      question: 'Which authentication standard is strictly required by NESA T2.3 for all administrator remote access to CNI networks?',
      options: [
        'Single-factor password with at least 8 characters',
        'Multi-Factor Authentication (MFA) utilizing hardware tokens or authenticator apps',
        'SMS-only verification code',
        'IP whitelist without credential prompts'
      ],
      correctIndex: 1,
      explanation: 'NESA T2.3 mandates robust Multi-Factor Authentication (MFA) for remote administrative access to Critical National Infrastructure systems.'
    }
  },
  {
    id: 'daily_t1_network_segregation',
    title: 'T1 Network Perimeter Inspection',
    subtitle: 'Technical Controls — Network Architecture',
    description: 'Audit network zone separation between IT and OT/SCADA environments.',
    nesaRef: 'NESA T1.2 & T1.4',
    xpReward: 100,
    characterId: 'tariq',
    taskType: 'quiz',
    quizQuestion: {
      question: 'Under NESA T1.2, what component MUST bridge administrative corporate IT networks and operational SCADA/OT zones?',
      options: [
        'A direct Ethernet cable without filtering',
        'A Demilitarized Zone (DMZ) with stateful firewalls and explicit drop rules',
        'An open wireless router',
        'A shared database server without authentication'
      ],
      correctIndex: 1,
      explanation: 'NESA T1.2 mandates strict isolation and DMZ security controls between corporate IT systems and operational SCADA/OT environments.'
    }
  },
  {
    id: 'daily_m4_incident_clock',
    title: 'M4 Incident Response Preparedness',
    subtitle: 'Management Controls — Incident Handling',
    description: 'Test your emergency response time for Critical National Infrastructure alerts.',
    nesaRef: 'NESA M4.1 & M4.3',
    xpReward: 100,
    characterId: 'saeed',
    taskType: 'quiz',
    quizQuestion: {
      question: 'Under NESA Incident Response Standards, within what timeframe must a critical CNI cyber attack be reported to NESA/UAE Computer Emergency Response Team?',
      options: [
        'Within 24 hours of confirmation',
        'Within 7 business days',
        'Only at the end of the month in an audit report',
        'Within 30 calendar days'
      ],
      correctIndex: 0,
      explanation: 'NESA M4.3 specifies rapid notification protocols for high-severity cyber incidents affecting Critical National Infrastructure.'
    }
  },
  {
    id: 'daily_m2_risk_treatment',
    title: 'M2 Risk Assessment & Rating Drill',
    subtitle: 'Management Controls — Information Security Risk Management',
    description: 'Evaluate likelihood and impact matrices for CNI risk register compliance.',
    nesaRef: 'NESA M2.1 & M2.2',
    xpReward: 100,
    characterId: 'maya',
    taskType: 'quiz',
    quizQuestion: {
      question: 'What is the primary objective of a NESA Risk Treatment Plan (RTP)?',
      options: [
        'To eliminate 100% of all potential cybersecurity threats permanently',
        'To identify, prioritize, and assign ownership & timelines to mitigate risks below acceptable tolerance thresholds',
        'To hide vulnerabilities from external compliance auditors',
        'To replace technical security firewalls with paper contracts'
      ],
      correctIndex: 1,
      explanation: 'A Risk Treatment Plan (M2.2) defines formal risk mitigation steps, responsible owners, budget, and deadlines to achieve risk acceptance criteria.'
    }
  },
  {
    id: 'daily_t5_vulnerability_management',
    title: 'T5 Vulnerability Management Sweep',
    subtitle: 'Technical Controls — Patching & System Hardening',
    description: 'Review critical security patch SLA requirements for Tier 1 entities.',
    nesaRef: 'NESA T5.1 & T5.3',
    xpReward: 100,
    characterId: 'tariq',
    taskType: 'quiz',
    quizQuestion: {
      question: 'According to NESA T5.1 guidelines, how rapidly should zero-day or CVSS 9.0+ critical patches be deployed on internet-facing CNI infrastructure?',
      options: [
        'Within 30 to 90 days',
        'Immediately or within emergency maintenance windows (typically < 48-72 hours)',
        'During annual system upgrades',
        'Patching is optional if a firewall is enabled'
      ],
      correctIndex: 1,
      explanation: 'Critical vulnerabilities (CVSS 9.0+) present imminent exploitation risks to CNI and require expedited emergency patching schedules.'
    }
  },
  {
    id: 'daily_m6_compliance_audit',
    title: 'M6 Assurance & Third-Party Audit',
    subtitle: 'Management Controls — Compliance Monitoring',
    description: 'Verify supplier risk management and external compliance auditing.',
    nesaRef: 'NESA M6.1 & M6.3',
    xpReward: 100,
    characterId: 'saeed',
    taskType: 'quiz',
    quizQuestion: {
      question: 'What requirement does NESA M6.3 impose on third-party vendors and contractors accessing CNI environments?',
      options: [
        'Vendors must sign non-disclosure and security compliance agreements bound to NESA IAS standards',
        'Vendors are granted unrestricted super-user credentials',
        'Vendors do not require background checks or security controls',
        'Vendor access is unmonitored to ensure contract privacy'
      ],
      correctIndex: 0,
      explanation: 'NESA M6.3 mandates rigorous third-party risk management, requiring strict contractual security obligations and audit rights.'
    }
  }
];

/**
 * Gets today's Date string in YYYY-MM-DD format
 */
export const getTodayDateString = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Hash function to pick a deterministic mission from date string
 */
export const getDailyMissionForDate = (dateStr: string = getTodayDateString()): DailyMission => {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % DAILY_MISSIONS_DATABASE.length;
  return DAILY_MISSIONS_DATABASE[index];
};
