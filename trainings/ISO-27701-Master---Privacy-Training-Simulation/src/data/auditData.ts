import { AuditStation } from '../types';

export const AUDIT_STATIONS: AuditStation[] = [
  {
    id: 'station_1_docs',
    title: 'Station 1: PIMS Documentation & SoA Review',
    locationName: 'Executive Conference Room A',
    department: 'Compliance & Governance',
    interviewee: {
      name: 'Carl Compliance',
      title: 'Head of Governance & ISO Manager',
      avatarColor: 'bg-blue-500 text-white'
    },
    introDialogue: 'Welcome Auditor! Here are our PIMS Scope Document, Statement of Applicability (SoA), and PIMS Privacy Policy. We claim full ISO 27701 compliance for our B2B SaaS platform and internal employee HR operations.',
    evidences: [
      {
        id: 'ev_1_1',
        title: 'Statement of Applicability (SoA) v3.2',
        category: 'document',
        snippet: 'Section 4: Declares role as PII Processor for B2B Clients and PII Controller for HR. All Annex A and Annex B controls marked as "Applicable".',
        details: 'Review shows that Annex A controls (A.1 to A.4) and Annex B controls (B.1 to B.4) are justified. However, there is no documented justification for why Control 7.5.1 (Cross-border transfers) was marked as non-applicable despite storing European backup data in a US S3 bucket.',
        isComplianceGap: true,
        clauseRef: 'ISO 27001 Clause 6.1.3 & ISO 27701 Clause 5.4.2'
      },
      {
        id: 'ev_1_2',
        title: 'Top Management PIMS Policy Statement',
        category: 'document',
        snippet: 'Signed by CEO on Jan 15, 2026. Communicated via intranet banner. Reviewed annually.',
        details: 'Policy explicitly mandates privacy by design, respect for PII principal rights, and immediate reporting of privacy incidents.',
        isComplianceGap: false,
        clauseRef: 'ISO 27701 Clause 5.2.2'
      }
    ],
    auditChallenge: {
      prompt: 'During your SoA review, you discovered that CyberByte marked Control 7.5.1 (Cross-border transfers) as "Not Applicable", even though European user backups are transferred daily to US servers. How do you classify this finding?',
      options: [
        {
          id: 'nc_soA_major',
          type: 'major_nc',
          title: 'Major Non-Conformity (Major NC)',
          clauseRef: 'ISO 27001 6.1.3 & ISO 27701 5.4.2 / 7.5.1',
          justification: 'Falsely excluding applicable cross-border transfer controls from the Statement of Applicability while actively performing cross-border PII transfers invalidates the risk treatment and SOA integrity.',
          scoreDelta: 20
        },
        {
          id: 'nc_soA_minor',
          type: 'minor_nc',
          title: 'Minor Non-Conformity (Minor NC)',
          clauseRef: 'Clause 5.4.2',
          justification: 'A minor administrative typo in the SoA.',
          scoreDelta: 10
        },
        {
          id: 'nc_soA_conformity',
          type: 'conformity',
          title: 'Conformity (Pass)',
          clauseRef: 'Clause 5.4.2',
          justification: 'It is fine to exclude cross-border controls if backups are encrypted.',
          scoreDelta: 0
        }
      ]
    }
  },
  {
    id: 'station_2_hr',
    title: 'Station 2: HR & Employee Security Floor',
    locationName: 'Human Resources Suite',
    department: 'People & Culture',
    interviewee: {
      name: 'Hannah Human',
      title: 'VP of HR',
      avatarColor: 'bg-emerald-500 text-white'
    },
    introDialogue: 'Hello Auditor Vance! We onboard around 40 new engineers every quarter. All staff sign confidentiality agreements upon hire.',
    evidences: [
      {
        id: 'ev_2_1',
        title: 'Employee Training Logs 2026',
        category: 'document',
        snippet: 'Completion rate for basic Cybersecurity awareness: 95%. Completion rate for PII & Privacy Information Management Training: 32%.',
        details: 'Out of 200 developers with direct access to production databases containing customer PII, only 64 have completed the required ISO 27701 privacy awareness module.',
        isComplianceGap: true,
        clauseRef: 'ISO 27701 Clause 6.4.2 (ISO 27002 Control 7.2.2)'
      },
      {
        id: 'ev_2_2',
        title: 'Employment Contract Privacy Addendum',
        category: 'document',
        snippet: 'Clause 14: Mandates perpetual confidentiality regarding customer PII post-employment.',
        details: 'Contract addendum clearly binds employees to data protection rules during and after employment.',
        isComplianceGap: false,
        clauseRef: 'ISO 27701 Clause 6.4.1 & 6.4.3'
      }
    ],
    auditChallenge: {
      prompt: 'You find that 68% of developers with direct access to customer PII have NOT taken mandatory PII & Privacy Training (Clause 6.4.2). What is your audit finding?',
      options: [
        {
          id: 'nc_hr_minor',
          type: 'minor_nc',
          title: 'Minor Non-Conformity (Minor NC)',
          clauseRef: 'Clause 6.4.2 (ISO 27002 7.2.2)',
          justification: 'Systemic gap in privacy awareness training execution for personnel handling high-risk PII assets.',
          scoreDelta: 20
        },
        {
          id: 'nc_hr_ofi',
          type: 'ofi',
          title: 'Opportunity for Improvement (OFI)',
          clauseRef: 'Clause 6.4.2',
          justification: 'Suggest sending gentle email reminders to staff.',
          scoreDelta: 5
        },
        {
          id: 'nc_hr_conformity',
          type: 'conformity',
          title: 'Conformity',
          clauseRef: 'Clause 6.4.2',
          justification: 'Training completion rate of 32% is acceptable.',
          scoreDelta: 0
        }
      ]
    }
  },
  {
    id: 'station_3_dev',
    title: 'Station 3: Cloud Engineering & DevSecOps',
    locationName: 'DevOps Command Center',
    department: 'Engineering & CloudOps',
    interviewee: {
      name: 'Dev Derek',
      title: 'Lead Architect',
      avatarColor: 'bg-purple-500 text-white'
    },
    introDialogue: 'Check out our deployment pipelines! We use automated Terraform scripts, TLS 1.3 in transit, and AES-256 KMS encryption for S3 buckets.',
    evidences: [
      {
        id: 'ev_3_1',
        title: 'Staging Database Inspection',
        category: 'system_check',
        snippet: 'Database host: staging-db-02.internal. Real customer names, passport scans, and unhashed passwords copied directly from Production on Monday.',
        details: 'The staging database contains live production PII for 15,000 real users. 12 offshore QA contractors have full read permissions without data masking or anonymization.',
        isComplianceGap: true,
        clauseRef: 'ISO 27701 Clause 6.11.2 (ISO 27002 Control 14.3.1)'
      },
      {
        id: 'ev_3_2',
        title: 'KMS Key Management Audit Trail',
        category: 'system_check',
        snippet: 'KMS policy rotates encryption keys every 90 days automatically. Access logs audited daily.',
        details: 'Production encryption keys are managed securely and isolated from developer roles.',
        isComplianceGap: false,
        clauseRef: 'ISO 27701 Clause 6.7.1'
      }
    ],
    auditChallenge: {
      prompt: 'Unmasked production PII (15,000 real user passport scans) is replicated in the Staging test database accessible to unvetted contractors. How do you issue this finding?',
      options: [
        {
          id: 'nc_dev_major',
          type: 'major_nc',
          title: 'Major Non-Conformity (Major NC)',
          clauseRef: 'Clause 6.11.2 (Protection of Test Data)',
          justification: 'Exposing raw production PII in non-production environments violates test data protection guidelines and introduces severe risk of unauthorized exposure.',
          scoreDelta: 20
        },
        {
          id: 'nc_dev_ofi',
          type: 'ofi',
          title: 'Opportunity for Improvement',
          clauseRef: 'Clause 6.11.2',
          justification: 'Suggest developers use masked data next month.',
          scoreDelta: 5
        }
      ]
    }
  },
  {
    id: 'station_4_dsar',
    title: 'Station 4: Customer Support & DSAR Operations',
    locationName: 'Customer Experience Operations',
    department: 'Support & Privacy Operations',
    interviewee: {
      name: 'Sarah Support',
      title: 'Privacy Ops Lead',
      avatarColor: 'bg-teal-500 text-white'
    },
    introDialogue: 'We handle about 50 Subject Access Requests (DSARs) per month. Here is our DSAR portal and resolution tracker.',
    evidences: [
      {
        id: 'ev_4_1',
        title: 'DSAR Request #882 Verification Log',
        category: 'document',
        snippet: 'Request: "Please send copy of all my chat logs and erase my account." Response sent in 12 days. ID verification: Multi-factor token verified before download link sent.',
        details: 'DSAR workflow verifies requester identity, collates PII across all 4 database shards, provides JSON export, and triggers downstream erasure.',
        isComplianceGap: false,
        clauseRef: 'ISO 27701 Clause 7.3.2 & 7.3.5'
      }
    ],
    auditChallenge: {
      prompt: 'You sample 20 DSAR tickets processed in Q1 2026. All 20 were identity-verified, fulfilled within 14 days (well under 30-day SLA), and logged properly. What is your audit finding?',
      options: [
        {
          id: 'nc_dsar_pass',
          type: 'conformity',
          title: 'Conformity (Good Practice Commendation)',
          clauseRef: 'ISO 27701 Clause 7.3.1 - 7.3.5',
          justification: 'DSAR handling demonstrates strong compliance with Clause 7.3 requirements, efficient fulfillment, and robust identity verification controls.',
          scoreDelta: 20
        },
        {
          id: 'nc_dsar_nc',
          type: 'minor_nc',
          title: 'Minor Non-Conformity',
          clauseRef: 'Clause 7.3',
          justification: '14 days is too fast; requests should take exactly 30 days.',
          scoreDelta: 0
        }
      ]
    }
  },
  {
    id: 'station_5_vendor',
    title: 'Station 5: Vendor & Sub-Processor Management',
    locationName: 'Procurement & Legal Suite',
    department: 'Legal & Procurement',
    interviewee: {
      name: 'Processor Pete',
      title: 'Vendor Risk Director',
      avatarColor: 'bg-rose-500 text-white'
    },
    introDialogue: 'We rely on 12 cloud sub-processors to deliver our service. We conduct annual vendor risk assessments.',
    evidences: [
      {
        id: 'ev_5_1',
        title: 'Sub-Processor Switch Audit File',
        category: 'document',
        snippet: 'Sub-processor "GlobalCloud AI" added in March 2026 to process user support tickets. Notice to PII Controllers: NONE SENT.',
        details: 'CyberByte added a new AI sub-processor without notifying its B2B hospital clients 30 days in advance as mandated by Clause 8.4.2 and DPA Section 8.',
        isComplianceGap: true,
        clauseRef: 'ISO 27701 Clause 8.4.2 (Annex B.3)'
      }
    ],
    auditChallenge: {
      prompt: 'CyberByte introduced an AI sub-processor handling sensitive user ticket data without providing prior notice to its B2B PII Controllers. How do you classify this gap?',
      options: [
        {
          id: 'nc_vendor_major',
          type: 'major_nc',
          title: 'Major Non-Conformity (Major NC)',
          clauseRef: 'Clause 8.4.2 (Annex B.3)',
          justification: 'Failing to notify PII Controllers prior to engaging a new sub-processor directly breaches mandatory Clause 8.4.2 guidance and contractual DPA obligations.',
          scoreDelta: 20
        },
        {
          id: 'nc_vendor_pass',
          type: 'conformity',
          title: 'Conformity',
          clauseRef: 'Clause 8.4.2',
          justification: 'Processors do not need to inform controllers about sub-processors.',
          scoreDelta: 0
        }
      ]
    }
  },
  {
    id: 'station_6_incident',
    title: 'Station 6: Incident Command Center & CARs',
    locationName: 'SOC Security Operations Center',
    department: 'Incident Response',
    interviewee: {
      name: 'DPO Diana',
      title: 'Chief Data Protection Officer',
      avatarColor: 'bg-amber-500 text-slate-900'
    },
    introDialogue: 'Welcome to the SOC. Last month, an misconfigured S3 bucket exposed 500 records briefly before our automated guardrails closed it.',
    evidences: [
      {
        id: 'ev_6_1',
        title: 'Incident Record #INC-2026-041',
        category: 'document',
        snippet: 'Detected: Feb 10 02:14 UTC. Containment: Feb 10 02:22 UTC (8 minutes). Controller Notification: Feb 10 05:00 UTC (2.8 hours). Root Cause: Manual S3 policy edit bypass. Corrective Action: Automated AWS Config rule preventing public S3 buckets.',
        details: 'Breach was contained in 8 minutes, Controllers notified within 3 hours, supervisory authority notified within 24 hours, and root-cause CAR implemented.',
        isComplianceGap: false,
        clauseRef: 'ISO 27701 Clause 6.9 & Clause 8.5.2'
      }
    ],
    auditChallenge: {
      prompt: 'Reviewing Incident #INC-2026-041: Rapid containment, notification within 3 hours, complete root cause CAR execution. What is your audit decision?',
      options: [
        {
          id: 'nc_inc_conformity',
          type: 'conformity',
          title: 'Conformity (Effective Incident Management Demonstration)',
          clauseRef: 'ISO 27701 Clause 6.9, 8.5.2 & Clause 5.8',
          justification: 'Exemplary execution of PIMS incident response, timely controller notification, and documented corrective action preventing recurrence.',
          scoreDelta: 20
        },
        {
          id: 'nc_inc_nc',
          type: 'major_nc',
          title: 'Major Non-Conformity',
          clauseRef: 'Clause 8.5',
          justification: 'Any incident automatically means the organization fails audit.',
          scoreDelta: 0
        }
      ]
    }
  }
];
