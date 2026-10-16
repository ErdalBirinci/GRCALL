import { ModuleData } from '../../types';

export const MODULE_2: ModuleData = {
  id: 2,
  title: 'Lawful Bases & Explicit Consent Rules',
  shortCode: 'MOD-02',
  description: 'Master the 5 lawful bases for processing under Article 5 and the strict rules for freely given, explicit, revocable consent under Article 6.',
  estimatedMinutes: 6,
  badgeTitle: 'Explicit Consent Guardian',
  badgeIcon: '✍️',
  panels: [
    {
      id: 'm2_p1',
      panelTitle: 'CHAPTER 2: THE MARKETING CAMPAIGN CONUNDRUM',
      panelSubtitle: 'Falcon Marketing Department — 02:00 PM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd10',
          characterId: 'MARKETING_DIR',
          text: 'Tariq! We just bought a database of 250,000 phone numbers across Riyadh and Jeddah. We plan to pre-check "I agree to receive daily promotional SMS" on our app registration form!',
          soundEffect: 'OBJECTION!',
          mood: 'happy'
        },
        {
          id: 'd11',
          characterId: 'CPO',
          text: 'Stop right there, Fatima! Pre-checked boxes and purchased unverified contact lists violate PDPL Article 5 & 6 and Article 11 direct marketing rules!',
          mood: 'authoritative'
        },
        {
          id: 'd12',
          characterId: 'DEVELOPER',
          text: 'Wait, so if a user unchecks the marketing box, can we block them from registering on our app altogether?',
          soundEffect: 'WAIT!',
          mood: 'thinking'
        }
      ],
      choices: [
        {
          id: 'm2_c1',
          label: 'Require un-ticked explicit opt-in checkboxes without bundling or coercion',
          description: 'Ensure marketing consent is separate, voluntary, active, and clearly explained. Unsubscribing must not block basic app usage.',
          isCompliant: true,
          impact: { scoreChange: 15, fineRiskChangeSAR: -300000, trustChange: 20, badgeUnlock: 'CONSENT_CHAMPION' },
          feedbackTitle: 'PERFECT COMPLIANCE ARCHITECTURE!',
          feedbackText: 'Under PDPL Article 6, consent must be explicitly given through affirmative action (active opt-in). Bundling consent into general T&Cs or conditioning core services on marketing consent is strictly prohibited.',
          pdplArticleReference: 'PDPL Article 5, 6 & Article 11'
        },
        {
          id: 'm2_c2',
          label: 'Keep boxes pre-ticked and force consent to register',
          description: 'Argue that customers tacitly consent by creating an account.',
          isCompliant: false,
          impact: { scoreChange: -20, fineRiskChangeSAR: 750000, trustChange: -30 },
          feedbackTitle: 'ILLEGAL CONSENT BUNDLING!',
          feedbackText: 'Pre-ticked boxes do NOT constitute valid consent under SDAIA Executive Regulations. Inactive silence or forced checkboxes render consent legally void and invite severe administrative penalties.',
          pdplArticleReference: 'PDPL Article 6'
        }
      ]
    },
    {
      id: 'm2_p2',
      panelTitle: 'BEYOND CONSENT: LAWFUL BASES IN ACTION',
      panelSubtitle: 'Executive Boardroom — 04:15 PM',
      bgPattern: 'bg-amber-50',
      dialogues: [
        {
          id: 'd13',
          characterId: 'CEO',
          text: 'Tariq, if a customer buys an item on credit from our store, do we need their explicit consent every single time we send them an invoice or process their monthly installment payment?',
          mood: 'thinking'
        },
        {
          id: 'd14',
          characterId: 'CPO',
          text: 'No, CEO Khaled! Processing for contractual performance is a distinct legal basis under Article 5.',
          mood: 'neutral'
        }
      ],
      choices: [
        {
          id: 'm2_c2_1',
          label: 'Rely on "Contractual Obligation" for billing and "Explicit Consent" for marketing',
          description: 'Separate contractual data needs from promotional processing. Map each purpose to its proper legal basis.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -100000, trustChange: 10 },
          feedbackTitle: 'EXCELLENT DATA MAPPING!',
          feedbackText: 'Article 5 identifies 5 legal bases: Consent, Statutory Duty, Contractual Performance, Vital Interests, and Legitimate Interest. Processing payment to fulfill a contract relies on contractual necessity.',
          pdplArticleReference: 'PDPL Article 5'
        },
        {
          id: 'm2_c2_2',
          label: 'Ask for fresh consent for every routine transaction step',
          description: 'Bombard the user with consent popups for standard receipt generation.',
          isCompliant: false,
          impact: { scoreChange: -5, fineRiskChangeSAR: 0, trustChange: -10 },
          feedbackTitle: 'SUB-OPTIMAL DESIGN',
          feedbackText: 'While not illegal, over-asking for consent where a contract or law already provides a legal basis causes consent fatigue and operational bottlenecks.',
          pdplArticleReference: 'PDPL Article 5'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q2_1',
      question: 'Which of the following conditions is MANDATORY for consent to be valid under PDPL Article 6?',
      options: [
        { id: 'a', text: 'It can be implied through silence or pre-ticked checkboxes', isCorrect: false, explanation: 'Pre-ticked boxes are strictly invalid under Article 6.' },
        { id: 'b', text: 'It must be explicitly given, freely informed, and revocable at any time without penalty', isCorrect: true, explanation: 'Article 6 mandates active, freely given, explicit opt-in that can be withdrawn easily.' },
        { id: 'c', text: 'It must be witnessed by a public notary in Saudi Arabia', isCorrect: false, explanation: 'Notarization is not required.' },
        { id: 'd', text: 'It remains valid forever even if the user deletes their account', isCorrect: false, explanation: 'Consent can be revoked by the user at any time.' }
      ],
      pdplArticle: 'PDPL Article 6'
    },
    {
      id: 'q2_2',
      question: 'Under PDPL Article 5, which of the following is a recognized lawful basis for data processing OTHER than consent?',
      options: [
        { id: 'a', text: 'Maximizing marketing profits for shareholders', isCorrect: false, explanation: 'Profit maximization is not a legal basis.' },
        { id: 'b', text: 'Fulfillment of a contractual obligation to which the data subject is a party', isCorrect: true, explanation: 'Article 5 explicitly lists contractual performance as a valid lawful basis.' },
        { id: 'c', text: 'Curiosity of software development engineers', isCorrect: false, explanation: 'Internal curiosity is not a valid legal basis.' },
        { id: 'd', text: 'Unilateral commercial convenience', isCorrect: false, explanation: 'Commercial convenience is invalid.' }
      ],
      pdplArticle: 'PDPL Article 5'
    },
    {
      id: 'q2_3',
      question: 'Can an organization rely on "Legitimate Interest" to process Sensitive Personal Data (such as medical or biometric records)?',
      options: [
        { id: 'a', text: 'Yes, legitimate interest covers all data types equally', isCorrect: false, explanation: 'Legitimate interest explicitly excludes sensitive personal data under Executive Regulations.' },
        { id: 'b', text: 'No, Executive Regulations explicitly prohibit using Legitimate Interest as a basis for Sensitive Data', isCorrect: true, explanation: 'Sensitive data processing requires explicit statutory authority or explicit consent.' },
        { id: 'c', text: 'Yes, provided the CEO signs an internal memo', isCorrect: false, explanation: 'Internal memos cannot override PDPL regulations.' },
        { id: 'd', text: 'Only if the data subject is an employee', isCorrect: false, explanation: 'Employee sensitive data still requires strict lawful grounds.' }
      ],
      pdplArticle: 'PDPL Article 5 & Executive Regulations'
    },
    {
      id: 'q2_4',
      question: 'If a user withdraws their consent for receiving promotional emails, what must the Controller do under Article 6?',
      options: [
        { id: 'a', text: 'Charge a 50 SAR cancellation fee before stopping emails', isCorrect: false, explanation: 'Consent withdrawal must be free of charge.' },
        { id: 'b', text: 'Immediately cease promotional processing for that individual without detriment to core services', isCorrect: true, explanation: 'Article 6 mandates immediate cessation upon consent withdrawal without penalty.' },
        { id: 'c', text: 'Continue sending emails for 6 more months', isCorrect: false, explanation: 'Processing must stop promptly.' },
        { id: 'd', text: 'Delete all billing history and past invoices of the user', isCorrect: false, explanation: 'Past legal billing history retained under statutory recordkeeping laws is not deleted.' }
      ],
      pdplArticle: 'PDPL Article 6'
    },
    {
      id: 'q2_5',
      question: 'What is the rule regarding direct commercial communication (marketing SMS/Email) under PDPL Article 11?',
      options: [
        { id: 'a', text: 'Commercial communication is permitted without consent if sent during business hours', isCorrect: false, explanation: 'Timing does not waive consent requirements.' },
        { id: 'b', text: 'Prior explicit consent is required, and every message must provide an easy, clear opt-out mechanism', isCorrect: true, explanation: 'Article 11 strictly requires opt-in consent and visible opt-out instructions.' },
        { id: 'c', text: 'Consent is only needed for international contacts', isCorrect: false, explanation: 'Applies to all KSA residents.' },
        { id: 'd', text: 'Marketing is entirely illegal in Saudi Arabia', isCorrect: false, explanation: 'Marketing is legal when compliant with opt-in and transparency rules.' }
      ],
      pdplArticle: 'PDPL Article 11'
    }
  ]
};
