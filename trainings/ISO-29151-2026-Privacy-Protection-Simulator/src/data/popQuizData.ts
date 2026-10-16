export interface PopQuizQuestion {
  id: string;
  chapterNumber?: number;
  isoClause: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  xpReward: number;
  characterHost: 'lexi' | 'thorne' | 'buzz' | 'bytes' | 'shadowbyte';
}

export const POP_QUIZ_QUESTIONS: PopQuizQuestion[] = [
  {
    id: 'pq-1',
    isoClause: 'ISO 29151 Clause 5.2',
    question: 'Which of the following is classified as INDIRECT PII under ISO 29151?',
    options: [
      'Social Security Number (SSN)',
      'A dynamic IP address logged in server access files',
      'Full legal passport name',
      'Fingerprint biometric template',
    ],
    correctOptionIndex: 1,
    explanation:
      'Dynamic IP addresses are indirect PII because when combined with ISP logs or device fingerprints, they can identify a PII principal.',
    xpReward: 25,
    characterHost: 'lexi',
  },
  {
    id: 'pq-2',
    isoClause: 'ISO 29151 Clause 6.2',
    question: 'What does ISO 29151 mandate regarding pre-selected opt-in checkboxes on registration forms?',
    options: [
      'They are encouraged to maximize marketing sign-ups.',
      'They are permitted if accompanied by a terms link.',
      'They are strictly forbidden as coercive dark patterns.',
      'They are required for all analytics services.',
    ],
    correctOptionIndex: 2,
    explanation:
      'Consent must be an explicit, affirmative action freely given by the user. Pre-ticked boxes fail the affirmative consent standard.',
    xpReward: 25,
    characterHost: 'thorne',
  },
  {
    id: 'pq-3',
    isoClause: 'ISO 29151 Clause 7.1',
    question: 'What is the core directive of the "Data Minimization" principle?',
    options: [
      'Compress PII files using ZIP algorithms before storage.',
      'Collect only the absolute minimum PII necessary for the specified purpose.',
      'Store all logs for a minimum of 10 years regardless of use.',
      'Delete all user records every 24 hours automatically.',
    ],
    correctOptionIndex: 1,
    explanation:
      'Data Minimization mandates collecting only PII directly relevant and necessary for the stated processing purpose.',
    xpReward: 25,
    characterHost: 'bytes',
  },
  {
    id: 'pq-4',
    isoClause: 'ISO 29151 Clause 16.1',
    question: 'What is the mandatory notification window for high-risk PII security breaches under ISO 29151 SLA guidelines?',
    options: [
      'Within 30 calendar days',
      'Within 72 hours of verification without undue delay',
      'At the annual shareholder meeting',
      'No notification is needed if the server is rebooted',
    ],
    correctOptionIndex: 1,
    explanation:
      'High-risk breaches require prompt notification to supervisors and affected principals without undue delay, typically within 72 hours.',
    xpReward: 25,
    characterHost: 'shadowbyte',
  },
  {
    id: 'pq-5',
    isoClause: 'ISO 29151 Clause 6.1',
    question: 'When should a Privacy Impact Assessment (PIA) be conducted during software development?',
    options: [
      'Only after a customer complains about data loss.',
      'Prior to deploying new features or processing architectures.',
      'Once every 5 years during routine tax audits.',
      'Never, if the app uses HTTPS encryption.',
    ],
    correctOptionIndex: 1,
    explanation:
      'PIAs must be embedded in the SDLC before launch to assess risks and integrate Privacy by Design safeguards.',
    xpReward: 25,
    characterHost: 'buzz',
  },
  {
    id: 'pq-6',
    isoClause: 'ISO 29151 Clause 8.3',
    question: 'How does Pseudonymization differ from true Anonymization?',
    options: [
      'Pseudonymized data can be re-identified using a separate key; Anonymization is completely irreversible.',
      'Anonymization is weaker and easier to crack.',
      'Pseudonymization requires printing data on physical paper.',
      'They are identical terms under ISO 29151.',
    ],
    correctOptionIndex: 0,
    explanation:
      'Pseudonymization replaces identifiers with keys or tokens that can be reversed with a secret key. Anonymization permanently destroys all re-identification possibilities.',
    xpReward: 25,
    characterHost: 'lexi',
  },
  {
    id: 'pq-7',
    isoClause: 'ISO 29151 Clause 15.1',
    question: 'Before transferring PII to a third-party cloud analytics provider, what agreement MUST be executed?',
    options: [
      'A verbal agreement over a phone call',
      'A formal Data Processing Agreement (DPA) with audit and security SLAs',
      'A non-disclosure agreement for marketing ideas only',
      'No agreement is needed if the cloud provider is popular',
    ],
    correctOptionIndex: 1,
    explanation:
      'ISO 29151 requires a legally binding DPA specifying processing constraints, security guarantees, and audit rights.',
    xpReward: 25,
    characterHost: 'thorne',
  },
  {
    id: 'pq-8',
    isoClause: 'ISO 29151 Clause 6.1',
    question: 'Under ISO 29151, how must the process of withdrawing consent be configured for PII principals?',
    options: [
      'It must require a physical notarized letter.',
      'It must be as easy and frictionless as providing consent initially, free of charge.',
      'It should incur a $50 administrative cancellation fee.',
      'It can only be requested once per year.',
    ],
    correctOptionIndex: 1,
    explanation:
      'Withdrawing consent must be straightforward, free of cost, and as simple as the opt-in mechanism.',
    xpReward: 25,
    characterHost: 'bytes',
  },
];
