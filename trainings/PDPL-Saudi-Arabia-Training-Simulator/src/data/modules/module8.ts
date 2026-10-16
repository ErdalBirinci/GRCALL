import { ModuleData } from '../../types';

export const MODULE_8: ModuleData = {
  id: 8,
  title: 'Enforcement, Fines & Criminal Penalties',
  shortCode: 'MOD-08',
  description: 'Understand SDAIA enforcement authority (Article 38), administrative fines up to SAR 5,000,000 (Article 36), and criminal penalties up to 2 years imprisonment (Article 35).',
  estimatedMinutes: 7,
  badgeTitle: 'SDAIA Gold Shield',
  badgeIcon: '🏅',
  panels: [
    {
      id: 'm8_p1',
      panelTitle: 'CHAPTER 8: THE UNANNOUNCED SDAIA COMPLIANCE AUDIT',
      panelSubtitle: 'Falcon Executive Suite — 09:30 AM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd70',
          characterId: 'SDAIA_INSPECTOR',
          text: 'Knock knock! Inspector Mona from SDAIA is here for an unannounced compliance audit under Article 38! We require immediate access to your RoPA, DPIAs, Consent Logs, and Server Security Firewalls.',
          soundEffect: 'SDAIA AUDIT!',
          mood: 'authoritative'
        },
        {
          id: 'd71',
          characterId: 'CEO',
          text: 'Tariq! Can we refuse entry to the inspectors or delete non-compliant logs before showing them our systems?',
          soundEffect: 'PANIC!',
          mood: 'shocked'
        },
        {
          id: 'd72',
          characterId: 'CPO',
          text: 'NO! Obstructing an official SDAIA audit or tampering with compliance evidence is a separate punishable violation!',
          mood: 'authoritative'
        }
      ],
      choices: [
        {
          id: 'm8_c1',
          label: 'Welcome SDAIA inspectors, provide full access to RoPA, DPIA registers, and DPO logs',
          description: 'Cooperatively assist inspectors, demonstrate active compliance efforts, and log all auditor requests.',
          isCompliant: true,
          impact: { scoreChange: 20, fineRiskChangeSAR: -500000, trustChange: 25, badgeUnlock: 'SDAIA_AUDIT_PASS' },
          feedbackTitle: 'AUDIT PASSED WITH HIGH PRAISE!',
          feedbackText: 'Outstanding! Cooperating fully under Article 38 demonstrates corporate integrity. Demonstrating proactive RoPA registers and DPIAs avoids administrative sanctions and earns official trust.',
          pdplArticleReference: 'PDPL Article 38 & Article 36'
        },
        {
          id: 'm8_c2',
          label: 'Delay inspectors in reception and attempt to alter or delete server log files',
          description: 'Try to hide past non-compliant practices.',
          isCompliant: false,
          impact: { scoreChange: -35, fineRiskChangeSAR: 5000000, trustChange: -50 },
          feedbackTitle: 'MAXIMUM FINE & CRIMINAL PROSECUTION EXPOSURE!',
          feedbackText: 'Tampering with evidence or obstructing SDAIA inspectors violates Article 38 and triggers maximum administrative fines up to SAR 5,000,000, immediate processing halt orders, and criminal referral.',
          pdplArticleReference: 'PDPL Article 35, 36 & 38'
        }
      ]
    },
    {
      id: 'm8_p2',
      panelTitle: 'THE PENALTY MATRIX: CRIMINAL VS ADMINISTRATIVE',
      panelSubtitle: 'Falcon Legal Advisory Room — 02:00 PM',
      bgPattern: 'bg-amber-50',
      dialogues: [
        {
          id: 'd73',
          characterId: 'CEO',
          text: 'Tariq, what is the exact difference between an administrative fine and a criminal penalty under PDPL?',
          mood: 'thinking'
        },
        {
          id: 'd74',
          characterId: 'CPO',
          text: 'Let me explain the exact threshold set by Articles 35 and 36.',
          mood: 'neutral'
        }
      ],
      choices: [
        {
          id: 'm8_c2_1',
          label: 'Clarify that unlawful disclosure for gain/harm carries jail time (Art 35), while general breaches carry fines up to SAR 5M (Art 36)',
          description: 'Provide executive management with the exact legal penalty breakdown.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -100000, trustChange: 10 },
          feedbackTitle: 'EXECUTIVE RISK MAP VERIFIED',
          feedbackText: 'Article 35 imposes criminal penalties (up to 2 years prison + up to SAR 3M fine) for intentional unlawful disclosure/transfer of sensitive data for personal gain or harm. Article 36 covers administrative fines up to SAR 5M.',
          pdplArticleReference: 'PDPL Article 35 & Article 36'
        },
        {
          id: 'm8_c2_2',
          label: 'Claim that PDPL only issues light warnings with zero financial impact',
          description: 'Downplay enforcement severity to the Board.',
          isCompliant: false,
          impact: { scoreChange: -15, fineRiskChangeSAR: 1000000, trustChange: -20 },
          feedbackTitle: 'MISLEADING BOARD ADVICE',
          feedbackText: 'Downplaying SDAIA enforcement risk misleads leadership and prevents necessary budgetary allocation for privacy safeguards.',
          pdplArticleReference: 'PDPL Article 35 & 36'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q8_1',
      question: 'What is the MAXIMUM administrative fine that SDAIA can impose for violations of PDPL under Article 36?',
      options: [
        { id: 'a', text: 'SAR 50,000', isCorrect: false, explanation: 'SAR 50,000 is too low.' },
        { id: 'b', text: 'SAR 500,000', isCorrect: false, explanation: 'SAR 500,000 is not the maximum.' },
        { id: 'c', text: 'Up to SAR 5,000,000 (five million Saudi Riyals), which can be doubled for repeat offenses', isCorrect: true, explanation: 'Article 36 sets administrative fines up to SAR 5,000,000, with doubling provision for repeat violations within one year.' },
        { id: 'd', text: 'There are no financial fines in Saudi Arabia', isCorrect: false, explanation: 'False.' }
      ],
      pdplArticle: 'PDPL Article 36'
    },
    {
      id: 'q8_2',
      question: 'Under PDPL Article 35, what criminal penalty applies if an individual discloses or transfers Sensitive Data in violation of the law with intent to cause harm or achieve personal gain?',
      options: [
        { id: 'a', text: 'Imprisonment for up to 2 years and/or a fine up to SAR 3,000,000', isCorrect: true, explanation: 'Article 35 criminalizes intentional unlawful disclosure of sensitive data with up to 2 years jail and SAR 3M fine.' },
        { id: 'b', text: 'A formal warning letter only', isCorrect: false, explanation: 'Warning letters apply to minor non-criminal errors.' },
        { id: 'c', text: 'Community service for 10 hours', isCorrect: false, explanation: 'Nonsensical.' },
        { id: 'd', text: 'No criminal penalty exists', isCorrect: false, explanation: 'Criminal penalties are explicitly defined in Article 35.' }
      ],
      pdplArticle: 'PDPL Article 35'
    },
    {
      id: 'q8_3',
      question: 'What powers are granted to authorized SDAIA inspectors during an official compliance inspection under Article 38?',
      options: [
        { id: 'a', text: 'Inspect business premises, audit electronic systems and records, examine equipment, and issue binding orders', isCorrect: true, explanation: 'Article 38 grants SDAIA full authority to enter, inspect, copy records, and halt non-compliant operations.' },
        { id: 'b', text: 'Only read public marketing brochures', isCorrect: false, explanation: 'Inspectors have deep system access rights.' },
        { id: 'c', text: 'Inspectors can only visit if given 3 months advance written appointment', isCorrect: false, explanation: 'Unannounced audits are permitted.' },
        { id: 'd', text: 'Inspectors are limited to reviewing paper documents only', isCorrect: false, explanation: 'Electronic databases and systems are fully inspectable.' }
      ],
      pdplArticle: 'PDPL Article 38'
    },
    {
      id: 'q8_4',
      question: 'Can SDAIA publicly publish a summary of a final judicial judgment or administrative fine issued against a non-compliant Controller ("Naming and Shaming")?',
      options: [
        { id: 'a', text: 'Yes, if authorized by the competent court or regulatory decree, at the expense of the violator', isCorrect: true, explanation: 'Publication of enforcement judgments at the violator’s expense is an authorized enforcement tool.' },
        { id: 'b', text: 'No, all violations remain secret forever', isCorrect: false, explanation: 'Public judgment disclosure is permitted to protect consumers.' },
        { id: 'c', text: 'Only if the violator agrees in writing', isCorrect: false, explanation: 'Violator agreement is not required for enforcement.' },
        { id: 'd', text: 'Only on radio broadcasts', isCorrect: false, explanation: 'Nonsensical.' }
      ],
      pdplArticle: 'PDPL Article 37'
    },
    {
      id: 'q8_5',
      question: 'What happens if a organization commits the SAME PDPL violation twice within a one-year period?',
      options: [
        { id: 'a', text: 'The maximum fine can be doubled by SDAIA under Article 36', isCorrect: true, explanation: 'Article 36 explicitly allows doubling the statutory fine for repeat violations within one year.' },
        { id: 'b', text: 'The second violation is forgiven automatically', isCorrect: false, explanation: 'Repeat violations carry double penalties.' },
        { id: 'c', text: 'The company receives a 50% discount on fines', isCorrect: false, explanation: 'No discounts apply.' },
        { id: 'd', text: 'The law stops applying to the company', isCorrect: false, explanation: 'False.' }
      ],
      pdplArticle: 'PDPL Article 36'
    }
  ]
};
