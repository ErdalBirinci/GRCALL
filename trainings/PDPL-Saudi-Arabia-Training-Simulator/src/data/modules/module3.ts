import { ModuleData } from '../../types';

export const MODULE_3: ModuleData = {
  id: 3,
  title: 'Data Subject Rights (DSR) Masterclass',
  shortCode: 'MOD-03',
  description: 'Master the 6 fundamental rights under Article 4 (Access, Rectification, Erasure, Information) and the statutory 30-day response deadline.',
  estimatedMinutes: 7,
  badgeTitle: 'Data Rights Defender',
  badgeIcon: '🛡️',
  hasMiniGame: true,
  miniGameType: 'dsr_desk',
  panels: [
    {
      id: 'm3_p1',
      panelTitle: 'CHAPTER 3: THE URGENT CUSTOMER ERASURE TICKET',
      panelSubtitle: 'Falcon Customer Support Hub — 10:00 AM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd20',
          characterId: 'CUSTOMER',
          text: 'I am closing my account! Under PDPL Article 4, I demand that Falcon delete ALL my personal data, including my full name, past invoice records, and active financing installment contract immediately!',
          soundEffect: 'DEMAND!',
          mood: 'angry'
        },
        {
          id: 'd21',
          characterId: 'DEVELOPER',
          text: 'Tariq! If I hit "PURGE ALL DATABASE ROWS" for Sara, it will wipe her active unpaid credit balance and tax invoices required by ZATCA (Tax Authority)! What do we do?',
          soundEffect: 'PANIC!',
          mood: 'shocked'
        },
        {
          id: 'd22',
          characterId: 'CPO',
          text: 'Hold your horses! Erasure rights under PDPL Article 4 & Executive Regulations have clear statutory exceptions.',
          mood: 'authoritative'
        }
      ],
      choices: [
        {
          id: 'm3_c1',
          label: 'Erase non-essential marketing profile data, but retain statutory financial & tax records',
          description: 'Explain to Sara that account profile and marketing data are erased, but billing history must be retained under KSA ZATCA and anti-money laundering laws.',
          isCompliant: true,
          impact: { scoreChange: 15, fineRiskChangeSAR: -250000, trustChange: 15, badgeUnlock: 'RIGHTS_DEFENDER' },
          feedbackTitle: 'BALANCED & LAWFUL RESPONSE!',
          feedbackText: 'Correct! Under PDPL Article 4 & Executive Regulations, the right to erasure is not absolute. Controllers must retain data required by overriding statutory laws (e.g. ZATCA tax laws, SAMA credit rules).',
          pdplArticleReference: 'PDPL Article 4 & Executive Regulations Section 12'
        },
        {
          id: 'm3_c2',
          label: 'Perform a blind hard-delete of all records including unpaid loan contracts',
          description: 'Wipe all tables without checking financial or tax retention obligations.',
          isCompliant: false,
          impact: { scoreChange: -20, fineRiskChangeSAR: 500000, trustChange: -20 },
          feedbackTitle: 'COMPLIANCE FAILURE! FINANCIAL & TAX LAW BREACH',
          feedbackText: 'Blindly erasing records mandated by KSA tax authorities (ZATCA) breaches commercial and statutory recordkeeping laws while impairing legitimate enforcement of debt contracts.',
          pdplArticleReference: 'PDPL Article 4 & KSA ZATCA Regulations'
        }
      ]
    },
    {
      id: 'm3_p2',
      panelTitle: 'THE 30-DAY STATUTORY CLOCK',
      panelSubtitle: 'Falcon Customer Care Operations — 03:00 PM',
      bgPattern: 'bg-sky-50',
      dialogues: [
        {
          id: 'd23',
          characterId: 'MARKETING_DIR',
          text: 'We received 1,200 Data Access Requests this month. Can we charge users a 100 SAR processing fee or take 90 days to reply?',
          mood: 'thinking'
        },
        {
          id: 'd24',
          characterId: 'CPO',
          text: 'No, Fatima! PDPL Executive Regulations set strict rules regarding fees and fulfillment timelines.',
          mood: 'neutral'
        }
      ],
      choices: [
        {
          id: 'm3_c2_1',
          label: 'Fulfill requests free of charge within 30 days (extendable by 30 days for complex cases)',
          description: 'Provide legibly formatted data extracts within the 30-day window without charging arbitrary fees.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -100000, trustChange: 10 },
          feedbackTitle: 'STATUTORY TIMELINE SATISFIED',
          feedbackText: 'Executive Regulations mandate that DSR fulfillment must be free of charge and completed within 30 calendar days. Extension by another 30 days is allowed only with written notice explaining complexity.',
          pdplArticleReference: 'PDPL Article 4 & Executive Regulations'
        },
        {
          id: 'm3_c2_2',
          label: 'Charge a 100 SAR fee and ignore non-paying requestors',
          description: 'Use fees to discourage customers from exercising their privacy rights.',
          isCompliant: false,
          impact: { scoreChange: -15, fineRiskChangeSAR: 400000, trustChange: -25 },
          feedbackTitle: 'ILLEGAL FEE BARRIER',
          feedbackText: 'Imposing unauthorized financial barriers to restrict data subject rights is a direct violation of PDPL Article 4 and incurs administrative fines.',
          pdplArticleReference: 'PDPL Article 4'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q3_1',
      question: 'What is the standard statutory deadline for a Controller to respond to a Data Subject Access Request under KSA PDPL Executive Regulations?',
      options: [
        { id: 'a', text: '7 days', isCorrect: false, explanation: '7 days is too short for complex DSRs.' },
        { id: 'b', text: '30 calendar days (extendable by an additional 30 days if complex with written notification)', isCorrect: true, explanation: 'Executive Regulations prescribe 30 days as standard timeframe, with max 30-day extension.' },
        { id: 'c', text: '90 calendar days', isCorrect: false, explanation: '90 days exceeds legal limit.' },
        { id: 'd', text: '1 year', isCorrect: false, explanation: '1 year is non-compliant.' }
      ],
      pdplArticle: 'PDPL Article 4 & Executive Regulations'
    },
    {
      id: 'q3_2',
      question: 'Is a Controller allowed to charge a fee to a Data Subject for fulfilling a standard Data Access Request?',
      options: [
        { id: 'a', text: 'Yes, 500 SAR per request is standard', isCorrect: false, explanation: 'Fees are generally prohibited for standard requests.' },
        { id: 'b', text: 'No, access requests must be provided free of charge, except in rare cases of demonstrably repetitive/excessive requests', isCorrect: true, explanation: 'Article 4 establishes that DSRs must be free of charge unless clearly unfounded or repetitive.' },
        { id: 'c', text: 'Fees are required by SDAIA', isCorrect: false, explanation: 'SDAIA does not mandate fees.' },
        { id: 'd', text: 'Only if requested in paper format', isCorrect: false, explanation: 'Digital or physical access must be free.' }
      ],
      pdplArticle: 'PDPL Article 4'
    },
    {
      id: 'q3_3',
      question: 'Under what condition can a Controller REJECT a data subject’s request for data erasure under Article 4?',
      options: [
        { id: 'a', text: 'If erasing the data would hurt company quarterly marketing statistics', isCorrect: false, explanation: 'Internal statistics do not override statutory rights.' },
        { id: 'b', text: 'If retaining the data is required by another KSA law (e.g. ZATCA tax, SAMA financial reporting, or court order)', isCorrect: true, explanation: 'Overriding legal statutory obligations override individual erasure requests.' },
        { id: 'c', text: 'If the user left a negative 1-star review on Google', isCorrect: false, explanation: 'Reviews have no legal bearing on DSR.' },
        { id: 'd', text: 'If the DPO is on annual leave', isCorrect: false, explanation: 'Staff leave does not waive statutory duties.' }
      ],
      pdplArticle: 'PDPL Article 4 & Executive Regulations'
    },
    {
      id: 'q3_4',
      question: 'Which of the following is NOT one of the explicit rights guaranteed to Data Subjects under PDPL Article 4?',
      options: [
        { id: 'a', text: 'Right to know and access their personal data', isCorrect: false, explanation: 'Access is a core right under Article 4.' },
        { id: 'b', text: 'Right to request correction/rectification of inaccurate records', isCorrect: false, explanation: 'Correction is a core right under Article 4.' },
        { id: 'c', text: 'Right to demand financial payment from companies simply for storing their data', isCorrect: true, explanation: 'There is no right to demand financial rent or payment for data storage.' },
        { id: 'd', text: 'Right to lodge a complaint with SDAIA regarding non-compliance', isCorrect: false, explanation: 'Lodging complaints with SDAIA is an explicit right.' }
      ],
      pdplArticle: 'PDPL Article 4'
    },
    {
      id: 'q3_5',
      question: 'If a data subject requests a copy of their personal data, in what format should the Controller supply it?',
      options: [
        { id: 'a', text: 'In a clear, legible, and commonly used electronic format', isCorrect: true, explanation: 'Data must be provided in a readable, accessible format.' },
        { id: 'b', text: 'In encrypted raw machine code without any documentation', isCorrect: false, explanation: 'Raw unreadable code defeats the purpose of access.' },
        { id: 'c', text: 'Only orally over a phone call', isCorrect: false, explanation: 'Oral statements alone do not satisfy access requirements.' },
        { id: 'd', text: 'Handwritten in calligraphic ink', isCorrect: false, explanation: 'Handwriting is not required; electronic legible format is preferred.' }
      ],
      pdplArticle: 'PDPL Article 4'
    }
  ]
};
