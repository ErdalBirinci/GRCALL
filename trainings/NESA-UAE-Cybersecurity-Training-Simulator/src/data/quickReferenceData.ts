/**
 * Quick Reference Data for NESA IAS Compliance & Final Exam Preparation
 */

export interface GlossaryTerm {
  acronym: string;
  fullName: string;
  category: 'Governance' | 'Technical' | 'Incident & Operations' | 'Regulatory';
  definition: string;
  nesaReference: string;
}

export interface ExamFlashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
  keyTakeaway: string;
}

export interface DomainOverview {
  code: string;
  title: string;
  type: 'Management' | 'Technical';
  summary: string;
  mandatoryHighlights: string[];
}

export const GLOSSARY_DATABASE: GlossaryTerm[] = [
  {
    acronym: 'CNI',
    fullName: 'Critical National Infrastructure',
    category: 'Regulatory',
    definition: 'Physical or virtual assets, networks, and systems so vital to the UAE that their disruption or destruction would severely impact national security, economy, or public health.',
    nesaReference: 'UAE Cyber Security Council Guidelines'
  },
  {
    acronym: 'IAS',
    fullName: 'Information Assurance Standards',
    category: 'Regulatory',
    definition: 'The official set of security controls established by NESA to mandate baseline and enhanced security practices across government and CNI entities.',
    nesaReference: 'NESA IAS Baseline v1.1'
  },
  {
    acronym: 'CISO',
    fullName: 'Chief Information Security Officer',
    category: 'Governance',
    definition: 'Senior executive designated under NESA M1.1 responsible for leading the entity\'s security strategy, policy enforcement, and regulatory compliance.',
    nesaReference: 'NESA M1.1 Governance'
  },
  {
    acronym: 'RTP',
    fullName: 'Risk Treatment Plan',
    category: 'Governance',
    definition: 'A formal document (M2.2) defining specific risk mitigation controls, target dates, allocated budgets, assigned owners, and formal residual risk sign-offs.',
    nesaReference: 'NESA M2.2 Risk Management'
  },
  {
    acronym: 'MFA',
    fullName: 'Multi-Factor Authentication',
    category: 'Technical',
    definition: 'Authentication mechanism requiring two or more independent credentials (something you know, have, or are). Mandatory under T2.1 for all remote and privileged access.',
    nesaReference: 'NESA T2.1 Access Control'
  },
  {
    acronym: 'PAM',
    fullName: 'Privileged Access Management',
    category: 'Technical',
    definition: 'Solutions and controls used to vault, audit, and monitor high-privilege administrator accounts, prohibiting unmonitored generic root access.',
    nesaReference: 'NESA T2.2 Privileged Access'
  },
  {
    acronym: 'DMZ',
    fullName: 'Demilitarized Zone',
    category: 'Technical',
    definition: 'A isolated physical or logical subnet separating internal corporate IT networks from untrusted external networks or operational SCADA zones.',
    nesaReference: 'NESA T5.1 Network Architecture'
  },
  {
    acronym: 'SCADA / OT',
    fullName: 'Supervisory Control & Data Acquisition / Operational Technology',
    category: 'Technical',
    definition: 'Hardware and software systems that monitor and control industrial processes (power grids, water utilities, oil & gas refineries). Requires strict network isolation under NESA.',
    nesaReference: 'NESA T5.1 OT Isolation'
  },
  {
    acronym: 'SIEM',
    fullName: 'Security Information and Event Management',
    category: 'Incident & Operations',
    definition: 'Centralized security software platform that collects, correlates, and analyzes security event logs across all network endpoints in real-time.',
    nesaReference: 'NESA T7.1 Monitoring'
  },
  {
    acronym: 'SOC',
    fullName: 'Security Operations Center',
    category: 'Incident & Operations',
    definition: 'A dedicated 24/7 team and command center responsible for monitoring, detecting, and responding to security incidents.',
    nesaReference: 'NESA T7.1 SOC Operations'
  },
  {
    acronym: 'RTO',
    fullName: 'Recovery Time Objective',
    category: 'Incident & Operations',
    definition: 'The maximum acceptable duration of system outage following a disaster before CNI service restoration is achieved.',
    nesaReference: 'NESA T8.1 Disaster Recovery'
  },
  {
    acronym: 'RPO',
    fullName: 'Recovery Point Objective',
    category: 'Incident & Operations',
    definition: 'The maximum acceptable age of data files that must be restored from backup storage to resume operations.',
    nesaReference: 'NESA T8.1 Data Backups'
  },
  {
    acronym: 'CAPA',
    fullName: 'Corrective Action and Preventive Action',
    category: 'Governance',
    definition: 'A systematic tracking log documenting remediation actions, root cause analysis, and deadlines for security audit findings.',
    nesaReference: 'NESA M5.1 Compliance Audit'
  },
  {
    acronym: 'aeCERT',
    fullName: 'UAE Computer Emergency Response Team',
    category: 'Regulatory',
    definition: 'The national cyber security agency responsible for coordinating incident response and receiving mandatory CNI breach alerts.',
    nesaReference: 'NESA M4.3 / T7.1 Incident Reporting'
  }
];

export const EXAM_FLASHCARDS_DATABASE: ExamFlashcard[] = [
  {
    id: 'flash_1',
    category: 'Governance (M1)',
    question: 'How frequently must an entity\'s Information Security Policy be formally reviewed and approved by Executive Management?',
    answer: 'At least annually, or immediately following significant organizational, technical, or regulatory changes.',
    keyTakeaway: 'Annual review is mandatory under NESA M1.1.'
  },
  {
    id: 'flash_2',
    category: 'Risk Management (M2)',
    question: 'Who must formally sign off on residual risks that exceed the organization\'s standard risk appetite?',
    answer: 'The Chief Executive Officer (CEO) or top executive leadership must formally accept residual critical risks.',
    keyTakeaway: 'Residual risk sign-off cannot be delegated below executive level.'
  },
  {
    id: 'flash_3',
    category: 'HR Security (M4)',
    question: 'What is the required timeline for revoking system access upon employee termination?',
    answer: 'Immediate revocation (within 0 hours for hostile departures, or <= 24 hours for standard exit procedures).',
    keyTakeaway: 'Active Directory disable timestamps are audited against HR exit logs.'
  },
  {
    id: 'flash_4',
    category: 'Access Control (T2)',
    question: 'When is Multi-Factor Authentication (MFA) mandatory under NESA IAS standards?',
    answer: 'MFA is strictly mandatory for all remote access (VPN, O365, Cloud) and administrative system management.',
    keyTakeaway: 'Single-factor authentication on VPNs results in an automatic audit failure.'
  },
  {
    id: 'flash_5',
    category: 'Network Security (T5)',
    question: 'What rule applies to bridging corporate IT networks with operational SCADA/OT networks?',
    answer: 'Direct connections are strictly prohibited. Isolation via a DMZ with next-generation stateful firewalls is mandatory.',
    keyTakeaway: 'Never permit direct routing between IT and OT industrial zones.'
  },
  {
    id: 'flash_6',
    category: 'Vulnerability Management (T4)',
    question: 'What is the recommended SLA for applying Critical (CVSS 9.0+) patches on internet-facing systems?',
    answer: 'Emergency deployment within 7 days (or immediately within 48-72 hours for zero-day threats).',
    keyTakeaway: 'Critical vulnerabilities require expedited emergency patching schedules.'
  },
  {
    id: 'flash_7',
    category: 'Backup & DR (T8)',
    question: 'What backup strategy protects against ransomware data encryption?',
    answer: 'The 3-2-1 strategy with air-gapped, immutable write-once read-many (WORM) backup storage.',
    keyTakeaway: 'Backups must be isolated and protected against administrative modification.'
  },
  {
    id: 'flash_8',
    category: 'Incident Reporting (T7)',
    question: 'To whom must critical CNI cyber incidents be reported, and within what SLA?',
    answer: 'Reported to aeCERT / UAE Cyber Security Council within 24 hours of confirmation.',
    keyTakeaway: 'Rapid official notification is required for high-severity breaches.'
  }
];

export const DOMAIN_OVERVIEWS: DomainOverview[] = [
  {
    code: 'M1 - M6',
    title: 'Management Controls (Governance & Program Management)',
    type: 'Management',
    summary: 'Establishes organizational security leadership, risk appetite, policy governance, HR controls, third-party management, and security awareness programs.',
    mandatoryHighlights: [
      'CISO appointment & annual policy sign-off',
      'Information Security Steering Committee (ISSC) quarterly meetings',
      'Mandatory annual security awareness & phishing simulations',
      'HR background checks & immediate access revocation'
    ]
  },
  {
    code: 'T1 - T8',
    title: 'Technical Controls (Infrastructure, Access & Resilience)',
    type: 'Technical',
    summary: 'Defines enforced technical safeguards across asset management, IAM, physical security, vulnerability management, network architecture, SDLC, SOC monitoring, and DR backups.',
    mandatoryHighlights: [
      'Comprehensive asset CMDB & data classification',
      'Mandatory MFA for remote access & PAM for admins',
      'IT / SCADA network DMZ isolation',
      'Immutable air-gapped backups (3-2-1 rule)',
      '24/7 SIEM monitoring & 24h breach reporting'
    ]
  }
];
