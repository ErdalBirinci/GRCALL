import { Character, FoundationalRequirement, GlossaryItem, Achievement, SubDomainMastery } from '../types';

export const CHARACTERS: Record<string, Character> = {
  maya: {
    id: 'maya',
    name: 'Agent Maya Vance',
    title: 'Lead OT Cyber Defense Specialist',
    avatarBg: 'bg-yellow-400 border-black',
    avatarIcon: 'ShieldAlert',
    textColor: 'text-yellow-900',
  },
  kenji: {
    id: 'kenji',
    name: 'Chief Engineer Kenji Sato',
    title: 'Senior Plant Operations Manager',
    avatarBg: 'bg-cyan-400 border-black',
    avatarIcon: 'Cpu',
    textColor: 'text-cyan-900',
  },
  evelyn: {
    id: 'evelyn',
    name: 'Dr. Evelyn Cross',
    title: 'IEC 62443 Standards Committee Member',
    avatarBg: 'bg-purple-400 border-black',
    avatarIcon: 'GraduationCap',
    textColor: 'text-purple-900',
  },
  shadow: {
    id: 'shadow',
    name: 'The Shadow Packet',
    title: 'APT Adversary targeting OT Grid',
    avatarBg: 'bg-red-500 border-black',
    avatarIcon: 'Terminal',
    textColor: 'text-red-950',
  },
  system: {
    id: 'system',
    name: 'TITAN AI COMMAND',
    title: 'Plant Operations Network Monitor',
    avatarBg: 'bg-emerald-400 border-black',
    avatarIcon: 'Activity',
    textColor: 'text-emerald-900',
  }
};

export const FOUNDATIONAL_REQUIREMENTS: FoundationalRequirement[] = [
  {
    id: 'FR1',
    number: 1,
    name: 'Identification & Authentication Control (IAC)',
    description: 'Ensure all human users, devices, processes, and software components interacting with the IACS are strictly identified and authenticated before access is granted.',
    keyControls: [
      'Multi-Factor Authentication (MFA) for remote access',
      'Unique user credentials (no shared admin passwords)',
      'Human-to-machine & Machine-to-machine digital certificates',
      'Password complexity & rotation policy enforced at hardware level'
    ],
    sl1Requirements: 'Identify and authenticate all human users using standard passwords.',
    sl2Requirements: 'Enforce unique account identifiers and MFA for untrusted networks.',
    sl3Requirements: 'Enforce MFA for all wireless and local elevated control actions + hardware token support.',
    sl4Requirements: 'Hardware-bound cryptographic device credentials + biometric/zero-trust real-time identity verification.'
  },
  {
    id: 'FR2',
    number: 2,
    name: 'Use Control (UC)',
    description: 'Enforce authorization policies on authenticated subjects to prevent unauthorized actions on assets, commands, configuration files, and firmware.',
    keyControls: [
      'Role-Based Access Control (RBAC) & Least Privilege',
      'Explicit write-protection switches on Safety Instrumented Systems (SIS)',
      'Session lockout & explicit command confirmation for critical valves',
      'Audit logging of all operator override commands'
    ],
    sl1Requirements: 'Basic authorization checks for administrative privileges.',
    sl2Requirements: 'Strict RBAC with explicit role segregation (Operator vs Engineer vs Maintenance).',
    sl3Requirements: 'Dual-authorization required for high-risk actions + mandatory physical key locks for firmware updates.',
    sl4Requirements: 'Context-aware dynamic policy enforcement + hardware interlocks preventing safety bypasses.'
  },
  {
    id: 'FR3',
    number: 3,
    name: 'System Integrity (SI)',
    description: 'Protect the operational state of IACS assets against unauthorized modification, tamper, malware injection, or invalid PLC ladder code.',
    keyControls: [
      'Cryptographic firmware signature verification before flashing',
      'Host Intrusion Detection Systems (HIDS) & Application Whitelisting',
      'PLC ladder logic checksum monitoring & change alerts',
      'Vulnerability scanning optimized for non-disruptive OT traffic'
    ],
    sl1Requirements: 'Basic anti-malware signatures on engineering workstations.',
    sl2Requirements: 'Application whitelisting on HMIs + cryptographically signed PLC updates.',
    sl3Requirements: 'Hardware Root of Trust (TPM 2.0) + real-time PLC memory integrity validation.',
    sl4Requirements: 'Continuous runtime memory attestation + automated tamper self-isolation mechanisms.'
  },
  {
    id: 'FR4',
    number: 4,
    name: 'Data Confidentiality (DC)',
    description: 'Protect sensitive operational data in transit and at rest against unauthorized inspection or eavesdropping.',
    keyControls: [
      'TLS 1.3 encryption for SCADA web portals and HMI channels',
      'Encrypted storage for historian databases & SCADA backups',
      'Obfuscation of proprietary industrial process parameters',
      'Secure key management lifecycle'
    ],
    sl1Requirements: 'Protect credentials in storage and during transmission over open networks.',
    sl2Requirements: 'Encrypt all sensitive telemetry and admin traffic traversing wireless/shared conduits.',
    sl3Requirements: 'Mandatory end-to-end TLS/IPsec encryption across all internal control conduits.',
    sl4Requirements: 'Post-quantum resilient encryption + zero-knowledge protocol validation across safety boundaries.'
  },
  {
    id: 'FR5',
    number: 5,
    name: 'Restricted Data Flow (RDF)',
    description: 'Segment the IACS network into logical Zones connected through strictly controlled Conduits to contain cyber threats and prevent lateral movement.',
    keyControls: [
      'Deep Packet Inspection (DPI) industrial firewalls (Modbus/IP, IEC 60870-5-104, OPC UA)',
      'Unidirectional Data Diodes from Control Zone to Enterprise Historian',
      'DMZ with Jump Hosts for any vendor maintenance connections',
      'Physical micro-segmentation around Safety Systems (SIS)'
    ],
    sl1Requirements: 'Logical separation between IT enterprise network and OT control network.',
    sl2Requirements: 'Zone & Conduit boundary firewalls blocking non-essential industrial protocols.',
    sl3Requirements: 'Industrial DPI firewalls filtering specific command function codes (e.g., read-only Modbus).',
    sl4Requirements: 'Hardware Data Diodes into Safety Zones + zero-trust continuous packet policy assertion.'
  },
  {
    id: 'FR6',
    number: 6,
    name: 'Timely Response to Events (TRE)',
    description: 'Continuously log, monitor, detect, and respond to cyber security incidents in real time without interfering with physical safety operations.',
    keyControls: [
      'OT-native Intrusion Detection Systems (SIEM / OT NDR)',
      'Centralized, tamper-evident syslog server with NTP time synchronization',
      'Automated Incident Response playbook tailored for OT plant trips',
      '24/7 Security Operations Center (SOC) monitoring control logs'
    ],
    sl1Requirements: 'Audit log creation on HMIs and servers with manual log review.',
    sl2Requirements: 'Centralized log aggregation + alerts for failed login spikes or unexpected IP connections.',
    sl3Requirements: 'Real-time OT anomaly detection analyzing industrial protocol behavior in real-time.',
    sl4Requirements: 'Automated threat containment with zero-downtime fail-safe physical isolation.'
  },
  {
    id: 'FR7',
    number: 7,
    name: 'Resource Availability (RA)',
    description: 'Ensure continuous availability of control systems and safety functions against Denial of Service (DoS), network flooding, or resource exhaustion.',
    keyControls: [
      'Redundant control networks (PRP/HSR - Parallel Redundancy Protocol)',
      'Control network rate-limiting and broadcast storm suppression',
      'Physical safety interlocks independent of digital network state',
      'Tested cold/warm backups for PLC programs and SCADA configurations'
    ],
    sl1Requirements: 'Basic denial of service protection against broadcast noise.',
    sl2Requirements: 'Network bandwidth reservation for critical control signals (QoS) + dual power supplies.',
    sl3Requirements: 'Redundant ring networks with sub-millisecond failover + hardware rate limiters on PLCs.',
    sl4Requirements: 'Complete fault-tolerant architecture capable of operating in degraded island mode during cyber attacks.'
  }
];

export const SECURITY_LEVELS = [
  {
    level: 'SL 1',
    name: 'Protection against Casual or Coincidental Violation',
    vector: 'Non-targeted / Human Error / Malicious Insider with minimal skills',
    capability: 'Casual mistake, accidental network loop, basic USB virus',
    example: 'Technician plugs infected personal phone into HMI USB port.'
  },
  {
    level: 'SL 2',
    name: 'Protection against Intentional Violation (Simple Means)',
    vector: 'Low-resource intruder with basic technical tools & public exploits',
    capability: 'Script kiddie using default passwords or known unpatched CVEs',
    example: 'Attacker accesses exposed Telnet port on old Ethernet gateway using admin/admin.'
  },
  {
    level: 'SL 3',
    name: 'Protection against Intentional Violation (Sophisticated Means)',
    vector: 'Motivated adversary with specialized OT knowledge & moderate resources',
    capability: 'Reverse-engineering PLC code, crafting custom Modbus packets, MITM attacks',
    example: 'Cybercriminal group sends spoofed write commands to alter chemical dosing rates.'
  },
  {
    level: 'SL 4',
    name: 'Protection against Intentional Violation (Extended Means / APT)',
    vector: 'State-sponsored threat actor / Nation-state APT with unlimited resources',
    capability: 'Zero-day exploits, supply chain backdoor, covert air-gap jump, customized malware',
    example: 'Sophisticated malware targeted specifically at Safety Instrumented System (SIS) logic.'
  }
];

export const PURDUE_MODEL_LEVELS = [
  { level: 5, name: 'Level 5: Enterprise / Cloud Network', desc: 'Corporate IT, ERP systems, external cloud services.' },
  { level: 4, name: 'Level 4: Business Logistics Network', desc: 'Enterprise IT, business scheduling, corporate email.' },
  { level: 3.5, name: 'Industrial DMZ (IDMZ)', desc: 'Buffer zone separating IT and OT; jump hosts, historians, patch servers.' },
  { level: 3, name: 'Level 3: Operations Control Network', desc: 'Site-wide SCADA, plant historian, engineering workstations.' },
  { level: 2, name: 'Level 2: Supervisory Control', desc: 'Local HMIs, alarm management, supervisor operator stations.' },
  { level: 1, name: 'Level 1: Basic Control', desc: 'PLCs, RTUs, DCS controllers reading sensors and driving actuators.' },
  { level: 0, name: 'Level 0: Physical Process', desc: 'Sensors, pumps, valves, motors, physical machinery.' }
];

export const GLOSSARY: GlossaryItem[] = [
  {
    term: 'IACS',
    acronym: 'Industrial Automation and Control Systems',
    iecPart: '1-1',
    definition: 'A collection of personnel, hardware, software, and policies involved in operating or influencing the safe, secure, and reliable operation of an industrial process.',
    example: 'The DCS and PLC setup controlling a water treatment plant is an IACS.'
  },
  {
    term: 'Asset Owner',
    iecPart: '1-1',
    definition: 'The individual or organization responsible for the facility, plant, or system operation and ultimate security compliance.',
    example: 'Titan Global Water Company is the Asset Owner.'
  },
  {
    term: 'System Integrator',
    iecPart: '2-4',
    definition: 'The organization that designs, installs, configures, and tests the complete IACS solution for the Asset Owner.',
    example: 'Engineering consultants who install SCADA and configure network firewalls.'
  },
  {
    term: 'Component Supplier',
    iecPart: '4-1',
    definition: 'The manufacturer or vendor who develops hardware devices, software products, or network hardware used in an IACS.',
    example: 'PLC manufacturers (e.g. Siemens, Rockwell, Schneider).'
  },
  {
    term: 'Zone',
    iecPart: '3-2',
    definition: 'A grouping of logical or physical assets that share common security requirements and a clearly defined security perimeter.',
    example: 'The "Safety Zone" containing all SIS controllers and emergency trip valves.'
  },
  {
    term: 'Conduit',
    iecPart: '3-2',
    definition: 'A logical or physical communication pathway connecting two or more Zones, subject to strict boundary protection controls.',
    example: 'An Ethernet cable with an industrial DPI firewall connecting Level 2 HMI Zone to Level 1 PLC Zone.'
  },
  {
    term: 'SL-T (Target Security Level)',
    iecPart: '3-2',
    definition: 'The desired security level specified for a particular Zone or Conduit based on risk assessment findings.',
    example: 'A high-consequence gas pipeline zone is assigned SL-T = 3.'
  },
  {
    term: 'SL-A (Achieved Security Level)',
    iecPart: '3-3',
    definition: 'The actual measured security level provided by the implemented security controls in a Zone or Conduit.',
    example: 'After auditing, the PLC zone achieved SL-A = 2 due to missing MFA.'
  },
  {
    term: 'SL-C (Capability Security Level)',
    iecPart: '4-2',
    definition: 'The inherent security level that a component or device is capable of supporting out-of-the-box.',
    example: 'A modern PLC rated SL-C = 3 for FR1 (supports encrypted authentication).'
  },
  {
    term: 'CSMS',
    acronym: 'Cybersecurity Management System',
    iecPart: '2-1',
    definition: 'The comprehensive framework of policies, procedures, and governance created by the Asset Owner to maintain OT security.',
    example: 'The company-wide OT security handbook detailing password changes and patch procedures.'
  },
  {
    term: 'FAT / SAT',
    acronym: 'Factory Acceptance Test / Site Acceptance Test',
    iecPart: '2-4',
    definition: 'Formal testing procedures conducted at the vendor site (FAT) and on-site after installation (SAT) to verify functional and security requirements.',
    example: 'Checking firewall rule effectiveness during SAT before commissioning a turbine.'
  },
  {
    term: 'Data Diode',
    iecPart: '3-1',
    definition: 'A hardware device that allows electrical or optical signals to travel in only ONE physical direction, enforcing absolute air-gap isolation for data egress.',
    example: 'Sending SCADA metrics from Level 3 to Level 4 without allowing any return packets.'
  },
  {
    term: 'SIS',
    acronym: 'Safety Instrumented System',
    iecPart: '3-2',
    definition: 'A dedicated safety system independent of basic process control, designed to bring the plant to a safe state during emergency conditions.',
    example: 'Emergency Shutdown (ESD) valves on a pressure vessel.'
  },
  {
    term: 'Purdue Model',
    iecPart: '1-1',
    definition: 'A foundational reference architecture dividing industrial control systems into hierarchical levels (0 to 5) from field devices up to enterprise IT.',
    example: 'Level 0 (Process) up to Level 5 (Enterprise Cloud).'
  },
  {
    term: 'SBOM',
    acronym: 'Software Bill of Materials',
    iecPart: '4-1',
    definition: 'An inventory of all software components, third-party libraries, and dependencies baked into an industrial component firmware.',
    example: 'Listing OpenSSL version used inside a PLC ethernet module.'
  }
];

export const SUBDOMAIN_MASTERIES: SubDomainMastery[] = [
  {
    id: 'sub_zones_conduits',
    title: 'Zone Architecture Master',
    subDomainName: 'Zone Segmentation & Perimeter Control',
    iecClause: 'IEC 62443-3-2 & 3-1',
    icon: 'ShieldCheck',
    questionIds: ['ch1-breach-100', 'ch2-zones-conduits-50', 'ch2-zones-conduits-100', 'spont-ch2-1'],
    achievementId: 'ach_mastery_zones_conduits',
    description: 'Scored 100% on all Zone & Conduit segmentation, conduit policy, and data diode knowledge checks.'
  },
  {
    id: 'sub_risk_sl',
    title: 'Risk & SL Assessment Pro',
    subDomainName: 'Risk Analysis & Target Security Levels',
    iecClause: 'IEC 62443-3-2 & 3-3',
    icon: 'Calculator',
    questionIds: ['ch4-risk-sl-50', 'ch4-risk-sl-100', 'spont-ch4-1'],
    achievementId: 'ach_mastery_risk_sl',
    description: 'Scored 100% on all Target Security Level (SL-T) and nation-state threat vector knowledge checks.'
  },
  {
    id: 'sub_fr_controls',
    title: 'FR Control System Expert',
    subDomainName: 'Foundational Requirements (FR1 - FR7)',
    iecClause: 'IEC 62443-3-3',
    icon: 'Grid',
    questionIds: ['ch3-foundational-reqs-50', 'ch3-foundational-reqs-100', 'spont-ch3-1'],
    achievementId: 'ach_mastery_fr_controls',
    description: 'Scored 100% on all Foundational Requirements (IAC, UC, SI, DC, RDF, TRE, RA) knowledge checks.'
  },
  {
    id: 'sub_lifecycle_patch',
    title: 'Patch & CSMS Governance Ace',
    subDomainName: 'Patch Management & CSMS Policies',
    iecClause: 'IEC 62443-2-1 & 2-3',
    icon: 'Wrench',
    questionIds: ['ch5-vendor-patch-50', 'ch5-vendor-patch-100', 'spont-ch5-1'],
    achievementId: 'ach_mastery_lifecycle_patch',
    description: 'Scored 100% on all OT patch validation, staging testbed, and CSMS governance knowledge checks.'
  },
  {
    id: 'sub_secure_component',
    title: 'Secure Product SDLC Specialist',
    subDomainName: 'Component Security & Secure Boot',
    iecClause: 'IEC 62443-4-1 & 4-2',
    icon: 'Cpu',
    questionIds: ['ch6-component-security-50', 'ch6-component-security-100', 'spont-ch6-1'],
    achievementId: 'ach_mastery_secure_component',
    description: 'Scored 100% on all Software Bill of Materials (SBOM), hardware root of trust, and secure boot checks.'
  },
  {
    id: 'sub_incident_command',
    title: 'OT Incident Command Ace',
    subDomainName: 'Incident Response & Network Islanding',
    iecClause: 'IEC 62443-2-1',
    icon: 'Zap',
    questionIds: ['ch7-incident-command-50', 'ch7-incident-command-100', 'spont-ch7-1'],
    achievementId: 'ach_mastery_incident_command',
    description: 'Scored 100% on all OT incident containment, personnel safety priorities, and network islanding checks.'
  },
  {
    id: 'sub_iacs_foundations',
    title: 'IACS Foundations Expert',
    subDomainName: 'IACS Priorities & Terminology',
    iecClause: 'IEC 62443-1-1',
    icon: 'Layers',
    questionIds: ['ch1-breach-50', 'spont-ch1-1', 'spont-ch1-2'],
    achievementId: 'ach_mastery_iacs_foundations',
    description: 'Scored 100% on all IACS terminology, OT vs IT priorities, and safety instrumented system checks.'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_purdue_pioneer',
    title: 'Purdue & Zone Pioneer',
    description: 'Mastered the difference between the Purdue Model and IEC 62443 Zones & Conduits in Chapter 1.',
    icon: 'Layers',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_zone_architect',
    title: 'Master Architect',
    description: 'Successfully designed a breach-proof Zone & Conduit layout in Chapter 2.',
    icon: 'ShieldCheck',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_fr_champion',
    title: 'FR1-FR7 Champion',
    description: 'Applied all 7 Foundational Requirements accurately during the SCADA audit in Chapter 3.',
    icon: 'Grid',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_risk_master',
    title: 'Target SL Calculator',
    description: 'Accurately calculated SL-T values for high-consequence OT assets in Chapter 4.',
    icon: 'Calculator',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_patch_guardian',
    title: 'OT Patch Guardian',
    description: 'Successfully navigated FAT/SAT tests and vendor patch workflows in Chapter 5.',
    icon: 'Wrench',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_sdlc_hero',
    title: 'Secure Product Specialist',
    description: 'Verified 4-1 SDLC process and 4-2 component security capabilities in Chapter 6.',
    icon: 'Cpu',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_incident_commander',
    title: 'Incident Command Ace',
    description: 'Repelled the Shadow Packet full-scale OT attack in Chapter 7 without taking down plant safety.',
    icon: 'Zap',
    type: 'chapter',
    unlocked: false
  },
  {
    id: 'ach_certified_guardian',
    title: 'IEC 62443 Certified Guardian',
    description: 'Passed the Master Exam with 80%+ score and earned official certification.',
    icon: 'Award',
    type: 'exam',
    unlocked: false
  },
  // SUB-DOMAIN MASTERY BADGES
  {
    id: 'ach_mastery_zones_conduits',
    title: 'MASTERY: Zone Architecture Master',
    description: 'Achieved 100% on all Zone Segmentation & Conduit boundary knowledge checks.',
    icon: 'ShieldCheck',
    type: 'mastery',
    subDomain: 'IEC 62443-3-2 & 3-1',
    requiredQuestionIds: ['ch1-breach-100', 'ch2-zones-conduits-50', 'ch2-zones-conduits-100', 'spont-ch2-1'],
    unlocked: false
  },
  {
    id: 'ach_mastery_risk_sl',
    title: 'MASTERY: Risk & SL Assessment Pro',
    description: 'Achieved 100% on all Target Security Level & Threat Vector knowledge checks.',
    icon: 'Calculator',
    type: 'mastery',
    subDomain: 'IEC 62443-3-2 & 3-3',
    requiredQuestionIds: ['ch4-risk-sl-50', 'ch4-risk-sl-100', 'spont-ch4-1'],
    unlocked: false
  },
  {
    id: 'ach_mastery_fr_controls',
    title: 'MASTERY: FR Control System Expert',
    description: 'Achieved 100% on all Foundational Requirement (FR1-FR7) knowledge checks.',
    icon: 'Grid',
    type: 'mastery',
    subDomain: 'IEC 62443-3-3',
    requiredQuestionIds: ['ch3-foundational-reqs-50', 'ch3-foundational-reqs-100', 'spont-ch3-1'],
    unlocked: false
  },
  {
    id: 'ach_mastery_lifecycle_patch',
    title: 'MASTERY: Patch & CSMS Governance Ace',
    description: 'Achieved 100% on all Patch Management & CSMS Governance knowledge checks.',
    icon: 'Wrench',
    type: 'mastery',
    subDomain: 'IEC 62443-2-1 & 2-3',
    requiredQuestionIds: ['ch5-vendor-patch-50', 'ch5-vendor-patch-100', 'spont-ch5-1'],
    unlocked: false
  },
  {
    id: 'ach_mastery_secure_component',
    title: 'MASTERY: Secure Product SDLC Specialist',
    description: 'Achieved 100% on all Component Security, SBOM & Secure Boot knowledge checks.',
    icon: 'Cpu',
    type: 'mastery',
    subDomain: 'IEC 62443-4-1 & 4-2',
    requiredQuestionIds: ['ch6-component-security-50', 'ch6-component-security-100', 'spont-ch6-1'],
    unlocked: false
  },
  {
    id: 'ach_mastery_incident_command',
    title: 'MASTERY: OT Incident Command Ace',
    description: 'Achieved 100% on all OT Incident Containment & Network Islanding knowledge checks.',
    icon: 'Zap',
    type: 'mastery',
    subDomain: 'IEC 62443-2-1',
    requiredQuestionIds: ['ch7-incident-command-50', 'ch7-incident-command-100', 'spont-ch7-1'],
    unlocked: false
  },
  {
    id: 'ach_mastery_iacs_foundations',
    title: 'MASTERY: IACS Foundations Expert',
    description: 'Achieved 100% on all IACS terminology & OT priority knowledge checks.',
    icon: 'Layers',
    type: 'mastery',
    subDomain: 'IEC 62443-1-1',
    requiredQuestionIds: ['ch1-breach-50', 'spont-ch1-1', 'spont-ch1-2'],
    unlocked: false
  }
];
