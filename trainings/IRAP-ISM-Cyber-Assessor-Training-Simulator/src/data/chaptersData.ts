import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'Chapter 1: The Canberra Cyber Callout',
    subtitle: 'Welcome to the ACSC & Australian ISM Framework',
    estimatedMinutes: 8,
    badgeReward: 'ACSC Recruit',
    description: 'Arrive at the Australian Cyber Security Centre in Canberra. Learn the fundamental mission of ASD, the structure of the Information Security Manual (ISM), and protective security classifications.',
    iconName: 'Building2',
    panels: [
      {
        id: 'c1-p1',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'CANBERRA - ACSC HEADQUARTERS, 09:00 AM',
        soundEffect: 'BOOM!',
        dialogue: 'Welcome to Canberra! I am Maya from the ACSC. You are stepping into the elite world of Australian Government Cybersecurity. As a candidate IRAP Assessor, your mission is to defend critical national infrastructure and government systems against sophisticated cyber threat actors.',
        panelImageStyle: 'office',
        keyTakeaway: 'The Information Security Manual (ISM) is published by the Australian Signals Directorate (ASD) / ACSC to guide Australian entities on protecting their systems.'
      },
      {
        id: 'c1-p2',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'ACSC AUDIT SIMULATION SUITE',
        soundEffect: 'CLICK!',
        dialogue: 'G’day mate! I am Jack. Remember this rule #1: IRAP assessors do NOT grant security accreditations! We perform independent, evidence-based security assessments. The final Authorization to Operate (ATO) decision always belongs to the agency CISO or Authorising Officer.',
        panelImageStyle: 'audit',
        choices: [
          {
            id: 'c1-p2-a',
            text: 'I understand: IRAP Assessors provide objective evidence & recommendations, but the agency CISO makes the final ATO risk decision.',
            outcomeText: 'Spot on! That is a foundational principle of IRAP governance.',
            isCorrect: true,
            scoreDelta: 50,
            explanation: 'Correct! An IRAP assessor evaluates controls against the ISM and writes a Security Assessment Report (SAR). The Authorising Officer (CISO) accepts residual risk and grants the ATO.',
            soundEffect: 'CORRECT!'
          },
          {
            id: 'c1-p2-b',
            text: 'So if I sign an IRAP report, the cloud system is automatically certified and legally approved forever?',
            outcomeText: 'Incorrect! An IRAP report is a point-in-time assessment. It does not auto-certify systems.',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'False! IRAP provides an assessment report detailing compliance status and residual risk. Systems require continuous monitoring and periodic re-assessment.',
            soundEffect: 'WRONG!'
          }
        ]
      },
      {
        id: 'c1-p3',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'SECURITY CLASSIFICATION TRAINING MATRIX',
        soundEffect: 'CLASSIFIED!',
        dialogue: 'In Australia, government information is protected under national security classifications. Can you rank the classification tiers correctly from lowest sensitivity to national security highest secrecy?',
        panelImageStyle: 'scif',
        choices: [
          {
            id: 'c1-p3-a',
            text: 'UNCLASSIFIED -> OFFICIAL -> OFFICIAL: Sensitive -> PROTECTED -> SECRET -> TOP SECRET',
            outcomeText: 'Perfect! You mastered the Australian PSPF / ISM Protective Security Hierarchy.',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! Protective classifications: OFFICIAL (general government business), OFFICIAL: Sensitive (damaging if leaked), PROTECTED (high national damage), SECRET (serious national damage), TOP SECRET (exceptionally grave national damage).',
            soundEffect: 'SECURE!'
          },
          {
            id: 'c1-p3-b',
            text: 'PUBLIC -> CONFIDENTIAL -> RESTRICTED -> TOP SECRET -> ULTRA SECRET',
            outcomeText: 'Incorrect terms! Australia uses OFFICIAL, PROTECTED, SECRET, TOP SECRET.',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Old terms like Confidential / Restricted were superseded in the Australian PSPF framework.',
            soundEffect: 'ALERT!'
          }
        ],
        ismReferenceId: 'ISM-0820'
      },
      {
        id: 'c1-p4',
        speaker: 'CISO Vance',
        speakerRole: 'Gov Agency CISO',
        avatarId: 'vance',
        contextBox: 'MINISTERIAL BRIEFING ROOM',
        dialogue: 'We are deploying a new citizen portal that will handle sensitive medical and passport details. What classification baseline must I apply under the ISM?',
        panelImageStyle: 'office',
        choices: [
          {
            id: 'c1-p4-a',
            text: 'PROTECTED baseline - as compromise would cause high harm to citizens and national trust.',
            outcomeText: 'Excellent assessment! PROTECTED controls apply.',
            isCorrect: true,
            scoreDelta: 75,
            explanation: 'Correct! Systems containing sensitive citizen identity, healthcare, or financial government records are classified as PROTECTED under the PSPF.',
            soundEffect: 'SECURE!'
          },
          {
            id: 'c1-p4-b',
            text: 'OFFICIAL - because citizens can log in from the public internet.',
            outcomeText: 'Dangerous under-classification!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! The entry channel (public internet) does not reduce the classification of sensitive data stored inside the system.',
            soundEffect: 'WARNING!'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Chapter 2: The Essential Eight & Principles',
    subtitle: 'Govern, Protect, Detect, Respond & Maturity Levels 1-3',
    estimatedMinutes: 10,
    badgeReward: 'E8 Strategist',
    description: 'Master the ACSC Cyber Security Principles and deep-dive into the Essential Eight (E8) mitigation strategies and Maturity Levels ML0 to ML3.',
    iconName: 'ShieldAlert',
    panels: [
      {
        id: 'c2-p1',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'ACSC OPERATIONS CENTER',
        soundEffect: 'ALERT!',
        dialogue: 'The ISM is built around four core Cyber Security Principles: GOVERN, PROTECT, DETECT, and RESPOND. To defend against 85%+ of targeted attacks, ACSC created the Essential Eight (E8). Let’s test your knowledge on E8 strategies!',
        panelImageStyle: 'office',
        keyTakeaway: 'The Essential Eight includes Application Control, Patch Applications, Office Macros, User App Hardening, Restrict Admin Privileges, Patch OS, Multi-Factor Auth, and Regular Backups.'
      },
      {
        id: 'c2-p2',
        speaker: 'Shadow-Byte',
        speakerRole: 'Simulated Threat Actor',
        avatarId: 'shadow',
        contextBox: 'SIMULATED ATTACK CYBER RANGE',
        soundEffect: 'HACK!',
        dialogue: 'Heh! I just crafted a malicious macro inside a weaponized Excel attachment and sent it to 50 government employees. If your system relies only on antivirus, I am inside your domain within 10 minutes!',
        panelImageStyle: 'threat',
        choices: [
          {
            id: 'c2-p2-a',
            text: 'Enforce Microsoft Office Macro Settings (E8) to block macros in files from the Internet & disable uncertified macros.',
            outcomeText: 'BOOM! Threat blocked before execution!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! Blocking internet-sourced Office macros is a critical E8 strategy that prevents initial access via phishing attachments.',
            soundEffect: 'BLOCKED!'
          },
          {
            id: 'c2-p2-b',
            text: 'Tell employees to double check sender email addresses and trust them not to click.',
            outcomeText: 'Failed defence! Phishing emails bypass human inspection.',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'User awareness alone is insufficient. Technical controls (macro blocking) must enforce security at the system layer.',
            soundEffect: 'BREACH!'
          }
        ],
        ismReferenceId: 'ISM-1600'
      },
      {
        id: 'c2-p3',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'MATURITY LEVEL EVALUATION SUITE',
        soundEffect: 'INSPECT!',
        dialogue: 'Let’s talk Essential Eight Maturity Levels! ML1 targets tradecraft of opportunistic cybercriminals. ML2 targets adversaries with higher tradecraft. What is required for Maturity Level 3 (ML3)?',
        panelImageStyle: 'audit',
        choices: [
          {
            id: 'c2-p3-a',
            text: 'ML3 defends against adversaries with advanced skills & custom exploits, requiring phishing-resistant MFA, 48-hour patch SLA, and strict application whitelisting.',
            outcomeText: 'Spot on! ML3 is the gold standard for high-threat environments.',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! ML3 requires comprehensive technical enforcement, automated detection, hardware FIDO2 MFA, and 48-hour vulnerability patching.',
            soundEffect: 'AUDITED!'
          },
          {
            id: 'c2-p3-b',
            text: 'ML3 only requires installing an off-the-shelf antivirus program on all laptops once a year.',
            outcomeText: 'Absurd! Antivirus alone achieves ML0.',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! ML0 means there are major security gaps. ML3 requires rigorous proactive controls.',
            soundEffect: 'FAIL!'
          }
        ],
        ismReferenceId: 'ISM-1642'
      },
      {
        id: 'c2-p4',
        speaker: 'CISO Vance',
        speakerRole: 'Gov Agency CISO',
        avatarId: 'vance',
        contextBox: 'PRIVILEGED ACCESS AUDIT ROOM',
        soundEffect: 'KEYS!',
        dialogue: 'My IT engineers complain that using separate admin accounts without internet or email access slows down their daily support work. Can I grant Domain Admin access to their standard user login?',
        panelImageStyle: 'office',
        choices: [
          {
            id: 'c2-p4-a',
            text: 'ABSOLUTELY NOT! Restrict Admin Privileges requires separate PAW (Privileged Access Workstations) and zero web/email access for admin accounts.',
            outcomeText: 'Uncompromising compliance! You protected the keys to the kingdom.',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! ISM-1401 strictly forbids administrative accounts from accessing email or browsing the internet, as web/email vectors are primary credential theft sources.',
            soundEffect: 'SECURE!'
          },
          {
            id: 'c2-p4-b',
            text: 'Sure, as long as they promise to use strong passwords.',
            outcomeText: 'Major Audit Defect!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Mixing standard user accounts with domain admin privileges violates E8 and ISM controls.',
            soundEffect: 'VIOLATION!'
          }
        ],
        ismReferenceId: 'ISM-1401'
      }
    ]
  },
  {
    id: 3,
    title: 'Chapter 3: Deep-Dive into ISM Control Domains',
    subtitle: 'Governance, Physical, Personnel, Cryptography & Cloud Controls',
    estimatedMinutes: 10,
    badgeReward: 'ISM Detective',
    description: 'Explore the 13 ISM Control Guidelines. Understand cryptographic requirements (AACA), physical SCIF zones, security clearance vetting, and cloud sovereignty rules.',
    iconName: 'FileText',
    panels: [
      {
        id: 'c3-p1',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'ASD CRYPTOGRAPHIC & CLOUD LAB',
        soundEffect: 'CIPHER!',
        dialogue: 'When auditing a system processing Australian government data, cryptography is non-negotiable! The ISM mandates ASD Approved Cryptographic Algorithms (AACA).',
        panelImageStyle: 'cloud',
        keyTakeaway: 'Data at rest for PROTECTED systems must use AES-256 keys stored in evaluated Hardware Security Modules (HSM).'
      },
      {
        id: 'c3-p2',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'CLOUD RESIDENCY VERIFICATION',
        soundEffect: 'CLOUD!',
        dialogue: 'A cloud provider claims their SaaS solution is "IRAP Assessed". You inspect their backend and discover database backups are copied to a secondary datacenter in Singapore for disaster recovery. Is this compliant for PROTECTED data?',
        panelImageStyle: 'cloud',
        choices: [
          {
            id: 'c3-p2-a',
            text: 'NON-COMPLIANT! ISM-1082 mandates strict sovereign data residency within Australia. Backups must stay in Australian regions (e.g., Sydney & Melbourne).',
            outcomeText: 'BOOM! You caught a major cloud sovereignty breach!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! Australian government PROTECTED data and backups must not leave Australian jurisdiction unless explicitly authorized under international treaties.',
            soundEffect: 'CATCH!'
          },
          {
            id: 'c3-p2-b',
            text: 'Compliant - as long as Singapore datacenter has an ISO 27001 certificate.',
            outcomeText: 'Failed audit! ISO 27001 does not override ISM Australian sovereignty rules.',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! ISO 27001 is an international standard, but ISM-1082 requires explicit Australian territorial hosting for PROTECTED government data.',
            soundEffect: 'ALERT!'
          }
        ],
        ismReferenceId: 'ISM-1082'
      },
      {
        id: 'c3-p3',
        speaker: 'CISO Vance',
        speakerRole: 'Gov Agency CISO',
        avatarId: 'vance',
        contextBox: 'AGSVA CLEARANCE DESK',
        soundEffect: 'VERIFIED!',
        dialogue: 'We are hiring external IT contractors to manage a SECRET-classified Defence database. What AGSVA clearance level is required for these personnel under ISM-0381?',
        panelImageStyle: 'office',
        choices: [
          {
            id: 'c3-p3-a',
            text: 'Negative Vetting Level 1 (NV1) clearance minimum.',
            outcomeText: 'Correct! NV1 is mandatory for SECRET access.',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! Personnel clearance requirements: PROTECTED = Baseline / NV1; SECRET = NV1 minimum; TOP SECRET = PV (Positive Vetting).',
            soundEffect: 'CLEARANCE!'
          },
          {
            id: 'c3-p3-b',
            text: 'Standard police check is enough if they sign a Non-Disclosure Agreement (NDA).',
            outcomeText: 'Critical Security Breach!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! An NDA or police check cannot substitute for an AGSVA security clearance on national security classified systems.',
            soundEffect: 'STOP!'
          }
        ],
        ismReferenceId: 'ISM-0381'
      },
      {
        id: 'c3-p4',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'SCEC SECURITY ZONE INSPECTION',
        soundEffect: 'LOCK!',
        dialogue: 'Physical security matters! For a room housing server racks containing SECRET classified equipment, what SCEC Security Zone rating is required?',
        panelImageStyle: 'scif',
        choices: [
          {
            id: 'c3-p4-a',
            text: 'Security Zone 4 or Zone 5 with Class C/D locks, biometric access logs, and alarm monitoring.',
            outcomeText: 'Spot on physical security audit knowledge!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! Under the PSPF and ISM physical security guidelines, SECRET processing requires Security Zone 4 or 5 facilities with certified perimeter controls.',
            soundEffect: 'SECURE!'
          },
          {
            id: 'c3-p4-b',
            text: 'Zone 1 - an open office cubicle with a lockable glass door.',
            outcomeText: 'Severe Physical Audit Failure!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Zone 1 is public/open access area. SECRET data requires Zone 4/5 physical SCIF infrastructure.',
            soundEffect: 'BREACH!'
          }
        ],
        ismReferenceId: 'ISM-0240'
      }
    ]
  },
  {
    id: 4,
    title: 'Chapter 4: The IRAP Assessment Lifecycle',
    subtitle: 'Phase 1 Scope & Phase 2 Effectiveness Testing',
    estimatedMinutes: 9,
    badgeReward: 'Audit Lead',
    description: 'Walk step-by-step through the official IRAP Assessment lifecycle: Security Assessment Plan (SAP), System Security Plan (SSP) review, Phase 1 Gap Analysis, Phase 2 Testing, and the final Security Assessment Report (SAR).',
    iconName: 'ClipboardCheck',
    panels: [
      {
        id: 'c4-p1',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'IRAP ENGAGEMENT KICKOFF MEETING',
        soundEffect: 'BRIEFING!',
        dialogue: 'Now you are wearing the official IRAP Assessor badge! Every IRAP assessment is executed in two distinct stages: Phase 1 (Architecture & Governance) and Phase 2 (Effectiveness Testing). Let’s begin Phase 1!',
        panelImageStyle: 'audit',
        keyTakeaway: 'Phase 1 focuses on defining system boundary, reviewing documentation (SSP, SRMP, SOA), and generating a Security Assessment Plan (SAP).'
      },
      {
        id: 'c4-p2',
        speaker: 'CISO Vance',
        speakerRole: 'Gov Agency CISO',
        avatarId: 'vance',
        contextBox: 'PHASE 1 - DOCUMENTATION REVIEW',
        soundEffect: 'FILES!',
        dialogue: 'Here is our System Security Plan (SSP). But wait—we haven’t updated our risk treatment plan since 2021, and we don’t have network topology diagrams for our hybrid cloud connectors. Can we skip Phase 1 and jump straight into testing?',
        panelImageStyle: 'office',
        choices: [
          {
            id: 'c4-p2-a',
            text: 'NO! Perform Phase 1 Gap Analysis first. Highlight missing architecture diagrams and outdated SSP as Phase 1 documentation gaps before Phase 2 testing.',
            outcomeText: 'Proper IRAP methodology enforced!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! An IRAP assessor cannot test controls in Phase 2 without a verified system boundary and current System Security Plan (SSP) established in Phase 1.',
            soundEffect: 'AUDITED!'
          },
          {
            id: 'c4-p2-b',
            text: 'Sure! Diagrams are just fluff, we can guess the boundary while running port scans.',
            outcomeText: 'Unprofessional Assessor Conduct!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Scope creep and unverified boundaries invalidate an IRAP assessment report.',
            soundEffect: 'REJECTED!'
          }
        ]
      },
      {
        id: 'c4-p3',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'PHASE 2 - EVIDENCE TESTING WORKBENCH',
        soundEffect: 'TESTING!',
        dialogue: 'We are in Phase 2! The System Owner claims that 100% of remote workers use MFA. However, when inspecting raw Active Directory logs, you find 15 service accounts with "Password Never Expires" and legacy NTLMv1 enabled. What do you record in your IRAP report?',
        panelImageStyle: 'audit',
        choices: [
          {
            id: 'c4-p3-a',
            text: 'Record a Non-Compliance finding for ISM-0580 & ISM-1401 with evidence screenshots, mark risk as HIGH, and specify remediation actions.',
            outcomeText: 'Rigorous objective evidence reporting!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! IRAP reports require direct, objective evidence (log files, policy exports) backing every finding, categorizing non-compliance transparently.',
            soundEffect: 'EVIDENCE!'
          },
          {
            id: 'c4-p3-b',
            text: 'Ignore the service accounts because the System Owner gave verbal assurance they will fix it next year.',
            outcomeText: 'Unethical Audit Compliance Failure!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Verbal promises cannot override active log evidence of non-compliance.',
            soundEffect: 'VIOLATION!'
          }
        ],
        ismReferenceId: 'ISM-0580'
      },
      {
        id: 'c4-p4',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'FINAL IRAP REPORT SUBMISSION',
        soundEffect: 'REPORT!',
        dialogue: 'You have compiled the final Security Assessment Report (SAR)! What critical sections MUST be present in an ACSC-aligned IRAP report package delivered to the agency CISO?',
        panelImageStyle: 'office',
        choices: [
          {
            id: 'c4-p4-a',
            text: 'Executive Summary, System Description & Scope, Phase 1/2 Methodology, ISM Control Compliance Matrix, Findings & Remediation Plan, and Residual Risk Matrix.',
            outcomeText: 'Masterpiece IRAP Report Package created!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! The ACSC IRAP taxonomy mandates a standardized SAR structure containing clear scope boundaries, control matrix, and actionable risk ratings.',
            soundEffect: 'SUCCESS!'
          },
          {
            id: 'c4-p4-b',
            text: 'A 2-page marketing brochure with green checkmarks and no technical evidence.',
            outcomeText: 'Rejected by ACSC & CISO!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! An IRAP report is a comprehensive technical document used for formal accreditation.',
            soundEffect: 'REJECTED!'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'Chapter 5: Real-World Aussie Missions',
    subtitle: 'Cloud Migration, SCIF Defense, & Critical Infrastructure',
    estimatedMinutes: 10,
    badgeReward: 'Aussie Cyber Hero',
    description: 'Face 3 high-stakes real-world Australian cybersecurity scenarios. Apply ISM controls and IRAP assessment tradecraft to protect government agencies under threat.',
    iconName: 'Shield',
    panels: [
      {
        id: 'c5-p1',
        speaker: 'CISO Vance',
        speakerRole: 'Gov Agency CISO',
        avatarId: 'vance',
        contextBox: 'MISSION 1: DEPT OF HUMAN SERVICES CLOUD MIGRATION',
        soundEffect: 'ALERT!',
        dialogue: 'Mission 1: We are migrating 5 million citizen records to a multi-tenant hyperscale cloud provider (AWS/Azure Sydney). The cloud vendor gives us their shared responsibility model. As our IRAP assessor, what control responsibility belongs strictly to OUR agency?',
        panelImageStyle: 'cloud',
        choices: [
          {
            id: 'c5-p1-a',
            text: 'Customer Data Encryption Key management (KMS), Identity & Access Governance, Role-Based Access Control, and OS/App patching inside VMs/Containers.',
            outcomeText: 'Spot-on understanding of Cloud Shared Responsibility!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! Under the cloud shared responsibility model, the cloud provider secures the infrastructure, but the customer retains full responsibility for customer data, access management, and cloud tenant configuration under the ISM.',
            soundEffect: 'SECURE!'
          },
          {
            id: 'c5-p1-b',
            text: 'None! The cloud provider owns 100% of security because they are IRAP assessed.',
            outcomeText: 'Catastrophic misunderstanding of cloud security!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Customer configurations, access controls, and data encryption remain 100% customer responsibility.',
            soundEffect: 'FAIL!'
          }
        ],
        ismReferenceId: 'ISM-1801'
      },
      {
        id: 'c5-p2',
        speaker: 'Shadow-Byte',
        speakerRole: 'Simulated Threat Actor',
        avatarId: 'shadow',
        contextBox: 'MISSION 2: DEFENCE SCIF CONTRACTOR PENETRATION',
        soundEffect: 'INTRUSION!',
        dialogue: 'Mission 2: I plugged an unauthorized rogue Wi-Fi adapter into a USB port inside a Defence contractor’s SECRET SCIF workspace! How does your ISM control setup stop me?',
        panelImageStyle: 'scif',
        choices: [
          {
            id: 'c5-p2-a',
            text: 'Enforce physical port blocking, USB Mass Storage GPO restriction, physical Security Zone 4 intrusion alarms, and endpoint device whitelisting.',
            outcomeText: 'Rogue device disabled instantly! Intrusive vector thwarted!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! SCIF security combines physical zone controls with technical USB disabling and peripheral whitelist policies.',
            soundEffect: 'DEFENDED!'
          },
          {
            id: 'c5-p2-b',
            text: 'Put a sticky note on the laptop asking people not to plug in USB drives.',
            outcomeText: 'Adversary completely compromised your SCIF network!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Physical and policy enforcing technical controls are required inside security zones.',
            soundEffect: 'BREACH!'
          }
        ],
        ismReferenceId: 'ISM-0240'
      },
      {
        id: 'c5-p3',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'MISSION 3: NATIONAL WATER GRID INCIDENT RESPONSE',
        soundEffect: 'CRITICAL!',
        dialogue: 'Mission 3: A critical water distribution OT network detects a ransomware outbreak on an engineering workstation. Under ISM-0120 and Australian Critical Infrastructure laws, what is your mandatory incident reporting obligation?',
        panelImageStyle: 'threat',
        choices: [
          {
            id: 'c5-p3-a',
            text: 'Notify ACSC Cyber Portal immediately (within 12-24 hours), isolate OT network segments, activate incident playbook, and preserve forensic memory logs.',
            outcomeText: 'National Cyber Security Incident Response Activated!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Correct! ISM-0120 and Security of Critical Infrastructure (SOCI) legislation require immediate notification to ACSC for significant cyber incidents impacting critical national services.',
            soundEffect: 'ACSC NOTIFIED!'
          },
          {
            id: 'c5-p3-b',
            text: 'Wait 3 weeks to see if the ransomware disappears on its own.',
            outcomeText: 'Legal violation and national security risk!',
            isCorrect: false,
            scoreDelta: 0,
            explanation: 'Incorrect! Delays in reporting critical infrastructure breaches violate Australian statutory requirements.',
            soundEffect: 'VIOLATION!'
          }
        ],
        ismReferenceId: 'ISM-0120'
      }
    ]
  },
  {
    id: 6,
    title: 'Chapter 6: The Audit Evidence Inspector Workbench',
    subtitle: 'Hands-on Evidence Analysis & Final Review',
    estimatedMinutes: 8,
    badgeReward: 'Master IRAP Inspector',
    description: 'Inspect live simulated technical evidence artifacts: Active Directory GPOs, Cloud KMS policies, and MFA configurations. Spot compliance gaps and finalize your assessor mindset.',
    iconName: 'SearchCheck',
    panels: [
      {
        id: 'c6-p1',
        speaker: 'Jack "The Audit Maverick"',
        speakerRole: 'Lead IRAP Registered Assessor',
        avatarId: 'jack',
        contextBox: 'EVIDENCE ANALYSIS LAB',
        soundEffect: 'INSPECT!',
        dialogue: 'Welcome to the ultimate test of an IRAP Assessor: Inspecting raw evidence! An experienced assessor never relies on verbal claims. We analyze raw logs, GPO exports, and cloud JSON policies to prove compliance.',
        panelImageStyle: 'audit',
        keyTakeaway: 'Always request raw configuration exports, screenshot proofs with system clocks, and active log captures during Phase 2 testing.'
      },
      {
        id: 'c6-p2',
        speaker: 'Maya "The Cyber Sentinel"',
        speakerRole: 'ACSC Senior Cyber Security Advisor',
        avatarId: 'maya',
        contextBox: 'CANBERRA ACSC GRADUATION HALL',
        soundEffect: 'VICTORY!',
        dialogue: 'Outstanding work! You have navigated through the core principles, Essential Eight maturity levels, ISM control domains, IRAP assessment phases, and real-world mission scenarios! You are now prepared for the IRAP Master Exam and hands-on audit workbench!',
        panelImageStyle: 'office',
        choices: [
          {
            id: 'c6-p2-a',
            text: 'I am ready to inspect evidence artifacts, calculate E8 maturity scores, and take the 45-Question IRAP Master Exam!',
            outcomeText: 'Graduated to IRAP Master Assessor Status!',
            isCorrect: true,
            scoreDelta: 100,
            explanation: 'Congratulations! You have unlocked all chapter badges and prepared yourself for the final certification phase.',
            soundEffect: 'CERTIFIED!'
          }
        ]
      }
    ]
  }
];
