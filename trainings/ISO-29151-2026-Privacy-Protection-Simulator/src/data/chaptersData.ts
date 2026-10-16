import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'CHAPTER 1: THE AWAKENING',
    subtitle: 'Foundations of PII & ISO 29151 Architecture',
    estimatedMinutes: 8,
    description: 'A near-miss data leak shocks Nova Corp HQ! Learn how to distinguish direct, indirect, and sensitive PII and align ISO 29151 with ISO 27001.',
    badgeId: 'badge_pii_detective',
    steps: [
      {
        id: 'c1-s1',
        title: 'Alarm at Nova Corp HQ',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd1',
                character: 'buzz',
                emotion: 'shocked',
                text: 'AGENT LEXI! Red alert! Our new marketing cloud spreadsheet containing 10,000 customer entries was accidentally set to "Anyone with link can view"!',
                soundEffect: 'alert',
                caption: 'NOVA CORP HEADQUARTERS - 09:15 AM',
              },
              {
                id: 'd2',
                character: 'lexi',
                emotion: 'thinking',
                text: 'Hold on, Buzz! Before we panic, we need to inspect what data is actually inside that spreadsheet. Is it public company data, or does it contain Personally Identifiable Information (PII)?',
                soundEffect: 'pop',
              },
              {
                id: 'd3',
                character: 'bytes',
                emotion: 'happy',
                text: 'WOOF! ISO/IEC 29151 defines PII as ANY information that can identify a natural person directly or indirectly! Let’s classify the data before Auditor Thorne catches us!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
      },
      {
        id: 'c1-s2',
        title: 'PII Classification Challenge',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd4',
                character: 'lexi',
                emotion: 'confident',
                text: 'To establish our ISO 29151 controls, you must master data classification! Test your detective skills below.',
                soundEffect: 'chime',
              },
            ],
          },
        ],
        minigameType: 'pii_classifier',
      },
      {
        id: 'c1-s3',
        title: 'Scenario: HealthApp Purpose Specification',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd5',
                character: 'buzz',
                emotion: 'happy',
                text: 'Great work! Now, Nova Corp is launching "HealthSync". I want to secretly take customer step-count data and sell health score profiles to insurance brokers to maximize revenue!',
                soundEffect: 'alert',
              },
              {
                id: 'd6',
                character: 'lexi',
                emotion: 'angry',
                text: 'STOP! Selling health PII without explicit consent and notice violates ISO 29151 Purpose Specification & Limitation (Clause 6.2). How should Nova Corp handle this requirement?',
                soundEffect: 'pop',
              },
            ],
          },
        ],
        question: 'Under ISO 29151 Clause 6.2, how must Nova Corp handle PII processing for the new HealthSync app?',
        choices: [
          {
            id: 'c1-a',
            text: 'Buried in 50 pages of general terms so customers never notice.',
            clauseReference: 'ISO 29151 Clause 6.2 & 9.1',
            isCorrect: false,
            scoreImpact: 0,
            explanation: 'Incorrect! Concealing secondary processing in obscure terms violates transparency and purpose specification principles.',
            reactionDialogue: [
              { id: 'r1', character: 'thorne', emotion: 'angry', text: 'NON-CONFORMITY! Hiding secondary purpose processing is prohibited under ISO 29151!', soundEffect: 'alert' }
            ]
          },
          {
            id: 'c1-b',
            text: 'Clearly specify explicit, legitimate purposes at or before collection; secondary uses require distinct notice and unbundled opt-in consent.',
            clauseReference: 'ISO 29151 Clause 6.2',
            isCorrect: true,
            scoreImpact: 100,
            explanation: 'Spot on! ISO 29151 requires explicit purpose specification and prohibits secondary function creep without fresh consent.',
            reactionDialogue: [
              { id: 'r2', character: 'lexi', emotion: 'happy', text: 'EXCELLENT! You prevented a massive regulatory violation and function creep!', soundEffect: 'success' }
            ]
          },
          {
            id: 'c1-c',
            text: 'Assume consent is automatically granted if the app is downloaded for free.',
            clauseReference: 'ISO 29151 Clause 6.1',
            isCorrect: false,
            scoreImpact: 0,
            explanation: 'Incorrect! Free software downloads do NOT grant implied permission to repurpose or sell user health PII.',
            reactionDialogue: [
              { id: 'r3', character: 'bytes', emotion: 'shocked', text: 'WOOF! Free app does NOT mean free-for-all PII exploitation!', soundEffect: 'alert' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'CHAPTER 2: THE SHIELD OF CONSENT & CHOICE',
    subtitle: 'Eradicating Dark Patterns & Designing Compliant UI',
    estimatedMinutes: 8,
    description: 'Growth Hacker Dr. Shadowbyte tries to trap users with dark patterns! Audit Nova Corp’s signup flow and enforce ISO 29151 Clause 6.1.',
    badgeId: 'badge_consent_guardian',
    steps: [
      {
        id: 'c2-s1',
        title: 'Shadowbyte’s Dark Pattern Trap',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd7',
                character: 'shadowbyte',
                emotion: 'happy',
                text: 'Mwahaha! Look at my masterwork signup page! Pre-checked boxes, hidden opt-out toggles, and double negatives! Our newsletter list grew by 500%!',
                soundEffect: 'alert',
                caption: 'NOVA CORP MARKETING LABS - 11:30 AM',
              },
              {
                id: 'd8',
                character: 'lexi',
                emotion: 'shocked',
                text: 'Shadowbyte! That is coercive and non-compliant! ISO 29151 Clause 6.1 mandates freely given, specific, informed, and unbundled consent!',
                soundEffect: 'pop',
              },
            ],
          },
        ],
      },
      {
        id: 'c2-s2',
        title: 'Dark Pattern Audit Inspector',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd9',
                character: 'bytes',
                emotion: 'happy',
                text: 'Inspect Dr. Shadowbyte’s form below! Click every non-compliant dark pattern element to fix it according to ISO 29151 guidelines!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
        minigameType: 'dark_pattern',
      },
      {
        id: 'c2-s3',
        title: 'Scenario: Consent Revocation & Children’s PII',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd10',
                character: 'buzz',
                emotion: 'thinking',
                text: 'What about our kids game "DinoMath"? Parents consent when buying the app, but if a parent wants to revoke consent and delete their child’s profile, can we charge a $25 processing fee?',
                soundEffect: 'pop',
              },
            ],
          },
        ],
        question: 'Under ISO 29151 Clause 6.1 & 10.1, how must consent withdrawal and children’s PII rights be handled?',
        choices: [
          {
            id: 'c2-a',
            text: 'Withdrawal of consent must be as easy as giving consent, fee-free, and supported by verifiable parental consent for children.',
            clauseReference: 'ISO 29151 Clause 6.1 & 10.1',
            isCorrect: true,
            scoreImpact: 100,
            explanation: 'Correct! Withdrawing consent must be frictionless, free of cost, and verifiable parental consent is mandatory for children.',
            reactionDialogue: [
              { id: 'r4', character: 'thorne', emotion: 'confident', text: 'AUDITOR VERDICT: Fully compliant choice mechanism. Outstanding!', soundEffect: 'success' }
            ]
          },
          {
            id: 'c2-b',
            text: 'Charge a $25 fee and require paper notarized letters sent via postal mail.',
            clauseReference: 'ISO 29151 Clause 6.1',
            isCorrect: false,
            scoreImpact: 0,
            explanation: 'Incorrect! Imposing unreasonable fees and paper administrative hurdles to revoke consent violates ISO 29151.',
            reactionDialogue: [
              { id: 'r5', character: 'lexi', emotion: 'angry', text: 'No way! You cannot penalize users for exercising privacy rights!', soundEffect: 'alert' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'CHAPTER 3: MINIMIZATION & RETENTION LABYRINTH',
    subtitle: 'Data Lifecycle Management, Pseudonymization & Erasure',
    estimatedMinutes: 8,
    description: 'Server rooms are overflowing with unneeded legacy PII from 2012! Conduct a data purge and master pseudonymization techniques under Clause 7.1 & 8.1.',
    badgeId: 'badge_purge_master',
    steps: [
      {
        id: 'c3-s1',
        title: 'The Legacy Data Hoard',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd11',
                character: 'bytes',
                emotion: 'shocked',
                text: 'BARK! BARK! Server room thermal warning! We are storing 500 Terabytes of unencrypted customer credit card scans from 2012!',
                soundEffect: 'alert',
                caption: 'NOVA CORP SERVER ROOM - 02:00 PM',
              },
              {
                id: 'd12',
                character: 'lexi',
                emotion: 'confident',
                text: 'ISO 29151 Clause 8.1 requires strict retention schedules! Holding obsolete PII indefinitely creates immense breach exposure. Time for a Data Purge!',
                soundEffect: 'chime',
              },
            ],
          },
        ],
      },
      {
        id: 'c3-s2',
        title: 'Interactive Data Purge Challenge',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd13',
                character: 'bytes',
                emotion: 'happy',
                text: 'Review the customer records in our queue! Decide whether to RETAIN or SECURELY ERASE based on statutory retention rules!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
        minigameType: 'data_purge',
      },
      {
        id: 'c3-s3',
        title: 'Scenario: Pseudonymization vs Anonymization',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd14',
                character: 'shadowbyte',
                emotion: 'thinking',
                text: 'Hey Lexi! We want to give our data science team 1,000 medical research logs. If I replace names with ID numbers but keep a secret key table on my laptop, is the data anonymized?',
                soundEffect: 'pop',
              },
            ],
          },
        ],
        question: 'How should Dr. Shadowbyte’s dataset be classified under ISO 29151 definitions?',
        choices: [
          {
            id: 'c3-a',
            text: 'It is Pseudonymized PII because a secret key exists to re-identify records; it remains personal data and requires full ISO 29151 security controls.',
            clauseReference: 'ISO 29151 Pseudonymization Definition',
            isCorrect: true,
            scoreImpact: 100,
            explanation: 'Correct! Pseudonymized data can still be re-identified with the key, so it remains PII and must be protected.',
            reactionDialogue: [
              { id: 'r6', character: 'lexi', emotion: 'confident', text: 'BINGO! Pseudonymization reduces risk, but it is STILL PII subject to controls!', soundEffect: 'success' }
            ]
          },
          {
            id: 'c3-b',
            text: 'It is fully Anonymized, so we can post it publicly on Twitter.',
            clauseReference: 'ISO 29151 Anonymization Definition',
            isCorrect: false,
            scoreImpact: 0,
            explanation: 'Incorrect! Anonymization is permanent and irreversible. Storing a lookup key means it is pseudonymized, NOT anonymized.',
            reactionDialogue: [
              { id: 'r7', character: 'thorne', emotion: 'shocked', text: 'SERIOUS ERROR! Reversible key lookup is NOT anonymization!', soundEffect: 'alert' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'CHAPTER 4: FORTRESS OF TECHNICAL CONTROLS',
    subtitle: 'Access Control (RBAC), Encryption & Vendor Risk Governance',
    estimatedMinutes: 8,
    description: 'Rogue admin privileges and unencrypted cloud buckets threaten security! Build an RBAC access matrix and evaluate third-party cloud DPAs under Clause 12.1 & 15.1.',
    badgeId: 'badge_fortress_defender',
    steps: [
      {
        id: 'c4-s1',
        title: 'Lax Admin Privileges Uncovered',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd15',
                character: 'thorne',
                emotion: 'angry',
                text: 'AGENT LEXI! During my spot check, I discovered every intern, marketer, and vendor shares the same super-admin account to access production customer databases!',
                soundEffect: 'alert',
                caption: 'NOVA CORP AUDIT SUITE - 03:45 PM',
              },
              {
                id: 'd16',
                character: 'lexi',
                emotion: 'confident',
                text: 'Chief Thorne, we are deploying Role-Based Access Control (RBAC), MFA, and strict Encryption immediately under Clause 12.1 & 13.1!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
      },
      {
        id: 'c4-s2',
        title: 'Access Control Matrix Builder',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd17',
                character: 'bytes',
                emotion: 'happy',
                text: 'Configure least-privilege permissions below! Assign correct access levels and MFA requirements for each organizational role!',
                soundEffect: 'chime',
              },
            ],
          },
        ],
        minigameType: 'access_matrix',
      },
      {
        id: 'c4-s3',
        title: 'Scenario: Cross-Border Cloud Transfer & DPA',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd18',
                character: 'buzz',
                emotion: 'thinking',
                text: 'We are backing up our EU customer PII to a new overseas cloud vendor "GlobalCloud Inc". They offered a 50% discount if we skip signing a Data Processing Agreement (DPA).',
                soundEffect: 'pop',
              },
            ],
          },
        ],
        question: 'What is required by ISO 29151 Clause 8.2 & 15.1 before transferring PII to GlobalCloud Inc?',
        choices: [
          {
            id: 'c4-a',
            text: 'Skip the contract to save money; cloud servers are always safe.',
            clauseReference: 'ISO 29151 Clause 15.1',
            isCorrect: false,
            scoreImpact: 0,
            explanation: 'Incorrect! Uncontracted vendor processing violates supply chain privacy controls.',
            reactionDialogue: [
              { id: 'r8', character: 'thorne', emotion: 'angry', text: 'FATAL NON-CONFORMITY! Uncontracted cloud vendors are prohibited!', soundEffect: 'alert' }
            ]
          },
          {
            id: 'c4-b',
            text: 'Execute a binding DPA specifying processing restrictions, security commitments, Standard Contractual Clauses (SCCs) for cross-border transfers, and audit rights.',
            clauseReference: 'ISO 29151 Clause 8.2 & 15.1',
            isCorrect: true,
            scoreImpact: 100,
            explanation: 'Spot on! Binding contracts (DPAs), transfer mechanisms (SCCs/BCRs), and audit rights are mandatory for processor relationships.',
            reactionDialogue: [
              { id: 'r9', character: 'lexi', emotion: 'happy', text: 'SPOT ON! Supply chain governance secured!', soundEffect: 'success' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'CHAPTER 5: CODE RED – PII BREACH SIMULATION',
    subtitle: '72-Hour Breach Containment, Severity Scoring & Reporting',
    estimatedMinutes: 8,
    description: 'SIRENS BLARE! A stolen corporate laptop contains 50,000 unencrypted customer PII files! Navigate a real-time crisis simulator under ISO 29151 Clause 14.1.',
    badgeId: 'badge_breach_slayer',
    steps: [
      {
        id: 'c5-s1',
        title: 'Emergency Siren: Laptop Stolen!',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd19',
                character: 'shadowbyte',
                emotion: 'shocked',
                text: 'CODE RED! CODE RED! An employee’s laptop was stolen from a coffee shop! It contains an unencrypted CSV export of 50,000 user profiles with SSNs and home addresses!',
                soundEffect: 'alert',
                caption: 'NOVA CORP WAR ROOM - 05:00 PM',
              },
              {
                id: 'd20',
                character: 'lexi',
                emotion: 'thinking',
                text: 'Clock is ticking! ISO 29151 Clause 14.1 requires immediate incident response. We must contain the breach, score the risk, and notify authorities within statutory deadlines!',
                soundEffect: 'pop',
              },
            ],
          },
        ],
      },
      {
        id: 'c5-s2',
        title: 'Live Incident Response Simulator',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd21',
                character: 'bytes',
                emotion: 'shocked',
                text: 'WOOF! The clock is counting down! Make quick, high-stakes decisions to contain the breach and protect our PII principals!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
        minigameType: 'incident_simulator',
      }
    ]
  },
  {
    id: 6,
    title: 'CHAPTER 6: PRIVACY IMPACT ASSESSMENT (PIA)',
    subtitle: 'Embedding Privacy by Design for Next-Gen Tech',
    estimatedMinutes: 8,
    description: 'Nova Corp plans to deploy an AI Biometric Facial Recognition Kiosk! Conduct a 5-step Privacy Impact Assessment under Clause 11.1.',
    badgeId: 'badge_pia_architect',
    steps: [
      {
        id: 'c6-s1',
        title: 'The Biometric Facial Recognition Kiosk',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd22',
                character: 'buzz',
                emotion: 'happy',
                text: 'Behold our futuristic AI Kiosk! It scans employees\' faces at the lobby entrance and predicts their mood to adjust office lighting!',
                soundEffect: 'chime',
                caption: 'NOVA CORP LOBBY - 09:00 AM',
              },
              {
                id: 'd23',
                character: 'lexi',
                emotion: 'thinking',
                text: 'Facial biometrics are special category sensitive PII! Deploying mass biometric scanners without a Privacy Impact Assessment (PIA) violates ISO 29151 Clause 11.1.',
                soundEffect: 'pop',
              },
            ],
          },
        ],
      },
      {
        id: 'c6-s2',
        title: 'PIA Interactive Workbench',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd24',
                character: 'bytes',
                emotion: 'confident',
                text: 'Perform a 5-step Privacy Impact Assessment! Map data flows, evaluate proportionality, select risk mitigations, and issue the PIA verdict!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
        minigameType: 'pia_workbench',
      }
    ]
  },
  {
    id: 7,
    title: 'CHAPTER 7: THE MASTER ISO AUDIT',
    subtitle: 'Auditor Inspection, Non-Conformities & Corrective Action Plans',
    estimatedMinutes: 8,
    description: 'ISO Lead Auditor Chief Thorne arrives for the final certification review! Inspect Nova Corp’s remaining non-conformities and assign Corrective Action Plans (CAPs).',
    badgeId: 'badge_iso_audit_hero',
    steps: [
      {
        id: 'c7-s1',
        title: 'Chief Thorne’s Inspection',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd25',
                character: 'thorne',
                emotion: 'confident',
                text: 'I am Lead Auditor Chief Thorne! I have combed through Nova Corp’s policies, database logs, and vendor DPAs. Let’s see if you can spot our remaining Non-Conformities (NCs)!',
                soundEffect: 'chime',
                caption: 'NOVA CORP AUDIT BOARDROOM - 11:00 AM',
              },
              {
                id: 'd26',
                character: 'lexi',
                emotion: 'confident',
                text: 'We are ready, Chief Thorne! Our team knows ISO 29151 inside and out!',
                soundEffect: 'swoosh',
              },
            ],
          },
        ],
      },
      {
        id: 'c7-s2',
        title: 'Audit Non-Conformity Inspector',
        comicPanels: [
          {
            dialogues: [
              {
                id: 'd27',
                character: 'bytes',
                emotion: 'happy',
                text: 'Review the audit findings! Identify non-conformity clauses and assign effective Corrective Action Plans (CAPs) to achieve ISO 29151 compliance!',
                soundEffect: 'chime',
              },
            ],
          },
        ],
        minigameType: 'audit_inspector',
      }
    ]
  }
];
