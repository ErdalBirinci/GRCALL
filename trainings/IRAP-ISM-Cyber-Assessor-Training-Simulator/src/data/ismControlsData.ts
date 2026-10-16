import { ISMControl } from '../types';

export const ISM_CONTROLS_DATABASE: ISMControl[] = [
  {
    id: 'ISM-0041',
    revision: 7,
    title: 'Cyber Security Role for Senior Management',
    guideline: 'Guidelines for Cyber Security Governance',
    description: 'A Chief Information Security Officer (CISO) or dedicated executive role is appointed with explicit responsibility and authority for organizational cybersecurity.',
    classification: 'OFFICIAL',
    auditEvidence: 'Position description, formal executive delegation letter, organizational chart, and CISO meeting minutes with executive board.',
    commonGaps: ['CISO role assigned as an un-resourced secondary duty to IT Operations lead without formal authority.']
  },
  {
    id: 'ISM-1502',
    revision: 12,
    title: 'Application Control on Endpoints and Servers',
    guideline: 'Guidelines for System Hardening',
    description: 'An application control solution is implemented on all workstations and servers to restrict execution of unapproved binaries, scripts, and installers.',
    classification: 'OFFICIAL: Sensitive',
    essentialEightMapping: 'Application Control',
    maturityLevel: 'ML2',
    auditEvidence: 'AppLocker / Windows Defender Application Control (WDAC) XML policies, central block logs, and change request records for executable whitelisting.',
    commonGaps: ['Application control running in Audit Mode only without active enforcement.', 'Allow rules permitting execution from writable paths like AppData or Temp.']
  },
  {
    id: 'ISM-1642',
    revision: 5,
    title: 'Patching Applications within 48 Hours',
    guideline: 'Guidelines for System Hardening',
    description: 'Security vulnerabilities in web browsers, office suites, PDF software, and third-party applications assessed as critical or exploited in the wild are patched within 48 hours.',
    classification: 'PROTECTED',
    essentialEightMapping: 'Patch Applications',
    maturityLevel: 'ML3',
    auditEvidence: 'Vulnerability scanner report timestamps matched against deployment logs in SCCM/Intune showing patch completion within 48 hours.',
    commonGaps: ['Patching automated for OS but neglecting third-party plugins (7-Zip, Adobe, Chrome extensions).']
  },
  {
    id: 'ISM-0580',
    revision: 9,
    title: 'Multi-Factor Authentication for Remote Access and Admin Work',
    guideline: 'Guidelines for User Management',
    description: 'Phishing-resistant Multi-Factor Authentication (MFA) is mandated for all users accessing organizational networks remotely and for all administrative operations.',
    classification: 'PROTECTED',
    essentialEightMapping: 'Multi-Factor Authentication',
    maturityLevel: 'ML2',
    auditEvidence: 'Entra ID / Okta conditional access policy configuration, FIDO2/WebAuthn hardware key enrollment logs, and RADIUS VPN logs.',
    commonGaps: ['Legacy authentication protocols (IMAP/POP3/Basic Auth) remaining enabled without MFA.', 'SMS-based 2FA used for admin accounts instead of hardware tokens.']
  },
  {
    id: 'ISM-1401',
    revision: 8,
    title: 'Restrict Administrative Privileges',
    guideline: 'Guidelines for User Management',
    description: 'Privileged access is granted based on the principle of least privilege, segregated from standard user tasks, and administrative accounts cannot access the internet or email.',
    classification: 'OFFICIAL: Sensitive',
    essentialEightMapping: 'Restrict Administrative Privileges',
    maturityLevel: 'ML2',
    auditEvidence: 'Active Directory Privileged Access Workstation (PAW) OU structure, PAM tool checkout logs (e.g. CyberArk), internet proxy block rules for Domain Admins.',
    commonGaps: ['Domain Administrators using standard workstations to browse web and check corporate email.']
  },
  {
    id: 'ISM-1600',
    revision: 4,
    title: 'Configure Microsoft Office Macros',
    guideline: 'Guidelines for System Hardening',
    description: 'Microsoft Office macros are disabled for users unless explicitly required for business tasks, and macro execution from internet-sourced documents is blocked.',
    classification: 'OFFICIAL',
    essentialEightMapping: 'Configure Microsoft Office Macro Settings',
    maturityLevel: 'ML2',
    auditEvidence: 'Group Policy Object (GPO) setting "Block macros from running in Office files from the Internet" enabled, signed macro certificate store audit.',
    commonGaps: ['Users allowed to self-enable macros via notification bar popups.']
  },
  {
    id: 'ISM-0820',
    revision: 11,
    title: 'Data Encryption at Rest using ASD Approved Algorithms',
    guideline: 'Guidelines for Cryptography',
    description: 'All stored data at rest for PROTECTED classification or higher is encrypted using ASD Approved Cryptographic Algorithms (AACA) such as AES-256 with key management in HSM.',
    classification: 'PROTECTED',
    auditEvidence: 'Cloud KMS configuration showing AES-256 GCM keys stored in FIPS 140-2 Level 3 Hardware Security Modules (HSM), BitLocker XTS-AES 256 GPO setting.',
    commonGaps: ['Unencrypted storage snapshots or staging storage accounts created during migration.']
  },
  {
    id: 'ISM-1240',
    revision: 6,
    title: 'Database Backup Integrity and Offsite Isolation',
    guideline: 'Guidelines for Data Management',
    description: 'Backups of critical data, software, and configuration files are performed daily, tested monthly for full restoration, and stored with immutable air-gapped protection.',
    classification: 'PROTECTED',
    essentialEightMapping: 'Regular Backups',
    maturityLevel: 'ML2',
    auditEvidence: 'Immutable backup vault configuration (AWS S3 Object Lock / Azure Immutable Storage), monthly restoration test drill logs signed off by CISO.',
    commonGaps: ['Backups stored on the same Active Directory domain without air-gapping, leaving them exposed to ransomware encryption.']
  },
  {
    id: 'ISM-1082',
    revision: 10,
    title: 'Cloud Security Service Provider Sovereignty & Data Residency',
    guideline: 'Guidelines for Cloud Security',
    description: 'Cloud services processing Australian government data must ensure data at rest and in transit remains strictly within Australian territorial borders.',
    classification: 'PROTECTED',
    auditEvidence: 'Cloud Provider Service Agreement showing Sydney (ap-southeast-2) and Melbourne region locks, IRAP Cloud Assessment Summary, data flow diagram.',
    commonGaps: ['Disaster Recovery backup target defaulting to an overseas region (e.g., us-east-1) for cost reasons.']
  },
  {
    id: 'ISM-0120',
    revision: 14,
    title: 'Incident Reporting to ACSC within Thresholds',
    guideline: 'Guidelines for Incident Management',
    description: 'Cyber security incidents impacting Australian government systems or critical infrastructure must be reported to the ACSC immediately and no later than 24 hours after detection.',
    classification: 'OFFICIAL: Sensitive',
    auditEvidence: 'Incident Response Plan (IRP) documentation, automated SIEM alert routing to ACSC Cyber Portal, incident drill report.',
    commonGaps: ['Internal incident escalation delays resulting in ACSC notification taking 3+ days post breach discovery.']
  },
  {
    id: 'ISM-0381',
    revision: 6,
    title: 'Security Clearance Levels for Personnel Accessing Classified Systems',
    guideline: 'Guidelines for Personnel Security',
    description: 'Personnel accessing PROTECTED systems must hold a minimum baseline security clearance, while SECRET requires NV1 and TOP SECRET requires PV clearance issued by AGSVA.',
    classification: 'SECRET',
    auditEvidence: 'Security Clearance Officer register, AGSVA verification export, identity management integration revoking access automatically upon clearance lapse.',
    commonGaps: ['Contractor unvetted access allowed during pending AGSVA clearance processing.']
  },
  {
    id: 'ISM-0240',
    revision: 8,
    title: 'Physical Security Zone Controls for SCIF & Server Rooms',
    guideline: 'Guidelines for Physical Security',
    description: 'Physical locations housing systems processing SECRET or TOP SECRET information must meet Security Zone 4 or 5 requirements including SCEC-approved locks and intrusion detection.',
    classification: 'SECRET',
    auditEvidence: 'Physical Security Certification from SCEC advisor, biometric access logs, CCTV retention archives (minimum 90 days), alarm system test records.',
    commonGaps: ['Server room access keys shared among non-vetted janitorial staff without logged supervision.']
  },
  {
    id: 'ISM-1755',
    revision: 3,
    title: 'User Application Hardening - Blocking Flash, Java, and PowerShell 2.0',
    guideline: 'Guidelines for System Hardening',
    description: 'Unsupported runtime engines including web browser plugins, Java applets, legacy PowerShell v2.0, and OLE package execution are disabled network-wide.',
    classification: 'OFFICIAL',
    essentialEightMapping: 'User Application Hardening',
    maturityLevel: 'ML2',
    auditEvidence: 'Powershell v2 feature removal confirmation logs, Web browser administrative template GPOs restricting extension installation.',
    commonGaps: ['PowerShell 2.0 left enabled on legacy Windows Server 2012 R2 instances enabling downgrade attacks.']
  },
  {
    id: 'ISM-1801',
    revision: 2,
    title: 'Supply Chain Cyber Security Risk Assessment',
    guideline: 'Guidelines for Procurement',
    description: 'Organizations assess and continuously monitor cyber security risks associated with third-party software vendors, managed service providers (MSPs), and contractor equipment.',
    classification: 'PROTECTED',
    auditEvidence: 'Third-Party Risk Register, IRAP Cloud Assessment Reports for SaaS products, contractual security compliance clauses.',
    commonGaps: ['MSP granted full Domain Admin access without requiring the MSP to undergo IRAP assessment or submit security audit reports.']
  }
];
