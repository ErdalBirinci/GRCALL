import { Character, QuestionnaireItem, Soc2Section, CloudIssue, CloudArchitectureNode, RiskFindingItem, ContractClause } from '../types';

export const CHARACTERS: Record<string, Character> = {
  alex: {
    id: 'alex',
    name: 'Alex Vance',
    role: 'Lead TPRM Specialist',
    avatarBg: 'bg-yellow-400 border-black',
    avatarIcon: '🔍',
    badgeColor: 'bg-yellow-300 text-black border-black',
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus Sterling',
    role: 'Head of Global Procurement',
    avatarBg: 'bg-blue-500 border-black text-white',
    avatarIcon: '💼',
    badgeColor: 'bg-blue-600 text-white border-black',
  },
  elena: {
    id: 'elena',
    name: 'Dr. Elena Rostova',
    role: 'Chief Information Security Officer',
    avatarBg: 'bg-purple-600 border-black text-white',
    avatarIcon: '🛡️',
    badgeColor: 'bg-purple-700 text-white border-black',
  },
  arthur: {
    id: 'arthur',
    name: 'Arthur Pendelton',
    role: 'AuraCloud AI - CEO & Founder',
    avatarBg: 'bg-emerald-500 border-black text-white',
    avatarIcon: '🚀',
    badgeColor: 'bg-emerald-600 text-white border-black',
  },
  sarah: {
    id: 'sarah',
    name: 'Sarah Jenkins, CPA',
    role: 'SOC 2 Lead Auditor (Grant Thornton)',
    avatarBg: 'bg-rose-500 border-black text-white',
    avatarIcon: '📜',
    badgeColor: 'bg-rose-600 text-white border-black',
  },
};

// Module 1 Data: SIG / CAIQ Questionnaire Items
export const MODULE1_ITEMS: QuestionnaireItem[] = [
  {
    id: 'sig-01',
    domain: 'Incident Response',
    question: 'Does the vendor maintain a 24/7/365 Security Operations Center (SOC) with automated incident escalation protocols?',
    claimedAnswer: 'Yes',
    vendorNote: 'AuraCloud operates a full round-the-clock Security Operations Center utilizing AI threat detection.',
    attachedEvidenceTitle: 'Exhibit A: Security Staffing Schedule & On-Call Roster',
    attachedEvidenceContent: 'Staff Roster: 2 full-time IT Engineers (Mon-Fri, 9am-5pm EST). Weekend Coverage: On-call rotation via PagerDuty assigned to IT contractor (Bob M.) on a best-effort 4-hour response window.',
    isDiscrepancy: true,
    discrepancyExplanation: 'DISCREPANCY DETECTED! Vendor claims "24/7 SOC", but evidence proves only 2 daytime engineers with best-effort weekend contractor coverage. No true 24/7 SOC exists!',
    recommendedAction: 'Require CAPA',
    explanationDetail: 'NIST SP 800-161 requires verification of operational IR capabilities rather than relying on vendor questionnaire assertions.',
    securityImpact: 15,
    velocityImpact: -5,
  },
  {
    id: 'sig-02',
    domain: 'SDLC Security',
    question: 'Are Static Application Security Testing (SAST) and Dependency Vulnerability Scanning embedded into all CI/CD deployment pipelines?',
    claimedAnswer: 'Yes',
    vendorNote: 'All code is scanned automatically prior to production release.',
    attachedEvidenceTitle: 'Exhibit B: Development Workflow & Deployment Logs',
    attachedEvidenceContent: 'Deployments execute via GitHub Actions. Log Snippet: "Step 1: npm run build; Step 2: docker build; Step 3: kubectl deploy". No SAST tool (e.g. SonarQube or Snyk) is configured in the pipeline workflow configuration file.',
    isDiscrepancy: true,
    discrepancyExplanation: 'DISCREPANCY DETECTED! GitHub pipeline logs show zero security scanning steps before deployment. SAST/DAST scanning is absent.',
    recommendedAction: 'Require CAPA',
    explanationDetail: 'CSA CAIQ v4 DevSecOps controls mandate evidence of automated code scanning logs before code reaches production environments.',
    securityImpact: 12,
    velocityImpact: -5,
  },
  {
    id: 'sig-03',
    domain: 'Access Control',
    question: 'Is Multi-Factor Authentication (MFA) strictly enforced for all administrative access, corporate email, and cloud resources?',
    claimedAnswer: 'Yes',
    vendorNote: 'MFA is enforced across Okta for all users without exception.',
    attachedEvidenceTitle: 'Exhibit C: Okta Global Security Policy Configuration',
    attachedEvidenceContent: 'Okta Policy Rule #1: "Enforce WebAuthn / TOTP for all employees". Rule #2 (Bypass): "Executive Exception - C-Level Officers bypass MFA for legacy VPN client compatibility".',
    isDiscrepancy: true,
    discrepancyExplanation: 'CRITICAL DISCREPANCY! Executive bypass rule leaves C-level accounts (highest privilege) unprotected by MFA!',
    recommendedAction: 'Reject Control',
    explanationDetail: 'SOC 2 Trust Services Criteria CC6.1 requires uniform access control without executive bypass exceptions.',
    securityImpact: 20,
    velocityImpact: -8,
  },
  {
    id: 'sig-04',
    domain: 'Encryption',
    question: 'Is all customer data encrypted at rest using industry-standard AES-256 encryption algorithm?',
    claimedAnswer: 'Yes',
    vendorNote: 'Data is encrypted at rest using AWS KMS managed keys with AES-256.',
    attachedEvidenceTitle: 'Exhibit D: AWS Storage Encryption Settings Audit',
    attachedEvidenceContent: 'AWS S3 Buckets: Server-Side Encryption (SSE-S3) enabled. AWS RDS Aurora PostgreSQL: SSE enabled with AES-256 default AWS managed key.',
    isDiscrepancy: false,
    discrepancyExplanation: 'VALIDATED. Operational evidence confirms AES-256 SSE is configured on both S3 and RDS storage instances.',
    recommendedAction: 'Approve',
    explanationDetail: 'Standard cloud encryption at rest is properly verified by AWS configuration logs.',
    securityImpact: 10,
    velocityImpact: 10,
  },
  {
    id: 'sig-05',
    domain: 'Third-Party Risk',
    question: 'Does the vendor maintain a formal inventory and annual risk assessment process for all fourth-party subprocessors?',
    claimedAnswer: 'Yes',
    vendorNote: 'We conduct rigorous annual audits of all vendor partners.',
    attachedEvidenceTitle: 'Exhibit E: Subprocessor List & Assessment Register',
    attachedEvidenceContent: 'Subprocessors Listed: AWS, Stripe, NeuralNet AI Inc. Last Audit Date for NeuralNet AI: "Pending / Never Audited (Added last month for core LLM features)".',
    isDiscrepancy: true,
    discrepancyExplanation: 'FOURTH-PARTY RISK TRAP! The vendor’s primary AI engine subprocessor (NeuralNet AI) has NEVER been security audited!',
    recommendedAction: 'Require CAPA',
    explanationDetail: 'NIST SP 800-161 C-SCRM guidelines highlight critical reliance on unvetted subservice organizations as a primary supply chain attack vector.',
    securityImpact: 18,
    velocityImpact: -10,
  },
  {
    id: 'sig-06',
    domain: 'Incident Response',
    question: 'Does the vendor maintain a formally documented and tested Incident Response Plan (IRP)?',
    claimedAnswer: 'Yes',
    vendorNote: 'Our comprehensive IRP was updated and tested in Q1.',
    attachedEvidenceTitle: 'Exhibit F: Cyber Incident Response Plan Document v1.2',
    attachedEvidenceContent: 'Page 1 Header: "ACME Corp Incident Response Policy (Template)". Contact Section: "In case of breach, notify IT Director at support@acmecorp-example.com".',
    isDiscrepancy: true,
    discrepancyExplanation: 'COPY-PASTE POLICY TRAP! The vendor submitted a generic ACME Corp template with unedited placeholder contacts!',
    recommendedAction: 'Reject Control',
    explanationDetail: 'A policy template that has not been customized or operationalized fails SOC 2 CC7.3 incident management criteria.',
    securityImpact: 15,
    velocityImpact: -5,
  },
];

// Module 2 Data: SOC 2 Type II Report
export const MODULE2_SOC2: Soc2Section[] = [
  {
    id: 'sec-1',
    title: 'SECTION I: Independent Auditor’s Opinion',
    subtitle: 'Audit Firm: Grant Thornton LLP | Period: Jan 1, 2024 - Dec 31, 2024',
    content: `INDEPENDENT AUDITOR'S REPORT
To the Board of Directors of AuraCloud AI Inc.:

We have examined AuraCloud AI's description of its Cloud Analytics System and the suitability of design and operating effectiveness of controls to meet Trust Services Criteria (Security, Availability, Confidentiality).

QUALIFIED OPINION:
In our opinion, except for the matter described in the "Basis for Qualified Opinion" paragraph below, the controls were suitably designed and operated effectively throughout the period Jan 1, 2024 to Dec 31, 2024.

BASIS FOR QUALIFIED OPINION (Control CC6.8 - Change Management):
During testing of production change tickets (Sample Size: 45), 18 code deployments lacked required peer code review sign-offs and security authorization approvals prior to production deployment.`,
    highlightableFindings: [
      {
        id: 'soc-f1',
        text: 'QUALIFIED OPINION: ... except for the matter described in the "Basis for Qualified Opinion"',
        findingType: 'Qualified Opinion',
        severity: 'Critical',
        explanation: 'A Qualified Opinion means the independent auditor found material control failures during the audit! This is a major red flag.',
        securityImpact: 20,
        velocityImpact: -10,
      },
      {
        id: 'soc-f2',
        text: '18 code deployments lacked required peer code review sign-offs and security authorization approvals',
        findingType: 'Qualified Opinion',
        severity: 'High',
        explanation: '40% of sampled production code deployments bypassed change management controls, creating significant risk of unauthorized or buggy code in production.',
        securityImpact: 15,
        velocityImpact: -5,
      },
    ],
  },
  {
    id: 'sec-2',
    title: 'SECTION II: Testing Window & Temporal Validity',
    subtitle: 'Coverage Timeline Evaluation',
    content: `AUDIT COVERAGE PERIOD:
Start Date: January 1, 2024
End Date: December 31, 2024
Date of Report Issuance: March 15, 2025

CURRENT EVALUATION DATE: November 15, 2025

GAP ANALYSIS NOTE:
There is an 11-month un-audited window between the end of the audit coverage period (Dec 31, 2024) and the current procurement evaluation date.
Vendor Management Assertion: "No Bridge Letter or Gap Letter has been executed for Q1-Q3 2025."`,
    highlightableFindings: [
      {
        id: 'soc-f3',
        text: 'There is an 11-month un-audited window between the end of the audit coverage period ... No Bridge Letter or Gap Letter has been executed',
        findingType: 'Testing Window Gap',
        severity: 'High',
        explanation: 'An 11-month gap without a formal Bridge/Gap Letter signed by C-level management leaves nearly a full year of operational security completely unverified!',
        securityImpact: 18,
        velocityImpact: -8,
      },
    ],
  },
  {
    id: 'sec-3',
    title: 'SECTION III: Subservice Organizations & Fourth-Party Exposure',
    subtitle: 'Carved-Out Method Analysis',
    content: `CARVED-OUT SUBSERVICE ORGANIZATIONS:
AuraCloud AI relies on third-party subservice organizations to achieve certain Trust Services Criteria:

1. Amazon Web Services (AWS) - Infrastructure Hosting (Inclusive Method)
2. NeuralNet AI Inc. - Large Language Model Data Processing & Sentiment Scoring (Carved-Out Method)

AUDITOR NOTICE REGARDING NEURALNET AI INC.:
The controls of NeuralNet AI Inc. were CARVED OUT of this audit examination. AuraCloud management has NOT performed an evaluation of NeuralNet AI Inc.’s SOC 2 Type II report, nor conducted vendor oversight procedures on NeuralNet AI Inc.`,
    highlightableFindings: [
      {
        id: 'soc-f4',
        text: 'The controls of NeuralNet AI Inc. were CARVED OUT ... AuraCloud management has NOT performed an evaluation of NeuralNet AI Inc.’s SOC 2 Type II report',
        findingType: 'Unmanaged Subservice',
        severity: 'Critical',
        explanation: 'Fourth-Party Risk! Customer data sent to NeuralNet AI is processed outside audited controls. AuraCloud has zero vendor oversight over their key AI provider.',
        securityImpact: 22,
        velocityImpact: -10,
      },
    ],
  },
  {
    id: 'sec-4',
    title: 'SECTION IV: Complementary User Entity Controls (CUECs)',
    subtitle: 'Mandated Customer Security Responsibilities',
    content: `COMPLEMENTARY USER ENTITY CONTROLS (CUECs):
AuraCloud AI’s controls assume that User Entities (Customers) implement the following security measures:

1. CUEC-01: User Entities are responsible for enforcing Multi-Factor Authentication (MFA) on all user accounts accessing the AuraCloud web portal.
2. CUEC-02: User Entities must rotate REST API integration keys at least every 90 days.
3. CUEC-03: User Entities are responsible for configuring IP Whitelisting rules in the AuraCloud Security Management Console.`,
    highlightableFindings: [
      {
        id: 'soc-f5',
        text: 'CUEC-02: User Entities must rotate REST API integration keys at least every 90 days',
        findingType: 'Missing CUEC',
        severity: 'Medium',
        explanation: 'Customer Responsibility! If our enterprise onboarding team fails to automate 90-day API key rotation, the vendor’s security posture is compromised by our own oversight.',
        securityImpact: 10,
        velocityImpact: 5,
      },
    ],
  },
];

// Module 3 Data: Cloud Architecture & Key Management Issues
export const MODULE3_NODES: CloudArchitectureNode[] = [
  {
    id: 'node-client',
    name: 'Enterprise Client App',
    type: 'Client',
    region: 'eu-central-1 (Frankfurt)',
    jurisdiction: 'European Union (GDPR)',
    encryptionStatus: 'TLS 1.3 in Transit',
    description: 'Our enterprise users send sensitive customer records & financial analytics.',
  },
  {
    id: 'node-gateway',
    name: 'AuraCloud API Ingress',
    type: 'API Gateway',
    region: 'eu-west-1 (Ireland)',
    jurisdiction: 'European Union',
    encryptionStatus: 'TLS 1.3 Termination',
    description: 'Entry point for data ingestion and query requests.',
  },
  {
    id: 'node-kms',
    name: 'AWS Multi-Tenant KMS Key',
    type: 'KMS / Encryption',
    region: 'us-east-1 (Virginia)',
    jurisdiction: 'United States (FISA 702)',
    encryptionStatus: 'Vendor-Managed Multi-Tenant Key',
    riskFlag: 'SHARED KEY RISK: Key shared across 50+ tenant customers in US Jurisdiction',
    description: 'Vendor holds root key material. Single key encrypts data across all clients.',
  },
  {
    id: 'node-db',
    name: 'AuraCloud Main DB (RDS)',
    type: 'Database',
    region: 'eu-west-1 (Ireland)',
    jurisdiction: 'European Union',
    encryptionStatus: 'Encrypted with Multi-Tenant KMS Key',
    riskFlag: 'TENANT ISOLATION RISK: Logical isolation only (tenant_id column without row-level crypto)',
    description: 'Multi-tenant database storing client analytics data.',
  },
  {
    id: 'node-subprocessor',
    name: 'NeuralNet AI Subprocessor',
    type: '4th Party AI Service',
    region: 'us-central-1 (Iowa)',
    jurisdiction: 'United States',
    encryptionStatus: 'Unencrypted API Payload',
    riskFlag: 'DATA TRANSFER RISK: Unhedged GDPR Cross-Border Data Transfer to US Cloud',
    description: 'Processes text for sentiment scoring & AI insights.',
  },
  {
    id: 'node-backup',
    name: 'Disaster Recovery Vault',
    type: 'Backup Region',
    region: 'ap-southeast-1 (Singapore)',
    jurisdiction: 'Non-EU / High Risk Jurisdiction',
    encryptionStatus: 'AES-256',
    riskFlag: 'UNAUTHORIZED MIRROR: Automatic DB backups mirrored without client consent',
    description: 'Automated backup vault configured by cloud engineering.',
  },
];

export const MODULE3_ISSUES: CloudIssue[] = [
  {
    id: 'issue-kms',
    title: '1. Cryptographic Key Governance & BYOK Architecture',
    category: 'Encryption Keys',
    description: 'AuraCloud uses a single, vendor-managed AWS KMS key located in the US to encrypt all customer databases. If US court orders or vendor key compromise occurs, all tenant data is accessible.',
    options: [
      {
        id: 'kms-opt-1',
        title: 'Mandate Customer-Managed Keys (BYOK / KMS Key Arn Delegation)',
        description: 'Require AuraCloud to support AWS KMS Key Delegation (BYOK) where our enterprise controls the key policy and can revoke access instantly.',
        securityImpact: 25,
        velocityImpact: -5,
        complianceOutcome: 'EXCELLENT: Fully complies with NIST SP 800-57 key management guidelines and GDPR cryptographic isolation.',
        feedbackDialogue: [
          {
            characterId: 'elena',
            text: 'Outstanding call, Alex! Holding our own encryption keys (BYOK) guarantees we can pull the plug on data access anytime!',
            expression: 'confident',
            soundFx: 'success',
            badgeText: 'CRYPTOGRAPHIC MASTER',
          },
          {
            characterId: 'arthur',
            text: 'We have an enterprise BYOK connector in beta. We can enable it for your tenant within 5 business days.',
            expression: 'pleased',
          },
        ],
      },
      {
        id: 'kms-opt-2',
        title: 'Accept Vendor-Managed KMS with Dedicated Single-Tenant Key',
        description: 'Allow vendor-managed KMS, provided AuraCloud provisions a dedicated key per tenant with annual key rotation.',
        securityImpact: 12,
        velocityImpact: 5,
        complianceOutcome: 'ACCEPTABLE: Improves isolation over multi-tenant keys, but vendor retains key control.',
        feedbackDialogue: [
          {
            characterId: 'alex',
            text: 'Single-tenant KMS isolates us from other tenants, though vendor holds the master key.',
            expression: 'neutral',
          },
        ],
      },
      {
        id: 'kms-opt-3',
        title: 'Accept Multi-Tenant KMS Key with Standard SLA Contractual Warranty',
        description: 'Accept the current multi-tenant key setup as-is to prevent onboarding delays.',
        securityImpact: -20,
        velocityImpact: 15,
        complianceOutcome: 'HIGH RISK: Fails cryptographic isolation requirements for sensitive PII and financial records.',
        feedbackDialogue: [
          {
            characterId: 'elena',
            text: 'Unacceptable! A breach in another client’s tenant or a vendor KMS compromise exposes our entire database!',
            expression: 'angry',
            soundFx: 'alarm',
            badgeText: 'SECURITY DEFICIT',
          },
        ],
      },
    ],
  },
  {
    id: 'issue-residency',
    title: '2. Cloud Data Residency & EU Cross-Border Data Transfer (Schrems II)',
    category: 'Data Residency',
    description: 'Customer transaction payloads are sent to NeuralNet AI (US) and DR backups are sent to Singapore without a Transfer Impact Assessment (TIA) or Standard Contractual Clauses (SCCs).',
    options: [
      {
        id: 'residency-opt-1',
        title: 'Enforce EU Region Pinning + Localized AI Processing Addendum',
        description: 'Require all primary data, AI inference, and DR backups to remain inside EU boundaries (eu-central-1 / eu-west-1), plus mandatory TIA.',
        securityImpact: 25,
        velocityImpact: -8,
        complianceOutcome: 'FULL COMPLIANCE: Eliminates Schrems II / FISA 702 regulatory exposure under GDPR Chapter V.',
        feedbackDialogue: [
          {
            characterId: 'alex',
            text: 'Data localization in EU regions protects us against unlawful foreign authority subpoenas.',
            expression: 'confident',
            soundFx: 'success',
            badgeText: 'GDPR SHIELD',
          },
          {
            characterId: 'arthur',
            text: 'We can route your AI traffic to NeuralNet’s new Frankfurt regional endpoints.',
            expression: 'neutral',
          },
        ],
      },
      {
        id: 'residency-opt-2',
        title: 'Allow US AI Transfer with Standard Contractual Clauses (SCCs) & Pseudonymization',
        description: 'Permit US processing only if customer PII is pseudonymized before API transmission and formal SCCs are signed.',
        securityImpact: 15,
        velocityImpact: 5,
        complianceOutcome: 'MODERATE COMPLIANCE: Legal transfer mechanism established with technical safeguards.',
        feedbackDialogue: [
          {
            characterId: 'marcus',
            text: 'This keeps procurement moving while maintaining legal cover through SCCs and pre-filtering PII.',
            expression: 'pleased',
          },
        ],
      },
      {
        id: 'residency-opt-3',
        title: 'Waive Data Residency Constraints via Executive Risk Acceptance',
        description: 'Sign off on global data routing to expedite the business deal.',
        securityImpact: -25,
        velocityImpact: 20,
        complianceOutcome: 'SEVERE COMPLIANCE FAILURE: Exposes enterprise to EU Data Protection Authority fines up to 4% of global turnover.',
        feedbackDialogue: [
          {
            characterId: 'elena',
            text: 'Danger! Signing this risk acceptance puts our compliance standing at immediate risk of DPA penalties!',
            expression: 'shocked',
            soundFx: 'objection',
            badgeText: 'REGULATORY TRAP',
          },
        ],
      },
    ],
  },
];

// Module 4 Data: NIST SP 800-161 Risk Scoring & Remediation Items
export const MODULE4_RISKS: RiskFindingItem[] = [
  {
    id: 'risk-1',
    title: 'Lack of Automated CI/CD SAST/DAST Security Scanning',
    category: 'SDLC / DevSecOps',
    defaultLikelihood: 3,
    defaultImpact: 4,
    correctLikelihood: 4,
    correctImpact: 4,
    mitigationOptions: [
      {
        id: 'm-1a',
        label: 'Pre-Onboarding Blocker: Mandatory SAST Integration & Scan Cleanliness Certificate',
        type: 'Pre-Onboarding Blocker',
        securityImpact: 15,
        velocityImpact: -5,
        explanation: 'Blocker ensures software is scanned for critical vulnerabilities before any live production data touches the app.',
      },
      {
        id: 'm-1b',
        label: '60-Day Post-Onboarding Milestone with Weekly Progress Reporting',
        type: '60-Day Post-Onboarding Milestone',
        securityImpact: 8,
        velocityImpact: 10,
        explanation: 'Allows business launch while granting vendor a 60-day window to deploy Snyk/SonarQube in GitHub Actions.',
      },
      {
        id: 'm-1c',
        label: 'Accept Risk based on Vendor SLA to perform manual quarterly penetration testing',
        type: 'Accept Risk with SLA',
        securityImpact: -10,
        velocityImpact: 15,
        explanation: 'Manual testing cannot substitute for continuous pipeline integration scanning.',
      },
    ],
  },
  {
    id: 'risk-2',
    title: 'Unmanaged 4th Party AI Subprocessor (NeuralNet AI Inc.)',
    category: 'Supply Chain / Fourth-Party',
    defaultLikelihood: 4,
    defaultImpact: 5,
    correctLikelihood: 5,
    correctImpact: 5,
    mitigationOptions: [
      {
        id: 'm-2a',
        label: 'Pre-Onboarding Blocker: Require NeuralNet SOC 2 Type II Submission & Subprocessor Addendum',
        type: 'Pre-Onboarding Blocker',
        securityImpact: 20,
        velocityImpact: -8,
        explanation: 'Essential supply chain governance. Fourth-party data processors handling client text must be audited.',
      },
      {
        id: 'm-2b',
        label: 'Contractual Indemnity: Mandate 100% Vendor Indemnification for 4th-Party Incidents',
        type: 'Accept Risk with SLA',
        securityImpact: 5,
        velocityImpact: 10,
        explanation: 'Provides financial recourse but does not mitigate operational data exposure.',
      },
      {
        id: 'm-2c',
        label: 'Reject Vendor until Subprocessor is replaced with an Enterprise-Audited AI Provider',
        type: 'Reject Vendor',
        securityImpact: 25,
        velocityImpact: -35,
        explanation: 'Kills the deal entirely over a subprocessor that could be evaluated or indemnified.',
      },
    ],
  },
  {
    id: 'risk-3',
    title: 'SOC 2 Type II Audit Coverage Window Gap (11 Months Without Bridge Letter)',
    category: 'Audit & Compliance Assurance',
    defaultLikelihood: 3,
    defaultImpact: 3,
    correctLikelihood: 3,
    correctImpact: 4,
    mitigationOptions: [
      {
        id: 'm-3a',
        label: 'Pre-Onboarding Blocker: Formal C-Suite Signed Management Gap Letter + Interim Security Self-Audit',
        type: 'Pre-Onboarding Blocker',
        securityImpact: 15,
        velocityImpact: -2,
        explanation: 'Standard industry protocol. Bridge letter confirms no material control changes occurred during the gap period.',
      },
      {
        id: 'm-3b',
        label: '60-Day Milestone: Require Delivery of 2025 SOC 2 Type II Report upon Issuance',
        type: '60-Day Post-Onboarding Milestone',
        securityImpact: 10,
        velocityImpact: 8,
        explanation: 'Practical balance if the upcoming audit report is currently being finalized by Grant Thornton.',
      },
    ],
  },
];

// Module 5 Data: DPA & Contract Negotiation Clauses
export const MODULE5_CLAUSES: ContractClause[] = [
  {
    id: 'clause-incident',
    clauseName: '1. Security Incident & Breach Notification Window',
    category: 'Incident Notification',
    vendorProposedText: 'Vendor shall notify Customer without undue delay, and in any event within 72 hours, after becoming aware of a confirmed Security Incident resulting in unauthorized access to Customer Personal Data.',
    counterOptions: [
      {
        id: 'inc-1',
        optionLabel: 'Ironclad Enterprise: 24-Hour Notice for Suspected or Confirmed Breach',
        clauseText: 'Vendor shall immediately, and in no event later than 24 hours after discovering any suspected or confirmed Security Incident, notify Customer Security Operations via phone and encrypted email with initial triage findings.',
        strictnessLevel: 'Ironclad Enterprise',
        securityImpact: 20,
        velocityImpact: -5,
        vendorReactionText: 'Arthur: "24 hours is aggressive for initial analysis, but our CISO agrees to this for enterprise tier clients."',
        vendorAcceptanceProbability: 85,
      },
      {
        id: 'inc-2',
        optionLabel: 'Balanced Standard: 48-Hour Confirmed Breach Notice with Detailed Incident Logs',
        clauseText: 'Vendor shall notify Customer within 48 hours of confirming a Security Incident, providing root cause analysis, affected record counts, and remediation timeline.',
        strictnessLevel: 'Balanced / Standard',
        securityImpact: 12,
        velocityImpact: 5,
        vendorReactionText: 'Arthur: "48 hours is fully agreeable to our legal counsel."',
        vendorAcceptanceProbability: 100,
      },
      {
        id: 'inc-3',
        optionLabel: 'Accept Vendor Proposal (72 Hours Confirmed)',
        clauseText: 'Vendor shall notify Customer without undue delay, and in any event within 72 hours, after becoming aware of a confirmed Security Incident.',
        strictnessLevel: 'Vendor-Favorable',
        securityImpact: -10,
        velocityImpact: 12,
        vendorReactionText: 'Arthur: "Great, standard GDPR wording accepted."',
        vendorAcceptanceProbability: 100,
      },
    ],
  },
  {
    id: 'clause-subprocessor',
    clauseName: '2. Subprocessor Changes & Customer Right to Object',
    category: 'Subprocessor Rights',
    vendorProposedText: 'Vendor may engage new Subprocessors by updating its online subprocessor website list 10 days after engagement. Customer’s continued use constitutes consent.',
    counterOptions: [
      {
        id: 'sub-1',
        optionLabel: 'Ironclad Enterprise: 30-Day Prior Written Notice + Explicit Veto & Termination Right',
        clauseText: 'Vendor shall provide Customer with at least 30 calendar days prior written notice before engaging any new Subprocessor. Customer retains the absolute right to object on security grounds. If objection is unresolved, Customer may terminate contract without penalty and receive prorated refund.',
        strictnessLevel: 'Ironclad Enterprise',
        securityImpact: 22,
        velocityImpact: -8,
        vendorReactionText: 'Arthur: "30-day notice with veto rights is tough, but we accept to secure your enterprise agreement!"',
        vendorAcceptanceProbability: 90,
      },
      {
        id: 'sub-2',
        optionLabel: 'Balanced Standard: 15-Day Email Notice + Reasonable Objection Window',
        clauseText: 'Vendor shall notify Customer via email 15 days prior to engaging new Subprocessors. Customer may object within 10 days based on reasonable data security concerns.',
        strictnessLevel: 'Balanced / Standard',
        securityImpact: 14,
        velocityImpact: 5,
        vendorReactionText: 'Arthur: "15 days email notification works smoothly for our legal team."',
        vendorAcceptanceProbability: 100,
      },
      {
        id: 'sub-3',
        optionLabel: 'Accept Vendor Proposal (10-Day Website Posting)',
        clauseText: 'Vendor may engage new Subprocessors by updating its website 10 days after engagement.',
        strictnessLevel: 'Vendor-Favorable',
        securityImpact: -15,
        velocityImpact: 15,
        vendorReactionText: 'Arthur: "Appreciate keeping our subprocessor onboarding frictionless."',
        vendorAcceptanceProbability: 100,
      },
    ],
  },
  {
    id: 'clause-deletion',
    clauseName: '3. Data Return, Deletion & Certificate of Destruction',
    category: 'Data Return & Deletion',
    vendorProposedText: 'Upon contract expiration, Vendor shall delete Customer Data stored in its systems within 90 days in accordance with standard backup retention cycles.',
    counterOptions: [
      {
        id: 'del-1',
        optionLabel: 'Ironclad Enterprise: 30-Day Cryptographic Wipe + Signed Officer Certificate of Destruction',
        clauseText: 'Within 30 calendar days of contract termination, Vendor shall render all Customer Data unrecoverable using NIST SP 800-88 rev 1 Sanitization Standards and deliver an Officer-signed Certificate of Cryptographic Destruction within 7 days thereafter.',
        strictnessLevel: 'Ironclad Enterprise',
        securityImpact: 20,
        velocityImpact: -2,
        vendorReactionText: 'Arthur: "We use AWS automated crypto-wipe scripts so we can issue NIST 800-88 destruction certificates."',
        vendorAcceptanceProbability: 95,
      },
      {
        id: 'del-2',
        optionLabel: 'Balanced Standard: 45-Day System Deletion with Email Written Confirmation',
        clauseText: 'Within 45 days of termination, Vendor shall purge active Customer Data and provide written email confirmation from CISO.',
        strictnessLevel: 'Balanced / Standard',
        securityImpact: 12,
        velocityImpact: 5,
        vendorReactionText: 'Arthur: "45 days fits our DB snapshot lifecycle perfectly."',
        vendorAcceptanceProbability: 100,
      },
    ],
  },
  {
    id: 'clause-audit',
    clauseName: '4. Third-Party Audit Rights & On-Site Inspection',
    category: 'Audit Rights',
    vendorProposedText: 'Customer may review Vendor’s annual SOC 2 report. No on-site or direct system audits are permitted.',
    counterOptions: [
      {
        id: 'aud-1',
        optionLabel: 'Ironclad Enterprise: Annual Virtual Security Audit + Immediate Breach Inspection Rights',
        clauseText: 'In addition to annual SOC 2 reports, Customer or its designated independent auditor shall have the right, upon 10 business days notice (or immediately following a Security Incident), to perform targeted technical assessments and documentation audits of Vendor operations.',
        strictnessLevel: 'Ironclad Enterprise',
        securityImpact: 22,
        velocityImpact: -5,
        vendorReactionText: 'Arthur: "Virtual security audits under NDA with 10 days notice is acceptable."',
        vendorAcceptanceProbability: 80,
      },
      {
        id: 'aud-2',
        optionLabel: 'Balanced Standard: Annual Security Questionnaire + Annual SOC 2 Type II Delivery Warranty',
        clauseText: 'Vendor agrees to deliver updated SOC 2 Type II reports annually within 30 days of issuance, and respond to up to 2 security questionnaires per year.',
        strictnessLevel: 'Balanced / Standard',
        securityImpact: 12,
        velocityImpact: 8,
        vendorReactionText: 'Arthur: "Standard annual SOC 2 delivery warranty is completely acceptable."',
        vendorAcceptanceProbability: 100,
      },
    ],
  },
];
