import { ModuleData, QuizQuestion } from '../../types';

export const CAPSTONE_MODULE: ModuleData = {
  id: 9,
  title: 'Capstone: Executive PDPL Master Audit & Certification',
  shortCode: 'MOD-09',
  description: 'Demonstrate total mastery across all 8 modules in a comprehensive final boardroom audit and a 20-question certification exam.',
  estimatedMinutes: 10,
  badgeTitle: 'PDPL Grand Compliance Specialist',
  badgeIcon: '🎓',
  panels: [
    {
      id: 'm9_p1',
      panelTitle: 'CAPSTONE CHAPTER: THE BOARDROOM GRAND EXAMINATION',
      panelSubtitle: 'Falcon Headquarters Boardroom — Riyadh — 05:00 PM',
      bgPattern: 'halftone-green',
      dialogues: [
        {
          id: 'd80',
          characterId: 'CEO',
          text: 'Tariq! The Executive Board, SDAIA Inspector Mona, and our overseas partners are gathered here. You have led Falcon Global through full PDPL transformation!',
          soundEffect: 'FINAL AUDIT!',
          mood: 'authoritative'
        },
        {
          id: 'd81',
          characterId: 'SDAIA_INSPECTOR',
          text: 'Chief Privacy Officer Tariq! Before issuing Falcon Global its official SDAIA PDPL Compliance Seal and granting you your Professional Certification, you must pass the Comprehensive Master Exam!',
          soundEffect: 'THE FINAL TEST!',
          mood: 'authoritative'
        },
        {
          id: 'd82',
          characterId: 'CPO',
          text: 'I am ready, Inspector Mona! Our systems, RoPA, DPIAs, breach protocols, and cross-border transfer controls adhere fully to Royal Decree M/19.',
          mood: 'happy'
        }
      ],
      choices: [
        {
          id: 'm9_c1',
          label: 'Commence the Master Certification Examination',
          description: 'Answer 20 comprehensive scenario-based questions covering every aspect of Saudi PDPL.',
          isCompliant: true,
          impact: { scoreChange: 20, fineRiskChangeSAR: -500000, trustChange: 25 },
          feedbackTitle: 'EXAM COMMENCED!',
          feedbackText: 'Achieve a score of 75% or higher on this comprehensive 20-question exam to earn your official PDPL Compliance Specialist Certificate.',
          pdplArticleReference: 'PDPL Royal Decree M/19 & M/148'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q9_1',
      question: 'Which Royal Decree formally enacted the Personal Data Protection Law (PDPL) in Saudi Arabia?',
      options: [
        { id: 'a', text: 'Royal Decree No. M/19 (and amended under M/148)', isCorrect: true, explanation: 'PDPL was enacted under Royal Decree No. M/19 and subsequently updated by Royal Decree M/148.' },
        { id: 'b', text: 'Royal Decree No. M/999', isCorrect: false, explanation: 'Incorrect.' },
        { id: 'c', text: 'Executive Order 404', isCorrect: false, explanation: 'Incorrect.' },
        { id: 'd', text: 'Labor Law Decree 51', isCorrect: false, explanation: 'Incorrect.' }
      ],
      pdplArticle: 'PDPL Royal Decree M/19'
    },
    {
      id: 'q9_2',
      question: 'Under PDPL Article 2, if a German tech startup processes health data of residents living in Riyadh, does Saudi PDPL apply to them?',
      options: [
        { id: 'a', text: 'No, because the startup is in Germany', isCorrect: false, explanation: 'Article 2 applies extraterritorially.' },
        { id: 'b', text: 'Yes, because PDPL applies to any processing of personal data belonging to individuals residing in KSA, regardless of entity location', isCorrect: true, explanation: 'Extraterritorial jurisdiction applies when targeting residents in KSA.' },
        { id: 'c', text: 'Only if the German startup uses Saudi Riyals for currency', isCorrect: false, explanation: 'Currency is irrelevant.' },
        { id: 'd', text: 'Only if Germany and Saudi Arabia have signed a bilateral treaty', isCorrect: false, explanation: 'Treaty is not required for scope.' }
      ],
      pdplArticle: 'PDPL Article 2'
    },
    {
      id: 'q9_3',
      question: 'Which of the following is explicitly classified as SENSITIVE Personal Data under Article 1?',
      options: [
        { id: 'a', text: 'First name, last name, and office telephone extension', isCorrect: false, explanation: 'Basic personal data.' },
        { id: 'b', text: 'Health records, biometrics, genetic profiles, and National ID (Iqama/NIN) numbers', isCorrect: true, explanation: 'Health, biometrics, genetics, religious, criminal, and ID numbers are Sensitive Data.' },
        { id: 'c', text: 'Preferred coffee order', isCorrect: false, explanation: 'Not sensitive data.' },
        { id: 'd', text: 'Public twitter handle', isCorrect: false, explanation: 'Not sensitive data.' }
      ],
      pdplArticle: 'PDPL Article 1'
    },
    {
      id: 'q9_4',
      question: 'What is required for consent to be legally VALID under PDPL Article 6?',
      options: [
        { id: 'a', text: 'It can be bundled into general terms and conditions with pre-checked boxes', isCorrect: false, explanation: 'Pre-checked boxes are invalid.' },
        { id: 'b', text: 'It must be explicit, freely given, informed, specific, and revocable at any time', isCorrect: true, explanation: 'Article 6 mandates active, explicit, informed, and revocable opt-in.' },
        { id: 'c', text: 'It must be renewed every Monday morning', isCorrect: false, explanation: 'Nonsensical.' },
        { id: 'd', text: 'It is valid even if forced upon the user to access core services', isCorrect: false, explanation: 'Forced consent is void.' }
      ],
      pdplArticle: 'PDPL Article 6'
    },
    {
      id: 'q9_5',
      question: 'What is the general statutory deadline for fulfilling a Data Subject Access Request (DSAR) under Executive Regulations?',
      options: [
        { id: 'a', text: '30 calendar days (extendable by an additional 30 days for complex requests with written notice)', isCorrect: true, explanation: '30 days standard + max 30-day extension with written justification.' },
        { id: 'b', text: '24 hours', isCorrect: false, explanation: 'Too short.' },
        { id: 'c', text: '6 months', isCorrect: false, explanation: 'Too long.' },
        { id: 'd', text: '1 year', isCorrect: false, explanation: 'Non-compliant.' }
      ],
      pdplArticle: 'PDPL Article 4'
    },
    {
      id: 'q9_6',
      question: 'Under what scenario can a Controller lawfully REJECT an individual’s request for data erasure?',
      options: [
        { id: 'a', text: 'If the data is required to be retained under another statutory KSA law (e.g. ZATCA tax laws or SAMA financial regulations)', isCorrect: true, explanation: 'Statutory legal retention duties override erasure requests.' },
        { id: 'b', text: 'If erasing the data is inconvenient for the database admin', isCorrect: false, explanation: 'Convenience is not a ground for rejection.' },
        { id: 'c', text: 'If the customer cancelled their monthly subscription', isCorrect: false, explanation: 'Cancellation does not block erasure.' },
        { id: 'd', text: 'Erasure requests can never be rejected under any circumstances', isCorrect: false, explanation: 'Exceptions exist.' }
      ],
      pdplArticle: 'PDPL Article 4 & Executive Regulations'
    },
    {
      id: 'q9_7',
      question: 'When a Data Breach occurs, within how many hours must the Controller notify SDAIA under PDPL Article 14?',
      options: [
        { id: 'a', text: 'Within 72 hours of becoming aware of the breach', isCorrect: true, explanation: 'PDPL Article 14 mandates 72 hours for SDAIA breach notification.' },
        { id: 'b', text: 'Within 14 days', isCorrect: false, explanation: 'Too late.' },
        { id: 'c', text: 'Within 30 days', isCorrect: false, explanation: 'Too late.' },
        { id: 'd', text: 'Only after the annual audit', isCorrect: false, explanation: 'Too late.' }
      ],
      pdplArticle: 'PDPL Article 14'
    },
    {
      id: 'q9_8',
      question: 'When must affected DATA SUBJECTS be notified of a security breach under Article 15?',
      options: [
        { id: 'a', text: 'When the breach causes high risk or serious harm to their personal rights, financial security, or privacy', isCorrect: true, explanation: 'Article 15 triggers subject notification when high risk/harm is present.' },
        { id: 'b', text: 'For every single routine spam email received', isCorrect: false, explanation: 'Low-risk events do not mandate notification.' },
        { id: 'c', text: 'Only if reported by local television news', isCorrect: false, explanation: 'Media is irrelevant.' },
        { id: 'd', text: 'Data subjects never need to be notified', isCorrect: false, explanation: 'False.' }
      ],
      pdplArticle: 'PDPL Article 15'
    },
    {
      id: 'q9_9',
      question: 'What agreement MUST be executed between a Data Controller and a third-party Processor before sharing personal data under Article 18?',
      options: [
        { id: 'a', text: 'A binding written Data Processing Agreement (DPA)', isCorrect: true, explanation: 'Article 18 mandates a binding written DPA specifying instructions and security duties.' },
        { id: 'b', text: 'A verbal promise', isCorrect: false, explanation: 'Verbal promises are invalid.' },
        { id: 'c', text: 'A marketing sponsorship deal', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'd', text: 'No contract is required', isCorrect: false, explanation: 'Mandatory.' }
      ],
      pdplArticle: 'PDPL Article 18'
    },
    {
      id: 'q9_10',
      question: 'What is a Record of Processing Activities (RoPA) under PDPL Article 17?',
      options: [
        { id: 'a', text: 'A comprehensive register documenting all processing purposes, data categories, retention periods, recipients, and security safeguards', isCorrect: true, explanation: 'RoPA under Article 17 is the central compliance inventory.' },
        { id: 'b', text: 'A list of corporate credit card receipts', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'c', text: 'A software bug tracking board', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'd', text: 'An attendance log for office visitors', isCorrect: false, explanation: 'Irrelevant.' }
      ],
      pdplArticle: 'PDPL Article 17'
    },
    {
      id: 'q9_11',
      question: 'When is a Data Protection Impact Assessment (DPIA) MANDATORY under Article 12?',
      options: [
        { id: 'a', text: 'When initiating high-risk processing operations (e.g. large-scale sensitive data, biometrics, systematic profiling)', isCorrect: true, explanation: 'Article 12 mandates DPIAs for high-risk operations.' },
        { id: 'b', text: 'Only when hiring a new office receptionist', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'c', text: 'DPIAs are optional and never required', isCorrect: false, explanation: 'Mandatory for high risk.' },
        { id: 'd', text: 'Only for non-profit charities', isCorrect: false, explanation: 'Applies to all high-risk controllers.' }
      ],
      pdplArticle: 'PDPL Article 12'
    },
    {
      id: 'q9_12',
      question: 'Which cross-border transfer mechanism allows international data export to non-adequate countries under Article 19?',
      options: [
        { id: 'a', text: 'Standard Contractual Clauses (SCCs) approved by SDAIA or Binding Corporate Rules (BCRs)', isCorrect: true, explanation: 'Article 19 permits transfers under approved SCCs or BCRs alongside a Transfer Risk Assessment.' },
        { id: 'b', text: 'Unapproved email attachments', isCorrect: false, explanation: 'Invalid.' },
        { id: 'c', text: 'Informal verbal agreements', isCorrect: false, explanation: 'Invalid.' },
        { id: 'd', text: 'Sending data through encrypted USB drives in checked luggage', isCorrect: false, explanation: 'Invalid.' }
      ],
      pdplArticle: 'PDPL Article 19 & Transfer Regulations'
    },
    {
      id: 'q9_13',
      question: 'What is required under Article 11 before sending direct promotional marketing SMS or emails to consumers in Saudi Arabia?',
      options: [
        { id: 'a', text: 'Prior opt-in consent and a clear opt-out mechanism in every message', isCorrect: true, explanation: 'Opt-in consent and clear opt-out mechanisms are mandatory under Article 11.' },
        { id: 'b', text: 'Purchasing pre-made marketing lists from third parties', isCorrect: false, explanation: 'Purchasing unverified lists is non-compliant.' },
        { id: 'c', text: 'Pre-ticking consent boxes on user registration', isCorrect: false, explanation: 'Pre-ticked boxes are void.' },
        { id: 'd', text: 'No consent is needed if sent on Saudi National Day', isCorrect: false, explanation: 'Holidays do not waive legal consent requirements.' }
      ],
      pdplArticle: 'PDPL Article 11'
    },
    {
      id: 'q9_14',
      question: 'Under PDPL Article 20, how must Health Data be handled by medical entities?',
      options: [
        { id: 'a', text: 'Strictly restricted to medical provision or public health threats, subject to confidentiality safeguards', isCorrect: true, explanation: 'Article 20 imposes strict safeguards and purpose limitations on health records.' },
        { id: 'b', text: 'Health data can be sold to insurance advertisers without user knowledge', isCorrect: false, explanation: 'Selling health data is illegal.' },
        { id: 'c', text: 'Health data has no special protection under Saudi law', isCorrect: false, explanation: 'False.' },
        { id: 'd', text: 'Health data can be stored in public cloud pastebins', isCorrect: false, explanation: 'Severe violation.' }
      ],
      pdplArticle: 'PDPL Article 20'
    },
    {
      id: 'q9_15',
      question: 'What is the MAXIMUM administrative fine for PDPL violations under Article 36?',
      options: [
        { id: 'a', text: 'Up to SAR 5,000,000 (five million Saudi Riyals), doubled for repeat offenses within one year', isCorrect: true, explanation: 'Article 36 sets administrative fine caps at 5 Million SAR.' },
        { id: 'b', text: 'Up to SAR 10,000', isCorrect: false, explanation: 'Too low.' },
        { id: 'c', text: 'SAR 100,000', isCorrect: false, explanation: 'Too low.' },
        { id: 'd', text: 'There are no financial penalties', isCorrect: false, explanation: 'False.' }
      ],
      pdplArticle: 'PDPL Article 36'
    },
    {
      id: 'q9_16',
      question: 'Under PDPL Article 35, what criminal penalty applies for disclosing or transferring Sensitive Data unlawfully for gain or with intent to cause harm?',
      options: [
        { id: 'a', text: 'Imprisonment for up to 2 years and/or a fine up to SAR 3,000,000', isCorrect: true, explanation: 'Article 35 penalizes unlawful disclosure of sensitive data with up to 2 years prison and SAR 3M fine.' },
        { id: 'b', text: 'A verbal warning', isCorrect: false, explanation: 'Incorrect.' },
        { id: 'c', text: '5 hours of online community service', isCorrect: false, explanation: 'Incorrect.' },
        { id: 'd', text: 'No criminal penalties exist', isCorrect: false, explanation: 'Incorrect.' }
      ],
      pdplArticle: 'PDPL Article 35'
    },
    {
      id: 'q9_17',
      question: 'What authority do SDAIA inspectors have during an unannounced compliance audit under Article 38?',
      options: [
        { id: 'a', text: 'Full authority to inspect premises, examine systems/databases, copy records, and issue binding orders', isCorrect: true, explanation: 'Article 38 empowers SDAIA inspectors to inspect, audit, copy records, and issue orders.' },
        { id: 'b', text: 'Inspectors can only look at website homepages', isCorrect: false, explanation: 'Inspectors have full system access.' },
        { id: 'c', text: 'Inspectors are barred from entering data centers', isCorrect: false, explanation: 'Inspectors can audit data centers.' },
        { id: 'd', text: 'Inspectors require approval from every employee before asking questions', isCorrect: false, explanation: 'Nonsensical.' }
      ],
      pdplArticle: 'PDPL Article 38'
    },
    {
      id: 'q9_18',
      question: 'What is the role of a Data Protection Officer (DPO) appointed under PDPL Article 16?',
      options: [
        { id: 'a', text: 'To oversee privacy compliance, advise management, act as contact point for SDAIA, and operate independently without conflict of interest', isCorrect: true, explanation: 'Article 16 requires independent compliance oversight and point of contact duties.' },
        { id: 'b', text: 'To maximize corporate marketing leads', isCorrect: false, explanation: 'Conflict of interest.' },
        { id: 'c', text: 'To handle office security guards schedules', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'd', text: 'To manage social media ad spending', isCorrect: false, explanation: 'Conflict of interest.' }
      ],
      pdplArticle: 'PDPL Article 16'
    },
    {
      id: 'q9_19',
      question: 'If personal data is processed for a secondary new purpose that was NOT part of the original privacy notice, what must the Controller do?',
      options: [
        { id: 'a', text: 'Obtain a fresh lawful basis (e.g. explicit consent or statutory authorization) and update the privacy notice', isCorrect: true, explanation: 'Processing for new secondary purposes requires a valid legal basis under Article 5 and transparent notice under Article 9.' },
        { id: 'b', text: 'Proceed quietly without telling anyone', isCorrect: false, explanation: 'Purpose limitation violation under Article 8.' },
        { id: 'c', text: 'Charge the user a secondary processing fee', isCorrect: false, explanation: 'Unlawful fee.' },
        { id: 'd', text: 'Delete all previous data logs', isCorrect: false, explanation: 'Irrelevant.' }
      ],
      pdplArticle: 'PDPL Article 5, 8 & 9'
    },
    {
      id: 'q9_20',
      question: 'Why is maintaining technical encryption (AES-256 at rest and TLS 1.3 in transit) critical under PDPL Article 13?',
      options: [
        { id: 'a', text: 'It enforces data confidentiality, prevents unauthorized access, and mitigates breach risks under SDAIA security guidelines', isCorrect: true, explanation: 'Encryption under Article 13 is a fundamental technical security mandate protecting data confidentiality.' },
        { id: 'b', text: 'It makes database searches 100 times faster', isCorrect: false, explanation: 'Encryption is for security, not search speed.' },
        { id: 'c', text: 'It allows bypassing SDAIA audits', isCorrect: false, explanation: 'Encryption does not bypass audits.' },
        { id: 'd', text: 'It reduces internet electricity bills', isCorrect: false, explanation: 'Nonsensical.' }
      ],
      pdplArticle: 'PDPL Article 13'
    }
  ]
};
