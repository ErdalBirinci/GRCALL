import { QuizQuestion } from '../types';

export const EXAM_QUESTION_BANK: QuizQuestion[] = [
  {
    id: "ex-1",
    question: "What does ISO 30415 stand for in the context of international management standards?",
    options: [
      "Human resource management — Diversity and inclusion (D&I) guidelines",
      "Information security management systems",
      "Occupational health and safety management",
      "Environmental management systems"
    ],
    correctIndex: 0,
    explanation: "ISO 30415 is specifically the international standard for Human Resource Management — Diversity and Inclusion (D&I).",
    isoClause: "Clause 1 (Scope)"
  },
  {
    id: "ex-2",
    question: "Which continuous improvement framework is foundational to ISO 30415?",
    options: [
      "Six Sigma DMAIC",
      "Plan-Do-Check-Act (PDCA)",
      "Agile Scrum Framework",
      "Waterfall Project Management"
    ],
    correctIndex: 1,
    explanation: "Like all ISO High-Level Structure standards, ISO 30415 utilizes the PDCA cycle.",
    isoClause: "Introduction & HLS"
  },
  {
    id: "ex-3",
    question: "According to Clause 5, who holds ultimate accountability for the D&I management system?",
    options: [
      "External ISO Auditors",
      "Top Management / Executive Leadership",
      "The IT Helpdesk",
      "The Marketing Team"
    ],
    correctIndex: 1,
    explanation: "Top management cannot delegate leadership accountability; they must champion and resource the D&I system.",
    isoClause: "Clause 5.1"
  },
  {
    id: "ex-4",
    question: "What is the key difference between Diversity and Inclusion under ISO 30415?",
    options: [
      "Diversity is about representation (who is in the room), while inclusion is about voice, belonging, and being valued.",
      "Diversity applies only to contractors, while inclusion applies only to executives.",
      "There is no difference; they mean the exact same thing.",
      "Diversity is financial, while inclusion is legal."
    ],
    correctIndex: 0,
    explanation: "Diversity focuses on demographic representation, whereas inclusion ensures individuals are valued, respected, and heard.",
    isoClause: "Clause 3 (Terms & Definitions)"
  },
  {
    id: "ex-5",
    question: "What must an organization's D&I policy include under Clause 5.2?",
    options: [
      "A framework for setting D&I objectives and a commitment to satisfy applicable requirements and continual improvement",
      "Strict dress codes and office arrival times",
      "Detailed salary figures for every employee",
      "Shareholder dividend forecasts"
    ],
    correctIndex: 0,
    explanation: "The D&I policy provides the foundation and framework for setting objectives and driving continual improvement.",
    isoClause: "Clause 5.2"
  },
  {
    id: "ex-6",
    question: "Under Clause 6, how should organizations approach D&I risks and opportunities?",
    options: [
      "Ignore them until complaints are filed",
      "Proactively identify risks and opportunities to ensure the D&I system achieves its intended results",
      "Outsource all risk management to third-party consultants",
      "Keep risk registers strictly secret from employees"
    ],
    correctIndex: 1,
    explanation: "Clause 6 requires proactive identification and planning to address D&I risks and opportunities.",
    isoClause: "Clause 6.1"
  },
  {
    id: "ex-7",
    question: "What characteristic must D&I objectives possess under Clause 6.2?",
    options: [
      "They must be vague and open-ended",
      "They must be measurable, monitored, communicated, and updated",
      "They must remain unchanged forever",
      "They must focus solely on profit margins"
    ],
    correctIndex: 1,
    explanation: "Objectives must be measurable, tracked over time, and communicated across the organization.",
    isoClause: "Clause 6.2"
  },
  {
    id: "ex-8",
    question: "What does Clause 7 require regarding worker competence?",
    options: [
      "Assuming everyone is naturally expert in inclusion",
      "Ensuring workers are competent based on appropriate education, training, or experience regarding D&I",
      "Requiring a doctoral degree for all staff",
      "Testing employees on company trivia"
    ],
    correctIndex: 1,
    explanation: "Organizations must ensure competence through targeted training, education, and evaluated experience.",
    isoClause: "Clause 7.2"
  },
  {
    id: "ex-9",
    question: "How should internal communications be handled under Clause 7.4?",
    options: [
      "One-way memos with comments disabled",
      "Accessible, transparent, two-way communication accommodating diverse sensory and linguistic needs",
      "Written exclusively in encrypted code",
      "Spoken only during annual holiday parties"
    ],
    correctIndex: 1,
    explanation: "Communication must be effective, accessible, and allow meaningful feedback loops.",
    isoClause: "Clause 7.4"
  },
  {
    id: "ex-10",
    question: "Which parts of the employee lifecycle does ISO 30415 Clause 8 cover?",
    options: [
      "Only the recruitment stage",
      "Only retirement and exit interviews",
      "The entire employee lifecycle (recruitment, onboarding, development, promotion, remuneration, working conditions, separation) and supply chain procurement",
      "Only executive board selections"
    ],
    correctIndex: 2,
    explanation: "Clause 8 is comprehensive, covering every stage of human capital management and procurement.",
    isoClause: "Clause 8"
  },
  {
    id: "ex-11",
    question: "What is the purpose of blind resume screening and structured interview panels in Clause 8.2?",
    options: [
      "To slow down the hiring process",
      "To mitigate unconscious bias and evaluate candidates on objective merit",
      "To hide candidate qualifications",
      "To reduce HR paperwork"
    ],
    correctIndex: 1,
    explanation: "Structured criteria and blind screening minimize unconscious bias in talent acquisition.",
    isoClause: "Clause 8.2"
  },
  {
    id: "ex-12",
    question: "What is a 'reasonable accommodation' under Clause 8.5?",
    options: [
      "Giving employees whatever they demand without limits",
      "Necessary and appropriate modifications not imposing disproportionate burden to ensure equal rights and participation",
      "Allowing remote work from another planet",
      "Free gourmet coffee"
    ],
    correctIndex: 1,
    explanation: "Reasonable accommodations ensure equitable access and working conditions for individuals with disabilities or specific needs.",
    isoClause: "Clause 8.5"
  },
  {
    id: "ex-13",
    question: "What does Clause 9.1 require regarding performance evaluation?",
    options: [
      "Guessing whether morale is high",
      "Monitoring, measurement, analysis, and evaluation of D&I performance and metrics",
      "Tracking office electricity consumption",
      "Counting how many emails are sent daily"
    ],
    correctIndex: 1,
    explanation: "Organizations must rigorously measure and evaluate quantitative and qualitative D&I data.",
    isoClause: "Clause 9.1"
  },
  {
    id: "ex-14",
    question: "What is the function of an internal audit under Clause 9.2?",
    options: [
      "To verify whether the D&I management system conforms to ISO 30415 and is effectively implemented",
      "To audit financial tax returns",
      "To test office fire extinguishers",
      "To evaluate printer ink levels"
    ],
    correctIndex: 0,
    explanation: "Internal audits check system conformity and operational effectiveness.",
    isoClause: "Clause 9.2"
  },
  {
    id: "ex-15",
    question: "Who conducts the Management Review under Clause 9.3?",
    options: [
      "Top Management",
      "External competitors",
      "Interns",
      "Social media auditors"
    ],
    correctIndex: 0,
    explanation: "Top management reviews the D&I management system at planned intervals to ensure ongoing effectiveness.",
    isoClause: "Clause 9.3"
  },
  {
    id: "ex-16",
    question: "How does ISO 30415 Clause 10 treat nonconformities (e.g., pay gaps or bias incidents)?",
    options: [
      "As shameful secrets to be hidden",
      "As opportunities for root-cause analysis, corrective action, and continual improvement",
      "As reasons to cancel the D&I program",
      "As normal events that require no action"
    ],
    correctIndex: 1,
    explanation: "Nonconformities trigger root cause investigation and corrective action as part of continual improvement.",
    isoClause: "Clause 10.1"
  },
  {
    id: "ex-17",
    question: "What is the primary role of Employee Resource Groups (ERGs) aligned with ISO 30415?",
    options: [
      "To plan social parties only",
      "To foster an inclusive culture, provide peer support, and advise on organizational D&I strategies",
      "To manage corporate payroll",
      "To handle legal lawsuits"
    ],
    correctIndex: 1,
    explanation: "ERGs foster community, psychological safety, and contribute valuable insights to organizational governance.",
    isoClause: "Clause 7.3"
  },
  {
    id: "ex-18",
    question: "What is intersectionality in the context of diversity management?",
    options: [
      "A traffic intersection outside the corporate office",
      "The interconnected nature of social categorizations (race, gender, class, etc.) creating overlapping systems of discrimination or disadvantage",
      "A software integration tool",
      "A financial accounting method"
    ],
    correctIndex: 1,
    explanation: "Intersectionality recognizes how multiple identity dimensions interact and shape individual experiences.",
    isoClause: "Clause 4.2"
  },
  {
    id: "ex-19",
    question: "Why is psychological safety crucial for an effective D&I management system?",
    options: [
      "It allows employees to speak up, share ideas, and report bias without fear of negative consequences",
      "It prevents people from talking at all",
      "It is a legal requirement for fire safety",
      "It replaces health insurance"
    ],
    correctIndex: 0,
    explanation: "Psychological safety enables candid feedback, innovation, and trust.",
    isoClause: "Clause 7.2"
  },
  {
    id: "ex-20",
    question: "What is the ultimate outcome of successfully implementing ISO 30415?",
    options: [
      "A more innovative, equitable, psychologically safe, and high-performing organization where everyone can thrive",
      "Zero employees ever leaving the company",
      "Complete elimination of all business competition",
      "Automated tax filing"
    ],
    correctIndex: 0,
    explanation: "The ultimate outcome is a thriving, inclusive, equitable organizational culture.",
    isoClause: "Standard Objectives"
  }
];
