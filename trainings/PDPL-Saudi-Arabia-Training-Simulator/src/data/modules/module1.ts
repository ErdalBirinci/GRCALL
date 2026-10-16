import { ModuleData } from '../../types';

export const MODULE_1: ModuleData = {
  id: 1,
  title: 'Foundations & Scope of KSA PDPL',
  shortCode: 'MOD-01',
  description: 'Understand Royal Decree M/19, territorial scope, material applicability, and the vital distinction between Personal, Sensitive, and Anonymized Data.',
  estimatedMinutes: 6,
  badgeTitle: 'PDPL Scope Pioneer',
  badgeIcon: '🧭',
  hasMiniGame: true,
  miniGameType: 'classifier',
  panels: [
    {
      id: 'm1_p1',
      panelTitle: 'CHAPTER 1: THE ARRIVAL AT FALCON GLOBAL',
      panelSubtitle: 'Riyadh Business District, KSA — 09:00 AM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd1',
          characterId: 'CEO',
          text: 'Welcome to Falcon Global Tech, Tariq! As our new Chief Privacy Officer, your first challenge is here. SDAIA just enforced the full Executive Regulations of Saudi Arabia PDPL!',
          soundEffect: 'WELCOME!',
          mood: 'authoritative'
        },
        {
          id: 'd2',
          characterId: 'CPO',
          text: 'Thank you, CEO Khaled. Saudi Arabia’s Personal Data Protection Law (Royal Decree M/19 & M/148) is a game changer for consumer trust and corporate compliance.',
          mood: 'neutral'
        },
        {
          id: 'd3',
          characterId: 'MARKETING_DIR',
          text: 'Wait! We are launching our new "Riyadh SuperApp" next week. We collected names, national ID (Iqama/NIN), phone numbers, medical histories, and salary ranges. Is all of that just regular data?',
          soundEffect: 'QUESTION!',
          mood: 'thinking'
        }
      ],
      choices: [
        {
          id: 'c1',
          label: 'Classify National ID and Medical History as "Sensitive Personal Data"',
          description: 'Advise Fatima that National IDs, Health Data, Biometrics, and Financial Data are Sensitive Data under PDPL Article 1 requiring enhanced protection.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -200000, trustChange: 15, badgeUnlock: 'SCOPE_MASTER' },
          feedbackTitle: 'CORRECT! HIGH COMPLIANCE DECISION',
          feedbackText: 'Under PDPL Article 1, National IDs (Iqama/NIN), health records, financial data, and biometrics are classified as Sensitive Personal Data. They require explicit consent and strict encryption.',
          pdplArticleReference: 'PDPL Article 1 & Executive Regulations Section 3'
        },
        {
          id: 'c2',
          label: 'Treat all data fields equally as generic profile information',
          description: 'Tell Fatima to store all data in a single unencrypted database table to save launch time.',
          isCompliant: false,
          impact: { scoreChange: -15, fineRiskChangeSAR: 500000, trustChange: -20 },
          feedbackTitle: 'CRITICAL VIOLATION! HIGH RISK',
          feedbackText: 'Failing to separate Sensitive Personal Data exposes the company to severe regulatory enforcement and fine risks up to SAR 3,000,000 under PDPL Article 35.',
          pdplArticleReference: 'PDPL Article 1, 13 & Article 35'
        }
      ]
    },
    {
      id: 'm1_p2',
      panelTitle: 'THE OVERSEAS SERVER QUESTION',
      panelSubtitle: 'Falcon Tech Tech Lab — 11:30 AM',
      bgPattern: 'bg-sky-50',
      dialogues: [
        {
          id: 'd4',
          characterId: 'DEVELOPER',
          text: 'Hey Tariq! Our mobile app development team is based in Singapore, and our cloud database is hosted in London. Since our servers aren’t physically in Saudi Arabia, does PDPL even apply to us?',
          soundEffect: 'CONFUSED!',
          mood: 'thinking'
        },
        {
          id: 'd5',
          characterId: 'CPO',
          text: 'Let me clarify the Territorial Scope under PDPL Article 2 immediately.',
          mood: 'neutral'
        }
      ],
      choices: [
        {
          id: 'a1',
          label: 'PDPL applies because we process personal data of individuals residing inside KSA',
          description: 'Explain that PDPL Article 2 applies to any processing of personal data of individuals residing in KSA, regardless of where the entity or server is located.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -100000, trustChange: 10 },
          feedbackTitle: 'SPOT ON! TERRITORIAL SCOPE APPLIED',
          feedbackText: 'PDPL Article 2 strictly states that the law applies to any organization inside or outside KSA processing personal data of individuals who reside in the Kingdom.',
          pdplArticleReference: 'PDPL Article 2'
        },
        {
          id: 'a2',
          label: 'Assume foreign servers exempt us from Saudi law',
          description: 'Tell Omar that overseas hosting bypasses KSA jurisdiction entirely.',
          isCompliant: false,
          impact: { scoreChange: -20, fineRiskChangeSAR: 1000000, trustChange: -25 },
          feedbackTitle: 'LEGAL DEFECT! REGULATORY BLINDSPOT',
          feedbackText: 'SDAIA actively enforces extraterritorial jurisdiction. Offshore processors targeting KSA residents without compliance face cross-border blocking and massive administrative fines.',
          pdplArticleReference: 'PDPL Article 2 & Executive Regulations'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q1_1',
      question: 'Which of the following data categories is classified as "Sensitive Personal Data" under KSA PDPL Article 1?',
      options: [
        { id: 'a', text: 'Work email address and corporate office extension', isCorrect: false, explanation: 'Work contact details are general personal data, not sensitive data.' },
        { id: 'b', text: 'Health records, genetic data, biometric scans, and National ID numbers', isCorrect: true, explanation: 'Under Article 1, data revealing health, genetic, biometric, religious, or national identification credentials is classified as Sensitive Data.' },
        { id: 'c', text: 'First name and generic vehicle color', isCorrect: false, explanation: 'Basic demographic data is standard personal data.' },
        { id: 'd', text: 'Anonymized aggregated website traffic stats', isCorrect: false, explanation: 'Truly anonymized data falls outside the scope of PDPL.' }
      ],
      pdplArticle: 'PDPL Article 1'
    },
    {
      id: 'q1_2',
      question: 'An e-commerce business headquartered in Dubai targets Saudi residents in Riyadh. Does KSA PDPL apply to them?',
      options: [
        { id: 'a', text: 'No, because the business is registered in the UAE', isCorrect: false, explanation: 'Registration location does not exempt entities processing data of Saudi residents.' },
        { id: 'b', text: 'Yes, because PDPL Article 2 has extraterritorial scope over any processing of KSA residents’ data', isCorrect: true, explanation: 'Article 2 applies to any entity inside or outside KSA processing personal data of KSA residents.' },
        { id: 'c', text: 'Only if the company opens a physical office in Saudi Arabia', isCorrect: false, explanation: 'Physical presence is not required for PDPL applicability.' },
        { id: 'd', text: 'Only if transactions exceed 10 million SAR annually', isCorrect: false, explanation: 'There is no revenue threshold for PDPL scope.' }
      ],
      pdplArticle: 'PDPL Article 2'
    },
    {
      id: 'q1_3',
      question: 'What is the main regulatory authority overseeing PDPL enforcement in Saudi Arabia?',
      options: [
        { id: 'a', text: 'SDAIA (Saudi Data and AI Authority)', isCorrect: true, explanation: 'SDAIA (along with its competent arm NDMO) is the primary regulatory authority supervising PDPL compliance.' },
        { id: 'b', text: 'Ministry of Commerce', isCorrect: false, explanation: 'MoC regulates commerce, but SDAIA regulates data protection.' },
        { id: 'c', text: 'Saudi Central Bank (SAMA)', isCorrect: false, explanation: 'SAMA regulates financial sector, but SDAIA oversees overall PDPL.' },
        { id: 'd', text: 'Communications, Space & Technology Commission (CST)', isCorrect: false, explanation: 'CST oversees telecom, whereas SDAIA oversees data protection.' }
      ],
      pdplArticle: 'PDPL Article 1 & 38'
    },
    {
      id: 'q1_4',
      question: 'Does PDPL apply to an individual keeping a personal contact list on their private smartphone for non-commercial personal calls?',
      options: [
        { id: 'a', text: 'Yes, every individual must maintain a RoPA for their contact book', isCorrect: false, explanation: 'Individual domestic use is explicitly exempt under Article 3.' },
        { id: 'b', text: 'No, personal and domestic use by individuals is exempt under Article 3', isCorrect: true, explanation: 'Article 3 exempts purely personal and family domestic processing.' },
        { id: 'c', text: 'Yes, but only if they have more than 100 contacts', isCorrect: false, explanation: 'No contact count threshold exists in Article 3.' },
        { id: 'd', text: 'Only if contacts are shared via social media', isCorrect: false, explanation: 'Domestic scope applies regardless.' }
      ],
      pdplArticle: 'PDPL Article 3'
    },
    {
      id: 'q1_5',
      question: 'When personal data is converted into a format where individuals can no longer be identified by any reasonably available means, what is this called?',
      options: [
        { id: 'a', text: 'Pseudonymization', isCorrect: false, explanation: 'Pseudonymization still allows re-identification with additional separate keys.' },
        { id: 'b', text: 'Anonymization', isCorrect: true, explanation: 'Anonymization permanently strips individual identity so re-identification is impossible.' },
        { id: 'c', text: 'Data Sanitization', isCorrect: false, explanation: 'Sanitization refers to security wipe, whereas anonymization removes linkability.' },
        { id: 'd', text: 'Data Minimization', isCorrect: false, explanation: 'Data minimization refers to collecting only necessary fields.' }
      ],
      pdplArticle: 'PDPL Article 1 & Executive Regulations'
    }
  ]
};
