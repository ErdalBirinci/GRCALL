import { ModuleData } from '../../types';

export const MODULE_4: ModuleData = {
  id: 4,
  title: 'Controller & Processor Governance (RoPA, DPIA, DPO)',
  shortCode: 'MOD-04',
  description: 'Master mandatory organizational accountability: Record of Processing Activities (RoPA - Article 17), DPIAs (Article 12), and DPO duties.',
  estimatedMinutes: 6,
  badgeTitle: 'RoPA & DPIA Architect',
  badgeIcon: '📋',
  panels: [
    {
      id: 'm4_p1',
      panelTitle: 'CHAPTER 4: THE UNCHECKED SAAS VENDOR CONTRACT',
      panelSubtitle: 'Falcon IT Operations Room — 11:00 AM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd30',
          characterId: 'DEVELOPER',
          text: 'Tariq! We just connected our entire user database to an external AI analytics SaaS vendor. They offer great predictions, but we didn’t sign any Data Processing Agreement (DPA) or check their security certification.',
          soundEffect: 'GASP!',
          mood: 'shocked'
        },
        {
          id: 'd31',
          characterId: 'CPO',
          text: 'Omar! Under PDPL Article 18, a Controller MUST execute a binding written DPA before sharing data with any Processor!',
          mood: 'authoritative'
        },
        {
          id: 'd32',
          characterId: 'CEO',
          text: 'Is a DPA really necessary if they claim to be a top international vendor?',
          mood: 'thinking'
        }
      ],
      choices: [
        {
          id: 'm4_c1',
          label: 'Halt data feed immediately, draft binding DPA with audit rights, and conduct a DPIA',
          description: 'Enforce Article 18 compliance: require written guarantees, security benchmarks, sub-processor restrictions, and SDAIA notification obligations.',
          isCompliant: true,
          impact: { scoreChange: 15, fineRiskChangeSAR: -400000, trustChange: 20, badgeUnlock: 'ROPA_ARCHITECT' },
          feedbackTitle: 'GOVERNANCE RESTORED!',
          feedbackText: 'Under PDPL Article 18, Controllers remain strictly accountable for Processor actions. A signed DPA with audit clauses and security requirements is legally mandatory before sharing any personal data.',
          pdplArticleReference: 'PDPL Article 18 & Article 12'
        },
        {
          id: 'm4_c2',
          label: 'Allow data processing to continue without a contract to avoid project delays',
          description: 'Rely on the vendor’s public website terms of service.',
          isCompliant: false,
          impact: { scoreChange: -20, fineRiskChangeSAR: 600000, trustChange: -25 },
          feedbackTitle: 'LEGAL EXPOSURE! PROCESSOR VIOLATION',
          feedbackText: 'Sharing personal data with third-party processors without a formal DPA violates PDPL Article 18 and leaves the organization vulnerable to vendor data leaks without legal recourse.',
          pdplArticleReference: 'PDPL Article 18'
        }
      ]
    },
    {
      id: 'm4_p2',
      panelTitle: 'BUILDING THE ROPA & APPOINTING THE DPO',
      panelSubtitle: 'Compliance Headquarters — 02:30 PM',
      bgPattern: 'bg-emerald-50',
      dialogues: [
        {
          id: 'd33',
          characterId: 'SDAIA_INSPECTOR',
          text: 'Inspector Mona here! I am requesting Falcon’s official Record of Processing Activities (RoPA) under Article 17 and proof of DPO designation under Article 16.',
          soundEffect: 'INSPECTION!',
          mood: 'authoritative'
        },
        {
          id: 'd34',
          characterId: 'CPO',
          text: 'Right here, Inspector Mona! Our RoPA documents all processing operations, data categories, retention periods, and security measures.',
          mood: 'happy'
        }
      ],
      choices: [
        {
          id: 'm4_c2_1',
          label: 'Present complete RoPA with documented retention periods, DPA list, and DPIA risk logs',
          description: 'Provide an up-to-date registry reflecting active processing flows across all departments.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -150000, trustChange: 15 },
          feedbackTitle: 'AUDIT SATISFACTION GUARANTEED!',
          feedbackText: 'A maintained RoPA under Article 17 demonstrates active accountability to SDAIA auditors and drastically reduces audit friction and risk of administrative sanctions.',
          pdplArticleReference: 'PDPL Article 17 & Article 16'
        },
        {
          id: 'm4_c2_2',
          label: 'Hand over an old 3-page draft from last year with missing fields',
          description: 'Hope the auditor does not double-check actual database schemas.',
          isCompliant: false,
          impact: { scoreChange: -15, fineRiskChangeSAR: 350000, trustChange: -20 },
          feedbackTitle: 'INCOMPLETE RECORD PENALTY',
          feedbackText: 'Submitting incomplete or outdated RoPA registers violates Article 17 transparency requirements during official SDAIA compliance audits.',
          pdplArticleReference: 'PDPL Article 17'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q4_1',
      question: 'What is mandatory under PDPL Article 18 before a Controller engages a third-party Processor (vendor) to process personal data?',
      options: [
        { id: 'a', text: 'Nothing, verbal agreements are sufficient', isCorrect: false, explanation: 'Verbal agreements have no legal standing under PDPL.' },
        { id: 'b', text: 'A binding written Data Processing Agreement (DPA) specifying purpose, security standards, and sub-processor limits', isCorrect: true, explanation: 'Article 18 explicitly requires a written legal contract setting binding processing instructions and security standards.' },
        { id: 'c', text: 'Paying a registration tax to SDAIA', isCorrect: false, explanation: 'No processing tax exists.' },
        { id: 'd', text: 'Requiring the vendor to relocate their headquarters to Riyadh', isCorrect: false, explanation: 'Relocation is not mandatory; compliant contractual safeguards are.' }
      ],
      pdplArticle: 'PDPL Article 18'
    },
    {
      id: 'q4_2',
      question: 'Under PDPL Article 17, what key information MUST be included in a Record of Processing Activities (RoPA)?',
      options: [
        { id: 'a', text: 'Company revenue targets and profit margins', isCorrect: false, explanation: 'Revenue targets belong in financial statements, not RoPA.' },
        { id: 'b', text: 'Processing purpose, categories of personal data, retention periods, recipient entities, and technical security safeguards', isCorrect: true, explanation: 'Article 17 mandates documenting purpose, data types, recipients, retention rules, and security safeguards.' },
        { id: 'c', text: 'List of all employee social media passwords', isCorrect: false, explanation: 'Irrelevant and security risk.' },
        { id: 'd', text: 'Copy of software source code', isCorrect: false, explanation: 'Source code is not part of RoPA.' }
      ],
      pdplArticle: 'PDPL Article 17'
    },
    {
      id: 'q4_3',
      question: 'When is a Data Protection Impact Assessment (DPIA) MANDATORY under PDPL Article 12?',
      options: [
        { id: 'a', text: 'When processing involves high risks to individuals, such as large-scale sensitive data, biometrics, or systematic monitoring', isCorrect: true, explanation: 'Article 12 mandates DPIAs for high-risk operations including biometrics, sensitive data, or large-scale profiling.' },
        { id: 'b', text: 'Only when buying new office furniture', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'c', text: 'Only if the company has over 1,000 employees', isCorrect: false, explanation: 'Risk nature triggers DPIA, not merely employee headcount.' },
        { id: 'd', text: 'DPIAs are completely voluntary and never required', isCorrect: false, explanation: 'DPIAs are mandatory for high-risk processing.' }
      ],
      pdplArticle: 'PDPL Article 12'
    },
    {
      id: 'q4_4',
      question: 'What is a core role requirement for an appointed Data Protection Officer (DPO) under Article 16?',
      options: [
        { id: 'a', text: 'The DPO must also be the Head of Marketing to maximize sales', isCorrect: false, explanation: 'Combining DPO with Marketing creates a clear conflict of interest.' },
        { id: 'b', text: 'The DPO must have independence, expertise in privacy law, and direct reporting lines to executive management', isCorrect: true, explanation: 'Article 16 requires independence, expertise, and freedom from conflict of interest.' },
        { id: 'c', text: 'The DPO must approve every corporate press release', isCorrect: false, explanation: 'DPO focuses on data protection compliance, not general PR.' },
        { id: 'd', text: 'The DPO must be personally liable for all company financial debts', isCorrect: false, explanation: 'DPO oversees compliance guidance.' }
      ],
      pdplArticle: 'PDPL Article 16'
    },
    {
      id: 'q4_5',
      question: 'If a Processor hires a secondary sub-processor without prior written authorization from the Controller, what is the legal status under Article 18?',
      options: [
        { id: 'a', text: 'It is a breach of PDPL Article 18 and the vendor contract', isCorrect: true, explanation: 'Sub-processors cannot be engaged without explicit prior written consent of the Controller.' },
        { id: 'b', text: 'It is fully legal if the sub-processor is cheaper', isCorrect: false, explanation: 'Cost savings do not waive legal consent.' },
        { id: 'c', text: 'Allowed as long as the sub-processor is in KSA', isCorrect: false, explanation: 'Authorization is required regardless of location.' },
        { id: 'd', text: 'Only requires verbal notification after 1 year', isCorrect: false, explanation: 'Prior written authorization is required.' }
      ],
      pdplArticle: 'PDPL Article 18'
    }
  ]
};
