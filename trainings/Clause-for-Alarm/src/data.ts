import { Room } from './types';

export const roomsData: Room[] = [
  {
    id: 'room-1',
    name: 'Room 1: HR & Onboarding',
    description: 'You are conducting a follow-up compliance audit for the ISO 27001:2022 framework. Start in the HR department. Cross-reference the new Onboarding Standard, IT Acceptable Use, and Remote Work policies to find 3 contradictions.',
    keypadCode: '4044',
    documents: [
      {
        id: 'doc-1-1',
        title: 'Employee Onboarding Standard',
        content: `CORPORATE HUMAN RESOURCES\nDocument ID: HR-ONB-01\nEffective Date: August 1, 2026\n\n1. Purpose\nThis document outlines the standard procedures for onboarding new employees, ensuring compliance with our ISO 27001:2022 framework.\n\n2. Pre-Employment Screening\nAll prospective employees must undergo a comprehensive background check prior to the commencement of employment. <<REDACTED_START>>Candidates with a history of financial fraud must be reported to the Chief Risk Officer.<<REDACTED_END>> Background checks must be renewed every 2 years to maintain compliance with our continuous evaluation framework.\n\n<<REVISION_START>>3. Credential Provisioning\nTo ensure secure access on day one, IT will generate the initial user account. Passwords are to be provided on the first day in a sealed envelope directly to the employee by their manager. Under no circumstances should initial credentials be transmitted electronically prior to the employee's start date.<<REVISION_END>>\n\n4. Training Requirements\nInformation Security Awareness training is mandatory. New hires must complete the modules within the first 14 days of employment. Failure to do so will result in the suspension of network access.\n\n5. Exit Procedures\nUpon termination, all physical assets must be returned to the HR department immediately. Access revocation is triggered automatically by the HR information system.`
      },
      {
        id: 'doc-1-2',
        title: 'Information Security Acceptable Use',
        content: `INFORMATION SECURITY GROUP\nDocument ID: IS-AUP-04\nEffective Date: July 15, 2026\n\n1. Overview\nThis Acceptable Use Policy defines the acceptable behaviors regarding the use of corporate information systems, networks, and devices.\n\n2. Device Usage\nCorporate assets are provided for business purposes. Personal use must be kept to a minimum. BYOD is strictly prohibited for any corporate data access, including email, intranet, and file shares. Unmanaged devices introduce unacceptable risk to our environment.\n\n3. Credential Management\nUsers are responsible for safeguarding their authentication credentials. Sharing of passwords, tokens, or smart cards is a critical violation of policy.\n\n4. Personnel Security\nIn accordance with our risk management strategy, employee vetting is an ongoing process. Background checks are valid for a period of 5 years, after which a re-evaluation may be requested at the discretion of the Information Security Officer.\n\n5. Incident Reporting\nEmployees must immediately report any suspected security incidents, including lost devices, suspicious emails, or unauthorized physical access, to the IT Helpdesk.`
      },
      {
        id: 'doc-1-3',
        title: 'Remote Work & Mobile Device Policy',
        content: `OPERATIONS AND PRODUCTIVITY\nDocument ID: OP-RMT-02\nEffective Date: August 5, 2026\n\n1. Introduction\nTo support a flexible work environment, this policy governs the use of mobile devices and remote access to corporate resources.\n\n2. Remote Connectivity\nAll remote connections to the corporate network must utilize the approved Virtual Private Network (VPN) client. Split tunneling is disabled by default to ensure all traffic is inspected by our perimeter security controls.\n\n3. Mobile Device Access\nWe recognize the need for connectivity on the go. Employees may use personal smartphones to access corporate email and calendar functions, provided they install the Mobile Device Management (MDM) profile.\n\n4. Onboarding Remote Workers\nFor employees starting remotely, IT must ensure a seamless first day. Default credentials will be emailed to the user's personal address prior to joining, allowing them to log into their shipped laptop and commence the onboarding program immediately.\n\n5. Physical Security\nRemote workers must ensure their home network is secured with WPA3 encryption and that corporate devices are stored out of sight when not in use.`
      }
    ],
    contradictions: [
      {
        id: 'c-1-1',
        doc1Id: 'doc-1-1',
        doc2Id: 'doc-1-3',
        snippet1: 'Passwords are to be provided on the first day in a sealed envelope',
        snippet2: 'Default credentials will be emailed to the user\'s personal address',
        explanation: 'HR mandates physical passwords in envelopes, but the remote work policy allows sending them to personal email addresses.',
        codePiece: '4'
      },
      {
        id: 'c-1-2',
        doc1Id: 'doc-1-1',
        doc2Id: 'doc-1-2',
        snippet1: 'Background checks must be renewed every 2 years',
        snippet2: 'Background checks are valid for a period of 5 years',
        explanation: 'HR requires background checks every 2 years, but IT believes they are valid for 5 years.',
        codePiece: '0'
      },
      {
        id: 'c-1-3',
        doc1Id: 'doc-1-2',
        doc2Id: 'doc-1-3',
        snippet1: 'BYOD is strictly prohibited for any corporate data access',
        snippet2: 'Employees may use personal smartphones to access corporate email',
        explanation: 'IT strictly forbids BYOD, but Operations explicitly allows it for corporate email.',
        codePiece: '44'
      }
    ]
  },
  {
    id: 'room-2',
    name: 'Room 2: Network Security',
    description: 'The HR lobby is clear, but you are now locked in the server room. The ISO auditor noticed discrepancies in access control and legacy system operations. Find 3 contradictions.',
    keypadCode: '8212',
    documents: [
      {
        id: 'doc-2-1',
        title: 'Access Control Policy',
        content: `INFORMATION SECURITY GROUP\nDocument ID: IS-ACP-01\nEffective Date: May 1, 2026\n\n1. Purpose\nThis policy establishes the rules for granting, managing, and revoking access to corporate information systems, in strict alignment with ISO 27001:2022 A.9.\n\n2. Authentication Requirements\nAccess to all corporate systems requires strong authentication. All administrative access requires mandatory Multi-Factor Authentication (MFA) via a hardware token or approved authenticator application. SMS-based MFA is deprecated.\n\n3. Password Complexity and Rotation\nUser passwords must be at least 14 characters long and include a mix of uppercase, lowercase, numbers, and special characters. Passwords must be changed every 90 days. Users cannot reuse their last 12 passwords.\n\n4. Account Lockout\nTo mitigate brute-force attacks, the system enforces a strict lockout policy. There is a maximum of 3 failed login attempts before account lockout. Lockouts require a manual reset by the IT Helpdesk after verifying the user's identity.\n\n5. Review of Access Rights\nAsset owners must review user access rights at regular intervals, not exceeding six months, to ensure the principle of least privilege is maintained.`
      },
      {
        id: 'doc-2-2',
        title: 'Legacy Systems Operations',
        content: `IT INFRASTRUCTURE\nDocument ID: IT-LEG-03\nEffective Date: January 10, 2026\n\n1. Overview\nThis document outlines the operational procedures for our legacy mainframe and associated databases, which are critical for processing historical transaction data.\n\n2. Access Procedures\nAccess to the legacy environment is restricted to the core infrastructure team. Due to technical limitations of the legacy authentication module, Admin access to the main database only requires a static PIN assigned by the system administrator.\n\n3. Service Accounts\nAutomated batch jobs and system-to-system communications utilize dedicated service accounts. These accounts are hardcoded into the legacy scripts. Therefore, service accounts are exempt from password rotation requirements to prevent batch job failures.\n\n4. Network Segmentation\nThe legacy environment is isolated in a dedicated VLAN. All traffic ingress and egress is monitored by the internal firewall, and only specific ports are allowed.\n\n5. Decommissioning Plan\nThe legacy systems are slated for retirement in Q4 2027. Until then, no further security enhancements will be applied to the authentication mechanisms to avoid destabilizing the environment.`
      },
      {
        id: 'doc-2-3',
        title: 'Password Construction Guidelines',
        content: `IT SERVICE DESK\nDocument ID: IT-PWD-02\nEffective Date: July 20, 2026\n\n1. Introduction\nThese guidelines are provided to all employees to assist them in creating secure and memorable passwords for their corporate accounts.\n\n2. General Rules\nA strong password is your first line of defense. We encourage the use of passphrases—sentences or phrases that are easy for you to remember but hard for computers to guess.\n\n3. Expiration and Resets\nWe have listened to user feedback regarding password fatigue. To balance security with user experience, password expiration is set to 180 days to reduce helpdesk volume. You will receive an email reminder 14 days before your password expires.\n\n4. Failed Attempts\nIf you forget your password, do not panic. Accounts lock out after 5 consecutive failed attempts. If you are locked out, you can use the self-service password reset portal before contacting the helpdesk.\n\n5. Storage\nNever write your password on a sticky note or store it in a plaintext file. Use the corporate-approved password manager to securely store all your credentials.`
      }
    ],
    contradictions: [
      {
        id: 'c-2-1',
        doc1Id: 'doc-2-1',
        doc2Id: 'doc-2-2',
        snippet1: 'All administrative access requires mandatory Multi-Factor Authentication',
        snippet2: 'Admin access to the main database only requires a static PIN',
        explanation: 'Access policy strictly mandates MFA for all admins, but the legacy database relies entirely on a single static PIN.',
        codePiece: '8'
      },
      {
        id: 'c-2-2',
        doc1Id: 'doc-2-1',
        doc2Id: 'doc-2-3',
        snippet1: 'Passwords must be changed every 90 days',
        snippet2: 'password expiration is set to 180 days',
        explanation: 'The formal access policy requires a 90-day rotation, while the service desk allows 180 days for convenience.',
        codePiece: '2'
      },
      {
        id: 'c-2-3',
        doc1Id: 'doc-2-1',
        doc2Id: 'doc-2-3',
        snippet1: 'maximum of 3 failed login attempts before account lockout',
        snippet2: 'Accounts lock out after 5 consecutive failed attempts',
        explanation: 'Security enforces a strict 3-attempt lockout, but the helpdesk documentation promises users 5 attempts.',
        codePiece: '12'
      }
    ]
  },
  {
    id: 'room-3',
    name: 'Room 3: Vendor Management',
    description: 'You\'ve reached the procurement floor. The company outsources heavily to cloud providers. Review the Vendor Management Framework against the SecureHost SLA and Data Standards to find the final 3 contradictions.',
    keypadCode: '5050',
    documents: [
      {
        id: 'doc-3-1',
        title: 'Third-Party Risk Management Framework',
        content: `PROCUREMENT AND RISK\nDocument ID: PR-TPRM-01\nEffective Date: March 1, 2026\n\n1. Purpose\nThis framework dictates the security requirements for all third-party vendors and service providers processing corporate data.\n\n2. Vendor Classification\nVendors are classified into Tiers 1 through 3 based on the criticality of the services provided and the volume of sensitive data they process. Tier 1 vendors process Highly Confidential data.\n\n3. Audit Rights\nWe maintain the right to independently verify the security posture of our partners. All tier-1 vendors must undergo an annual on-site audit conducted by our internal compliance team or an approved external auditor.\n\n4. Incident Notification\nTimely communication during a crisis is paramount. Vendors must report security incidents within 24 hours of discovery, regardless of the incident's scope. Failure to notify within this window constitutes a material breach of contract.\n\n5. Data Deletion\nUpon termination of the relationship, vendors have 30 days to securely wipe all corporate data from their systems and provide a certificate of destruction.`
      },
      {
        id: 'doc-3-2',
        title: 'Cloud Service Provider SLA - SecureHost',
        content: `LEGAL DEPARTMENT\nDocument ID: LEG-SLA-SH\nEffective Date: June 15, 2026\n\n1. Service Level Agreement\nThis SLA defines the terms of service between the Company and SecureHost Inc., our primary cloud infrastructure provider (Tier 1 Vendor).\n\n2. Uptime Guarantee\nSecureHost guarantees a monthly uptime percentage of 99.99%. Scheduled maintenance windows are excluded from this calculation.\n\n3. Data Resilience\nTo ensure high availability and disaster recovery capabilities, all customer environments are backed up nightly. Backups are replicated to our US-East data center to provide geographical redundancy.\n\n4. Compliance and Audits\nSecureHost maintains SOC 2 Type II and ISO 27001 certifications. To protect the security of our multi-tenant environment, the customer's right to audit is limited to remote documentation reviews only. Physical access to data centers is strictly prohibited.\n\n5. Breach Notification\nIn the highly unlikely event of a data breach affecting customer environments, SecureHost will notify customers of breaches within 72 hours of confirming the incident.`
      },
      {
        id: 'doc-3-3',
        title: 'Data Classification and Handling Standard',
        content: `DATA GOVERNANCE BOARD\nDocument ID: DG-DCH-01\nEffective Date: April 10, 2026\n\n1. Overview\nThis standard defines the classification levels for all corporate information and the corresponding handling requirements to ensure data privacy and regulatory compliance.\n\n2. Classification Levels\nData is classified into three tiers: Public, Internal, and Highly Confidential. Highly Confidential includes PII, PHI, financial records, and core intellectual property.\n\n3. Geographic Restrictions\nDue to strict data sovereignty laws (e.g., GDPR), the location of data processing and storage is heavily regulated. Highly Confidential data must never be stored outside the EEA without explicit approval from the Data Protection Officer and a valid transfer mechanism.\n\n4. Encryption\nAll Internal and Highly Confidential data must be encrypted at rest using AES-256 and in transit using TLS 1.3 or higher.\n\n5. Access Control\nAccess to Highly Confidential data is granted strictly on a need-to-know basis and requires approval from the data owner. Access logs are retained for 365 days.`
      }
    ],
    contradictions: [
      {
        id: 'c-3-1',
        doc1Id: 'doc-3-1',
        doc2Id: 'doc-3-2',
        snippet1: 'All tier-1 vendors must undergo an annual on-site audit',
        snippet2: 'right to audit is limited to remote documentation reviews only',
        explanation: 'Risk framework demands on-site audits for Tier 1 vendors, but the SecureHost SLA legally prohibits them.',
        codePiece: '5'
      },
      {
        id: 'c-3-2',
        doc1Id: 'doc-3-3',
        doc2Id: 'doc-3-2',
        snippet1: 'Highly Confidential data must never be stored outside the EEA',
        snippet2: 'Backups are replicated to our US-East data center',
        explanation: 'Data standards forbid data leaving the EEA, yet the cloud provider automatically replicates backups to the US.',
        codePiece: '0'
      },
      {
        id: 'c-3-3',
        doc1Id: 'doc-3-1',
        doc2Id: 'doc-3-2',
        snippet1: 'Vendors must report security incidents within 24 hours of discovery',
        snippet2: 'SecureHost will notify customers of breaches within 72 hours',
        explanation: 'Procurement requires a 24-hour breach notification, but Legal signed an SLA allowing SecureHost 72 hours.',
        codePiece: '50'
      }
    ]
  }
];
