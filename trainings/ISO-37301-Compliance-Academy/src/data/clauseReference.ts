import { ClauseInfo, CaseStudy } from '../types';

export const CLAUSE_REFERENCES: ClauseInfo[] = [
  {
    clauseNumber: "Clause 4",
    title: "Context of the Organization",
    summary: "Understanding internal and external issues, needs and expectations of stakeholders, and defining the scope of the Compliance Management System (CMS).",
    keyRequirements: [
      "Determine external and internal issues relevant to the organization's purpose.",
      "Understand the needs and expectations of stakeholders (regulators, employees, customers, partners).",
      "Determine the boundaries and applicability of the CMS scope.",
      "Establish, implement, maintain, and continually improve the CMS."
    ],
    practicalTip: "Conduct a thorough PESTLE and stakeholder mapping workshop annually to capture shifting regulatory landscapes."
  },
  {
    clauseNumber: "Clause 5",
    title: "Leadership & Governance",
    summary: "Top management commitment, compliance governance structure, establishing the compliance policy, and defining organizational roles and responsibilities.",
    keyRequirements: [
      "Top management must demonstrate leadership and commitment regarding the CMS.",
      "Establish a clear, documented Compliance Policy aligned with organizational purpose.",
      "Ensure compliance function has adequate authority, independence, and resources.",
      "Assign roles, responsibilities, and authorities for compliance across all levels."
    ],
    practicalTip: "Tone from the Top is non-negotiable; leadership must actively champion compliance in town halls and resource allocation."
  },
  {
    clauseNumber: "Clause 6",
    title: "Planning",
    summary: "Actions to address compliance risks and opportunities, compliance obligations identification, and compliance objectives and planning to achieve them.",
    keyRequirements: [
      "Identify compliance risks using a systematic risk assessment methodology.",
      "Maintain a comprehensive register of compliance obligations (laws, regulations, contracts, standards).",
      "Establish measurable compliance objectives and action plans (who, what, when, resources).",
      "Plan changes to the CMS in a structured manner."
    ],
    practicalTip: "Never treat risk assessment as a one-off spreadsheet; integrate it into routine business decision-making."
  },
  {
    clauseNumber: "Clause 7",
    title: "Support",
    summary: "Providing necessary resources, ensuring competence, building awareness, effective communication, and managing documented information.",
    keyRequirements: [
      "Determine and provide resources needed for the establishment, implementation, and maintenance of the CMS.",
      "Ensure personnel are competent based on appropriate education, training, or experience.",
      "Foster a culture of compliance awareness and speak-up behavior.",
      "Control documented information (creation, update, approval, and secure retention)."
    ],
    practicalTip: "Documented information doesn't mean mountains of paper; keep clear, version-controlled digital records with audit trails."
  },
  {
    clauseNumber: "Clause 8",
    title: "Operation",
    summary: "Operational planning and control, establishing controls for third parties (due diligence), gifts/hospitality, conflict of interest, and whistleblowing.",
    keyRequirements: [
      "Implement processes needed to meet CMS requirements and execute controls.",
      "Conduct risk-based due diligence on business associates, suppliers, and partners.",
      "Establish financial and non-financial controls (e.g., dual-authorization for payments, gift registers).",
      "Implement secure, confidential, and non-retaliatory whistleblowing (speak-up) channels."
    ],
    practicalTip: "Third-party risk is often the highest exposure point; automated screening and periodic questionnaire audits are essential."
  },
  {
    clauseNumber: "Clause 9",
    title: "Performance Evaluation",
    summary: "Monitoring, measurement, analysis, evaluation, internal audit, and management review of the CMS.",
    keyRequirements: [
      "Monitor and measure compliance performance and effectiveness of controls.",
      "Conduct regular internal audits of the CMS to verify conformity and effectiveness.",
      "Top management must review the CMS at planned intervals for continuing suitability and adequacy.",
      "Evaluate compliance with compliance obligations and legal requirements."
    ],
    practicalTip: "Internal audit teams must remain independent from the operational compliance management units they audit."
  },
  {
    clauseNumber: "Clause 10",
    title: "Improvement",
    summary: "Dealing with non-conformities, corrective actions, and continual improvement of the compliance management system.",
    keyRequirements: [
      "When a non-conformity occurs, react promptly, control it, and correct it.",
      "Evaluate the root cause of non-conformities to prevent recurrence (Corrective Action).",
      "Continually improve the suitability, adequacy, and effectiveness of the CMS.",
      "Fostering an environment where lessons from failures lead to system enhancements."
    ],
    practicalTip: "A non-conformity is not a failure; it is an opportunity to strengthen your compliance defenses before regulators find it."
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-1",
    title: "The Third-Party Agent Trap",
    company: "GlobalTech Logistics",
    industry: "Supply Chain & Freight",
    summary: "GlobalTech hired local shipping agents in high-risk jurisdictions without background checks. Agents paid $2M in bribes to port authorities to bypass customs inspections.",
    isoFailurePoint: "ISO 37301 Clause 8.3 & 8.4 (Third-Party Due Diligence & Operational Controls)",
    lessonLearned: "Organizations must implement risk-based due diligence on all intermediaries, establish anti-bribery contract clauses, and audit payment flows."
  },
  {
    id: "case-2",
    title: "The Silent Whistleblower Retaliation",
    company: "Apex Pharma Corp",
    industry: "Healthcare & Pharmaceuticals",
    summary: "An employee reported data falsification in clinical trials via an internal hotline. Management identified the whistleblower and re-assigned them to a warehouse basement, causing staff to stop reporting.",
    isoFailurePoint: "ISO 37301 Clause 7.2 & 8.5 (Raising Concerns & Non-Retaliation Protection)",
    lessonLearned: "Anonymous, confidential reporting channels must be strictly protected, and zero-tolerance against retaliation is mandatory under ISO 37301."
  },
  {
    id: "case-3",
    title: "The Paperwork CMS",
    company: "Vanguard Engineering",
    industry: "Construction & Infrastructure",
    summary: "Vanguard had a 300-page compliance manual sitting on a dusty intranet site. When investigators audited safety and environmental permits, employees had no training and no records of compliance checks.",
    isoFailurePoint: "ISO 37301 Clause 7.3 & 9.2 (Awareness, Training & Internal Audits)",
    lessonLearned: "An effective CMS requires active training, demonstrated operational execution, and rigorous internal verification, not just shelf documents."
  }
];
