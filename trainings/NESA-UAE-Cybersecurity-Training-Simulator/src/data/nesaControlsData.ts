import { NesaControl } from '../types';

export const NESA_CONTROLS_DATABASE: NesaControl[] = [
  // --- MANAGEMENT CONTROLS (M1 - M6) ---
  {
    id: 'M1.1',
    domain: 'Management',
    category: 'Information Security Governance',
    title: 'Information Security Charter & Strategy',
    description: 'Establish an approved Information Security Strategy aligned with entity objectives and NESA regulations.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Board/Executive leadership formal approval of Security Charter',
      'Annual strategy review and metric alignment',
      'Designation of Chief Information Security Officer (CISO)'
    ],
    evidenceRequired: 'Signed Information Security Policy, Charter document, Board minutes',
    auditCheckTip: 'Auditors look for explicit sign-off from top management within the last 12 months.'
  },
  {
    id: 'M1.2',
    domain: 'Management',
    category: 'Information Security Governance',
    title: 'Roles, Responsibilities & Steering Committee',
    description: 'Define security roles across the organization and establish a Information Security Steering Committee (ISSC).',
    tiers: ['T1', 'T2', 'T3'],
    keyRequirements: [
      'Establish ISSC with representatives from IT, Risk, Legal, HR, and Operations',
      'Quarterly committee meetings with documented action items',
      'Formal segregation of duties (SoD) matrix'
    ],
    evidenceRequired: 'ISSC Meeting Minutes, Segregation of Duties matrix, Job Descriptions',
    auditCheckTip: 'Verify that IT Administrators do not hold independent audit sign-off rights.'
  },
  {
    id: 'M2.1',
    domain: 'Management',
    category: 'Information Security Risk Management',
    title: 'Information Security Risk Assessment Framework',
    description: 'Implement a systematic risk assessment process based on ISO 27005 / NIST standards tailored for NESA.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Documented risk criteria (impact vs. likelihood)',
      'Regular asset risk assessments (at least annually or post major changes)',
      'Threat and vulnerability identification for critical assets'
    ],
    evidenceRequired: 'Approved Risk Assessment Methodology, Risk Register',
    auditCheckTip: 'Ensure risk impact metrics quantify CNI service disruption in accordance with UAE guidelines.'
  },
  {
    id: 'M2.2',
    domain: 'Management',
    category: 'Information Security Risk Management',
    title: 'Risk Treatment Plan (RTP) & Acceptance',
    description: 'Formulate a formal Risk Treatment Plan specifying controls, owners, target dates, and formal executive risk acceptance.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'RTP assigning owners to every high/critical risk',
      'Formal risk acceptance signed off by CISO/CEO for residual risks',
      'Quarterly progress tracking of remediation controls'
    ],
    evidenceRequired: 'Signed Risk Treatment Plan, Residual Risk Acceptance forms',
    auditCheckTip: 'Residual risks exceeding risk appetite must have explicit CEO sign-off.'
  },
  {
    id: 'M3.1',
    domain: 'Management',
    category: 'Information Security Program Management',
    title: 'Information Security Project Management Integration',
    description: 'Embed security requirements into all project management lifecycles and capital expenditure initiatives.',
    tiers: ['T1', 'T2', 'T3'],
    keyRequirements: [
      'Mandatory security review gate for new IT/CNI projects',
      'Third-party software security assessment requirements',
      'Project risk logs including cyber threat models'
    ],
    evidenceRequired: 'Project Security Sign-off Checklists, Architecture Review logs',
    auditCheckTip: 'Check if cloud deployments underwent pre-implementation security gate reviews.'
  },
  {
    id: 'M4.1',
    domain: 'Management',
    category: 'Human Resources Security',
    title: 'Background Screening & Onboarding Agreements',
    description: 'Perform background checks and ensure signed Non-Disclosure Agreements (NDAs) prior to granting system access.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Police clearance and background verification for critical roles',
      'Signed NDA and Acceptable Use Policy (AUP) on day 1',
      'Specific background checks for third-party contractors'
    ],
    evidenceRequired: 'HR Onboarding Checklists, Signed NDAs, Background Check logs',
    auditCheckTip: 'Contractor background verification must match full-time employee standards for T1 entities.'
  },
  {
    id: 'M4.2',
    domain: 'Management',
    category: 'Human Resources Security',
    title: 'Offboarding & Immediate Revocation',
    description: 'Ensure prompt return of assets and immediate revocation of physical and logical access upon employee exit.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Automated or SLA-driven access removal upon HR termination notice (<= 24 hours for normal, 0 hours for hostile)',
      'HR offboarding sign-off ticket',
      'Retrieval of all hardware keys, badges, and tokens'
    ],
    evidenceRequired: 'Termination Tickets, Access Revocation logs, Asset return forms',
    auditCheckTip: 'Auditors sample recent HR exit dates against Active Directory account disable timestamps.'
  },
  {
    id: 'M5.1',
    domain: 'Management',
    category: 'Compliance & Audit',
    title: 'Independent NESA Compliance Review',
    description: 'Conduct internal or independent third-party audits against NESA IAS controls at least annually.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Annual NESA GAP analysis and internal audit report',
      'Tracking of internal and external audit findings',
      'Reporting compliance posture to UAE Cyber Security Council / NESA'
    ],
    evidenceRequired: 'NESA Internal Audit Report, Corrective Action Tracker (CAPA)',
    auditCheckTip: 'Auditors evaluate audit independence—auditors cannot audit their own implementation.'
  },
  {
    id: 'M6.1',
    domain: 'Management',
    category: 'Security Awareness & Training',
    title: 'Mandatory Security Awareness Program',
    description: 'Deliver initial and continuous cybersecurity training and phishing simulations for all staff.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Mandatory annual security awareness training (100% completion target)',
      'Quarterly simulated phishing drills',
      'Role-based specialized training for developers, admins, and executives'
    ],
    evidenceRequired: 'LMS completion reports, Phishing campaign metrics, Training slide deck',
    auditCheckTip: 'Entities must demonstrate follow-up remediation training for employees who fail phishing tests.'
  },

  // --- TECHNICAL CONTROLS (T1 - T8) ---
  {
    id: 'T1.1',
    domain: 'Technical',
    category: 'Asset Management',
    title: 'Asset Inventory & Classification',
    description: 'Maintain an accurate, updated inventory of hardware, software, data assets, and critical services.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Automated or verified asset register (CMDB)',
      'Data classification scheme (Public, Internal, Confidential, Secret)',
      'Asset ownership assignment for all critical devices'
    ],
    evidenceRequired: 'CMDB export, Data Classification Policy, Asset Register with assigned owners',
    auditCheckTip: 'Unidentified IP addresses on the network trigger immediate audit findings.'
  },
  {
    id: 'T2.1',
    domain: 'Technical',
    category: 'Access Control',
    title: 'Least Privilege & Multi-Factor Authentication (MFA)',
    description: 'Enforce Least Privilege Access and mandate Multi-Factor Authentication (MFA) for remote & privileged access.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'MFA mandatory for VPN, Cloud, O365, and Admin consoles',
      'Role-Based Access Control (RBAC)',
      'Quarterly privilege access reviews'
    ],
    evidenceRequired: 'MFA configuration screenshots, RBAC policy, Access review sign-offs',
    auditCheckTip: 'Single-factor authentication on VPNs is an automatic critical violation under NESA T1/T2.'
  },
  {
    id: 'T2.2',
    domain: 'Technical',
    category: 'Access Control',
    title: 'Privileged Access Management (PAM) & Password Rules',
    description: 'Secure, monitor, and vault privileged admin credentials with strong password parameters.',
    tiers: ['T1', 'T2', 'T3'],
    keyRequirements: [
      'Dedicated Privileged Access Management (PAM) solution with session recording',
      'Prohibition of shared admin accounts',
      'Minimum password length (14+ chars) or passphrase rules'
    ],
    evidenceRequired: 'PAM audit logs, Password Group Policy Object (GPO) export',
    auditCheckTip: 'Generic root or admin account usage without personal accountability fails audit instantly.'
  },
  {
    id: 'T3.1',
    domain: 'Technical',
    category: 'Physical & Environmental Security',
    title: 'Data Center Physical Access & Environmental Controls',
    description: 'Protect server rooms and critical utility equipment against unauthorized access, fire, and climate risks.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Biometric / Smart card access controls with access logs',
      'CCTV recording with minimum 90-day retention',
      'FM200 / Gas fire suppression and redundant cooling (N+1)'
    ],
    evidenceRequired: 'CCTV retention policy, Data center physical access logs, Maintenance contracts',
    auditCheckTip: 'Ensure visitor logs capture entry/exit times, photo ID numbers, and host escort details.'
  },
  {
    id: 'T4.1',
    domain: 'Technical',
    category: 'Operations Security',
    title: 'Vulnerability Management & Patching SLA',
    description: 'Perform regular vulnerability scans and patch critical vulnerabilities within strict NESA SLAs.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Monthly internal & external vulnerability scanning',
      'Critical patches applied within 7-14 days; High patches within 30 days',
      'Formal emergency patch management procedure'
    ],
    evidenceRequired: 'Vulnerability scan executive summaries, Patch verification logs',
    auditCheckTip: 'Scans must cover 100% of subnets, including OT/SCADA jump boxes where applicable.'
  },
  {
    id: 'T5.1',
    domain: 'Technical',
    category: 'Communications & Network Security',
    title: 'Network Segmentation & DMZ Architecture',
    description: 'Segment internal networks, isolated CNI OT networks, DMZs, and guest wireless networks with next-gen firewalls.',
    tiers: ['T1', 'T2', 'T3'],
    keyRequirements: [
      'Strict separation between IT and OT (Operational Technology / SCADA) networks',
      'Web Application Firewall (WAF) protecting internet-facing applications',
      'Disable unencrypted legacy protocols (Telnet, HTTP, FTP, SNMPv1/v2)'
    ],
    evidenceRequired: 'Network Architecture Diagrams, Firewall rulebase exports',
    auditCheckTip: 'Verify any-any permit rules in firewall configurations—these must be zero.'
  },
  {
    id: 'T6.1',
    domain: 'Technical',
    category: 'Systems Acquisition, Development & Maintenance',
    title: 'Secure Software Development Lifecycle (SDLC)',
    description: 'Embed Static & Dynamic Application Security Testing (SAST/DAST) and OWASP Top 10 mitigations into dev pipelines.',
    tiers: ['T1', 'T2', 'T3'],
    keyRequirements: [
      'Separation of Development, Staging, and Production environments',
      'Pre-production Penetration Testing for all web applications',
      'No production data allowed in staging/test without anonymization'
    ],
    evidenceRequired: 'Penetration Test Remediation Report, SAST pipeline configs',
    auditCheckTip: 'Developers must not have direct write/admin access to production databases.'
  },
  {
    id: 'T7.1',
    domain: 'Technical',
    category: 'Incident Management',
    title: 'Incident Response Plan & Mandatory Reporting',
    description: 'Establish 24/7 Security Operations Center (SOC) monitoring and report major incidents to UAE Cyber Security Council within required SLA.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      'Documented Incident Response Plan with severity classification',
      'Mandatory reporting of major security breaches to UAE authorities (aeCERT / CSC)',
      '24/7 SIEM log aggregation & correlation'
    ],
    evidenceRequired: 'Incident Response Plan, Incident Playbooks, aeCERT notification log',
    auditCheckTip: 'Ensure playbook specifies contact numbers and encryption methods for reporting CNI incidents.'
  },
  {
    id: 'T8.1',
    domain: 'Technical',
    category: 'Business Continuity & Disaster Recovery',
    title: 'Backup Isolation, Immutable Vaults & DR Testing',
    description: 'Maintain encrypted, air-gapped/immutable backups and test Disaster Recovery (DR) operational failover annually.',
    tiers: ['T1', 'T2', 'T3', 'T4'],
    keyRequirements: [
      '3-2-1 Backup strategy (3 copies, 2 different media, 1 offsite/air-gapped)',
      'Immutable backup storage protected against ransomware modification',
      'Annual RTO (Recovery Time Objective) and RPO (Recovery Point Objective) exercise'
    ],
    evidenceRequired: 'DR Test Report, Backup Restoration logs, Immutable Vault configs',
    auditCheckTip: 'Auditors require proof of successful data restoration test within the last 6 months.'
  }
];
