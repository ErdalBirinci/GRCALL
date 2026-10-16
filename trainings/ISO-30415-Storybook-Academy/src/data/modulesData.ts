import { ModuleData } from '../types';

export const MODULES_DATA: ModuleData[] = [
  {
    id: 1,
    title: "Module 1: The ISO 30415 Universe & Foundations",
    subtitle: "Understanding Diversity, Equity, and Inclusion (DEI) Management Systems",
    isoClauses: "Clauses 1 - 4 (Scope, Normative References, Terms, Context of Organization)",
    estimatedMinutes: 6,
    iconName: "ShieldCheck",
    storyPanels: [
      {
        id: "m1-1",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Welcome to InnovaCorp! Today we are diving into ISO 30415:2021 — the global standard for Diversity and Inclusion (D&I) management. Let's see how this workplace operates!",
        expression: "heroic",
        actionNote: "Dr. Maya steps into the glass-walled lobby with her audit clipboard."
      },
      {
        id: "m1-2",
        speaker: "Sam (HR Director)",
        avatarBg: "bg-blue-400",
        speakerRole: "InnovaCorp HR Lead",
        dialogue: "Hi Dr. Maya! We have good intentions. We put up a 'We Love Diversity' poster in the breakroom last month. Isn't that enough?",
        expression: "smile",
        actionNote: "Sam points proudly to a colorful poster by the coffee machine."
      },
      {
        id: "m1-3",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Posters are a nice start, Sam! But ISO 30415 requires a rigorous management system — leadership commitment, risk assessment, measurable objectives, and continuous improvement across the entire employee lifecycle!",
        expression: "serious",
        actionNote: "Dr. Maya flips open her ISO standard handbook."
      }
    ],
    theoryContent: {
      heading: "What is ISO 30415 and Why Does It Matter?",
      paragraphs: [
        "ISO 30415:2021 provides guidelines for organizations to govern and operationalize Diversity and Inclusion (D&I). Unlike sporadic HR workshops, ISO 30415 integrates D&I directly into the core organizational DNA using the High-Level Structure (HLS) shared by ISO 9001 and ISO 45001.",
        "The standard emphasizes that diversity is about representation (who is in the room), inclusion is about voice and belonging (who is heard and valued), and equity is about fairness and removing systemic barriers.",
        "By implementing ISO 30415, organizations unlock higher innovation, psychological safety, stronger talent retention, and genuine compliance with global human rights expectations."
      ],
      keyTakeaways: [
        "ISO 30415 applies to all organizations regardless of size, sector, or maturity.",
        "It follows the Plan-Do-Check-Act (PDCA) continuous improvement framework.",
        "Focuses on systemic governance rather than tokenistic initiatives."
      ]
    },
    interactiveScenario: {
      id: "sc-1",
      title: "The Poster Dilemma",
      department: "Human Resources",
      context: "Sam wants to know if InnovaCorp's current approach satisfies Clause 5 (Leadership) of ISO 30415.",
      question: "How should Sam respond to Dr. Maya's feedback about moving beyond posters?",
      choices: [
        {
          id: "c1",
          text: "Defend the posters by saying everyone loves colorful office art.",
          isCorrect: false,
          feedback: "Incorrect! ISO 30415 requires active governance, policies, and measurable objectives, not just aesthetic decorations.",
          isoClause: "Clause 5.1 (Leadership & Commitment)"
        },
        {
          id: "c2",
          text: "Acknowledge the gap and propose setting up a D&I steering committee with executive sponsorship.",
          isCorrect: true,
          feedback: "Spot on! Leadership commitment and governance structures are core requirements for ISO 30415 compliance.",
          isoClause: "Clause 5.1 & 5.2"
        },
        {
          id: "c3",
          text: "Hide the posters and pretend nothing happened.",
          isCorrect: false,
          feedback: "Avoiding the audit finding will only result in nonconformity during the formal evaluation!",
          isoClause: "Clause 9.2 (Internal Audit)"
        }
      ]
    },
    quiz: [
      {
        id: "q1-1",
        question: "What is the primary objective of ISO 30415?",
        options: [
          "To provide guidelines for managing and improving Diversity and Inclusion in organizations",
          "To regulate corporate tax exemptions for multinational companies",
          "To dictate software engineering coding standards",
          "To manage physical workplace safety and fire exits"
        ],
        correctIndex: 0,
        explanation: "ISO 30415 is specifically designed as an international standard for governing and optimizing Diversity and Inclusion.",
        isoClause: "Clause 1 (Scope)"
      },
      {
        id: "q1-2",
        question: "Which continuous improvement cycle does ISO 30415 adopt?",
        options: [
          "Waterfall Development Cycle",
          "Plan-Do-Check-Act (PDCA)",
          "Agile Sprint Cycle",
          "Supply Chain Logistics Loop"
        ],
        correctIndex: 1,
        explanation: "Like most ISO management system standards, ISO 30415 is built upon the PDCA framework.",
        isoClause: "Introduction & HLS"
      }
    ]
  },
  {
    id: 2,
    title: "Module 2: Leadership & Governance (Clause 5)",
    subtitle: "Setting the Tone from the Top and Establishing D&I Policy",
    isoClauses: "Clause 5 (Leadership, Commitment, Policy, and Organizational Roles)",
    estimatedMinutes: 6,
    iconName: "Crown",
    storyPanels: [
      {
        id: "m2-1",
        speaker: "CEO Vance",
        avatarBg: "bg-purple-400",
        speakerRole: "Chief Executive Officer",
        dialogue: "Look, Dr. Maya, I'm the CEO. I signed a memo in 2023 saying we like diversity. Isn't my personal signature enough for Clause 5?",
        expression: "thinking",
        actionNote: "CEO Vance leans back in his leather chair, holding a glowing tablet."
      },
      {
        id: "m2-2",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Not quite, Vance! Clause 5 requires top management to demonstrate active leadership, allocate resources, establish a clear D&I policy, and ensure accountability at all management tiers.",
        expression: "serious",
        actionNote: "Dr. Maya points to the ISO leadership checklist."
      },
      {
        id: "m2-3",
        speaker: "Sam (HR Director)",
        avatarBg: "bg-blue-400",
        speakerRole: "InnovaCorp HR Lead",
        dialogue: "So we need measurable D&I objectives tied to leadership performance reviews, right?",
        expression: "surprised",
        actionNote: "Sam takes rapid notes on a notepad."
      }
    ],
    theoryContent: {
      heading: "Leadership Responsibility in ISO 30415",
      paragraphs: [
        "Clause 5 mandates that top management cannot delegate away their accountability for diversity and inclusion. Leaders must establish a formal D&I policy that is appropriate to the purpose of the organization and provides a framework for setting objectives.",
        "Furthermore, leadership must ensure that roles, responsibilities, and authorities for D&I are assigned and communicated throughout the organization. Psychological safety starts when leaders actively listen and model inclusive behaviors.",
        "Governance structures should include regular reviews of D&I performance by executive boards, ensuring adequate financial and human resources are dedicated to inclusion initiatives."
      ],
      keyTakeaways: [
        "Top management must personally champion and resource the D&I management system.",
        "D&I policies must be documented, communicated, and accessible to all workers.",
        "Leadership KPIs should include D&I progress metrics."
      ]
    },
    interactiveScenario: {
      id: "sc-2",
      title: "The Boardroom Challenge",
      department: "Executive Leadership",
      context: "CEO Vance is deciding how to allocate the annual budget in response to ISO 30415 requirements.",
      question: "Which executive decision best aligns with Clause 5 (Leadership & Commitment)?",
      choices: [
        {
          id: "c1",
          text: "Allocate funds solely to marketing campaigns highlighting InnovaCorp's diverse customer ads.",
          isCorrect: false,
          feedback: "External marketing does not fulfill internal governance, leadership commitment, or employee lifecycle equity.",
          isoClause: "Clause 5.1"
        },
        {
          id: "c2",
          text: "Establish executive sponsorship for employee resource groups, fund pay equity audits, and tie leadership bonuses to D&I milestones.",
          isCorrect: true,
          feedback: "Outstanding! This demonstrates genuine leadership accountability, resource allocation, and governance.",
          isoClause: "Clause 5.1 & 5.2"
        },
        {
          id: "c3",
          text: "Ask HR to handle D&I quietly without involving executive leadership time.",
          isCorrect: false,
          feedback: "Top management accountability cannot be delegated entirely to HR under ISO 30415.",
          isoClause: "Clause 5.1"
        }
      ]
    },
    quiz: [
      {
        id: "q2-1",
        question: "According to ISO 30415 Clause 5, who holds ultimate accountability for the D&I management system?",
        options: [
          "The external ISO auditor",
          "Top management / Executive leadership",
          "The marketing department",
          "Third-party recruitment agencies"
        ],
        correctIndex: 1,
        explanation: "Top management must demonstrate leadership and commitment with respect to the D&I management system.",
        isoClause: "Clause 5.1"
      },
      {
        id: "q2-2",
        question: "What must be included in the organizational D&I policy?",
        options: [
          "A framework for setting D&I objectives and a commitment to satisfy applicable requirements",
          "Detailed financial stock projections for the upcoming fiscal year",
          "Employee home addresses and personal phone directory",
          "Strict dress code specifications for formal meetings"
        ],
        correctIndex: 0,
        explanation: "The D&I policy must provide a framework for setting D&I objectives and include a commitment to continual improvement.",
        isoClause: "Clause 5.2"
      }
    ]
  },
  {
    id: 3,
    title: "Module 3: Planning & Risk Management (Clause 6)",
    subtitle: "Identifying D&I Risks, Opportunities, and Measurable Objectives",
    isoClauses: "Clause 6 (Actions to Address Risks and Opportunities, D&I Objectives)",
    estimatedMinutes: 6,
    iconName: "Target",
    storyPanels: [
      {
        id: "m3-1",
        speaker: "Chloe",
        avatarBg: "bg-emerald-400",
        speakerRole: "Operations Risk Manager",
        dialogue: "We usually manage financial and cybersecurity risks. Do we really need a formal risk assessment for D&I?",
        expression: "thinking",
        actionNote: "Chloe reviews a risk spreadsheet on her monitor."
      },
      {
        id: "m3-2",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Absolutely! Clause 6 requires you to identify risks such as talent bottlenecks, pay disparity, inaccessible software, and unconscious bias in promotions.",
        expression: "heroic",
        actionNote: "Dr. Maya points to a risk matrix diagram."
      },
      {
        id: "m3-3",
        speaker: "Chloe",
        avatarBg: "bg-emerald-400",
        speakerRole: "Operations Risk Manager",
        dialogue: "Ah, I see! And then we set measurable objectives with action plans to eliminate those barriers.",
        expression: "smile",
        actionNote: "Chloe starts adding D&I risk categories to her dashboard."
      }
    ],
    theoryContent: {
      heading: "Planning for Inclusion and Mitigating Bias",
      paragraphs: [
        "ISO 30415 Clause 6 requires organizations to determine risks and opportunities associated with diversity and inclusion. This proactive approach prevents discrimination, burnout, and turnover among underrepresented groups.",
        "Organizations must establish measurable D&I objectives at relevant functions and levels. Objectives must be quantifiable, monitored, communicated, and updated as the organization evolves.",
        "Action planning must specify what will be done, what resources will be required, who will be responsible, when it will be completed, and how results will be evaluated."
      ],
      keyTakeaways: [
        "D&I risks include systemic bias, lack of accessibility, and exclusionary workplace culture.",
        "Objectives must be SMART (Specific, Measurable, Achievable, Relevant, Time-bound).",
        "Planning must include stakeholder consultation across diverse employee demographics."
      ]
    },
    interactiveScenario: {
      id: "sc-3",
      title: "The Risk Matrix Puzzle",
      department: "Risk & Planning",
      context: "Chloe is evaluating potential risks in InnovaCorp's promotion pipeline where women and minorities show lower advancement rates.",
      question: "What is the correct ISO 30415 planning response to this disparity?",
      choices: [
        {
          id: "c1",
          text: "Ignore the data since promotions are based on manager discretion.",
          isCorrect: false,
          feedback: "Ignoring systemic disparity violates the requirement to address D&I risks and opportunities.",
          isoClause: "Clause 6.1"
        },
        {
          id: "c2",
          text: "Conduct a root cause analysis of promotion criteria, establish objective merit guidelines, and set measurable promotion equity targets.",
          isCorrect: true,
          feedback: "Correct! Identifying risks, establishing objectives, and planning corrective actions fulfills Clause 6.",
          isoClause: "Clause 6.1 & 6.2"
        },
        {
          id: "c3",
          text: "Ban all promotions until further notice.",
          isCorrect: false,
          feedback: "Freezing operations is disruptive and fails to address the underlying systemic bias.",
          isoClause: "Clause 6.1"
        }
      ]
    },
    quiz: [
      {
        id: "q3-1",
        question: "According to Clause 6, what must organizations do regarding D&I risks?",
        options: [
          "Ignore them unless a lawsuit is filed",
          "Identify, assess, and plan actions to address risks and opportunities",
          "Transfer all risks to insurance companies",
          "Keep risks confidential from employees"
        ],
        correctIndex: 1,
        explanation: "Organizations must determine risks and opportunities to ensure the D&I management system can achieve its intended results.",
        isoClause: "Clause 6.1"
      },
      {
        id: "q3-2",
        question: "D&I objectives established under Clause 6.2 should be:",
        options: [
          "Vague and inspirational only",
          "Measurable, monitored, and communicated",
          "Changed daily without record",
          "Kept secret from middle management"
        ],
        correctIndex: 1,
        explanation: "Objectives must be measurable, take into account applicable requirements, and be monitored and updated.",
        isoClause: "Clause 6.2"
      }
    ]
  },
  {
    id: 4,
    title: "Module 4: Support & Resources (Clause 7)",
    subtitle: "Competence, Awareness, Communication, and Documented Information",
    isoClauses: "Clause 7 (Resources, Competence, Awareness, Communication, Documented Information)",
    estimatedMinutes: 6,
    iconName: "LifeBuoy",
    storyPanels: [
      {
        id: "m4-1",
        speaker: "Marcus",
        avatarBg: "bg-indigo-400",
        speakerRole: "Learning & Development Lead",
        dialogue: "We send an email about D&I once a year on World Diversity Day. Is that enough communication support?",
        expression: "thinking",
        actionNote: "Marcus holds up a printed email archive."
      },
      {
        id: "m4-2",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Clause 7 requires ongoing competence development, robust psychological safety awareness, clear communication channels, and accessible documentation!",
        expression: "serious",
        actionNote: "Dr. Maya explains communication protocols."
      },
      {
        id: "m4-3",
        speaker: "Marcus",
        avatarBg: "bg-indigo-400",
        speakerRole: "Learning & Development Lead",
        dialogue: "Got it! We need regular interactive training, psychological safety workshops, and multi-channel feedback mechanisms.",
        expression: "smile",
        actionNote: "Marcus smiles, ready to redesign the L&D curriculum."
      }
    ],
    theoryContent: {
      heading: "Building Competence and Transparent Communication",
      paragraphs: [
        "Clause 7 ensures that the organization provides adequate resources, skilled personnel, awareness programs, and reliable communication channels. Employees must understand the D&I policy, how their role impacts inclusion, and the implications of nonconformity.",
        "Documented information is vital. Policies, objectives, training records, and grievance procedures must be maintained securely and made accessible in formats that accommodate diverse sensory and cognitive needs.",
        "Employee Resource Groups (ERGs) and feedback mechanisms empower staff to voice concerns and contribute directly to organizational improvement."
      ],
      keyTakeaways: [
        "Competence and awareness training must be ongoing and evaluated for effectiveness.",
        "Communication must be two-way, inclusive, and accessible to all workers.",
        "Documented information must be controlled and easily retrievable."
      ]
    },
    interactiveScenario: {
      id: "sc-4",
      title: "The Communication Audit",
      department: "Internal Communications",
      context: "Marcus is reviewing how safety and HR policies are shared with remote and visually impaired staff members.",
      question: "Which practice best satisfies ISO 30415 Clause 7.4 (Communication)?",
      choices: [
        {
          id: "c1",
          text: "Publishing PDF policy documents in 8pt font on a restricted intranet folder.",
          isCorrect: false,
          feedback: "Inaccessible fonts and restricted folders fail the requirement for effective and inclusive communication.",
          isoClause: "Clause 7.4"
        },
        {
          id: "c2",
          text: "Providing multi-format communications (screen-reader friendly, translated, audio summaries) with confirmed feedback channels.",
          isCorrect: true,
          feedback: "Excellent! Accessible communication ensures all employees receive and comprehend critical D&I information.",
          isoClause: "Clause 7.4"
        },
        {
          id: "c3",
          text: "Relying on word-of-mouth gossip in the breakroom.",
          isCorrect: false,
          feedback: "Informal word-of-mouth creates gaps, misunderstandings, and lack of compliance tracking.",
          isoClause: "Clause 7.4"
        }
      ]
    },
    quiz: [
      {
        id: "q4-1",
        question: "What does ISO 30415 Clause 7 require regarding employee competence?",
        options: [
          "Assuming everyone instinctively knows how to be inclusive",
          "Ensuring persons doing work under organizational control are competent based on appropriate education, training, or experience",
          "Requiring a university degree for all entry-level positions",
          "Testing employees on company history"
        ],
        correctIndex: 1,
        explanation: "Organizations must ensure that workers are competent based on appropriate training and experience regarding D&I principles.",
        isoClause: "Clause 7.2"
      },
      {
        id: "q4-2",
        question: "How should internal D&I communications be structured?",
        options: [
          "One-way memos from management with no replies allowed",
          "Accessible, transparent, two-way communication considering diverse needs",
          "Written exclusively in complex legal jargon",
          "Sent only to senior executives"
        ],
        correctIndex: 1,
        explanation: "Communication must be effective, accessible, and allow for feedback and dialogue across all levels.",
        isoClause: "Clause 7.4"
      }
    ]
  },
  {
    id: 5,
    title: "Module 5: Operation & Employee Lifecycle (Clause 8)",
    subtitle: "Inclusive Recruitment, Onboarding, Development, and Supply Chain",
    isoClauses: "Clause 8 (Operational Planning, Recruitment, Talent Management, Procurement)",
    estimatedMinutes: 8,
    iconName: "Briefcase",
    storyPanels: [
      {
        id: "m5-1",
        speaker: "Recruiter Sarah",
        avatarBg: "bg-rose-400",
        speakerRole: "Talent Acquisition Head",
        dialogue: "We post job openings on our usual website and hire whoever applies first. Is that compliant with Clause 8?",
        expression: "thinking",
        actionNote: "Sarah looks at a stack of resumes on her desk."
      },
      {
        id: "m5-2",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Not quite! Clause 8 covers the entire employee lifecycle: blind resume screening, diverse interview panels, accessibility accommodations, fair remuneration, and inclusive supply chain procurement!",
        expression: "heroic",
        actionNote: "Dr. Maya outlines the employee lifecycle stages."
      },
      {
        id: "m5-3",
        speaker: "Recruiter Sarah",
        avatarBg: "bg-rose-400",
        speakerRole: "Talent Acquisition Head",
        dialogue: "Understood! We need proactive sourcing, objective evaluation criteria, and barrier-free interview experiences.",
        expression: "smile",
        actionNote: "Sarah enthusiastically updates her recruitment workflow."
      }
    ],
    theoryContent: {
      heading: "Managing Inclusion Across the Employee Lifecycle",
      paragraphs: [
        "Clause 8 is the operational heartbeat of ISO 30415. It requires organizations to eliminate bias across every stage of the employee journey: recruitment, onboarding, performance appraisal, career development, promotion, remuneration, working conditions, and separation.",
        "Recruitment processes must use diverse sourcing channels, standardized objective interview rubrics, and blind screening where possible to mitigate unconscious bias.",
        "Working conditions must provide reasonable accommodations for disabilities, religious practices, and caregiving responsibilities. Furthermore, procurement policies must encourage supplier diversity."
      ],
      keyTakeaways: [
        "Every stage of the employee lifecycle must be audited for equity and inclusion.",
        "Reasonable accommodations must be readily available and handled respectfully.",
        "Supply chain and vendor procurement must align with organizational D&I commitments."
      ]
    },
    interactiveScenario: {
      id: "sc-5",
      title: "The Hiring Panel Dilemma",
      department: "Human Resources",
      context: "Sarah is setting up an interview panel for a senior engineering role and notices the panel is entirely homogeneous.",
      question: "What is the correct action according to ISO 30415 Clause 8.2 (Recruitment)?",
      choices: [
        {
          id: "c1",
          text: "Proceed with the homogeneous panel to save time.",
          isCorrect: false,
          feedback: "Homogeneous panels increase the risk of affinity bias and fail inclusive recruitment standards.",
          isoClause: "Clause 8.2"
        },
        {
          id: "c2",
          text: "Diversify the interview panel with trained colleagues from varied backgrounds and use structured behavioral scorecards.",
          isCorrect: true,
          feedback: "Spot on! Diverse panels and structured evaluation rubrics minimize bias and improve candidate experience.",
          isoClause: "Clause 8.2"
        },
        {
          id: "c3",
          text: "Let the hiring manager interview candidates alone in a coffee shop.",
          isCorrect: false,
          feedback: "Unstructured, informal interviews lack accountability and increase systemic bias.",
          isoClause: "Clause 8.2"
        }
      ]
    },
    quiz: [
      {
        id: "q5-1",
        question: "Which stages of the employee lifecycle does ISO 30415 Clause 8 address?",
        options: [
          "Only the recruitment stage",
          "Only payroll and termination",
          "The entire employee lifecycle from recruitment to separation, plus supply chain",
          "Only executive compensation"
        ],
        correctIndex: 2,
        explanation: "Clause 8 covers operational planning, recruitment, onboarding, development, retention, remuneration, working conditions, and procurement.",
        isoClause: "Clause 8"
      },
      {
        id: "q5-2",
        question: "What is a 'reasonable accommodation' in the context of working conditions?",
        options: [
          "Giving all employees a company car",
          "Necessary and appropriate modifications not imposing disproportionate burden to ensure equal enjoyment of rights",
          "Allowing employees to work whenever they feel like it without notice",
          "Free luxury lunches every day"
        ],
        correctIndex: 1,
        explanation: "Reasonable accommodations ensure persons with disabilities or specific needs can perform their work equitably.",
        isoClause: "Clause 8.5"
      }
    ]
  },
  {
    id: 6,
    title: "Module 6: Performance Evaluation (Clause 9)",
    subtitle: "Monitoring, Internal Audits, and Diversity Metrics Analytics",
    isoClauses: "Clause 9 (Monitoring, Measurement, Analysis, Evaluation, Internal Audit, Management Review)",
    estimatedMinutes: 6,
    iconName: "BarChart3",
    storyPanels: [
      {
        id: "m6-1",
        speaker: "Data Analyst Liam",
        avatarBg: "bg-cyan-400",
        speakerRole: "Metrics & Analytics Lead",
        dialogue: "We track our overall headcount numbers, but we don't analyze promotion rates or pay equity across demographics. Is that a problem?",
        expression: "thinking",
        actionNote: "Liam points to a basic pie chart on his screen."
      },
      {
        id: "m6-2",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Yes! Clause 9 requires robust performance evaluation: internal audits, inclusion index surveys, pay gap analytics, and formal management reviews.",
        expression: "serious",
        actionNote: "Dr. Maya displays an advanced analytics dashboard."
      },
      {
        id: "m6-3",
        speaker: "Data Analyst Liam",
        avatarBg: "bg-cyan-400",
        speakerRole: "Metrics & Analytics Lead",
        dialogue: "Time to build comprehensive D&I metrics and run our first internal ISO audit!",
        expression: "smile",
        actionNote: "Liam enthusiastically starts drafting analytics queries."
      }
    ],
    theoryContent: {
      heading: "Measuring What Matters in D&I",
      paragraphs: [
        "Clause 9 ensures that organizations do not just guess whether their D&I initiatives work; they must measure, analyze, and evaluate performance continuously. Key metrics include representation across levels, recruitment conversion rates, promotion equity, employee turnover by demographic, and inclusion survey scores.",
        "Internal audits must be conducted at planned intervals to verify whether the D&I management system conforms to ISO 30415 and organizational requirements.",
        "Management reviews ensure executive leadership evaluates audit findings, metric trends, and stakeholder feedback to drive strategic adjustments."
      ],
      keyTakeaways: [
        "Organizations must collect and analyze quantitative and qualitative D&I data.",
        "Internal audits verify compliance and identify areas for improvement.",
        "Management reviews ensure continuous executive oversight."
      ]
    },
    interactiveScenario: {
      id: "sc-6",
      title: "The Metrics Audit",
      department: "Data & Analytics",
      context: "Liam is preparing the quarterly management review report for executive leadership.",
      question: "What data should Liam include to satisfy ISO 30415 Clause 9.1 (Monitoring & Measurement)?",
      choices: [
        {
          id: "c1",
          text: "Only the total number of coffee mugs distributed in the office.",
          isCorrect: false,
          feedback: "Office perks do not measure D&I management system performance.",
          isoClause: "Clause 9.1"
        },
        {
          id: "c2",
          text: "Representation metrics, promotion equity ratios, pay gap analysis, employee inclusion survey results, and audit findings.",
          isCorrect: true,
          feedback: "Spot on! Comprehensive quantitative and qualitative metrics provide an accurate evaluation of D&I health.",
          isoClause: "Clause 9.1 & 9.3"
        },
        {
          id: "c3",
          text: "A single generic statement saying 'Everyone seems happy.'",
          isCorrect: false,
          feedback: "Anecdotal assumptions fail the rigorous measurement requirements of ISO 30415.",
          isoClause: "Clause 9.1"
        }
      ]
    },
    quiz: [
      {
        id: "q6-1",
        question: "What is the purpose of an internal audit under ISO 30415 Clause 9.2?",
        options: [
          "To fire underperforming employees",
          "To determine whether the D&I management system conforms to requirements and is effectively implemented",
          "To calculate corporate income tax returns",
          "To audit cafeteria food quality"
        ],
        correctIndex: 1,
        explanation: "Internal audits verify system conformity and effective implementation.",
        isoClause: "Clause 9.2"
      },
      {
        id: "q6-2",
        question: "Who must review the D&I management system at planned intervals?",
        options: [
          "Top management (Management Review)",
          "Only external competitors",
          "Internship students",
          "Social media followers"
        ],
        correctIndex: 0,
        explanation: "Top management must review the organization's D&I management system at planned intervals to ensure its continuing suitability and effectiveness.",
        isoClause: "Clause 9.3"
      }
    ]
  },
  {
    id: 7,
    title: "Module 7: Improvement & Corrective Action (Clause 10)",
    subtitle: "Managing Nonconformities, Root Cause Analysis, and Continual Progress",
    isoClauses: "Clause 10 (Nonconformity, Corrective Action, Continual Improvement)",
    estimatedMinutes: 6,
    iconName: "TrendingUp",
    storyPanels: [
      {
        id: "m7-1",
        speaker: "Sam (HR Director)",
        avatarBg: "bg-blue-400",
        speakerRole: "InnovaCorp HR Lead",
        dialogue: "Dr. Maya, we found a pay discrepancy in our sales department during our audit! Should we try to sweep it under the rug?",
        expression: "surprised",
        actionNote: "Sam looks nervous holding the audit report."
      },
      {
        id: "m7-2",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Never! Clause 10 is all about transparency. When a nonconformity occurs, you investigate the root cause, take corrective action, and prevent recurrence!",
        expression: "heroic",
        actionNote: "Dr. Maya encourages Sam with a reassuring thumbs-up."
      },
      {
        id: "m7-3",
        speaker: "Sam (HR Director)",
        avatarBg: "bg-blue-400",
        speakerRole: "InnovaCorp HR Lead",
        dialogue: "You're right. Fixing the root cause makes InnovaCorp stronger, fairer, and truly ISO compliant.",
        expression: "smile",
        actionNote: "Sam writes down 'Corrective Action Plan' on the board."
      }
    ],
    theoryContent: {
      heading: "Turning Mistakes into Continuous Improvement",
      paragraphs: [
        "No management system is flawless from day one. ISO 30415 Clause 10 treats nonconformities (such as pay gaps, biased hiring incidents, or inaccessible facilities) not as failures, but as opportunities for organizational learning.",
        "When a nonconformity arises, the organization must react, take action to control and correct it, evaluate the root cause so it doesn't happen again, and review the effectiveness of corrective actions taken.",
        "Continual improvement ensures the D&I management system adapts to shifting cultural, legal, and organizational landscapes."
      ],
      keyTakeaways: [
        "Nonconformities must be documented, investigated, and corrected promptly.",
        "Root cause analysis prevents recurrence of systemic bias or exclusion.",
        "Continual improvement is the hallmark of a mature D&I culture."
      ]
    },
    interactiveScenario: {
      id: "sc-7",
      title: "The Corrective Action Plan",
      department: "Quality & Compliance",
      context: "Sam and Chloe are drafting a Corrective Action Plan (CAP) following the pay equity audit finding.",
      question: "What is the correct ISO 30415 step for managing this nonconformity?",
      choices: [
        {
          id: "c1",
          text: "Blame individual managers and issue informal warnings without adjusting pay.",
          isCorrect: false,
          feedback: "Blaming individuals without fixing systemic root causes fails Clause 10 corrective action requirements.",
          isoClause: "Clause 10.1"
        },
        {
          id: "c2",
          text: "Correct the pay discrepancies immediately, conduct root cause analysis on compensation review processes, and update governance controls.",
          isCorrect: true,
          feedback: "Brilliant! Immediate correction, root cause investigation, and preventive controls fulfill Clause 10.",
          isoClause: "Clause 10.1 & 10.2"
        },
        {
          id: "c3",
          text: "Delete the audit report so nobody sees the pay gap.",
          isCorrect: false,
          feedback: "Falsifying or destroying audit records is a severe violation of ISO management standards.",
          isoClause: "Clause 10"
        }
      ]
    },
    quiz: [
      {
        id: "q7-1",
        question: "What should an organization do when a D&I nonconformity occurs?",
        options: [
          "Hide the evidence and deny the issue",
          "React to the nonconformity, take action to control/correct it, and evaluate root causes",
          "Fire the entire HR department",
          "Wait 5 years before taking any action"
        ],
        correctIndex: 1,
        explanation: "Organizations must react to nonconformities, correct them, and address root causes to prevent recurrence.",
        isoClause: "Clause 10.1"
      },
      {
        id: "q7-2",
        question: "What is the ultimate goal of ISO 30415 Clause 10?",
        options: [
          "Punishing employees",
          "Continual improvement of the D&I management system's suitability, adequacy, and effectiveness",
          "Increasing advertising revenue",
          "Reducing office electricity bills"
        ],
        correctIndex: 1,
        explanation: "The goal is continual improvement of the D&I management system over time.",
        isoClause: "Clause 10.3"
      }
    ]
  },
  {
    id: 8,
    title: "Module 8: Mastery & Certification Simulation",
    subtitle: "Final Review, Workplace Audit Mission, and Certification Readiness",
    isoClauses: "Full ISO 30415:2021 Standard Integration",
    estimatedMinutes: 6,
    iconName: "Award",
    storyPanels: [
      {
        id: "m8-1",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "InnovaCorp has updated its governance, fixed its recruitment bias, ensured accessibility, and established rigorous metrics!",
        expression: "heroic",
        actionNote: "Dr. Maya holds out the official ISO 30415 Compliance Badge."
      },
      {
        id: "m8-2",
        speaker: "CEO Vance",
        avatarBg: "bg-purple-400",
        speakerRole: "Chief Executive Officer",
        dialogue: "Thank you, Dr. Maya! We couldn't have done it without this storybook training simulation. Our workplace is thriving with true diversity and inclusion.",
        expression: "smile",
        actionNote: "CEO Vance shakes Dr. Maya's hand with pride."
      },
      {
        id: "m8-3",
        speaker: "Dr. Maya",
        avatarBg: "bg-amber-400",
        speakerRole: "ISO 30415 Lead Auditor",
        dialogue: "Now it's your turn, trainee! Complete the workplace audit mission and the final certification exam to earn your official ISO 30415 D&I Practitioner Certificate!",
        expression: "heroic",
        actionNote: "Dr. Maya points toward the final exam portal."
      }
    ],
    theoryContent: {
      heading: "Ready for the ISO 30415 Practitioner Exam",
      paragraphs: [
        "You have journeyed through all 8 core dimensions of ISO 30415:2021 — from foundational concepts and leadership commitment to risk planning, operational lifecycle management, performance analytics, and continual improvement.",
        "To graduate and claim your official ISO 30415 D&I Practitioner Certificate, complete the interactive Workplace Audit Mission and pass the comprehensive final examination.",
        "Apply these principles in your real-world organization to champion genuine equity, belonging, and inclusion."
      ],
      keyTakeaways: [
        "ISO 30415 transforms good intentions into structured, measurable organizational excellence.",
        "Continuous auditing and psychological safety are lifelong commitments.",
        "You are now ready to lead D&I transformation!"
      ]
    },
    interactiveScenario: {
      id: "sc-8",
      title: "The Audit Readiness Check",
      department: "Executive & Compliance",
      context: "InnovaCorp is ready for its final stage 2 external certification audit.",
      question: "What mindset should the team maintain during the external audit?",
      choices: [
        {
          id: "c1",
          text: "Hide any remaining challenges and pretend the organization is 100% perfect.",
          isCorrect: false,
          feedback: "Transparency and continuous improvement are essential; auditors value honesty and robust corrective action plans.",
          isoClause: "Clause 10"
        },
        {
          id: "c2",
          text: "Collaborate openly with auditors, showcase evidence of our PDCA cycle, metrics, and ongoing improvement initiatives.",
          isCorrect: true,
          feedback: "Flawless! Open collaboration and demonstrated commitment to the management system guarantee certification success.",
          isoClause: "Clause 9 & 10"
        },
        {
          id: "c3",
          text: "Cancel the audit to avoid scrutiny.",
          isCorrect: false,
          feedback: "Canceling audits defeats the purpose of maintaining certified operational excellence.",
          isoClause: "Clause 9.2"
        }
      ]
    },
    quiz: [
      {
        id: "q8-1",
        question: "What is the ultimate benefit of achieving ISO 30415 certification for an organization?",
        options: [
          "Demonstrating verified commitment to diversity, equity, and inclusion, boosting innovation and trust",
          "Exemption from all labor laws",
          "Guaranteeing zero employee turnover forever",
          "Receiving government financial subsidies"
        ],
        correctIndex: 0,
        explanation: "ISO 30415 certification validates an organization's rigorous dedication to systemic D&I excellence.",
        isoClause: "Standard Overview"
      }
    ]
  }
];
