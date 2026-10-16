import { QuizQuestion } from '../types';

export const EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    chapterId: 'ch1-breach',
    iecPart: '1-1',
    question: 'According to IEC 62443-1-1, what is the primary role of the "Asset Owner" in an Industrial Automation and Control System (IACS)?',
    options: [
      'To physically assemble printed circuit boards for PLCs.',
      'To assume ultimate responsibility for facility safety, risk tolerance, establishing security policies, and managing CSMS governance.',
      'To write custom C++ drivers for third-party network switches.',
      'To provide 24/7 cloud hosting infrastructure for factory HMIs.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443-1-1 defines the Asset Owner as the organization responsible for operating the facility, setting security policies, and bearing ultimate accountability.',
    detailedRationale: 'Asset Owners (e.g. power grid operators, chemical plant owners) establish the Cybersecurity Management System (CSMS) per IEC 62443-2-1 and determine acceptable risk levels.'
  },
  {
    id: 'q2',
    chapterId: 'ch1-breach',
    iecPart: '1-1',
    question: 'What fundamental conflict exists between traditional IT cybersecurity and OT (Operational Technology) cybersecurity priorities?',
    options: [
      'IT focuses on low latency while OT focuses strictly on cloud storage size.',
      'IT prioritizes Confidentiality (C-I-A triad), whereas OT prioritizes Availability, Safety, and Physical Process Integrity (A-I-C triad).',
      'OT networks never use IP addresses or Ethernet cables.',
      'IT systems require hardware biometrics while OT requires open anonymous guest logins.'
    ],
    correctIndex: 1,
    explanation: 'In IT, data privacy (Confidentiality) comes first. In OT/ICS, an unscheduled shutdown or delayed control loop can cause physical explosion or human injury, making Availability & Safety paramount.',
    detailedRationale: 'Understanding the IT/OT priority shift is essential when designing non-disruptive security controls like DPI firewalls or patch validation windows.'
  },
  {
    id: 'q3',
    chapterId: 'ch2-zones-conduits',
    iecPart: '3-2',
    question: 'In IEC 62443-3-2, what is the exact definition of a "Zone"?',
    options: [
      'A physical room where only certified network cables are stored.',
      'A logical or physical grouping of IACS assets that share common security requirements and a clear perimeter boundary.',
      'A single wireless access point serving guest mobile phones.',
      'An external vendor repair workshop.'
    ],
    correctIndex: 1,
    explanation: 'A Zone is a grouping of logical or physical assets sharing similar security requirements and a defined perimeter to prevent unmonitored communication.',
    detailedRationale: 'Zones group assets (e.g. Safety Zone, HMI Supervisory Zone, Historian Zone) so that security controls can be systematically enforced at the Zone perimeter via Conduits.'
  },
  {
    id: 'q4',
    chapterId: 'ch2-zones-conduits',
    iecPart: '3-2',
    question: 'What is the role of a "Conduit" in IEC 62443-3-2 architecture?',
    options: [
      'A metal pipe used exclusively for high-voltage power lines.',
      'A designated logical or physical communication pathway connecting two or more Zones, subject to strict boundary protection controls.',
      'A database table storing operator passwords in cleartext.',
      'A backup diesel generator for emergency lighting.'
    ],
    correctIndex: 1,
    explanation: 'Conduits control all traffic moving between Zones, serving as enforcement points where firewalls, data diodes, and jump hosts filter packets.',
    detailedRationale: 'Without defined Conduits, networks suffer from flat connectivity where an infection in corporate email can traverse freely into control hardware.'
  },
  {
    id: 'q5',
    chapterId: 'ch2-zones-conduits',
    iecPart: '3-1',
    question: 'Which device provides absolute physical optical isolation to guarantee ONE-WAY data egress from Level 3 OT to Level 4 IT?',
    options: [
      'An unmanaged Ethernet switch.',
      'A Unidirectional Data Diode.',
      'A standard USB hub.',
      'A commercial Wi-Fi repeater.'
    ],
    correctIndex: 1,
    explanation: 'Unidirectional Data Diodes use LED transmitters and photo-receiver hardware that physically prevent reverse packet transmission.',
    detailedRationale: 'Data diodes ensure zero inbound network vectors, ideal for exporting telemetry into corporate historians or cloud analytics without exposing the control zone.'
  },
  {
    id: 'q6',
    chapterId: 'ch3-foundational-reqs',
    iecPart: '3-3',
    question: 'Which of the 7 Foundational Requirements (FRs) in IEC 62443-3-3 governs Multi-Factor Authentication (MFA) and account management?',
    options: [
      'FR5: Restricted Data Flow',
      'FR1: Identification and Authentication Control (IAC)',
      'FR7: Resource Availability',
      'FR4: Data Confidentiality'
    ],
    correctIndex: 1,
    explanation: 'FR1 (Identification & Authentication Control) mandates identifying and authenticating all human users, software processes, and devices before granting access.',
    detailedRationale: 'FR1 addresses credential uniqueness, MFA for remote/wireless links, and hardware token authentication at elevated security levels.'
  },
  {
    id: 'q7',
    chapterId: 'ch3-foundational-reqs',
    iecPart: '3-3',
    question: 'What does FR2 (Use Control) mandate in an industrial control system?',
    options: [
      'Encrypting hard drives using BitLocker.',
      'Enforcing authorization policies (RBAC, least privilege) so authenticated users can only perform actions authorized for their specific role.',
      'Replacing physical fiber optic cables with satellite links.',
      'Conducting weekly fire drills in the control room.'
    ],
    correctIndex: 1,
    explanation: 'FR2 ensures that even after a user is authenticated (FR1), they can only execute commands granted to their specific role (e.g. operator vs maintenance engineer).',
    detailedRationale: 'FR2 prevents operators from altering PLC ladder logic or performing emergency safety overrides without dual authorization.'
  },
  {
    id: 'q8',
    chapterId: 'ch3-foundational-reqs',
    iecPart: '3-3',
    question: 'Which Foundational Requirement addresses application whitelisting, PLC firmware digital signatures, and memory integrity monitoring?',
    options: [
      'FR3: System Integrity (SI)',
      'FR6: Timely Response to Events',
      'FR1: Identification & Authentication',
      'FR5: Restricted Data Flow'
    ],
    correctIndex: 0,
    explanation: 'FR3 focuses on System Integrity—ensuring hardware, software, and PLC ladder code cannot be silently modified or infected by malware.',
    detailedRationale: 'FR3 controls include cryptographic signature verification, application whitelisting on HMIs, and change detection on controller logic.'
  },
  {
    id: 'q9',
    chapterId: 'ch3-foundational-reqs',
    iecPart: '3-3',
    question: 'An industrial firewall utilizing Deep Packet Inspection (DPI) to enforce read-only Modbus commands (Function Code 03) across a Zone boundary fulfills which FR?',
    options: [
      'FR5: Restricted Data Flow (RDF)',
      'FR4: Data Confidentiality',
      'FR1: Identification & Authentication',
      'FR7: Resource Availability'
    ],
    correctIndex: 0,
    explanation: 'FR5 governs segmentation and traffic filtering across Zone boundaries to prevent lateral threat movement.',
    detailedRationale: 'DPI firewalls inspect industrial payload bytes (e.g. blocking Modbus FC 06/16 write commands) to satisfy high-level FR5 requirements.'
  },
  {
    id: 'q10',
    chapterId: 'ch3-foundational-reqs',
    iecPart: '3-3',
    question: 'What is the primary objective of FR6 (Timely Response to Events)?',
    options: [
      'To automatically purchase new hardware switches every 6 months.',
      'To continuously monitor, log, audit, detect, and report cyber security incidents in real time to facilitate rapid incident containment.',
      'To mute all alarm speakers during night shifts.',
      'To prevent employees from browsing non-work websites.'
    ],
    correctIndex: 1,
    explanation: 'FR6 requires comprehensive audit logging, NTP clock synchronization, and continuous OT network intrusion monitoring (NDR/SIEM).',
    detailedRationale: 'Without time-synchronized, tamper-evident logs mandated by FR6, root cause analysis during an OT breach is impossible.'
  },
  {
    id: 'q11',
    chapterId: 'ch4-risk-sl',
    iecPart: '3-2',
    question: 'What is the difference between Target Security Level (SL-T) and Achieved Security Level (SL-A)?',
    options: [
      'SL-T is measured in megabytes while SL-A is measured in gigahertz.',
      'SL-T is the desired security level calculated during risk assessment; SL-A is the actual measured security level verified during audit of implemented controls.',
      'SL-T applies only to IT laptops while SL-A applies only to physical building doors.',
      'There is no difference; both terms are interchangeable.'
    ],
    correctIndex: 1,
    explanation: 'SL-T is the target requirement defined by risk assessment (3-2). SL-A is the actual operational security capability verified through gap analysis and testing (3-3).',
    detailedRationale: 'If SL-A < SL-T, a security gap exists that must be remediated with additional security controls or architectural changes.'
  },
  {
    id: 'q12',
    chapterId: 'ch4-risk-sl',
    iecPart: '3-2',
    question: 'An OT asset zone designed for SL-3 must withstand attacks from which type of adversary?',
    options: [
      'Accidental keystroke mistakes by untrained interns.',
      'Low-resource script kiddies using publicly available default password lists.',
      'Motivated adversaries with specialized OT knowledge, moderate resources, and custom IACS attack tools.',
      'Cosmic rays affecting satellite communication links.'
    ],
    correctIndex: 2,
    explanation: 'SL-3 provides protection against intentional violations by sophisticated adversaries using specialized OT tools and custom scripts.',
    detailedRationale: 'SL-1 protects against accidental errors, SL-2 against simple intentional means, SL-3 against sophisticated OT threats, and SL-4 against state-sponsored APTs.'
  },
  {
    id: 'q13',
    chapterId: 'ch4-risk-sl',
    iecPart: '3-2',
    question: 'In IEC 62443 risk assessments, what factor determines whether an asset zone requires SL-T 3 or SL-T 4 instead of SL-1?',
    options: [
      'The physical color of the equipment chassis.',
      'The severity of potential consequences (Safety, Environmental, Financial, Operational) combined with threat actor capability and likelihood.',
      'The brand name of the Ethernet cabling manufacturer.',
      'The total length of power lines connected to the facility.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443-3-2 mandates evaluating physical consequence severity (e.g. toxic chemical release or loss of life) and threat likelihood to set SL-T.',
    detailedRationale: 'High-consequence assets (e.g. Safety Instrumented Systems, nuclear reactivity controls) demand SL-T 3 or 4 regardless of initial likelihood assumptions.'
  },
  {
    id: 'q14',
    chapterId: 'ch5-vendor-patch',
    iecPart: '2-1',
    question: 'What is a Cybersecurity Management System (CSMS) as defined in IEC 62443-2-1?',
    options: [
      'A single antivirus software program installed on an HMI workstation.',
      'A comprehensive organizational framework of policies, procedures, risk management workflows, and governance established by the Asset Owner to manage IACS security.',
      'A hardware router provided free by internet service providers.',
      'A temporary spreadsheet tracking hardware serial numbers.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443-2-1 establishes the requirements for the Asset Owner\'s CSMS, encompassing policy, personnel training, vendor oversight, and continuous risk monitoring.',
    detailedRationale: 'Technology alone cannot secure OT without the human governance and operational procedures defined in a CSMS.'
  },
  {
    id: 'q15',
    chapterId: 'ch5-vendor-patch',
    iecPart: '2-3',
    question: 'Why is traditional automated IT patch installation dangerous when applied directly to operational PLCs and DCS controllers?',
    options: [
      'Because patches consume too much electricity on the power grid.',
      'Untested automated reboots can disrupt real-time control loops, cause unexpected plant shutdowns (trips), or corrupt controller memory during active production.',
      'Because PLCs do not use electronic microprocessors.',
      'Because vendor software licenses expire immediately upon patching.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443-2-3 emphasizes that OT patch management must balance security against operational stability, requiring staging (FAT/SAT) and scheduled maintenance windows.',
    detailedRationale: 'An unexpected controller reboot during a chemical batch reaction can cause overpressurization or equipment destruction.'
  },
  {
    id: 'q16',
    chapterId: 'ch5-vendor-patch',
    iecPart: '2-4',
    question: 'Which IEC 62443 part specifically specifies cybersecurity requirements for IACS Service Providers (System Integrators & Maintenance Contractors)?',
    options: [
      'IEC 62443-2-4',
      'IEC 62443-1-1',
      'IEC 62443-4-2',
      'IEC 62443-3-1'
    ],
    correctIndex: 0,
    explanation: 'IEC 62443-2-4 defines the security capabilities and service level agreements required from System Integrators and service providers during installation and maintenance.',
    detailedRationale: 'Integrators must follow strict secure integration practices, credential management, and FAT/SAT verification per 2-4.'
  },
  {
    id: 'q17',
    chapterId: 'ch6-component-security',
    iecPart: '4-1',
    question: 'What does IEC 62443-4-1 mandate for Component Suppliers (PLC/software vendors)?',
    options: [
      'To ship hardware without user manuals.',
      'To adhere to a certified Secure Product Development Lifecycle (SDLC) including threat modeling, secure coding standards, vulnerability handling, and SBOM generation.',
      'To use only open-source software with no security testing.',
      'To replace all microchips with mechanical gears.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443-4-1 mandates an end-to-end secure product development lifecycle for vendors building IACS hardware and software.',
    detailedRationale: '4-1 ensures security is engineered into products from architecture design through coding, testing, and post-release patch support.'
  },
  {
    id: 'q18',
    chapterId: 'ch6-component-security',
    iecPart: '4-2',
    question: 'What is a Software Bill of Materials (SBOM) and why is it required under secure SDLC practices?',
    options: [
      'A paper receipt showing the retail price of software packages.',
      'A structured inventory of all third-party software libraries, open-source modules, and dependencies included in device firmware, allowing rapid vulnerability impact assessment.',
      'A list of employee names working in software sales.',
      'A hardware schematic for electrical wiring.'
    ],
    correctIndex: 1,
    explanation: 'An SBOM identifies every embedded software dependency (e.g. OpenSSL, VxWorks modules) so component suppliers and asset owners can immediately identify when a CVE impacts their device.',
    detailedRationale: 'Without an SBOM, tracking downstream vulnerabilities in legacy PLC firmware components is nearly impossible.'
  },
  {
    id: 'q19',
    chapterId: 'ch6-component-security',
    iecPart: '4-2',
    question: 'How does IEC 62443-4-2 categorize IACS components for technical security requirements?',
    options: [
      'By physical size: Tiny, Medium, Huge.',
      'By component types: Software Applications (SW), Embedded Devices (ED), Network Devices (ND), and Host Devices (HDR).',
      'By casing color: Red, Yellow, Blue, Green.',
      'By wireless bandwidth capability.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443-4-2 establishes specific technical security requirements tailored to four component categories: SW, ED, ND, and HDR.',
    detailedRationale: 'Each component type has tailored requirements (e.g., ED-FR3 for Embedded Device hardware root of trust, ND-FR5 for Network Device packet filtering).'
  },
  {
    id: 'q20',
    chapterId: 'ch7-incident-command',
    iecPart: '2-1',
    question: 'During an active cyber attack on a plant control network, what should be the HIGHEST priority according to OT incident response principles?',
    options: [
      'Preserving corporate marketing reputation on social media.',
      'Ensuring human life safety, environmental protection, and preventing physical equipment destruction.',
      'Formattig all hard drives immediately without taking forensic backups.',
      'Sending mass promotional emails to customers.'
    ],
    correctIndex: 1,
    explanation: 'Physical safety and environmental containment always take precedence over data preservation or corporate PR during OT incident command.',
    detailedRationale: 'Safety Instrumented Systems (SIS) operate independently to ensure safety trips even if digital monitoring networks are totally compromised.'
  },
  {
    id: 'q21',
    chapterId: 'ch7-incident-command',
    iecPart: '3-3',
    question: 'An attacker attempts to alter a critical safety valve setpoint over Modbus TCP. The Safety Instrumented System (SIS) physical hardware interlock blocks the action regardless of network signals. This is an example of:',
    options: [
      'A failure of the ethernet switch.',
      'Defense-in-Depth and Hardened Use Control (FR2) ensuring safety interlocks override compromised digital commands.',
      'A software bug in the HMI screen.',
      'An violation of power efficiency guidelines.'
    ],
    correctIndex: 1,
    explanation: 'Hardened safety interlocks guarantee physical safety enforcement independently of network layer vulnerabilities.',
    detailedRationale: 'IEC 62443 emphasizes separating basic process control (BPCS) from safety instrumented systems (SIS) to ensure zero single points of cyber failure.'
  },
  {
    id: 'q22',
    chapterId: 'ch8-final-exam',
    iecPart: '3-1',
    question: 'What is Deep Packet Inspection (DPI) in the context of industrial firewalls?',
    options: [
      'Checking the physical thickness of network cables with a ruler.',
      'Analyzing industrial protocol application payloads (e.g. Modbus, OPC UA, DNP3) down to command function codes and memory address registers.',
      'Counting the number of LED blinks on a router front panel.',
      'Compressing network packets to speed up internet browsing.'
    ],
    correctIndex: 1,
    explanation: 'DPI firewalls inspect industrial protocol payloads rather than just IP/port headers, allowing granular rules such as "allow Modbus Read, block Modbus Write".',
    detailedRationale: 'Standard IT stateful firewalls only see TCP port 502, whereas OT DPI firewalls evaluate the actual industrial command inside the payload.'
  },
  {
    id: 'q23',
    chapterId: 'ch8-final-exam',
    iecPart: '2-4',
    question: 'What is a Site Acceptance Test (SAT) in IEC 62443-2-4 lifecycle integration?',
    options: [
      'A written entrance exam given to new plant visitors.',
      'On-site testing conducted after installation to verify that the complete integrated IACS meets all functional and security requirements in its actual operating environment.',
      'A financial audit of company tax records.',
      'A test of cafeteria food quality.'
    ],
    correctIndex: 1,
    explanation: 'SAT confirms that the installed system operating on-site matches all security requirements (SL-T) and baseline configurations established during design.',
    detailedRationale: 'SAT follows FAT (Factory Acceptance Test at vendor site) to validate real-world operational security readiness before full commissioning.'
  },
  {
    id: 'q24',
    chapterId: 'ch8-final-exam',
    iecPart: '3-3',
    question: 'Which capability is required for an Embedded Device (PLC) to achieve Security Level 4 for FR1 (Identification & Authentication)?',
    options: [
      'Storing passwords in plain text on an unencrypted micro-SD card.',
      'Hardware-bound cryptographic device identity (e.g. TPM 2.0 / secure element) and real-time zero-trust identity assertion.',
      'Allowing any user on the local network to log in as root without a password.',
      'Using a 4-digit PIN code written on a sticky note attached to the chassis.'
    ],
    correctIndex: 1,
    explanation: 'SL-4 for FR1 mandates hardware-enforced cryptographic identities and non-repudiable device-level authentication.',
    detailedRationale: 'At SL-4, soft credentials are inadequate; cryptographic keys tied to a physical hardware root of trust (TPM) are required.'
  },
  {
    id: 'q25',
    chapterId: 'ch8-final-exam',
    iecPart: '1-1',
    question: 'What is the ultimate goal of achieving IEC 62443 compliance across an industrial enterprise?',
    options: [
      'To win a decorative trophy at cybersecurity trade shows.',
      'To systematically build a resilient, defense-in-depth security posture that protects critical infrastructure, human life, and physical operations against evolving cyber threats.',
      'To eliminate the need for engineering maintenance personnel.',
      'To replace all industrial hardware with mobile smartphone apps.'
    ],
    correctIndex: 1,
    explanation: 'IEC 62443 provides a holistic, lifecycle-based standard spanning policies, risk assessment, network architecture, and component design to protect critical processes.',
    detailedRationale: 'By combining CSMS governance (Part 2), Zone & Conduit architecture (Part 3), and Secure Component Engineering (Part 4), enterprises achieve resilient defense-in-depth.'
  }
];
