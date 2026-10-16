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
    title: "Prohibited AI Practices",
    description: "EU AI Act Requirement: Ensuring AI systems do not utilize prohibited practices.",
    clauseContext: "Article 5: Prohibited AI Practices",
    documentDraft: {
      title: "Article 5: Prohibited AI Practices Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 5: Prohibited AI Practices.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "5:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "5:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "5:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 5: Prohibited AI Practices alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 5: Prohibited AI Practices?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 2,
    name: "Phase 2: Article 9",
    title: "Risk Management System",
    description: "EU AI Act Requirement: Continuous iterative process run throughout the entire lifecycle of a high-risk AI system.",
    clauseContext: "Article 9: Risk Management System",
    documentDraft: {
      title: "Article 9: Risk Management System Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 9: Risk Management System.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "9:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "9:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "9:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 9: Risk Management System alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 9: Risk Management System?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 3,
    name: "Phase 3: Article 10",
    title: "Data and Data Governance",
    description: "EU AI Act Requirement: Training, validation and testing data sets shall be subject to appropriate data governance.",
    clauseContext: "Article 10: Data and Data Governance",
    documentDraft: {
      title: "Article 10: Data and Data Governance Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 10: Data and Data Governance.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "10:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "10:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "10:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 10: Data and Data Governance alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 10: Data and Data Governance?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 4,
    name: "Phase 4: Article 11",
    title: "Technical Documentation",
    description: "EU AI Act Requirement: Technical documentation must be drawn up before the system is placed on the market.",
    clauseContext: "Article 11: Technical Documentation",
    documentDraft: {
      title: "Article 11: Technical Documentation Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 11: Technical Documentation.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "11:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "11:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "11:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 11: Technical Documentation alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 11: Technical Documentation?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 5,
    name: "Phase 5: Article 12",
    title: "Record-keeping",
    description: "EU AI Act Requirement: High-risk AI systems shall technically allow for the automatic recording of events (logs).",
    clauseContext: "Article 12: Record-keeping",
    documentDraft: {
      title: "Article 12: Record-keeping Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 12: Record-keeping.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "12:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "12:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "12:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 12: Record-keeping alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 12: Record-keeping?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 6,
    name: "Phase 6: Article 13",
    title: "Transparency",
    description: "EU AI Act Requirement: Transparent operation to enable deployers to interpret the system’s output.",
    clauseContext: "Article 13: Transparency",
    documentDraft: {
      title: "Article 13: Transparency Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 13: Transparency.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "13:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "13:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "13:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 13: Transparency alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 13: Transparency?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 7,
    name: "Phase 7: Article 14",
    title: "Human Oversight",
    description: "EU AI Act Requirement: Measures to effectively oversee the high-risk AI system to minimize risks.",
    clauseContext: "Article 14: Human Oversight",
    documentDraft: {
      title: "Article 14: Human Oversight Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 14: Human Oversight.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "14:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "14:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "14:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 14: Human Oversight alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 14: Human Oversight?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 8,
    name: "Phase 8: Article 15",
    title: "Accuracy, Robustness, Cybersecurity",
    description: "EU AI Act Requirement: Resilient and robust high-risk AI systems against errors, faults, and cyberattacks.",
    clauseContext: "Article 15: Accuracy, Robustness, Cybersecurity",
    documentDraft: {
      title: "Article 15: Accuracy, Robustness, Cybersecurity Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 15: Accuracy, Robustness, Cybersecurity.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "15:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "15:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "15:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 15: Accuracy, Robustness, Cybersecurity alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 15: Accuracy, Robustness, Cybersecurity?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 9,
    name: "Phase 9: Article 17",
    title: "Quality Management System",
    description: "EU AI Act Requirement: Providers shall establish a quality management system ensuring compliance.",
    clauseContext: "Article 17: Quality Management System",
    documentDraft: {
      title: "Article 17: Quality Management System Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 17: Quality Management System.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "17:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "17:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "17:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 17: Quality Management System alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 17: Quality Management System?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 10,
    name: "Phase 10: Article 26",
    title: "Obligations of Deployers",
    description: "EU AI Act Requirement: Taking appropriate technical and organisational measures to ensure use in accordance with instructions.",
    clauseContext: "Article 26: Obligations of Deployers",
    documentDraft: {
      title: "Article 26: Obligations of Deployers Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 26: Obligations of Deployers.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "26:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "26:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "26:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 26: Obligations of Deployers alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 26: Obligations of Deployers?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 11,
    name: "Phase 11: Article 50",
    title: "Transparency of certain models",
    description: "EU AI Act Requirement: Obligations for AI systems interacting with natural persons (e.g. Chatbots, deepfakes).",
    clauseContext: "Article 50: Transparency of certain models",
    documentDraft: {
      title: "Article 50: Transparency of certain models Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 50: Transparency of certain models.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "50:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "50:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "50:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 50: Transparency of certain models alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 50: Transparency of certain models?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 12,
    name: "Phase 12: Article 71",
    title: "Penalties",
    description: "EU AI Act Requirement: Preparing against potential non-compliance and massive fines.",
    clauseContext: "Article 71: Penalties",
    documentDraft: {
      title: "Article 71: Penalties Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 71: Penalties.\n\n2. IMPLEMENTATION\n- Processes are aligned with EU AI Act standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "71:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "71:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "71:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 71: Penalties alignment strategy",
      dialogues: [
        { id: 1, name: "Alice (CISO)", role: "Security", text: "We need a pragmatic approach. Implementing full monitoring will be costly.", avatarColor: "bg-red-500" },
        { id: 2, name: "Bob (Lead Dev)", role: "Engineering", text: "If we add too many checks, development velocity will drop.", avatarColor: "bg-blue-500" },
        { id: 3, name: "Charlie (Legal)", role: "Compliance", text: "Non-compliance here can lead to massive fines. We must be thorough.", avatarColor: "bg-green-500" }
      ],
      options: [
        {
          id: "c1",
          title: "Minimum Viable Compliance",
          description: "Do just enough to pass the assessment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
          feedback: "Minimum effort leaves us vulnerable to deeper audits."
        },
        {
          id: "c2",
          title: "Balanced Approach",
          description: "Implement the required controls efficiently using automation.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Automation bridges the gap between compliance and productivity."
        },
        {
          id: "c3",
          title: "Maximum Security",
          description: "Implement all controls with manual reviews at every stage.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 20 },
          feedback: "Extremely secure, but the team is deeply unhappy with the overhead."
        }
      ]
    },
    evidenceCollection: {
      question: "Which evidence best demonstrates compliance with Article 71: Penalties?",
      options: [
        {
          id: "e1",
          title: "Management intent email",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Intent is not evidence. A documented process is required.",
          isCorrect: false
        },
        {
          id: "e2",
          title: "Documented procedure and implementation logs",
          impacts: { performance: -500, riskResilience: 0, cultureAgility: 0, integrity: 10 },
          feedback: "Correct! Documentation backed by logs proves actual implementation.",
          isCorrect: true
        },
        {
          id: "e3",
          title: "Verbal confirmation from the team",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Verbal confirmation is never accepted by auditors.",
          isCorrect: false
        }
      ]
    }
  }];

export const RANDOM_EVENTS: RiskEvent[] = [
  {
    id: "r1",
    title: "EU AI Act Audit Imminent",
    description: "An unannounced regulatory audit has been scheduled for next week. The team is panicking.",
    options: [
      { id: "ro1", title: "Hire External Consultants", description: "Bring in experts immediately.", impacts: { performance: -20000, riskResilience: 0, cultureAgility: 10, integrity: 15 }, feedback: "Consultants helped organize the evidence quickly." },
      { id: "ro2", title: "Internal Task Force", description: "Cancel all leave and work through the weekend.", impacts: { performance: 0, riskResilience: 0, cultureAgility: -30, integrity: 10 }, feedback: "Team is exhausted, but compliance improved." },
      { id: "ro3", title: "Hope for the best", description: "Do nothing.", impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -20 }, feedback: "Ignoring the audit resulted in major penalties." }
    ]
  },
  {
    id: "r2",
    title: "Critical System Breach",
    description: "A minor breach occurred in a legacy system.",
    options: [
      { id: "ro1", title: "Transparent Reporting", description: "Report it within the EU AI Act required timeframe.", impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 }, feedback: "Reporting on time avoided fines." },
      { id: "ro2", title: "Hide the incident", description: "Try to fix it quietly.", impacts: { performance: 0, riskResilience: 0, cultureAgility: -10, integrity: -30 }, feedback: "The cover-up was discovered, resulting in severe penalties." },
      { id: "ro3", title: "Overhaul the system", description: "Replace the legacy system immediately.", impacts: { performance: -30000, riskResilience: 0, cultureAgility: 5, integrity: 20 }, feedback: "Expensive, but successfully removed the root cause." }
    ]
  }
];

export const AUDIT_QUESTIONS = [
  {
    id: "aq1",
    annexRef: "Overall",
    auditorDialogue: "Let me check your overall policies.",
    question: "Show me your overall policy document.",
    options: [
      { id: "aq1_1", title: "Here is the master policy", feedback: "Excellent. The policy is comprehensive.", isCorrect: true, annexRef: "Overall", impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: 10 } },
      { id: "aq1_2", title: "We handle things informally", feedback: "Lack of a documented policy is a major non-conformity.", isCorrect: false, annexRef: "Overall", impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -20 } }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "a1", title: "EU AI Act Master", description: "Completed all phases successfully." },
  { id: "a2", title: "Zero Non-Conformities", description: "Passed the final audit flawlessly." },
  { id: "a3", title: "Happy Team", description: "Finished the simulation with motivation > 90%." },
  { id: "a4", title: "Budget Saver", description: "Finished with more than 50% of the initial budget." }
];
