import { ExamQuestion } from '../types';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    category: 'Governance & Principles',
    question: 'Who publishes the Information Security Manual (ISM) and maintains the Infosec Registered Assessors Program (IRAP)?',
    options: [
      'The Australian Signals Directorate (ASD) / Australian Cyber Security Centre (ACSC)',
      'The Department of Home Affairs Emergency Management Division',
      'Standards Australia & ISO International',
      'The Australian Federal Police Cyber Crime Division'
    ],
    correctIndex: 0,
    explanation: 'ASD and its ACSC operational arm publish the ISM and manage the IRAP endorsement program for Australian cybersecurity assessors.',
    ismReference: 'Guidelines for Cyber Security Governance'
  },
  {
    id: 2,
    category: 'Governance & Principles',
    question: 'An IRAP Assessor completes a 2-week security assessment of a cloud system. Who holds the sole authority to grant an Authorization to Operate (ATO)?',
    options: [
      'The IRAP Assessor who performed the audit',
      'The System Owner or Agency Authorising Officer (e.g. CISO / Secretary)',
      'The Cloud Service Provider Account Manager',
      'The ACSC IRAP Governance Board'
    ],
    correctIndex: 1,
    explanation: 'IRAP Assessors perform independent assessments and produce findings. The Agency Authorising Officer (CISO) retains sole responsibility for accepting residual risk and issuing the ATO.',
    ismReference: 'ISM Governance Guidelines'
  },
  {
    id: 3,
    category: 'Governance & Principles',
    question: 'Under the Australian Protective Security Policy Framework (PSPF), which security classification applies to information where compromise could cause high damage to the national interest or citizens?',
    options: [
      'OFFICIAL',
      'OFFICIAL: Sensitive',
      'PROTECTED',
      'RESTRICTED'
    ],
    correctIndex: 2,
    explanation: 'PROTECTED classification is applied to information where compromise would cause high damage to the nation, government, or public interest.',
    ismReference: 'ISM-0820'
  },
  {
    id: 4,
    category: 'Essential Eight',
    question: 'Which strategy in the ACSC Essential Eight directly prevents malicious executables, scripts, and unapproved software from running on workstations and servers?',
    options: [
      'Patch Applications',
      'Application Control',
      'User Application Hardening',
      'Restrict Administrative Privileges'
    ],
    correctIndex: 1,
    explanation: 'Application Control uses whitelisting technology (such as AppLocker or WDAC) to block unauthorized executables and DLLs.',
    ismReference: 'ISM-1502'
  },
  {
    id: 5,
    category: 'Essential Eight',
    question: 'To achieve Essential Eight Maturity Level 3 (ML3) for "Patch Applications", within what timeframe must critical vulnerabilities exploited in the wild be patched?',
    options: [
      'Within 30 days',
      'Within 14 days',
      'Within 48 hours',
      'Within 7 days'
    ],
    correctIndex: 2,
    explanation: 'Under ML3, vendor security patches for critical vulnerabilities or active exploits must be deployed across all applications within 48 hours.',
    ismReference: 'ISM-1642'
  },
  {
    id: 6,
    category: 'Essential Eight',
    question: 'Why does the ISM forbid domain administrative accounts from having internet access or email accounts assigned to them?',
    options: [
      'To save bandwidth on corporate proxy servers',
      'Because web browsing and email are the primary attack vectors for phishing and credential harvesting targeting elevated privileges',
      'Because domain controllers do not support web browser installation',
      'To comply with Australian labor working hour regulations'
    ],
    correctIndex: 1,
    explanation: 'Web and email are key vectors for initial access attacks. Restricting admin accounts from web/email prevents privilege escalation via weaponized links or attachments.',
    ismReference: 'ISM-1401'
  },
  {
    id: 7,
    category: 'Essential Eight',
    question: 'Which Multi-Factor Authentication (MFA) implementation satisfies Essential Eight Maturity Level 3 requirements for phishing resistance?',
    options: [
      'SMS-based 6-digit text messages',
      'Hardware security keys supporting FIDO2 / WebAuthn standards',
      'Email-based single use passcodes',
      'Static 4-digit PIN numbers'
    ],
    correctIndex: 1,
    explanation: 'FIDO2 / WebAuthn hardware keys provide cryptographic domain-bound authentication that cannot be phished via adversary-in-the-middle proxies.',
    ismReference: 'ISM-0580'
  },
  {
    id: 8,
    category: 'ISM Controls',
    question: 'Under ISM-1082, what is the data residency requirement for cloud services storing Australian government PROTECTED data?',
    options: [
      'Data can be hosted anywhere as long as TLS 1.3 encryption is active',
      'Data at rest and backups must remain strictly within Australian territorial boundaries',
      'Data can be stored in any Five Eyes nation without restriction',
      'Data must be stored in Canberra datacenter only'
    ],
    correctIndex: 1,
    explanation: 'ISM-1082 mandates Australian data sovereignty—all data at rest and backups must remain within Australia.',
    ismReference: 'ISM-1082'
  },
  {
    id: 9,
    category: 'ISM Controls',
    question: 'Which minimum security clearance issued by AGSVA is required for unescorted access to systems processing SECRET classified information?',
    options: [
      'Baseline Clearance',
      'Negative Vetting Level 1 (NV1)',
      'Negative Vetting Level 2 (NV2)',
      'Positive Vetting (PV)'
    ],
    correctIndex: 1,
    explanation: 'NV1 clearance is required for access to SECRET information under ISM-0381.',
    ismReference: 'ISM-0381'
  },
  {
    id: 10,
    category: 'ISM Controls',
    question: 'Under ISM-0120, what is the mandatory timeframe for Australian government entities to report significant cyber incidents to the ACSC?',
    options: [
      'Within 30 calendar days',
      'Immediately, and no later than 24 hours after detection',
      'At the annual CISO executive review',
      'Within 7 business days'
    ],
    correctIndex: 1,
    explanation: 'Significant cyber security incidents must be reported to the ACSC immediately and within 24 hours.',
    ismReference: 'ISM-0120'
  },
  {
    id: 11,
    category: 'IRAP Process & Reporting',
    question: 'What is the primary objective of Phase 1 in an IRAP assessment engagement?',
    options: [
      'Running penetration tests against production databases',
      'Reviewing system documentation (SSP, SRMP), establishing the assessment boundary, and creating the Security Assessment Plan (SAP)',
      'Issuing an ATO certificate to the agency',
      'Replacing non-compliant firewall equipment'
    ],
    correctIndex: 1,
    explanation: 'Phase 1 focuses on architecture review, documentation gap analysis, scope agreement, and drafting the SAP before testing begins.',
    ismReference: 'IRAP Assessment Manual'
  },
  {
    id: 12,
    category: 'IRAP Process & Reporting',
    question: 'During Phase 2 of an IRAP assessment, what type of evidence should an assessor demand to verify that application control is enforced?',
    options: [
      'A signed memorandum from the IT Manager stating AppLocker is enabled',
      'Active GPO XML exports, central block log samples, and live endpoint policy verification screenshots',
      'An email invoice showing AppLocker software was purchased',
      'A vendor marketing whitepaper'
    ],
    correctIndex: 1,
    explanation: 'IRAP Phase 2 requires direct objective evidence (configuration exports, logs, live inspection) rather than verbal assertions.',
    ismReference: 'ISM-1502'
  },
  {
    id: 13,
    category: 'IRAP Process & Reporting',
    question: 'What deliverable is generated by an IRAP assessor at the conclusion of an assessment for presentation to the agency CISO?',
    options: [
      'Security Assessment Report (SAR) including executive summary, ISM compliance matrix, findings, and remediation recommendations',
      'A ISO 27001 certificate',
      'A commercial software license agreement',
      'A purchase order invoice'
    ],
    correctIndex: 0,
    explanation: 'The SAR is the standardized IRAP report containing the full findings matrix and risk analysis.',
    ismReference: 'IRAP Reporting Taxonomy'
  },
  {
    id: 14,
    category: 'Case Scenarios',
    question: 'A government department uses AWS Sydney region for hosting a PROTECTED portal. They discover that snapshot backups are copied to AWS US-East (N. Virginia) for offsite DR. What is the compliance status?',
    options: [
      'COMPLIANT - AWS is an accredited provider',
      'NON-COMPLIANT - Offsite backup stored in US violates Australian data sovereignty (ISM-1082)',
      'COMPLIANT - Provided the US datacenter is encrypted',
      'COMPLIANT - As long as data is deleted after 30 days'
    ],
    correctIndex: 1,
    explanation: 'Transferring snapshot backups of PROTECTED government data to overseas locations violates ISM sovereignty rules.',
    ismReference: 'ISM-1082'
  },
  {
    id: 15,
    category: 'Case Scenarios',
    question: 'An administrator needs to run a PowerShell script to manage Active Directory. On Windows Server 2022, PowerShell 2.0 is detected as installed. Why is this a security violation under User Application Hardening?',
    options: [
      'PowerShell 2.0 lacks modern logging (Script Block Logging) and allows attackers to bypass AMSI security controls',
      'PowerShell 2.0 requires a paid software license',
      'PowerShell 2.0 cannot parse UTF-8 text files',
      'PowerShell 2.0 slows down CPU performance by 50%'
    ],
    correctIndex: 0,
    explanation: 'PowerShell v2 lacks AMSI and modern auditing, making it a favorite downgrade target for malware. ISM-1755 mandates removing legacy PowerShell engines.',
    ismReference: 'ISM-1755'
  },
  {
    id: 16,
    category: 'Governance & Principles',
    question: 'Which entity holds final accountability for managing cyber security risk within an Australian Government agency?',
    options: [
      'The Agency Head (Secretary / Director-General) and delegated CISO',
      'The external IT outsourced support vendor',
      'The ACSC Helpdesk',
      'The IRAP Assessor'
    ],
    correctIndex: 0,
    explanation: 'Under the PSPF and ISM, executive accountability for risk acceptance remains squarely with agency leadership.',
    ismReference: 'ISM Governance'
  },
  {
    id: 17,
    category: 'Essential Eight',
    question: 'What is the key requirement for "User Application Hardening" regarding web browsers under E8 Maturity Level 2?',
    options: [
      'Web browsers must be configured to block Flash, Java, unapproved extensions, and web advertisement code',
      'Users must be allowed to install any browser extension they like',
      'Web browsers must be updated once every 6 months',
      'Web browsers must display a green padlock icon on all websites'
    ],
    correctIndex: 0,
    explanation: 'User app hardening requires restricting high-risk browser features like Java applets, Flash, ad-trackers, and unvetted browser extensions.',
    ismReference: 'ISM-1755'
  },
  {
    id: 18,
    category: 'ISM Controls',
    question: 'What encryption standard is required for data at rest containing PROTECTED information under ASD Approved Cryptographic Algorithms (AACA)?',
    options: [
      'DES 56-bit encryption',
      'AES-256 bit encryption using approved modes (e.g., GCM or XTS)',
      'MD5 hashing algorithm',
      'Base64 encoding'
    ],
    correctIndex: 1,
    explanation: 'AES-256 with FIPS / ASD approved cipher modes is required for cryptographic protection of government data.',
    ismReference: 'ISM-0820'
  },
  {
    id: 19,
    category: 'IRAP Process & Reporting',
    question: 'Can a private sector contractor act as an IRAP Assessor for a system built by their own employer company?',
    options: [
      'Yes, without restriction',
      'No, this creates a direct Conflict of Interest (COI) that violates ACSC IRAP Assessor Code of Conduct',
      'Yes, provided they give a 10% discount',
      'Yes, if they complete the audit in 1 day'
    ],
    correctIndex: 1,
    explanation: 'Assessing a system designed or operated by one’s own employer represents a severe conflict of interest strictly prohibited under IRAP rules.',
    ismReference: 'IRAP Ethics Code'
  },
  {
    id: 20,
    category: 'Case Scenarios',
    question: 'During an audit, an IRAP assessor notices that backups are taken daily, but no restoration test has been conducted in 18 months. What risk level should be assigned?',
    options: [
      'Low - because backups are taking place daily',
      'High / Medium - unverified backups cannot guarantee operational recovery during a ransomware disaster',
      'Zero risk - backups never fail',
      'Informational finding only'
    ],
    correctIndex: 1,
    explanation: 'Untested backups often fail during actual disaster recovery. ISM-1240 requires regular restoration testing to validate backup integrity.',
    ismReference: 'ISM-1240'
  }
];
