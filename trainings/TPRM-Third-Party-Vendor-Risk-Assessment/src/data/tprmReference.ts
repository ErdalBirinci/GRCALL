export interface ReferenceTopic {
  id: string;
  framework: 'NIST SP 800-161' | 'SOC 2 TSC' | 'CSA CAIQ' | 'SIG' | 'GDPR / Legal';
  title: string;
  summary: string;
  keyPrinciples: string[];
  auditorTips: string;
  commonRedFlags: string[];
}

export const TPRM_REFERENCE_LIBRARY: ReferenceTopic[] = [
  {
    id: 'nist-scrm',
    framework: 'NIST SP 800-161',
    title: 'NIST SP 800-161 r1: Cyber Supply Chain Risk Management (C-SCRM)',
    summary: 'NIST Special Publication 800-161 Revision 1 provides guidance to organizations on identifying, assessing, and mitigating cyber supply chain risks at all levels of the enterprise.',
    keyPrinciples: [
      'Multi-Tiered Supply Chain Visibility: Managing risk across Tier 1 vendors and Tier 2/Nth subservice organizations.',
      'Key Management & Cryptographic Hygiene: Ensuring customer control over keys and verifying end-to-end encryption.',
      'Continuous Vendor Monitoring: Moving beyond static point-in-time questionnaires to ongoing risk telemetry and automated scanning.',
      'Resiliency & Disaster Recovery: Testing vendor business continuity plans (BCP) against cyber ransomware and regional outages.'
    ],
    auditorTips: 'When evaluating software vendors, always map high-risk findings to NIST C-SCRM controls (e.g., SA-9 External System Services and CP-2 Contingency Plan).',
    commonRedFlags: [
      'Vendor refuses to disclose 4th-party subprocessors or cloud hosting sub-contractors.',
      'Lack of automated code scanning (SAST/DAST/SCA) in continuous integration pipelines.',
      'Absence of contractual SLA guarantees for critical security vulnerability patching.'
    ]
  },
  {
    id: 'soc2-tsc',
    framework: 'SOC 2 TSC',
    title: 'AICPA SOC 2 Trust Services Criteria & Type II Examination',
    summary: 'A SOC 2 Type II report evaluates the design and operating effectiveness of a vendor’s controls over a specified period (typically 6–12 months) across Security (Common Criteria), Availability, Processing Integrity, Confidentiality, and Privacy.',
    keyPrinciples: [
      'Type I vs. Type II: Type I assesses control design at a single point in time. Type II assesses operating effectiveness over a time window. Always demand Type II!',
      'Unqualified vs. Qualified Opinion: Unqualified means clean audit. Qualified means auditor identified material control exceptions.',
      'Complementary User Entity Controls (CUECs): Mandatory security actions required of the customer (e.g. key rotation, IP whitelisting) for the vendor’s controls to be effective.',
      'Carved-Out vs. Inclusive Subservices: Carved-out subservices are excluded from the audit. If critical functions (e.g. AI engine or cloud hosting) are carved out, you must request their separate SOC 2 report!'
    ],
    auditorTips: 'Check the audit report dates! An audit report older than 12 months requires a signed Bridge Letter (Gap Letter) from vendor executive management.',
    commonRedFlags: [
      'Qualified opinion on Common Criteria CC6.8 (Change Management) or CC6.1 (Access Controls).',
      'Large un-audited gaps (e.g., 9-12 months) between audit windows without a Bridge Letter.',
      'Carved-out AI or payment subprocessor with no vendor oversight or audit report review.'
    ]
  },
  {
    id: 'csa-caiq',
    framework: 'CSA CAIQ',
    title: 'Cloud Security Alliance (CSA) CAIQ v4 & STAR Registry',
    summary: 'The Consensus Assessments Initiative Questionnaire (CAIQ) provides a industry-standardized set of security questions for cloud service providers, aligned with the CSA Cloud Controls Matrix (CCM v4).',
    keyPrinciples: [
      '17 Control Domains: Spanning Application & Interface Security, Cryptography, Data Security, Identity Management, Threat & Vulnerability Management.',
      'CSA STAR Levels: Level 1 (Self-Assessment), Level 2 (Third-Party SOC 2 / ISO 27001 Certification), Level 3 (Continuous Assurance).',
      'Zero-Trust & Microsegmentation: Verifying strict tenant isolation in multi-tenant cloud databases.'
    ],
    auditorTips: 'Beware "100% Yes" answers on self-assessments! Always request supporting evidence artifacts (pipeline YAMLs, Okta policy exports, AWS KMS configurations).',
    commonRedFlags: [
      'Claims of 24/7 SOC without matching full-time security analyst staffing schedules.',
      'Claims of complete MFA enforcement contradicted by executive bypass exceptions in SSO policies.',
      'Copy-pasted policy templates containing another enterprise’s name or default text.'
    ]
  },
  {
    id: 'sig-core',
    framework: 'SIG',
    title: 'Shared Assessments SIG (Standardized Information Gathering)',
    summary: 'The SIG Questionnaire is used by risk professionals to assess third-party vendor risk across 18 critical security domains.',
    keyPrinciples: [
      'SIG Core: Comprehensive deep-dive evaluation (800+ questions) for critical/high-risk vendors handling sensitive PII/PHI or financial data.',
      'SIG Lite: Streamlined high-level assessment (100-150 questions) for low/medium-risk vendors.',
      'Cross-Examination: Validating written answers against SOC 2 Section IV detailed test result tables.'
    ],
    auditorTips: 'Look for inconsistent answers between SIG questionnaire submissions and technical SOC 2 testing procedures.',
    commonRedFlags: [
      'Incomplete responses or generic "N/A" on key access control and encryption questions.',
      'Vendor claims annual independent penetration testing but only provides an internal self-review checklist.'
    ]
  },
  {
    id: 'gdpr-dpa',
    framework: 'GDPR / Legal',
    title: 'Data Processing Addendum (DPA) & Schrems II Transfer Impact Assessment',
    summary: 'Under GDPR Article 28, controllers must execute a binding Data Processing Addendum (DPA) with processors handling Personal Data.',
    keyPrinciples: [
      '24-48 Hour Breach Notification: Mandating rapid notice to the controller to allow timely regulatory reporting to Data Protection Authorities (DPAs).',
      'Subprocessor Control: Prior notice (15-30 days) and explicit objection rights before new 4th-party subprocessors access customer data.',
      'Data Return & Sanitization: Certified cryptographic destruction (NIST SP 800-88) upon contract termination.',
      'Schrems II & TIA: Evaluating foreign government surveillance laws (e.g. US FISA Section 702) when data crosses international borders.'
    ],
    auditorTips: 'Never accept generic "website update" subprocessor notice without explicit termination rights without penalty.',
    commonRedFlags: [
      'Breach notification window longer than 72 hours or conditioned on "confirmed breach" after weeks of investigation.',
      'Unlimited vendor liability caps for security breaches resulting from gross negligence.',
      'Refusal to provide signed Certificate of Destruction upon contract expiration.'
    ]
  }
];
