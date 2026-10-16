import { ModuleScenario } from '../../types';

export const MODULE_3: ModuleScenario = {
  id: 'module-3-vendor',
  title: 'Module 3: Vendor Risk & DPA Blind Spots',
  subtitle: 'The Expired SOC 2 & Missing DPA Ambush',
  framework: 'ISO 27001:2022',
  clause: 'Annex A.5.19 - A.5.22 / SOC 2 CC9.2',
  estimatedTime: '8-10 min',
  difficulty: 'Advanced',
  bgGradient: 'from-purple-600 to-indigo-900',
  badgeColor: 'bg-purple-400 text-slate-950',
  summary: 'Auditor Vance examines Supplier Relationships under ISO 27001:2022 A.5.19. He selects critical vendor "DataPulse AI", a SaaS platform processing customer behavior logs and PII. Their SOC 2 report on file expired 14 months ago, and the vendor folder is missing a signed DPA!',
  steps: [
    {
      id: 'step-3-1',
      phase: 'interrogation',
      auditorStatement: 'Let us evaluate Supplier Relationships under ISO 27001:2022 Control A.5.19 and SOC 2 CC9.2. Show me the due-diligence folder for "DataPulse AI". I need their current SOC 2 Type II report, annual risk assessment rating, signed Data Processing Agreement (DPA), and evaluation of Complementary User Entity Controls (CUECs).',
      auditorExpression: 'stern',
      mentorTip: 'Maya whispers: "DataPulse AI delayed sending their updated SOC 2 report. But remember: if a vendor report is expired, a valid Bridge Letter combined with our internal CUEC compensating risk review keeps us compliant!"',
      clauseReference: 'ISO 27001:2022 Control A.5.19 & SOC 2 CC9.2',
      framework: 'ISO 27001:2022',
      evidenceOptions: [
        {
          id: 'ev-3-a',
          title: 'Evidence A: Expired 2024 SOC 2 Report with No Bridge Letter',
          type: 'report',
          description: 'A 2024 SOC 2 report for DataPulse AI covering Jan-Dec 2024. No Bridge Letter or DPA included in folder.',
          isStrong: false,
          contentSnippet: `DATAPULSE AI - SOC 2 TYPE II AUDIT REPORT
Audit Period: January 1, 2024 - December 31, 2024
Issued By: Ernst & Audit LLP | Date: Jan 15, 2025
[NOTE: Report expired Dec 31, 2025. Current Date is July 2026]`,
          flawReason: 'Report is 14 months old (>12 months limit). Missing Bridge Letter, missing DPA, and missing CUEC assessment.',
          hotspots: [
            { x: 50, y: 35, label: 'EXPIRED REPORT', description: 'Report covers 2024 and is over 18 months old without coverage continuity!', isFlaw: true },
            { x: 80, y: 70, label: 'Missing Bridge Letter', description: 'No gap letter provided by vendor for 2025-2026 period.', isFlaw: true }
          ]
        },
        {
          id: 'ev-3-b',
          title: 'Evidence B: Signed DPA, Bridge Letter & Internal CUEC Assessment Matrix',
          type: 'report',
          description: 'Package containing executed DPA (Standard Contractual Clauses), Vendor Bridge Letter (Jan-June 2026), 2025/2026 SOC2 Audit, and internal CUEC mapping sheet.',
          isStrong: true,
          contentSnippet: `===============================================================
ISMS VENDOR RISK DOSSIER - DATAPULSE AI (CRITICAL VENDOR)
===============================================================
DOCUMENTATION PACKAGE:
1. Executed GDPR/CCPA Data Processing Agreement (DPA #DPA-992)
   * Signed by Maya Lin (DPO) & DataPulse CEO on Feb 10, 2026.
2. SOC 2 Type II Audit Report (Period: Jan 1, 2025 - Dec 31, 2025)
3. Management Bridge Letter (Period: Jan 1, 2026 - June 30, 2026)
   * Formally signed by DataPulse CISO attesting no control changes.
4. Internal CUEC Review Matrix (Annex B):
   * Verified our SSO MFA enforces DataPulse access requirements.
   * Verified customer PII encryption keys are managed via AWS KMS.`,
          hotspots: [
            { x: 75, y: 45, label: 'Valid Bridge Letter', description: 'Covers the gap period between audit cycles with CISO attestation.', isFlaw: false },
            { x: 30, y: 80, label: 'Internal CUEC Assessment', description: 'Demonstrates active verification of Complementary User Entity Controls.', isFlaw: false }
          ]
        },
        {
          id: 'ev-3-c',
          title: 'Evidence C: Marketing Email from DataPulse Sales Exec',
          type: 'screenshot',
          description: 'Email from DataPulse sales rep saying: "Don\'t worry! We take security super seriously! We\'re hosted on AWS so we inherit AWS SOC 2!"',
          isStrong: false,
          contentSnippet: `From: sales@datapulse.ai
To: dave@saas.com
Subject: Security Questions
"Hey Dave! Don't worry, DataPulse runs 100% on AWS us-east-1! Since AWS has SOC 2 Type II, our application automatically inherits full SOC 2 compliance! You don't need a separate report!"`,
          flawReason: 'Classic SaaS fallacy! Hosting on AWS does NOT make a vendor\'s application layer SOC 2 compliant.',
          hotspots: [
            { x: 50, y: 50, label: 'INHERITANCE FALLACY', description: 'Cloud infrastructure compliance does NOT cover application software security!', isFlaw: true }
          ]
        }
      ],
      objections: {
        'ev-3-a': {
          objectionText: 'WHAT IS THIS?! A SOC 2 report from 2024 that expired 14 months ago?! You have zero proof that DataPulse AI maintained security controls throughout 2025 and 2026! Furthermore, where is the signed DPA protecting customer PII under ISO 27001 A.5.19?',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-3a-1',
              title: 'Option 1: Present Bridge Letter & Isolated API Data Anonymization Proxy (Compensating Control)',
              strategy: 'compensating_control',
              dialogue: 'Auditor Vance, DataPulse AI indeed experienced delays delivering their 2026 SOC 2 renewal. However, as a compensating control, our engineering team routes all telemetry through an internal PII Anonymization Proxy (#PROXY-88) before hitting DataPulse endpoints, stripping all direct identifiers. Here is the architecture diagram and Bridge Letter.',
              auditorResponse: 'Fascinating. Pre-anonymizing data before sending it to a third party mitigates the impact of vendor breach significantly. Combined with the Bridge Letter, this satisfies Control A.5.19. CONFORMITY WITH OFI.',
              credibilityChange: 15,
              scoreChange: 120,
              finding: 'CONFORMITY',
              feedback: 'Outstanding compensating control defense! Proving PII data was pre-anonymized neutralized the vendor risk.',
              mitigationTips: ['Implement client-side data masking for third-party analytics tools.']
            },
            {
              id: 'def-3a-2',
              title: 'Option 2: Argue that DataPulse AI is a well-known Y-Combinator startup so they must be safe',
              strategy: 'bluff',
              dialogue: 'DataPulse AI is backed by top Silicon Valley VCs! They have over 500 enterprise customers, so their security is obviously top-tier without needing paperwork!',
              auditorResponse: 'Audits are built on VERIFIABLE EVIDENCE, not brand hype or venture funding! MAJOR NON-CONFORMITY ISSUED!',
              credibilityChange: -30,
              scoreChange: -180,
              finding: 'MAJOR_NC',
              feedback: 'Venture funding or reputation is NEVER a substitute for SOC 2 reports or DPAs.',
              mitigationTips: ['Enforce vendor due-diligence regardless of vendor market popularity.']
            }
          ]
        },
        'ev-3-b': {
          objectionText: 'The dossier is comprehensive. However, DataPulse SOC 2 report specifies CUEC #4: "Customer must review API access keys every 90 days." Show me proof that YOUR team reviewed DataPulse API keys quarterly!',
          auditorExpression: 'skeptical',
          defenseOptions: [
            {
              id: 'def-3b-1',
              title: 'Option 1: Produce Secret Manager Automated Key Rotation Log',
              strategy: 'direct_proof',
              dialogue: 'Here is AWS Secrets Manager Rotation Event Log (#SEC-9920). DataPulse API keys are configured for automated 60-day secret rotation, exceeding the vendor\'s 90-day CUEC requirement.',
              auditorResponse: 'Exemplary execution! Automating CUEC requirements via Secrets Manager is best practice. FULL CONFORMITY WITH COMMENDATION.',
              credibilityChange: 25,
              scoreChange: 160,
              finding: 'CONFORMITY',
              feedback: 'Perfect audit response! Automating CUEC compliance proves operational maturity.',
              mitigationTips: ['Automate API key rotation to satisfy vendor CUEC requirements effortlessly.']
            }
          ]
        },
        'ev-3-c': {
          objectionText: 'Inherited compliance claims from a sales rep email?! Cloud infrastructure compliance DOES NOT cover application layer vulnerabilities! Presenting this email shows a severe misunderstanding of vendor risk management under ISO 27001 A.5.19!',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-3c-1',
              title: 'Option 1: Admit Misunderstanding & Present Official Dossier Package B',
              strategy: 'capa_remediation',
              dialogue: 'I apologize Auditor Vance. That sales email was placed in the folder accidentally during vendor intake. Here is the official verified Vendor Dossier (Package B) containing our signed DPA and Bridge Letter.',
              auditorResponse: 'I accept the verified Package B. Ensure your vendor onboarding team screens out sales fluff before audit submission.',
              credibilityChange: 5,
              scoreChange: 0,
              finding: 'CONFORMITY',
              feedback: 'Switched to official verified vendor dossier package.',
              mitigationTips: ['Train vendor procurement teams on valid SOC 2 artifacts vs cloud inheritance myths.']
            }
          ]
        }
      }
    }
  ]
};
