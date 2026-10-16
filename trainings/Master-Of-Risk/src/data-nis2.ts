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
    name: "Phase 1: Article 20",
    title: "Governance",
    description: "NIS2 Directive Requirement: Management body responsibilities and approval of the cybersecurity risk-management measures.",
    clauseContext: "Article 20: Governance",
    documentDraft: {
      title: "Article 20: Governance Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 20: Governance.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "20:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "20:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "20:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 20: Governance alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 20: Governance?",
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
    name: "Phase 2: Article 21(2)(a)",
    title: "Security Policies",
    description: "NIS2 Directive Requirement: Policies on risk analysis and information system security.",
    clauseContext: "Article 21(2)(a): Security Policies",
    documentDraft: {
      title: "Article 21(2)(a): Security Policies Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(a): Security Policies.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(a):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(a):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(a):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(a): Security Policies alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(a): Security Policies?",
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
    name: "Phase 3: Article 21(2)(b)",
    title: "Incident Handling",
    description: "NIS2 Directive Requirement: Prevention, detection, and response to incidents.",
    clauseContext: "Article 21(2)(b): Incident Handling",
    documentDraft: {
      title: "Article 21(2)(b): Incident Handling Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(b): Incident Handling.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(b):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(b):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(b):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(b): Incident Handling alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(b): Incident Handling?",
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
    name: "Phase 4: Article 21(2)(c)",
    title: "Business Continuity",
    description: "NIS2 Directive Requirement: Business continuity, such as backup management and disaster recovery, and crisis management.",
    clauseContext: "Article 21(2)(c): Business Continuity",
    documentDraft: {
      title: "Article 21(2)(c): Business Continuity Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(c): Business Continuity.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(c):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(c):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(c):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(c): Business Continuity alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(c): Business Continuity?",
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
    name: "Phase 5: Article 21(2)(d)",
    title: "Supply Chain Security",
    description: "NIS2 Directive Requirement: Security aspects concerning the relationships between entities and their suppliers.",
    clauseContext: "Article 21(2)(d): Supply Chain Security",
    documentDraft: {
      title: "Article 21(2)(d): Supply Chain Security Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(d): Supply Chain Security.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(d):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(d):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(d):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(d): Supply Chain Security alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(d): Supply Chain Security?",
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
    name: "Phase 6: Article 21(2)(e)",
    title: "Securing Systems Acquisition",
    description: "NIS2 Directive Requirement: Security in network and information systems acquisition, development and maintenance.",
    clauseContext: "Article 21(2)(e): Securing Systems Acquisition",
    documentDraft: {
      title: "Article 21(2)(e): Securing Systems Acquisition Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(e): Securing Systems Acquisition.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(e):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(e):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(e):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(e): Securing Systems Acquisition alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(e): Securing Systems Acquisition?",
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
    name: "Phase 7: Article 21(2)(f)",
    title: "Effectiveness Assessment",
    description: "NIS2 Directive Requirement: Policies and procedures to evaluate the effectiveness of risk-management.",
    clauseContext: "Article 21(2)(f): Effectiveness Assessment",
    documentDraft: {
      title: "Article 21(2)(f): Effectiveness Assessment Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(f): Effectiveness Assessment.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(f):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(f):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(f):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(f): Effectiveness Assessment alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(f): Effectiveness Assessment?",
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
    name: "Phase 8: Article 21(2)(g)",
    title: "Cyber Hygiene",
    description: "NIS2 Directive Requirement: Basic computer hygiene practices and cybersecurity training.",
    clauseContext: "Article 21(2)(g): Cyber Hygiene",
    documentDraft: {
      title: "Article 21(2)(g): Cyber Hygiene Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(g): Cyber Hygiene.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(g):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(g):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(g):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(g): Cyber Hygiene alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(g): Cyber Hygiene?",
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
    name: "Phase 9: Article 21(2)(h)",
    title: "Cryptography",
    description: "NIS2 Directive Requirement: Policies and procedures regarding the use of cryptography and encryption.",
    clauseContext: "Article 21(2)(h): Cryptography",
    documentDraft: {
      title: "Article 21(2)(h): Cryptography Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(h): Cryptography.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(h):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(h):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(h):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(h): Cryptography alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(h): Cryptography?",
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
    name: "Phase 10: Article 21(2)(i)",
    title: "Access Control",
    description: "NIS2 Directive Requirement: Human resources security, access control policies and asset management.",
    clauseContext: "Article 21(2)(i): Access Control",
    documentDraft: {
      title: "Article 21(2)(i): Access Control Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(i): Access Control.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(i):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(i):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(i):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(i): Access Control alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(i): Access Control?",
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
    name: "Phase 11: Article 21(2)(j)",
    title: "Multi-Factor Authentication",
    description: "NIS2 Directive Requirement: The use of multi-factor authentication or continuous authentication solutions.",
    clauseContext: "Article 21(2)(j): Multi-Factor Authentication",
    documentDraft: {
      title: "Article 21(2)(j): Multi-Factor Authentication Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 21(2)(j): Multi-Factor Authentication.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "21(2)(j):"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "21(2)(j):"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "21(2)(j):"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 21(2)(j): Multi-Factor Authentication alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 21(2)(j): Multi-Factor Authentication?",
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
    name: "Phase 12: Article 23",
    title: "Reporting Obligations",
    description: "NIS2 Directive Requirement: Early warning within 24 hours, incident notification within 72 hours.",
    clauseContext: "Article 23: Reporting Obligations",
    documentDraft: {
      title: "Article 23: Reporting Obligations Procedure",
      content: "1. PURPOSE AND SCOPE\nThis procedure outlines the approach for meeting the requirements of Article 23: Reporting Obligations.\n\n2. IMPLEMENTATION\n- Processes are aligned with NIS2 Directive standards.\n- Personnel must be trained and aware of their responsibilities.\n- Strict enforcement is critical.",
      flawHint: "HINT: The generic procedure lacks specific metrics and tailored responsibilities.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve Template",
          description: "Approve the standard template without changes.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Generic policies lead to poor implementation and minor non-conformities.",
          annexRef: "23:"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise with Metrics",
          description: "Revise the policy to include specific metrics and custom roles.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
          feedback: "Adding specific metrics ensures actionable procedures.",
          annexRef: "23:"
        },
        {
          id: "c",
          type: "stricter",
          title: "Apply Stricter Rules",
          description: "Implement extremely strict constraints.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -15, integrity: 15 },
          feedback: "High compliance achieved, but at the cost of team motivation.",
          annexRef: "23:"
        }
      ]
    },
    committeeMeeting: {
      topic: "Article 23: Reporting Obligations alignment strategy",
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
      question: "Which evidence best demonstrates compliance with Article 23: Reporting Obligations?",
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
    title: "NIS2 Directive Audit Imminent",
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
      { id: "ro1", title: "Transparent Reporting", description: "Report it within the NIS2 Directive required timeframe.", impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 }, feedback: "Reporting on time avoided fines." },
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
  { id: "a1", title: "NIS2 Directive Master", description: "Completed all phases successfully." },
  { id: "a2", title: "Zero Non-Conformities", description: "Passed the final audit flawlessly." },
  { id: "a3", title: "Happy Team", description: "Finished the simulation with motivation > 90%." },
  { id: "a4", title: "Budget Saver", description: "Finished with more than 50% of the initial budget." }
];
