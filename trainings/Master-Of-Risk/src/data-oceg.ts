import { Phase, RiskEvent, AuditQuestion } from "./types";

export const INITIAL_PERFORMANCE = 50;
export const INITIAL_CULTURE_AGILITY = 50;
export const INITIAL_INTEGRITY = 50; // Represents Initial Principled Performance

export const PHASES: Phase[] = [
  {
    id: 1,
    name: "Phase 1: Learn",
    title: "Understanding the Organizational Context",
    description: "OCEG GRCP 'Learn' component: Understand external and internal context, identify stakeholders, and define the organization's culture and values.",
    clauseContext: "Component 1: Learn - Context & Culture",
    documentDraft: {
      title: "Organizational Context & Stakeholder Analysis",
      content: "1. PURPOSE\nTo identify the internal and external factors that influence [COMPANY_NAME]'s ability to achieve Principled Performance.\n\n2. EXTERNAL CONTEXT\n- Regulatory environment is becoming stricter.\n- Market demands emphasize ethical supply chains.\n\n3. INTERNAL CONTEXT\n- High growth rate, but siloed departments.\n- Need for a unified GRCP culture.",
      flawHint: "Vulnerability: This document lists factors but lacking a structured mechanism to monitor changes in the context over time.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve as is",
          description: "Proceed with the current static analysis.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "The analysis is static and quickly becomes outdated. OCEG requires continuous learning.",
          annexRef: "L1"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise to include Continuous Monitoring",
          description: "Add a framework for continuous context monitoring and regular stakeholder feedback loops.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "Excellent! Continuous learning and intelligence gathering are crucial for Principled Performance.",
          annexRef: "L1"
        },
        {
          id: "c",
          type: "stricter",
          title: "Implement External Intelligence Agency",
          description: "Hire an expensive third-party firm to monitor all context changes.",
          impacts: { performance: -25000, riskResilience: 0, cultureAgility: -10, integrity: 5 },
          feedback: "Overkill. While it improves learning, it damages the budget and demotivates the internal team who feels bypassed.",
          annexRef: "L1"
        }
      ]
    },
    committeeMeeting: {
      topic: "How should we align our culture with our Principled Performance goals?",
      dialogues: [
        { id: 1, name: "CEO", role: "Executive", text: "We need everyone to understand that integrity is just as important as hitting our quarterly targets.", avatarColor: "emerald" },
        { id: 2, name: "Sales Director", role: "Operations", text: "If I spend all my time understanding the context, I won't have time to sell.", avatarColor: "rose" },
        { id: 3, name: "HR Lead", role: "Support", text: "We should integrate these principles into our onboarding and performance reviews.", avatarColor: "blue" }
      ],
      options: [
        {
          id: "a",
          title: "Mandate generic compliance training",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -10, integrity: 0 },
          feedback: "Tick-the-box training does not build culture. It decreases motivation and fails to drive Principled Performance.",
          annexRef: "L2"
        },
        {
          id: "b",
          title: "Integrate GRCP into Performance Reviews",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: 5, integrity: 15 },
          feedback: "Aligning incentives with Principled Performance is a core OCEG recommendation. Great choice!",
          annexRef: "L2"
        },
        {
          id: "c",
          title: "Ignore culture, focus on written policies",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: -5, integrity: -15 },
          feedback: "A written policy without a supportive culture is useless. You must actively shape the culture.",
          annexRef: "L2"
        }
      ]
    },
    evidenceCollection: {
      question: "Which of the following best demonstrates that the organization is actively 'Learning' its context?",
      options: [
        {
          id: "a",
          title: "A single, static risk assessment document from 3 years ago.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Static documents do not demonstrate continuous learning.",
          isCorrect: false
        },
        {
          id: "b",
          title: "A policy that states context is important.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "A policy statement without action is not evidence of learning.",
          isCorrect: false
        },
        {
          id: "c",
          title: "Minutes from quarterly strategy meetings reviewing changes in the regulatory and business environment.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 5, integrity: 15 },
          feedback: "Perfect. This shows continuous monitoring and integration of context into decision-making.",
          isCorrect: true
        }
      ]
    }
  },
  {
    id: 2,
    name: "Phase 2: Align",
    title: "Direction & Objective Setting",
    description: "OCEG GRCP 'Align' component: Align objectives with mission, vision, and values, and establish effective decision-making criteria.",
    clauseContext: "Component 2: Align - Direction & Objectives",
    documentDraft: {
      title: "Strategic Objectives & Risk Appetite",
      content: "1. STRATEGIC OBJECTIVES\n- Increase market share by 20%.\n- Launch 3 new products.\n\n2. RISK APPETITE\n- We are willing to take risks to achieve our growth targets. Compliance is secondary to growth.",
      flawHint: "Vulnerability: The risk appetite statement contradicts the principles of 'Principled Performance' and lacks defined boundaries.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve to support aggressive growth",
          description: "Let sales and marketing push boundaries.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: -20 },
          feedback: "This severely compromises Principled Performance. Objectives must be aligned with values and risk appetite.",
          annexRef: "A1"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise to integrate Risk Appetite with Objectives",
          description: "Define risk appetite thresholds and integrate compliance requirements directly into strategic objectives.",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
          feedback: "Excellent. By defining acceptable boundaries for risk, you ensure objectives are pursued reliably.",
          annexRef: "A1"
        },
        {
          id: "c",
          type: "stricter",
          title: "Zero Risk Tolerance",
          description: "Mandate zero risk-taking in all new ventures.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -20, integrity: 0 },
          feedback: "Zero risk means zero reward. The business will stagnate. OCEG is about optimizing risk, not eliminating it.",
          annexRef: "A1"
        }
      ]
    },
    committeeMeeting: {
      topic: "How do we ensure decision-making aligns with our defined risk appetite?",
      dialogues: [
        { id: 1, name: "CRO", role: "Risk", text: "We need a formal delegated authority matrix so people know what decisions they can make.", avatarColor: "blue" },
        { id: 2, name: "Head of Marketing", role: "Operations", text: "Matrixes just slow us down. We need agility.", avatarColor: "rose" },
        { id: 3, name: "Internal Audit", role: "Assurance", text: "Without clear authority limits, we can't assure that risks are managed.", avatarColor: "emerald" }
      ],
      options: [
        {
          id: "a",
          title: "Let departments decide their own authority levels",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: -15 },
          feedback: "Lack of central alignment leads to inconsistent risk-taking and silos.",
          annexRef: "A2"
        },
        {
          id: "b",
          title: "Implement an enterprise-wide Delegated Authority Matrix",
          impacts: { performance: -6000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
          feedback: "A clear matrix aligns decision-making with risk appetite across the organization.",
          annexRef: "A2"
        },
        {
          id: "c",
          title: "Require CEO approval for ALL decisions",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -25, integrity: 5 },
          feedback: "This creates a massive bottleneck. The goal is to distribute decision-making within governed boundaries.",
          annexRef: "A2"
        }
      ]
    },
    evidenceCollection: {
      question: "What is the best evidence that strategic objectives are aligned with risk management?",
      options: [
        {
          id: "a",
          title: "A separate risk register that is updated annually.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Separating risk from strategy shows a lack of alignment.",
          isCorrect: false
        },
        {
          id: "b",
          title: "Business unit plans that include both performance targets and key risk indicators (KRIs).",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: 5, integrity: 15 },
          feedback: "Perfect. This demonstrates integrated thinking and alignment of performance with risk.",
          isCorrect: true
        },
        {
          id: "c",
          title: "A compliance manual outlining all regulations.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Compliance manuals don't show strategic alignment.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 3,
    name: "Phase 3: Perform",
    title: "Proactive, Detective & Responsive Controls",
    description: "OCEG GRCP 'Perform' component: Design and implement controls, policies, and communication plans to achieve objectives reliably.",
    clauseContext: "Component 3: Perform - Controls",
    documentDraft: {
      title: "Third-Party Risk Management Procedure",
      content: "1. VENDOR ONBOARDING\n- All vendors must sign a contract.\n- IT vendors must provide an ISO 27001 certificate.\n\n2. MONITORING\n- We will review vendor performance if an issue arises.",
      flawHint: "Vulnerability: Highly reactive. Lacks proactive due diligence and continuous detective controls for vendor risk.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Keep it simple and reactive.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: -15 },
          feedback: "Inadequate controls. Relying only on reactive measures exposes the organization to severe third-party risks.",
          annexRef: "P1"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise to include Due Diligence & Ongoing Monitoring",
          description: "Add mandatory proactive due diligence based on vendor risk tiering, and detective controls (e.g., automated KRI tracking).",
          impacts: { performance: -8000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
          feedback: "Excellent. A mix of proactive, detective, and responsive controls is essential for Principled Performance.",
          annexRef: "P1"
        },
        {
          id: "c",
          type: "stricter",
          title: "Audit all vendors monthly",
          description: "Perform on-site audits for every supplier every month.",
          impacts: { performance: -30000, riskResilience: 0, cultureAgility: -20, integrity: 5 },
          feedback: "Unsustainable and inefficient. Controls must be proportionate to the risk.",
          annexRef: "P1"
        }
      ]
    },
    committeeMeeting: {
      topic: "Employees complain that our policies are too complex and hinder performance. How do we respond?",
      dialogues: [
        { id: 1, name: "Legal Counsel", role: "Compliance", text: "The policies must cover every legal nuance to protect us. Complexity is unavoidable.", avatarColor: "blue" },
        { id: 2, name: "Operations Manager", role: "Operations", text: "If people can't understand them, they will bypass them. We need plain language.", avatarColor: "emerald" },
        { id: 3, name: "CIO", role: "IT", text: "Let's just automate the controls so users don't even have to think about the policies.", avatarColor: "rose" }
      ],
      options: [
        {
          id: "a",
          title: "Enforce strict penalties for non-compliance",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: -20, integrity: -5 },
          feedback: "Punishing employees for confusing policies destroys motivation and the culture of integrity.",
          annexRef: "P2"
        },
        {
          id: "b",
          title: "Rewrite policies in plain language AND automate controls",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: 15, integrity: 15 },
          feedback: "Great approach. The 'Perform' component requires effective communication and designing controls into the business process.",
          annexRef: "P2"
        },
        {
          id: "c",
          title: "Remove the policies",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: -25 },
          feedback: "Unacceptable. You must have boundaries; you just need to communicate them better.",
          annexRef: "P2"
        }
      ]
    },
    evidenceCollection: {
      question: "Which record serves as the best evidence that a detective control is operating effectively?",
      options: [
        {
          id: "a",
          title: "A signed policy acknowledgment form.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "This demonstrates awareness, not that a detective control is working.",
          isCorrect: false
        },
        {
          id: "b",
          title: "Automated alert logs showing unapproved transactions flagged for review, and the subsequent resolution.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: 0, integrity: 15 },
          feedback: "Correct. It shows the control detected an anomaly and triggered a response.",
          isCorrect: true
        },
        {
          id: "c",
          title: "The design documentation for the IT system.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Design is not proof of operation.",
          isCorrect: false
        }
      ]
    }
  },
  {
    id: 4,
    name: "Phase 4: Review",
    title: "Assurance & Continuous Improvement",
    description: "OCEG GRCP 'Review' component: Monitor activities, provide assurance, and improve the capability.",
    clauseContext: "Component 4: Review - Assurance & Improvement",
    documentDraft: {
      title: "Internal Audit & Assurance Plan",
      content: "1. SCOPE\n- Audit will verify if employees signed the Code of Conduct.\n- Audit will check if the IT systems are patched.\n\n2. FREQUENCY\n- Audits will be conducted once every 2 years.",
      flawHint: "Vulnerability: The scope is too tactical. Assurance should evaluate whether objectives are being achieved reliably, not just tick-box compliance.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Keep the audit lightweight.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: -15 },
          feedback: "This provides false assurance. You are only reviewing tactics, not overall capability effectiveness.",
          annexRef: "R1"
        },
        {
          id: "b",
          type: "revise",
          title: "Revise to focus on Principled Performance",
          description: "Change the scope to provide assurance on whether GRCP capabilities are actually helping the organization achieve its objectives reliably and ethically.",
          impacts: { performance: -6000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
          feedback: "Excellent. Assurance must evaluate the design and operating effectiveness of the entire GRCP capability.",
          annexRef: "R1"
        },
        {
          id: "c",
          type: "stricter",
          title: "Audit everything continuously",
          description: "Hire a massive audit team to review 100% of transactions.",
          impacts: { performance: -40000, riskResilience: 0, cultureAgility: -25, integrity: 5 },
          feedback: "This is a terrible use of resources and creates a hostile culture. Assurance should be risk-based.",
          annexRef: "R1"
        }
      ]
    },
    committeeMeeting: {
      topic: "We identified several systemic issues in our GRCP capability. How should we address them?",
      dialogues: [
        { id: 1, name: "CEO", role: "Executive", text: "We need a quick fix. We have a board meeting next week.", avatarColor: "rose" },
        { id: 2, name: "Process Owner", role: "Operations", text: "Let's do a root cause analysis to fix the underlying issues so this doesn't happen again.", avatarColor: "emerald" },
        { id: 3, name: "Compliance Officer", role: "Compliance", text: "Let's just update the policy document. That's usually enough for the regulators.", avatarColor: "blue" }
      ],
      options: [
        {
          id: "a",
          title: "Update the policy to look good for the board",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: -10, integrity: -20 },
          feedback: "Superficial fixes fail the 'Review' component's requirement for genuine improvement.",
          annexRef: "R2"
        },
        {
          id: "b",
          title: "Conduct Root Cause Analysis and implement structural changes",
          impacts: { performance: -8000, riskResilience: 0, cultureAgility: 5, integrity: 20 },
          feedback: "Excellent. True improvement requires understanding why the capability failed and making structural corrections.",
          annexRef: "R2"
        },
        {
          id: "c",
          title: "Fire the employees involved in the weak processes",
          impacts: { performance: -5000, riskResilience: 0, cultureAgility: -30, integrity: -10 },
          feedback: "Blaming individuals for systemic issues destroys trust and fails to improve the system.",
          annexRef: "R2"
        }
      ]
    },
    evidenceCollection: {
      question: "Which document best proves that continuous improvement is integrated into the GRCP capability?",
      options: [
        {
          id: "a",
          title: "A 'Lessons Learned' log from a major incident, showing corrective actions tracking to completion.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: 5, integrity: 15 },
          feedback: "Correct. This demonstrates evaluating a failure and improving the system.",
          isCorrect: true
        },
        {
          id: "b",
          title: "An audit report showing zero findings.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -5 },
          feedback: "Zero findings often indicates a poor audit scope, not a perfect system.",
          isCorrect: false
        },
        {
          id: "c",
          title: "A policy that states 'we strive for continuous improvement'.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -10 },
          feedback: "Statements without proof of action are meaningless in an audit.",
          isCorrect: false
        }
      ]
    }
  }
];

export const RANDOM_EVENTS: RiskEvent[] = [
  {
    id: "oceg_re_1",
    title: "Regulatory Shift",
    description: "A new regulation disrupts our core business model. Our static 'Learn' processes failed to anticipate this.",
    options: [
      {
        id: "r1_a",
        title: "Deploy Tiger Team to assess and integrate the new rules immediately.",
        impacts: { performance: -15000, riskResilience: 0, cultureAgility: -10, integrity: 15 },
        feedback: "Costly but ensures alignment and avoids catastrophic non-compliance.",
      },
      {
        id: "r1_b",
        title: "Wait and see how competitors react.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -25 },
        feedback: "Inaction against a major regulatory shift violates Principled Performance.",
      }
    ]
  },
  {
    id: "oceg_re_2",
    title: "Third-Party Breach",
    description: "A critical vendor suffered a data breach, affecting our data. Our reactive 'Perform' controls were too weak.",
    options: [
      {
        id: "r2_a",
        title: "Activate Incident Response Plan and conduct immediate vendor risk reassessment.",
        impacts: { performance: -20000, riskResilience: 0, cultureAgility: -5, integrity: 10 },
        feedback: "Proper responsive control execution.",
      },
      {
        id: "r2_b",
        title: "Blame the vendor publicly and terminate the contract.",
        impacts: { performance: -5000, riskResilience: 0, cultureAgility: -10, integrity: -15 },
        feedback: "Fails to address the underlying control weakness on our side.",
      }
    ]
  }
];

export const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: "aq_oceg_1",
    annexRef: "Learn",
    question: "Show me how you understand the internal and external context.",
    auditorDialogue: "Principled Performance requires that you understand your environment. How does your organization continuously 'Learn' about risks, culture, and stakeholder needs?",
    options: [
      {
        id: "a1",
        title: "We have an integrated intelligence gathering process that feeds the board's strategy sessions.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: 20 },
        feedback: "Perfect. Demonstrates continuous learning integrated with strategy.",
      },
      {
        id: "a2",
        title: "We buy an annual industry report.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -15 },
        feedback: "Insufficient. Lacks internal context and continuous monitoring.",
      }
    ]
  },
  {
    id: "aq_oceg_2",
    annexRef: "Align",
    question: "Show me how objectives and risk appetite are aligned.",
    auditorDialogue: "How do you ensure decision-makers don't take unacceptable risks when pursuing their targets?",
    options: [
      {
        id: "b1",
        title: "We rely on the ethical judgment of our managers.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -20 },
        feedback: "Relying purely on individual judgment without defined boundaries is a failure of 'Align'.",
      },
      {
        id: "b2",
        title: "We have a defined Risk Appetite statement mapped to a Delegated Authority Matrix and performance goals.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: 20 },
        feedback: "Excellent. This is the definition of principled alignment.",
      }
    ]
  }
];

export const ACHIEVEMENTS: any[] = [];
