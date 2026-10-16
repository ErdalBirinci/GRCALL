import { ExamQuestion } from '../types';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    question: "According to NESA Information Assurance Standards (IAS), what primary criteria determine whether an entity belongs to Tier 1 (T1) compliance?",
    options: [
      "The annual IT budget and number of software licenses owned",
      "Handling Critical National Infrastructure (CNI) or sector critical services with major national impact",
      "Having more than 500 total full-time employees",
      "Operating cloud-hosted applications on public hyper-scalers"
    ],
    correctIndex: 1,
    explanation: "NESA Tier 1 (T1) is reserved for entities operating Critical National Infrastructure (CNI) or critical services where disruption presents major risk to UAE national security, economy, or public safety.",
    nesaControlRef: "NESA Applicability Framework (Tiers T1-T4)",
    domain: "Governance & Tiering"
  },
  {
    id: 2,
    question: "Under NESA Management Control M1.1 (Governance), who holds final accountability for approving the entity's Information Security Strategy?",
    options: [
      "The Chief Information Security Officer (CISO) acting independently",
      "The external IT Managed Service Provider (MSP)",
      "The Board of Directors or Senior Executive Leadership",
      "The Lead Systems Administrator"
    ],
    correctIndex: 2,
    explanation: "Governance mandates that Executive Leadership or the Board must formally approve the Information Security Strategy to ensure alignment with organizational objectives and legal mandates.",
    nesaControlRef: "M1.1 Information Security Charter & Strategy",
    domain: "Management Controls"
  },
  {
    id: 3,
    question: "Which of the following describes the core mandate of NESA Control M1.2 regarding Segregation of Duties (SoD)?",
    options: [
      "Allowing developers full access to production databases to speed up hotfixes",
      "Ensuring no single individual has control over all key stages of a critical security or financial transaction",
      "Requiring all employees to rotate job roles every 6 months",
      "Combining IT operations and independent internal audit under a single manager"
    ],
    correctIndex: 1,
    explanation: "Segregation of Duties prevents fraud and accidental or malicious damage by ensuring operational roles (e.g. system developers or admins) do not hold authorization or audit sign-off rights.",
    nesaControlRef: "M1.2 Roles, Responsibilities & ISSC",
    domain: "Management Controls"
  },
  {
    id: 4,
    question: "In NESA M2.2 (Risk Treatment Plan), what step is strictly required for residual risks that exceed the entity's established risk appetite?",
    options: [
      "The risks must be automatically deleted from the Risk Register",
      "Formal risk acceptance signed off explicitly by the CISO/CEO",
      "Transferring all risk liabilities verbally to the IT Helpdesk",
      "Ignoring the risk if it relates to legacy systems"
    ],
    correctIndex: 1,
    explanation: "Residual risks exceeding appetite cannot be ignored; they require formal written risk acceptance signed by top executive management (CEO/CISO).",
    nesaControlRef: "M2.2 Risk Treatment Plan & Acceptance",
    domain: "Management Controls"
  },
  {
    id: 5,
    question: "What is the maximum allowed window under NESA M4.2 for disabling logical and physical access for a normal terminated employee?",
    options: [
      "Within 30 calendar days",
      "Promptly within SLA (<= 24 hours for routine exit; immediately for hostile/high-risk exits)",
      "At the end of the fiscal quarter",
      "Access is kept active for 90 days to allow handover"
    ],
    correctIndex: 1,
    explanation: "NESA M4.2 mandates immediate access revocation upon termination notice (<= 24h routine, immediate/zero-delay for hostile exits) to mitigate insider threats.",
    nesaControlRef: "M4.2 Offboarding & Immediate Revocation",
    domain: "Management Controls"
  },
  {
    id: 6,
    question: "Under NESA Technical Control T2.1, where is Multi-Factor Authentication (MFA) strictly mandatory for Tier 1 and Tier 2 entities?",
    options: [
      "Only on workstation lock screens during office hours",
      "For all remote access (VPN), cloud services, administrative portals, and privileged logins",
      "MFA is optional as long as passwords are 8 characters long",
      "Only for guest Wi-Fi connections"
    ],
    correctIndex: 1,
    explanation: "NESA T2.1 enforces MFA across all remote connections (VPN/O365), administrative management interfaces, and privileged accounts to block credential theft.",
    nesaControlRef: "T2.1 Least Privilege & Multi-Factor Authentication",
    domain: "Technical Controls"
  },
  {
    id: 7,
    question: "What is the primary requirement of NESA Technical Control T1.1 regarding asset management?",
    options: [
      "Disposing of all servers older than 2 years",
      "Maintaining an accurate, continuously updated inventory (CMDB) of hardware, software, data, and critical service owners",
      "Storing all physical assets in transparent glass cases",
      "Labeling only wireless access points"
    ],
    correctIndex: 1,
    explanation: "You cannot defend what you do not know. T1.1 requires a complete, verified inventory (CMDB) with assigned asset owners and classification levels.",
    nesaControlRef: "T1.1 Asset Inventory & Classification",
    domain: "Technical Controls"
  },
  {
    id: 8,
    question: "Regarding NESA T5.1 (Network Security), what architecture is required to protect internal Critical National Infrastructure networks from public untrusted networks?",
    options: [
      "Connecting all servers directly to the internet with public IP addresses",
      "Strict network segmentation using Next-Gen Firewalls, DMZs, and complete isolation between IT and OT/SCADA environments",
      "Using a single flat VLAN for both guest Wi-Fi and production databases",
      "Relying solely on desktop antivirus software"
    ],
    correctIndex: 1,
    explanation: "T5.1 mandates micro-segmentation, isolated DMZs for public services, and complete separation between IT corporate networks and OT/SCADA critical control networks.",
    nesaControlRef: "T5.1 Network Segmentation & DMZ Architecture",
    domain: "Technical Controls"
  },
  {
    id: 9,
    question: "What does NESA Control T4.1 mandate regarding Critical Vulnerability Patching SLAs?",
    options: [
      "Patches should only be applied during annual maintenance shutdowns",
      "Critical security patches must be remediated rapidly (typically within 7-14 days) following vendor release",
      "Vulnerabilities can remain unpatched if protected by an antivirus",
      "Patching is only required for user laptops, not servers"
    ],
    correctIndex: 1,
    explanation: "T4.1 enforces structured patch management with tight SLAs (Critical patches within 7–14 days) based on vulnerability risk scoring.",
    nesaControlRef: "T4.1 Vulnerability Management & Patching SLA",
    domain: "Technical Controls"
  },
  {
    id: 10,
    question: "Under NESA T8.1 (Business Continuity & DR), what backup isolation strategy protects against catastrophic ransomware encrypting online backups?",
    options: [
      "Storing backups on the same local server drive in a shared folder",
      "Implementing the 3-2-1 backup strategy with immutable, write-once-read-many (WORM) air-gapped backup vaults",
      "Saving database backups on USB thumb drives left on desks",
      "Backing up data once every 3 years"
    ],
    correctIndex: 1,
    explanation: "T8.1 specifies air-gapped/immutable backups (WORM storage) so ransomware attackers cannot modify or delete backup images during an active breach.",
    nesaControlRef: "T8.1 Backup Isolation & Immutable Vaults",
    domain: "Technical Controls"
  },
  {
    id: 11,
    question: "When a major cybersecurity breach or ransomware attack occurs at a UAE CNI entity, what is the required protocol under NESA T7.1?",
    options: [
      "Keep the breach secret and pay ransomware demands immediately",
      "Activate the Incident Response Plan and report the incident to aeCERT / UAE Cyber Security Council within established regulatory SLAs",
      "Wait 60 days before informing anyone to avoid publicity",
      "Reformat all servers without preserving forensic memory or logs"
    ],
    correctIndex: 1,
    explanation: "NESA T7.1 enforces mandatory incident reporting to UAE national authorities (aeCERT / CSC) within strict timeframes while preserving forensic evidence.",
    nesaControlRef: "T7.1 Incident Management & Mandatory Reporting",
    domain: "Technical Controls"
  },
  {
    id: 12,
    question: "According to NESA T3.1 (Physical Security), what is the minimum required CCTV recording retention period for Data Centers and server rooms?",
    options: [
      "3 days",
      "14 days",
      "At least 90 days (or as specified by UAE national physical security regulations)",
      "CCTV is only required when visitors are present"
    ],
    correctIndex: 2,
    explanation: "T3.1 requires continuous CCTV coverage of server room entrances and critical racks with at least 90-day retention for physical forensic audits.",
    nesaControlRef: "T3.1 Physical & Environmental Security",
    domain: "Technical Controls"
  },
  {
    id: 13,
    question: "In NESA T6.1 (Secure SDLC), why is using live production customer data in testing and development environments strictly prohibited?",
    options: [
      "Because developers need larger files to test code speed",
      "To prevent unauthorized exposure of sensitive/confidential data in lower-security dev environments",
      "Production data is incompatible with test database software",
      "Because test databases can only hold 100 rows"
    ],
    correctIndex: 1,
    explanation: "T6.1 requires synthetic or sanitized/anonymized data in staging/test environments to prevent leaks of confidential citizen or organizational data.",
    nesaControlRef: "T6.1 Secure Software Development Lifecycle",
    domain: "Technical Controls"
  },
  {
    id: 14,
    question: "What is the primary objective of NESA Management Control M6.1 (Security Awareness)?",
    options: [
      "To train employees on basic office typing speed",
      "To build a security-conscious culture through regular mandatory awareness, role-based training, and simulated phishing drills",
      "To replace security firewalls with weekly newsletters",
      "To test employees only once during hiring and never again"
    ],
    correctIndex: 1,
    explanation: "Human error is a primary attack vector. M6.1 mandates continuous security awareness, phishing drills, and remedial training.",
    nesaControlRef: "M6.1 Security Awareness & Training",
    domain: "Management Controls"
  },
  {
    id: 15,
    question: "Under NESA M5.1 (Compliance & Audit), how frequently should entities conduct an independent NESA compliance review or GAP analysis?",
    options: [
      "Every 5 years",
      "At least annually, or following significant structural/technological changes",
      "Only when requested by a customer",
      "Audit is never required if the company has antivirus installed"
    ],
    correctIndex: 1,
    explanation: "M5.1 requires at least annual reviews/audits against NESA IAS controls to track remediation plans (CAPA) and maintain audit readiness.",
    nesaControlRef: "M5.1 Compliance & Audit Review",
    domain: "Management Controls"
  },
  {
    id: 16,
    question: "Which NESA Technical Control dictates Privileged Access Management (PAM) vaulting and session recording for Domain Admins?",
    options: [
      "T2.2 Privileged Access Management",
      "M4.1 Background Checks",
      "T3.1 Fire Suppression",
      "T8.1 DR Failover"
    ],
    correctIndex: 0,
    explanation: "T2.2 mandates PAM solutions to vault, rotate passwords, and record video/keystroke sessions for all administrative users.",
    nesaControlRef: "T2.2 Privileged Access Management & Passwords",
    domain: "Technical Controls"
  },
  {
    id: 17,
    question: "What is the core difference between Management Controls (M) and Technical Controls (T) in the NESA IAS framework?",
    options: [
      "Management controls are optional while Technical controls are mandatory",
      "Management controls govern strategy, risk, policies, and personnel, while Technical controls govern hardware, software, network, and physical defense",
      "Technical controls apply only to HR departments",
      "There is no difference between Management and Technical controls"
    ],
    correctIndex: 1,
    explanation: "NESA IAS is split into Management (M1-M6 governance, risk, people) and Technical (T1-T8 assets, network, access, ops, incident, DR) controls.",
    nesaControlRef: "NESA IAS Structure",
    domain: "Framework Structure"
  },
  {
    id: 18,
    question: "In NESA T5.1, why are clear-text unencrypted protocols such as Telnet, HTTP, and FTP prohibited across the enterprise?",
    options: [
      "They consume too much internet bandwidth",
      "They transmit credentials and sensitive data in plain text, making them vulnerable to network eavesdropping and man-in-the-middle attacks",
      "They are not supported by modern computer keyboards",
      "They slow down CPU processing speed"
    ],
    correctIndex: 1,
    explanation: "Unencrypted legacy protocols transmit passwords openly over the wire. T5.1 requires replacing them with SSH, HTTPS, SFTP, and TLS 1.3.",
    nesaControlRef: "T5.1 Communications & Network Security",
    domain: "Technical Controls"
  },
  {
    id: 19,
    question: "What role does the Information Security Steering Committee (ISSC) play in NESA M1.2?",
    options: [
      "Fulfilling helpdesk password reset tickets",
      "Cross-departmental oversight, reviewing security metrics, prioritizing security projects, and resolving governance roadblocks",
      "Writing computer code for software products",
      "Managing physical security guard shifts"
    ],
    correctIndex: 1,
    explanation: "The ISSC brings together leaders from IT, Legal, Risk, HR, and Business units to ensure security is embedded across the entire entity.",
    nesaControlRef: "M1.2 Roles, Responsibilities & ISSC",
    domain: "Management Controls"
  },
  {
    id: 20,
    question: "Under NESA T7.1, what is the purpose of maintaining synchronized NTP time servers across all firewalls, SIEM, and servers?",
    options: [
      "To ensure employee clocks display the same time zone",
      "To enable accurate timestamp correlation across distributed logs during forensic incident investigations",
      "To save battery power on network switches",
      "To schedule automatic server reboots"
    ],
    correctIndex: 1,
    explanation: "Accurate NTP time synchronization is critical during forensic log analysis to trace attacker lateral movement step-by-step across systems.",
    nesaControlRef: "T7.1 Incident Management & Log Correlation",
    domain: "Technical Controls"
  },
  {
    id: 21,
    question: "Which NESA control mandates third-party vendor security risk assessments before onboarding new contractors?",
    options: [
      "M3.1 / M4.1 Project & Third-Party Security Risk Integration",
      "T3.1 Data Center Cooling",
      "T8.1 Air-Gapped Backups",
      "M6.1 Phishing Simulations"
    ],
    correctIndex: 0,
    explanation: "Supply chain risks are critical. M3.1 and M4.1 require vetting third-party software, cloud vendors, and contractors prior to contract execution.",
    nesaControlRef: "M3.1 Project & Vendor Security Management",
    domain: "Management Controls"
  },
  {
    id: 22,
    question: "What is an acceptable evidence item for NESA Control M2.1 during an official audit?",
    options: [
      "A verbal promise that risks are handled informally",
      "An approved Risk Assessment Methodology and populated Risk Register listing threats, impacts, and control owners",
      "An unorganized folder of old emails",
      "A screenshot of a desktop wallpaper"
    ],
    correctIndex: 1,
    explanation: "Auditors require documented proof: an approved Risk Methodology and an updated Risk Register with explicit ownership and review dates.",
    nesaControlRef: "M2.1 Risk Assessment Framework",
    domain: "Management Controls"
  },
  {
    id: 23,
    question: "In NESA T4.1, what is the requirement for pre-production security testing prior to launching a critical web portal?",
    options: [
      "Launching directly to production and testing later if bugs occur",
      "Conducting Static Application Security Testing (SAST) and a Penetration Test by certified security testers",
      "Relying solely on spell-checking web pages",
      "Having non-technical staff click links"
    ],
    correctIndex: 1,
    explanation: "T4.1 and T6.1 mandate vulnerability scans and independent penetration testing on pre-production builds before public deployment.",
    nesaControlRef: "T4.1 & T6.1 Penetration Testing & App Security",
    domain: "Technical Controls"
  },
  {
    id: 24,
    question: "How does NESA IAS address wireless network security in Control T5.1?",
    options: [
      "Allowing open unencrypted Wi-Fi for all corporate devices",
      "Mandating 802.1X Enterprise authentication, strict separation of Guest Wi-Fi, and banning unauthorized rogue Access Points",
      "Using simple WEP encryption passwords",
      "Disabling all wired connections in favor of Wi-Fi"
    ],
    correctIndex: 1,
    explanation: "T5.1 enforces 802.1X Enterprise Wi-Fi, isolates guest traffic completely from corporate subnets, and scans for rogue APs.",
    nesaControlRef: "T5.1 Wireless Network Security",
    domain: "Technical Controls"
  },
  {
    id: 25,
    question: "What is the ultimate goal of achieving full NESA UAE Information Assurance Standards compliance?",
    options: [
      "To collect decorative wall plaques for the office lobby",
      "To establish a resilient national cybersecurity posture, protecting UAE Critical Infrastructure, citizen data, and sovereign digital resilience",
      "To eliminate the need for IT backup systems",
      "To avoid updating computer software"
    ],
    correctIndex: 1,
    explanation: "NESA IAS compliance safeguards the United Arab Emirates' digital economy, critical infrastructure, and national sovereignty against global cyber threats.",
    nesaControlRef: "NESA Mission & UAE National Cyber Vision",
    domain: "National Vision"
  }
];
