import { ExamQuestion } from '../types';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    question: "What is the primary standard number and title for ISO Compliance Management Systems?",
    options: [
      "ISO 9001: Quality Management",
      "ISO 37301: Compliance Management Systems - Requirements with guidance for use",
      "ISO 27001: Information Security",
      "ISO 14001: Environmental Management"
    ],
    correctIndex: 1,
    explanation: "ISO 37301 is the international standard specifying requirements for a Compliance Management System (CMS).",
    isoClause: "ISO 37301 Introduction"
  },
  {
    id: 2,
    question: "According to ISO 37301 Clause 5, who holds ultimate responsibility and accountability for the CMS?",
    options: [
      "The Lead Internal Auditor",
      "Top Management and the Governing Body",
      "External Regulators",
      "Junior HR Officers"
    ],
    correctIndex: 1,
    explanation: "Clause 5.1 places ultimate leadership accountability and commitment on Top Management.",
    isoClause: "Clause 5.1"
  },
  {
    id: 3,
    question: "What is required under ISO 37301 Clause 4 regarding 'Context of the Organization'?",
    options: [
      "Analyzing internal and external issues and stakeholder expectations relevant to compliance",
      "Designing office interior furniture",
      "Setting executive stock options",
      "Calculating advertising budgets"
    ],
    correctIndex: 0,
    explanation: "Clause 4 requires determining internal and external issues and stakeholder needs that affect compliance obligations.",
    isoClause: "Clause 4"
  },
  {
    id: 4,
    question: "How does ISO 37301 define 'Compliance'?",
    options: [
      "Meeting all mandatory legal obligations and voluntary commitments",
      "Following manager moods",
      "Paying zero taxes",
      "Avoiding regulators entirely"
    ],
    correctIndex: 0,
    explanation: "Compliance is fulfilling all compliance obligations (mandatory laws and voluntary codes).",
    isoClause: "ISO 37301 Definitions"
  },
  {
    id: 5,
    question: "What is the purpose of the Compliance Obligations Register under Clause 6.1.3?",
    options: [
      "To track office stationery",
      "To maintain a centralized record of all applicable laws, regulations, and voluntary commitments",
      "To record employee birthdays",
      "To list competitor salaries"
    ],
    correctIndex: 1,
    explanation: "Organizations must maintain documented information of all applicable compliance obligations.",
    isoClause: "Clause 6.1.3"
  },
  {
    id: 6,
    question: "What authority must the compliance function possess under Clause 5.3?",
    options: [
      "Zero authority; subordinate to sales targets",
      "Appropriate authority, independence, and direct access to top management and governing body",
      "Police powers to arrest citizens",
      "Unilateral power to change tax laws"
    ],
    correctIndex: 1,
    explanation: "Clause 5.3 requires the compliance function to have independence and adequate authority.",
    isoClause: "Clause 5.3"
  },
  {
    id: 7,
    question: "True or False: Facilitation payments (small bribes for routine government actions) are permitted under ISO 37301.",
    options: [
      "True",
      "False"
    ],
    correctIndex: 1,
    explanation: "False. Facilitation payments are considered bribes under anti-corruption laws and ISO 37301.",
    isoClause: "Clause 8.1"
  },
  {
    id: 8,
    question: "What does ISO 37301 Clause 7.3 require regarding awareness and reporting?",
    options: [
      "Employees must be aware of the compliance policy, consequences of non-compliance, and how to report concerns safely",
      "Employees must keep all concerns secret",
      "Reporting channels must be hidden",
      "Awareness is optional"
    ],
    correctIndex: 0,
    explanation: "Clause 7.3 requires effective communication and awareness of policies and safe reporting channels.",
    isoClause: "Clause 7.3"
  },
  {
    id: 9,
    question: "How should high-risk third-party intermediaries be evaluated under Clause 8.3?",
    options: [
      "With zero due diligence",
      "Through risk-based due diligence verifying background, ownership, and anti-corruption commitments",
      "By asking their favorite color",
      "By sending cash envelopes"
    ],
    correctIndex: 1,
    explanation: "Clause 8.3 requires risk-based due diligence for business associates and third parties.",
    isoClause: "Clause 8.3"
  },
  {
    id: 10,
    question: "What is the difference between a 'correction' and a 'corrective action' under Clause 10?",
    options: [
      "Correction fixes the immediate issue; corrective action eliminates the underlying root cause",
      "They are identical",
      "Correction is illegal",
      "Corrective action is optional"
    ],
    correctIndex: 0,
    explanation: "Correction provides immediate containment; corrective action prevents recurrence by addressing root causes.",
    isoClause: "Clause 10.1"
  },
  {
    id: 11,
    question: "What is the purpose of an internal audit under Clause 9.2?",
    options: [
      "To fire low-performing staff",
      "To independently verify whether the CMS conforms to requirements and is effectively implemented",
      "To plan company parties",
      "To file tax returns"
    ],
    correctIndex: 1,
    explanation: "Internal audits evaluate CMS conformity and effectiveness systematically.",
    isoClause: "Clause 9.2"
  },
  {
    id: 12,
    question: "True or False: Top management must conduct periodic Management Reviews of the CMS under Clause 9.3.",
    options: [
      "True",
      "False"
    ],
    correctIndex: 0,
    explanation: "True. Management review ensures continuing suitability, adequacy, and effectiveness of the CMS.",
    isoClause: "Clause 9.3"
  },
  {
    id: 13,
    question: "What should happen if an employee reports a suspected violation through the whistleblower hotline?",
    options: [
      "Investigate confidentially and protect the reporter from retaliation",
      "Publicly expose the reporter’s name",
      "Ignore the report",
      "Punish the reporter"
    ],
    correctIndex: 0,
    explanation: "Whistleblower reports require confidential investigation and zero tolerance for retaliation.",
    isoClause: "Clause 7.3 & 8.5"
  },
  {
    id: 14,
    question: "What is required for Documented Information under Clause 7.5?",
    options: [
      "Creation, update, version control, secure storage, and protection of compliance documents",
      "Shredding all records immediately",
      "Writing notes on napkins",
      "Posting passwords publicly"
    ],
    correctIndex: 0,
    explanation: "Clause 7.5 governs documented information control, ensuring availability and integrity.",
    isoClause: "Clause 7.5"
  },
  {
    id: 15,
    question: "How do financial controls support compliance management under Clause 8?",
    options: [
      "Dual authorization, transparent invoicing, segregated duties, and gift/hospitality registers",
      "Single-person cash payouts",
      "Hidden accounts",
      "Destroyed receipts"
    ],
    correctIndex: 0,
    explanation: "Financial controls prevent slush funds and unauthorized transactions.",
    isoClause: "Clause 8.1"
  },
  {
    id: 16,
    question: "What is the role of 'Tone from the Top' in ISO 37301?",
    options: [
      "Executive leadership actively modeling ethical behavior and compliance commitment",
      "Executive phone ringtones",
      "Strict punishment for typos",
      "Outsourcing ethics"
    ],
    correctIndex: 0,
    explanation: "Tone from the Top sets the ethical culture and leadership commitment required by Clause 5.",
    isoClause: "Clause 5.1"
  },
  {
    id: 17,
    question: "True or False: Outsourced functions and processes are exempt from CMS controls.",
    options: [
      "True",
      "False"
    ],
    correctIndex: 1,
    explanation: "False. Clause 8.4 requires outsourced processes to be controlled within the CMS.",
    isoClause: "Clause 8.4"
  },
  {
    id: 18,
    question: "What is the objective of setting compliance objectives under Clause 6.2?",
    options: [
      "To establish measurable targets consistent with the compliance policy",
      "To confuse employees",
      "To increase sales quotas",
      "To keep secrets from auditors"
    ],
    correctIndex: 0,
    explanation: "Clause 6.2 requires measurable compliance objectives aligned with the compliance policy.",
    isoClause: "Clause 6.2"
  },
  {
    id: 19,
    question: "How should conflicts of interest be managed under Clause 8.1?",
    options: [
      "Prompt disclosure, transparent documentation, and recusal from decisions",
      "Hiding the conflict",
      "Awarding contracts to family secretly",
      "Ignoring the issue"
    ],
    correctIndex: 0,
    explanation: "Conflicts of interest must be disclosed and properly managed to maintain integrity.",
    isoClause: "Clause 8.1"
  },
  {
    id: 20,
    question: "What does continual improvement (Clause 10.2) require of an organization?",
    options: [
      "Continuously enhancing the suitability, adequacy, and effectiveness of the CMS",
      "Never changing anything",
      "Changing company name yearly",
      "Reducing staff annually"
    ],
    correctIndex: 0,
    explanation: "Continual improvement ensures the CMS evolves with changing risks and operations.",
    isoClause: "Clause 10.2"
  }
];
