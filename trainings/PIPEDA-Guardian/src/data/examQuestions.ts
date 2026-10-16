import { ExamQuestion } from '../types';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    scenario: 'Apex Retail collects customer postal codes at the cash register before processing credit card payments.',
    question: 'When asked why, the cashier states: "It is required for fraud prevention," but internal documents reveal the postal codes are aggregated for marketing billboards. Does this comply with PIPEDA?',
    options: [
      {
        key: 'A',
        text: 'Yes, because postal codes are general geographic data and not sensitive personal information.',
        isCorrect: false,
        explanation: 'Postal codes tied to transaction records are personal information. Misrepresenting the purpose breaks Principle 2 (Identifying Purposes) and Section 6.5.'
      },
      {
        key: 'B',
        text: 'No. PIPEDA Principle 2 requires identifying true collection purposes at or before collection. Deceiving customers about the reason violates Principle 2 and Principle 4.',
        isCorrect: true,
        explanation: 'Under Principle 2 and Principle 4, organizations must state true collection purposes accurately. The OPC has ruled repeatedly against mandatory postal code capture at retail checkouts.'
      },
      {
        key: 'C',
        text: 'Yes, as long as the postal code is deleted within 30 days.',
        isCorrect: false,
        explanation: 'Deleting later does not cure deceptively collecting data for undisclosed purposes.'
      },
      {
        key: 'D',
        text: 'No, because cash registers are not legally allowed to connect to databases.',
        isCorrect: false,
        explanation: 'Cash register software architecture is irrelevant; purpose transparency is the legal issue.'
      }
    ],
    principle: 'Principle 2 (Identifying Purposes) & Principle 4 (Limiting Collection)',
    sectionRef: 'Schedule 1 Section 4.2 & Section 4.4'
  },
  {
    id: 2,
    scenario: 'An e-learning provider requires users to consent to receiving promotional SMS offers from 15 partner companies in order to access a paid math tutorial course.',
    question: 'How does PIPEDA evaluate bundling marketing consent as a condition of service supply?',
    options: [
      {
        key: 'A',
        text: 'This is permitted if the 15 partners are listed in the privacy policy.',
        isCorrect: false,
        explanation: 'Listing partners does not remove the illegal conditional tie-in.'
      },
      {
        key: 'B',
        text: 'This violates Principle 4.3.3. An organization shall not require an individual to consent to collection/use beyond what is necessary to fulfill explicitly specified legitimate purposes.',
        isCorrect: true,
        explanation: 'Under Principle 4.3.3 (Condition of Service), organizations cannot tie non-essential marketing consent to the provision of a primary product or service.'
      },
      {
        key: 'C',
        text: 'This is permitted under implied consent rules.',
        isCorrect: false,
        explanation: 'Secondary marketing to third parties can never be forced as a condition of service supply.'
      },
      {
        key: 'D',
        text: 'This is governed by provincial highway safety laws rather than PIPEDA.',
        isCorrect: false,
        explanation: 'PIPEDA Schedule 1 applies directly to commercial contracts and digital services.'
      }
    ],
    principle: 'Principle 3 (Consent - Condition of Service)',
    sectionRef: 'Schedule 1 Section 4.3.3'
  },
  {
    id: 3,
    scenario: 'A company suffers a cyber attack where unencrypted customer names, email addresses, and encrypted password hashes were accessed by hackers.',
    question: 'What is the primary statutory test to determine if mandatory breach notification to the OPC under Section 10.1 is required?',
    options: [
      {
        key: 'A',
        text: 'Whether the breach created a Real Risk of Significant Harm (RROSH) to affected individuals, evaluated by data sensitivity and misuse probability.',
        isCorrect: true,
        explanation: 'Section 10.1(1) requires reporting if it is reasonable to believe the breach creates a Real Risk of Significant Harm (RROSH).'
      },
      {
        key: 'B',
        text: 'Whether financial damages exceed $500,000 CAD.',
        isCorrect: false,
        explanation: 'Financial thresholds do not trigger reporting; individual risk does.'
      },
      {
        key: 'C',
        text: 'Whether more than 10,000 users are in Ontario.',
        isCorrect: false,
        explanation: 'Geographic counts do not determine RROSH.'
      },
      {
        key: 'D',
        text: 'Whether the company has cyber insurance coverage.',
        isCorrect: false,
        explanation: 'Insurance policies have no bearing on statutory PIPEDA duties.'
      }
    ],
    principle: 'Section 10.1 Mandatory Breach Reporting',
    sectionRef: 'PIPEDA Section 10.1(1) & (2)'
  },
  {
    id: 4,
    scenario: 'An IT admin leaves an unencrypted USB thumb drive containing 50 employee performance appraisals in a public taxicab. The drive is never recovered.',
    question: 'Which PIPEDA principle failed, and what log requirement applies even if no customer data was involved?',
    options: [
      {
        key: 'A',
        text: 'Principle 7 (Safeguards) failed. Under Section 10.3, the organization must record details of this breach in its mandatory 24-month breach log.',
        isCorrect: true,
        explanation: 'Failing to encrypt portable media violates Principle 7. Section 10.3 requires logging every breach of safeguards for 24 months.'
      },
      {
        key: 'B',
        text: 'Principle 1 failed. No logs are needed because employee data is exempt.',
        isCorrect: false,
        explanation: 'Breach logging under Section 10.3 applies to all safeguard breaches.'
      },
      {
        key: 'C',
        text: 'Principle 10 failed. USB drives are exempt from PIPEDA.',
        isCorrect: false,
        explanation: 'Physical media carrying personal data are strictly covered by Principle 7.'
      },
      {
        key: 'D',
        text: 'Principle 6 failed. Only physical paper files require encryption.',
        isCorrect: false,
        explanation: 'Digital storage media require technical safeguards like BitLocker encryption.'
      }
    ],
    principle: 'Principle 7 (Safeguards) & Section 10.3 (Record Keeping)',
    sectionRef: 'Schedule 1 Section 4.7 & PIPEDA Section 10.3'
  },
  {
    id: 5,
    scenario: 'A customer submits a written Subject Access Request (SAR) to Apex on June 1st. Apex receives it June 2nd.',
    question: 'By what calendar date must Apex respond or issue a formal Section 8(3) extension notice under PIPEDA?',
    options: [
      {
        key: 'A',
        text: 'Within 30 calendar days of receipt (July 2nd).',
        isCorrect: true,
        explanation: 'Section 8(1) mandates a response within 30 days of receiving the request.'
      },
      {
        key: 'B',
        text: 'Within 90 business days.',
        isCorrect: false,
        explanation: 'PIPEDA uses calendar days (30 days), not 90 business days.'
      },
      {
        key: 'C',
        text: 'Within 1 year.',
        isCorrect: false,
        explanation: '1 year is completely non-compliant.'
      },
      {
        key: 'D',
        text: 'There is no deadline under PIPEDA.',
        isCorrect: false,
        explanation: '30 days is a strict statutory requirement.'
      }
    ],
    principle: 'Principle 9 (Individual Access) & Section 8',
    sectionRef: 'PIPEDA Section 8(1)'
  },
  {
    id: 6,
    scenario: 'An organization wants to charge a customer $250 to process a simple Subject Access Request for copies of their monthly statements.',
    question: 'How does PIPEDA regulate access fees under Principle 4.9 and Section 8(6)?',
    options: [
      {
        key: 'A',
        text: 'Fees are unrestricted as long as they are posted on the website.',
        isCorrect: false,
        explanation: 'Fees cannot be used as a financial barrier to individual rights.'
      },
      {
        key: 'B',
        text: 'Under Principle 4.9.4 and Section 8(6), access must be provided at minimal or no cost. An organization may charge a minimal fee ONLY IF it informs the requester in advance of the estimated cost and gives them an estimate.',
        isCorrect: true,
        explanation: 'PIPEDA limits fees to minimal cost, requires advance itemized estimates, and OPC guidance strongly discourages fees for standard digital records.'
      },
      {
        key: 'C',
        text: 'Organizations can charge $10 per page retrieved.',
        isCorrect: false,
        explanation: 'Per-page punitive fees violate Principle 4.9.4.'
      },
      {
        key: 'D',
        text: 'Only government agencies can process access requests.',
        isCorrect: false,
        explanation: 'PIPEDA applies directly to private sector commercial entities.'
      }
    ],
    principle: 'Principle 9 (Individual Access - Fees)',
    sectionRef: 'Schedule 1 Section 4.9.4 & PIPEDA Section 8(6)'
  },
  {
    id: 7,
    scenario: 'Apex transfers customer support ticket logs to a third-party vendor in India for 24/7 helpdesk management.',
    question: 'Which mechanism ensures Apex remains compliant with PIPEDA Principle 4.1.3?',
    options: [
      {
        key: 'A',
        text: 'Relying on India’s national privacy legislation without any contract.',
        isCorrect: false,
        explanation: 'Primary organization remains legally accountable under Principle 1 regardless of foreign laws.'
      },
      {
        key: 'B',
        text: 'Executing a legally binding Data Processing Agreement (DPA) with contractual provisions guaranteeing a comparable level of protection and transparency in Apex’s privacy policy.',
        isCorrect: true,
        explanation: 'Principle 4.1.3 requires contractual or other comparable means to protect personal data sent for processing.'
      },
      {
        key: 'C',
        text: 'Asking customers to sign a waiver surrendering all privacy rights forever.',
        isCorrect: false,
        explanation: 'Rights under PIPEDA cannot be waived via blanket contractual disclaimers.'
      },
      {
        key: 'D',
        text: 'Transferring data only via fax machines.',
        isCorrect: false,
        explanation: 'Transmission medium does not satisfy vendor oversight requirements.'
      }
    ],
    principle: 'Principle 1 (Accountability - Vendor Oversight)',
    sectionRef: 'Schedule 1 Section 4.1.3'
  },
  {
    id: 8,
    scenario: 'A fintech app asks users for access to their smartphone contact list, camera, and microphone during initial signup, even though the app only provides stock market ticker updates.',
    question: 'Which PIPEDA principle is breached by collecting unneeded smartphone permissions?',
    options: [
      {
        key: 'A',
        text: 'Principle 4 (Limiting Collection) — Information must be limited to what is strictly necessary for the identified purposes.',
        isCorrect: true,
        explanation: 'Collecting camera, contacts, and microphone for a stock ticker app violates Principle 4 (Limiting Collection) and Principle 2.'
      },
      {
        key: 'B',
        text: 'Principle 6 (Accuracy).',
        isCorrect: false,
        explanation: 'Over-collection is a Limiting Collection issue, not an accuracy issue.'
      },
      {
        key: 'C',
        text: 'Principle 10 (Challenging Compliance).',
        isCorrect: false,
        explanation: 'Principle 10 deals with complaint processes.'
      },
      {
        key: 'D',
        text: 'No principle is breached as long as permissions are requested via the OS.',
        isCorrect: false,
        explanation: 'OS prompts do not bypass PIPEDA statutory necessity limits.'
      }
    ],
    principle: 'Principle 4 (Limiting Collection)',
    sectionRef: 'Schedule 1 Section 4.4'
  },
  {
    id: 9,
    scenario: 'An insurance company retains customer medical files for 30 years after insurance policy termination, claiming "we might need historical baseline data if they reapply in 2050."',
    question: 'Does this comply with PIPEDA Principle 4.5?',
    options: [
      {
        key: 'A',
        text: 'Yes, because 30 years is standard in accounting.',
        isCorrect: false,
        explanation: 'Accounting rules (typically 6-7 years for tax) do not justify 30-year medical file retention.'
      },
      {
        key: 'B',
        text: 'No. Principle 4.5 mandates that personal information shall be retained ONLY as long as necessary to fulfill identified purposes, then securely destroyed, erased, or anonymized.',
        isCorrect: true,
        explanation: 'Indefinite retention "just in case" directly breaches Principle 4.5. Retention schedules must be tied to defined operational/legal necessity.'
      },
      {
        key: 'C',
        text: 'Yes, provided the files are stored in a basement vault.',
        isCorrect: false,
        explanation: 'Physical storage location does not waive retention minimization mandates.'
      },
      {
        key: 'D',
        text: 'No, because medical records can only be stored for 24 hours.',
        isCorrect: false,
        explanation: '24 hours is unrealistic; statutory retention schedules must be justified.'
      }
    ],
    principle: 'Principle 5 (Limiting Use, Disclosure & Retention)',
    sectionRef: 'Schedule 1 Section 4.5.2'
  },
  {
    id: 10,
    scenario: 'A bank uses an outdated credit bureau snapshot from 2019 to reject a customer’s 2026 mortgage application without verifying current debt payoff documents provided by the applicant.',
    question: 'Which PIPEDA principle did the bank violate?',
    options: [
      {
        key: 'A',
        text: 'Principle 6 (Accuracy) — Information must be as accurate, complete, and up-to-date as necessary for decision-making that affects the individual.',
        isCorrect: true,
        explanation: 'Principle 4.6 requires organizations to ensure data used to make decisions directly affecting an individual is current and complete.'
      },
      {
        key: 'B',
        text: 'Principle 8 (Openness).',
        isCorrect: false,
        explanation: 'Using stale data for credit decisions breaches Accuracy (Principle 6).'
      },
      {
        key: 'C',
        text: 'Principle 1 (Accountability).',
        isCorrect: false,
        explanation: 'While accountability exists, the specific failure is Principle 6 Accuracy.'
      },
      {
        key: 'D',
        text: 'Principle 3 (Consent).',
        isCorrect: false,
        explanation: 'Consent was likely granted for credit check; the failure was rely on stale inaccurate records.'
      }
    ],
    principle: 'Principle 6 (Accuracy)',
    sectionRef: 'Schedule 1 Section 4.6'
  },
  {
    id: 11,
    scenario: 'An online retailer publishes a 20-page privacy policy written entirely in dense, complex legal jargon, hiding its contact email inside a footnote.',
    question: 'Which PIPEDA principle is breached by making privacy information difficult to locate and understand?',
    options: [
      {
        key: 'A',
        text: 'Principle 8 (Openness) — Policies and practices relating to the management of personal information must be readily available in an understandable format.',
        isCorrect: true,
        explanation: 'Principle 4.8 requires organizations to make information about privacy policies readily available in plain, understandable language.'
      },
      {
        key: 'B',
        text: 'Principle 7 (Safeguards).',
        isCorrect: false,
        explanation: 'Safeguards relate to security, not privacy policy legibility.'
      },
      {
        key: 'C',
        text: 'Principle 4 (Limiting Collection).',
        isCorrect: false,
        explanation: 'Policy clarity is governed by Principle 8 Openness.'
      },
      {
        key: 'D',
        text: 'No breach, as long as a lawyer drafted the text.',
        isCorrect: false,
        explanation: 'Legalese that confuses average consumers breaches Principle 8.'
      }
    ],
    principle: 'Principle 8 (Openness)',
    sectionRef: 'Schedule 1 Section 4.8'
  },
  {
    id: 12,
    scenario: 'A consumer submits a formal complaint to Apex’s Chief Privacy Officer regarding an unauthorized promotional call. Apex ignores the email for 6 months.',
    question: 'Which principle requires establishing clear internal complaint handling procedures and responding to privacy grievances?',
    options: [
      {
        key: 'A',
        text: 'Principle 10 (Challenging Compliance) — Organizations must establish simple, accessible procedures to receive and investigate complaints, and inform individuals of OPC escalation rights.',
        isCorrect: true,
        explanation: 'Principle 4.10 requires organizations to maintain accessible grievance mechanisms and investigate all complaints received.'
      },
      {
        key: 'B',
        text: 'Principle 2 (Identifying Purposes).',
        isCorrect: false,
        explanation: 'Handling complaints is governed by Principle 10.'
      },
      {
        key: 'C',
        text: 'Principle 5 (Limiting Retention).',
        isCorrect: false,
        explanation: 'Retention rules do not govern complaint response duties.'
      },
      {
        key: 'D',
        text: 'Principle 4 (Limiting Collection).',
        isCorrect: false,
        explanation: 'Principle 4 applies to data capture.'
      }
    ],
    principle: 'Principle 10 (Challenging Compliance)',
    sectionRef: 'Schedule 1 Section 4.10'
  },
  {
    id: 13,
    scenario: 'Under PIPEDA Section 9(1), when responding to an individual access request, what is the organization’s duty if revealing records would disclose personal information about another third-party individual?',
    question: 'What action MUST the organization take?',
    options: [
      {
        key: 'A',
        text: 'Withhold the entire file and refuse all access.',
        isCorrect: false,
        explanation: 'Blanket refusal violates Section 9(2) severability rules.'
      },
      {
        key: 'B',
        text: 'Sever (redact) the third-party personal information and disclose the remaining information to the applicant.',
        isCorrect: true,
        explanation: 'Section 9(2) mandates severing exempt third-party information and releasing the remaining personal data.'
      },
      {
        key: 'C',
        text: 'Publish the third-party info anyway.',
        isCorrect: false,
        explanation: 'Unlawfully disclosing third-party personal data violates PIPEDA Section 9(1).'
      },
      {
        key: 'D',
        text: 'Charge the requester double fees.',
        isCorrect: false,
        explanation: 'Redaction duties do not permit punitive fee surcharges.'
      }
    ],
    principle: 'Section 9 Severability & Exceptions',
    sectionRef: 'PIPEDA Section 9(1) & (2)'
  },
  {
    id: 14,
    scenario: 'Canada’s digital privacy legislative landscape is evolving with proposed reforms under Bill C-27 (Digital Charter Implementation Act, enacting the Consumer Privacy Protection Act - CPPA).',
    question: 'How does the proposed CPPA enhance administrative penalties compared to legacy PIPEDA rules?',
    options: [
      {
        key: 'A',
        text: 'CPPA introduces significant administrative monetary penalties (AMPs) of up to 3% or 5% of global revenue (up to $25 million) for severe non-compliance.',
        isCorrect: true,
        explanation: 'Bill C-27 / CPPA proposes hefty administrative monetary penalties (AMPs) up to 3% or 5% of global gross revenue for severe privacy breaches.'
      },
      {
        key: 'B',
        text: 'CPPA eliminates all financial penalties completely.',
        isCorrect: false,
        explanation: 'CPPA vastly increases enforcement teeth.'
      },
      {
        key: 'C',
        text: 'CPPA makes PIPEDA voluntary.',
        isCorrect: false,
        explanation: 'CPPA modernizes and strengthens federal privacy law.'
      },
      {
        key: 'D',
        text: 'CPPA only applies to federal post offices.',
        isCorrect: false,
        explanation: 'CPPA replaces PIPEDA Part 1 for commercial activities.'
      }
    ],
    principle: 'Legislative Horizon (Bill C-27 / CPPA Context)',
    sectionRef: 'Bill C-27 Consumer Privacy Protection Act (CPPA)'
  },
  {
    id: 15,
    scenario: 'Apex collects customer credit scores to determine eligible interest rates for vehicle financing.',
    question: 'When the customer cancels their financing application, Apex retains the credit score in active marketing databases for 10 years without fresh consent.',
    options: [
      {
        key: 'A',
        text: 'This violates Principle 4.5 (Limiting Use, Disclosure & Retention) and Principle 4.3 (Consent). Data collected for financing cannot be repurposed for long-term marketing.',
        isCorrect: true,
        explanation: 'Repurposing financing credit score data for marketing violates Principle 5 and Principle 3.'
      },
      {
        key: 'B',
        text: 'This is fully compliant because credit scores are public information.',
        isCorrect: false,
        explanation: 'Credit scores are highly sensitive non-public personal information.'
      },
      {
        key: 'C',
        text: 'This complies with PIPEDA as long as the file is backed up.',
        isCorrect: false,
        explanation: 'Backing up unneeded data exacerbates the retention violation.'
      },
      {
        key: 'D',
        text: 'Credit scores are governed by marine navigation acts.',
        isCorrect: false,
        explanation: 'PIPEDA Schedule 1 applies directly to commercial credit activities.'
      }
    ],
    principle: 'Principle 5 (Retention) & Principle 3 (Consent)',
    sectionRef: 'Schedule 1 Section 4.5 & 4.3'
  }
];
