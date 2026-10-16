import { Phase, RiskEvent, Achievement, DailyTask } from "./types";

export const INITIAL_PERFORMANCE = 50;
export const INITIAL_CULTURE_AGILITY = 50;
export const INITIAL_INTEGRITY = 50;

export const INITIAL_RISK_RESILIENCE = 50;
export const INITIAL_TASKS: DailyTask[] = [
  { id: "t1", title: "First Step", description: "Make your first decision in the simulation.", rewardPoints: 50, completed: false },
  { id: "t2", title: "Maintain High Morale", description: "Take an action that boosts motivation.", rewardPoints: 100, completed: false },
  { id: "t3", title: "Crisis Management", description: "Respond to a random risk event.", rewardPoints: 150, completed: false },
];

export const PHASES: Phase[] = [
  {
    id: 1,
    name: "Phase 1: Article 5",
    title: "Principles of Data Processing",
    description: "GDPR Requirement: Personal data must be processed lawfully, fairly, and transparently.",
    clauseContext: "Article 5: Principles relating to processing of personal data",
    documentDraft: {
      title: "Data Processing Policy",
      content: "1. PURPOSE AND SCOPE\nThis policy outlines data processing guidelines.\n\n2. IMPLEMENTATION\n- We process data fairly.\n- We keep data safely.\n- We try to delete old data.",
      flawHint: "HINT: The policy lacks specific minimization and retention periods.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Layout",
          description: "Approve the basic policy without additions.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "A basic policy isn't enough to prove data minimization and storage limitation.",
          annexRef: "5:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Limitations",
          description: "Specify strict retention periods and data minimization rules.",
          impacts: { performance: -3000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Adding specific limits aligns perfectly with Article 5 principles.",
          annexRef: "5:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Stop Extraneous Processing",
          description: "Delete all user data not strictly needed for the core service immediately.",
          impacts: { performance: -8000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Maximum compliance but the marketing team lost all their analytics data.",
          annexRef: "5:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Storage Limitation implementation",
      dialogues: [
        { id: 1, name: "Maria (DPO)", role: "Compliance", text: "We need automated scripts to purge data older than 2 years.", avatarColor: "bg-green-500" },
        { id: 2, name: "David (Marketing)", role: "Marketing", text: "But we use 5-year-old data to train our recommendation models!", avatarColor: "bg-blue-500" },
        { id: 3, name: "Sarah (Engineering)", role: "Engineering", text: "Writing custom purge scripts will take 3 weeks of dev time.", avatarColor: "bg-red-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Keep all data (Risk Acceptance)",
          description: "Keep the marketing data for models.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: -15 },
          feedback: "Marketing is happy, but you are violating storage limitation principles."
        },
        {
          id: "c2",
          title: "Anonymize Historical Data",
          description: "Anonymize data older than 2 years so it can still be used for models.",
          impacts: { performance: -6000, riskResilience: 0, cultureAgility: 0, integrity: 15 },
          feedback: "A great balance. Data is no longer personal, satisfying GDPR while helping marketing."
        },
        {
          id: "c3",
          title: "Hard Delete After 2 Years",
          description: "Implement the purge scripts as requested by the DPO.",
          impacts: { performance: -4000, riskResilience: 0, cultureAgility: -10, integrity: 20 },
          feedback: "Perfect compliance, but marketing performance might suffer."
        }
      ]
    },
    evidenceCollection: {
      question: "What is the best evidence to show storage limitation compliance?",
      options: [
        {
          id: "e1",
          title: "Signed policy document.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "A policy alone doesn't prove the data is actually deleted.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Database records and automated deletion job logs.",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Valid. The logs prove the policy is technically enforced.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "A memo from the engineering team.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Internal memos aren't sufficient audit evidence.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 2,
    name: "Phase 2: Article 32",
    title: "Security of Processing",
    description: "GDPR Requirement: Implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk.",
    clauseContext: "Article 32: Security of processing",
    documentDraft: {
      title: "Data Security Standards",
      content: "1. ENCRYPTION\nWe use SSL for web traffic. Passwords are hashed.\n\n2. ACCESS\nOnly admins have full database access.",
      flawHint: "HINT: The standard fails to mention encryption at rest and pseudonymisation.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve as is",
          description: "Approve the basic security standards.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Missing encryption at rest is a major gap.",
          annexRef: "32:"
        },
        {
          id: "b",
          type: "revise",
          title: "Add Encryption at Rest & Pseudonymisation",
          description: "Update standards to require strong encryption at rest and pseudonymisation techniques.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "This aligns with specific technical measures recommended in Article 32.",
          annexRef: "32:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Implement Military-Grade Security",
          description: "End-to-end encryption for all internal communication and strict air-gapped backups.",
          impacts: { performance: -15000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Highly secure but overkill and extremely disruptive.",
          annexRef: "32:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Implementing Encryption at Rest",
      dialogues: [
        { id: 1, name: "Tom (Infrastructure)", role: "IT", text: "Encrypting the legacy database will require significant downtime.", avatarColor: "bg-red-500" },
        { id: 2, name: "Maria (DPO)", role: "Compliance", text: "If we don't encrypt it and it leaks, the fines will be devastating.", avatarColor: "bg-green-500" },
        { id: 3, name: "CEO", role: "Management", text: "We cannot afford more than 2 hours of downtime this quarter.", avatarColor: "bg-blue-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Delay encryption to next year",
          description: "Accept the risk to avoid downtime.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: -20 },
          feedback: "You've left a critical vulnerability open. A major finding."
        },
        {
          id: "c2",
          title: "Phased Encryption Deployment",
          description: "Migrate data to an encrypted cluster gradually.",
          impacts: { performance: -8000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "A smart operational approach that satisfies both management and compliance."
        },
        {
          id: "c3",
          title: "Emergency Weekend Outage",
          description: "Force a full encryption over the weekend.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 10 },
          feedback: "It's secure, but the IT team is exhausted and angry about the lost weekend."
        }
      ]
    },
    evidenceCollection: {
      question: "How do you prove the data is encrypted at rest?",
      options: [
        {
          id: "e1",
          title: "Vendor documentation of the database capabilities.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Capabilities don't prove the feature is turned on.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Configuration screenshots and key management logs.",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Excellent. Configs and KMS logs show active implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "A checklist completed by the IT manager.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Self-assessments aren't strong evidence.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 3,
    name: "Phase 3: Article 33",
    title: "Breach Notification",
    description: "GDPR Requirement: Notification of a personal data breach to the supervisory authority within 72 hours.",
    clauseContext: "Article 33: Notification of a personal data breach",
    documentDraft: {
      title: "Incident Response Plan",
      content: "1. IDENTIFICATION\nIf we detect a breach, IT will contain it.\n\n2. NOTIFICATION\nWe will notify affected users as soon as possible.",
      flawHint: "HINT: It completely misses the mandatory 72-hour window to notify the supervisory authority.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve without mentioning the 72-hour regulatory deadline.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -15 },
          feedback: "Failing to document the 72-hour authority deadline is a huge regulatory risk.",
          annexRef: "33:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise to Include 72h Deadline",
          description: "Add a strict workflow for notifying the supervisory authority within 72 hours.",
          impacts: { performance: -3000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Ensures legal obligations are documented.",
          annexRef: "33:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Require 24h Notification",
          description: "Internal policy to report to authorities within 24 hours of suspected breach.",
          impacts: { performance: -6000, riskResilience: 0, cultureAgility: -15, integrity: 10 },
          feedback: "Exceeds requirements but creates extreme stress for the response team.",
          annexRef: "33:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Running a Breach Simulation Test",
      dialogues: [
        { id: 1, name: "Maria (DPO)", role: "Compliance", text: "We need to run a tabletop exercise to see if we can actually meet the 72h SLA.", avatarColor: "bg-green-500" },
        { id: 2, name: "Sarah (Engineering)", role: "Engineering", text: "We don't have time right now, we are launching a new product.", avatarColor: "bg-red-500" },
        { id: 3, name: "Alice (Legal)", role: "Legal", text: "If we don't test the plan, it's virtually useless.", avatarColor: "bg-blue-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Skip the simulation",
          description: "Focus on the product launch.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: -15 },
          feedback: "An untested plan is a major risk during an audit."
        },
        {
          id: "c2",
          title: "Schedule a half-day tabletop",
          description: "Run a simulated breach scenario with key stakeholders.",
          impacts: { performance: -4000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Provides necessary assurance that the team knows what to do."
        },
        {
          id: "c3",
          title: "Surprise Red Team Engagement",
          description: "Hire an external firm to simulate a live breach without warning.",
          impacts: { performance: -15000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely realistic, but traumatized the staff and burned budget."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence proves readiness for Article 33?",
      options: [
        {
          id: "e1",
          title: "The incident response policy document.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "A document does not prove capability.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "After-action report from the recent tabletop exercise.",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct. Shows the plan was tested and lessons were learned.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "A list of employee contact numbers.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Irrelevant for proving 72-hour SLA capability.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 4,
    name: "Phase 4: Article 35",
    title: "DPIA",
    description: "GDPR Requirement: Data protection impact assessment (DPIA) required for high-risk processing.",
    clauseContext: "Article 35: Data protection impact assessment",
    documentDraft: {
      title: "New AI Product Specs",
      content: "1. FEATURE\nWe will use machine learning to scan user emails and offer personalized ads.\n\n2. DEPLOYMENT\nFeature will be automatically enabled for all free users.",
      flawHint: "HINT: It completely ignores the requirement to conduct a DPIA before launching a high-risk tech.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve the feature.",
          description: "Allow engineering to build it immediately.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: -25 },
          feedback: "Launching high-risk processing without a DPIA is a massive violation.",
          annexRef: "35:"
        },
        {
          id: "b",
          type: "revise",
          title: "Mandate a DPIA first",
          description: "Halt the feature until a comprehensive DPIA is completed and risks are mitigated.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -10, integrity: 20 },
          feedback: "The correct legal move, angering product but saving the company from ruin.",
          annexRef: "35:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Cancel the feature entirely",
          description: "Deem the feature too risky for privacy and scrap it.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: -25, integrity: 10 },
          feedback: "Safest route, but the product team is furious.",
          annexRef: "35:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Reviewing the DPIA results",
      dialogues: [
        { id: 1, name: "Maria (DPO)", role: "Compliance", text: "The DPIA shows high residual risk. We must consult the supervisory authority.", avatarColor: "bg-green-500" },
        { id: 2, name: "David (Marketing)", role: "Marketing", text: "If we ask the authority, it will delay launch by 3 months!", avatarColor: "bg-blue-500" },
        { id: 3, name: "CEO", role: "Management", text: "Can we mitigate the risk further instead of asking for permission?", avatarColor: "bg-red-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Launch anyway",
          description: "Accept the high residual risk.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: -25 },
          feedback: "Willful violation of Article 36 (Prior consultation)."
        },
        {
          id: "c2",
          title: "Consult the Authority",
          description: "Delay launch and begin formal consultation.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "Follows the letter of the law, but expensive in time."
        },
        {
          id: "c3",
          title: "Implement Opt-In Consent",
          description: "Change the feature from automatic to explicit user opt-in, lowering the risk.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
          feedback: "A brilliant privacy-by-design solution that mitigates the risk under Article 35."
        }
      ]
    },
    evidenceCollection: {
      question: "Which artifact best proves you completed the DPIA properly?",
      options: [
        {
          id: "e1",
          title: "Meeting minutes where the feature was discussed.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Minutes don't replace formal assessments.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "The signed DPIA report outlining risks and adopted mitigations.",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Exactly what the auditor wants to see.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "An external penetration test report.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Pen tests assess security, not holistic privacy impact.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 5,
    name: "Phase 5: Article 37",
    title: "Data Protection Officer",
    description: "GDPR Requirement: Designation of the data protection officer (DPO).",
    clauseContext: "Article 37, 38 & 39",
    documentDraft: {
      title: "DPO Job Description",
      content: "Role: DPO\nThe DPO will report to the VP of Marketing and will also be responsible for maintaining our email marketing database.",
      flawHint: "HINT: This creates a direct conflict of interest. The DPO must be independent.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve as is",
          description: "Approve the draft.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -20 },
          feedback: "Major violation: The DPO cannot oversee processing they also execute.",
          annexRef: "38:"
        },
        {
          id: "b",
          type: "revise",
          title: "Ensure Independence",
          description: "Revise so the DPO reports to the highest management level and has no operational marketing duties.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
          feedback: "Perfectly aligns with Article 38 (Position of the DPO).",
          annexRef: "38:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Hire External Law Firm as DPO",
          description: "Outsource the role entirely for maximum independence.",
          impacts: { performance: -25000, riskResilience: 0, cultureAgility: 0, integrity: 15 },
          feedback: "Very compliant but incredibly expensive.",
          annexRef: "37:"
        }
      ]
    },
    committeeMeeting: {
      topic: "DPO Resource Allocation",
      dialogues: [
        { id: 1, name: "Maria (DPO)", role: "Compliance", text: "I need budget for privacy management software to fulfill user requests.", avatarColor: "bg-green-500" },
        { id: 2, name: "CFO", role: "Finance", text: "We already spent too much on cybersecurity.", avatarColor: "bg-red-500" },
        { id: 3, name: "CEO", role: "Management", text: "Can we use an Excel sheet instead?", avatarColor: "bg-blue-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Use Excel",
          description: "Deny the budget.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: -10, integrity: -10 },
          feedback: "Fails to provide necessary resources (Article 38)."
        },
        {
          id: "c2",
          title: "Approve Software",
          description: "Give the DPO the necessary tools.",
          impacts: { performance: -15000, riskResilience: 0, cultureAgility: 10, integrity: 15 },
          feedback: "Properly supports the DPO."
        },
        {
          id: "c3",
          title: "Build In-House Tool",
          description: "Ask engineering to build a custom tool.",
          impacts: { performance: -8000, riskResilience: 0, cultureAgility: -15, integrity: 5 },
          feedback: "Distracts engineering and may not meet compliance needs."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence proves the DPO's independent position?",
      options: [
        {
          id: "e1",
          title: "The company organizational chart.",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct. An org chart proves they report to the highest level.",
          isCorrect: true
        },
        {
          id: "e2",
          title: "The DPO's resume.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Proves expertise, not formal independent positioning.",
          isCorrect: false
        },
        {
          id: "e3",
          title: "A signed non-disclosure agreement.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Standard for everyone, doesn't prove independence.",
          isCorrect: false
        }
      ]
    }
  }
];

export const RANDOM_EVENTS: RiskEvent[] = [
  {
    id: "gdpr_re_dsar",
    title: "Data Subject Access Request Surge",
    description: "An activist group has hit you with 500 simultaneous Data Subject Access Requests (DSARs). You have 30 days to respond.",
    options: [
      {
        id: "gdpr_dsar_a",
        title: "Ignore them due to disproportionate effort.",
        feedback: "The Supervisory Authority slaps you with a massive fine.",
        impacts: { performance: -30000, riskResilience: 0, cultureAgility: -5, integrity: -25 }
      },
      {
        id: "gdpr_dsar_b",
        title: "Hire temps to manually process the requests.",
        feedback: "Expensive and error-prone, but legally compliant.",
        impacts: { performance: -20000, riskResilience: 0, cultureAgility: -10, integrity: 10 }
      },
      {
        id: "gdpr_dsar_c",
        title: "Ask for an extension due to complexity.",
        feedback: "Valid legal maneuver. Gives you time but you must eventually comply.",
        impacts: { performance: -2000, riskResilience: 0, cultureAgility: 5, integrity: 5 }
      }
    ]
  }
];

export const AUDIT_QUESTIONS = [
  {
    id: "gdpr_aq1",
    annexRef: "Article 30",
    question: "Do you maintain a Record of Processing Activities (RoPA)?",
    auditorDialogue: "Under Article 30, controllers must maintain a record of processing activities under its responsibility. Show me your RoPA.",
    options: [
      {
        id: "a",
        title: "Yes, here is a detailed, up-to-date registry mapping all data flows.",
        feedback: "Excellent. Meets all requirements of Article 30.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: 15 }
      },
      {
        id: "b",
        title: "We have an older spreadsheet somewhere.",
        feedback: "Incomplete and outdated. Major non-conformity.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: -5, integrity: -15 }
      },
      {
        id: "c",
        title: "Our Privacy Policy covers this.",
        feedback: "A privacy policy is public-facing. The RoPA is internal. Total failure.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: -5, integrity: -20 }
      }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "gdpr_champ",
    title: "Privacy Champion",
    description: "You implemented GDPR flawlessly.",
    icon: "ShieldQuestion"
  }
];
