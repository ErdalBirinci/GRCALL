import { TrainingChapter, QuizQuestion, InteractiveScenario, GlossaryTerm, Badge } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-novice',
    title: 'Cyber Rookie',
    description: 'Completed Issue #1: Foundations of the IT Act 2000',
    icon: 'ShieldAlert',
    category: 'chapter',
    unlocked: false,
  },
  {
    id: 'badge-hacker-hunter',
    title: 'Hacker Hunter',
    description: 'Mastered Sections 66, 66C & 66D cyber offenses',
    icon: 'Target',
    category: 'chapter',
    unlocked: false,
  },
  {
    id: 'badge-intermediary',
    title: 'Shield of Safe Harbour',
    description: 'Learned Section 79 Intermediary Liability & Due Diligence',
    icon: 'Lock',
    category: 'chapter',
    unlocked: false,
  },
  {
    id: 'badge-dpdp-guardian',
    title: 'DPDP Guardian',
    description: 'Mastered the Digital Personal Data Protection Act 2023 principles',
    icon: 'UserCheck',
    category: 'chapter',
    unlocked: false,
  },
  {
    id: 'badge-consent-master',
    title: 'Consent Maestro',
    description: 'Completed Chapter 4 on Notice, Consent, and Data Principal Rights',
    icon: 'CheckCircle2',
    category: 'chapter',
    unlocked: false,
  },
  {
    id: 'badge-board-pro',
    title: 'Boardroom Barrister',
    description: 'Navigated DPBI penalties and cross-border data transfer rules (Issue #6)',
    icon: 'Scale',
    category: 'chapter',
    unlocked: false,
  },
  {
    id: 'badge-quiz-ace',
    title: 'Quiz Grandmaster',
    description: 'Scored 100% on 15 rigorous Indian Cyber Law exam questions',
    icon: 'Award',
    category: 'quiz',
    unlocked: false,
  },
  {
    id: 'badge-supreme-master',
    title: 'Supreme Cyber Judge',
    description: 'Completed all 6 issues, audits, and scored top marks in the simulation!',
    icon: 'Crown',
    category: 'master',
    unlocked: false,
  }
];

export const TRAINING_CHAPTERS: TrainingChapter[] = [
  {
    id: 'issue-1',
    issueNumber: 1,
    title: 'The Genesis & The Breach',
    subtitle: 'IT Act 2000, Electronic Records, and Section 43 (Damage to Computer Systems)',
    coverImageTheme: 'from-blue-600 to-indigo-900',
    themeColor: 'blue',
    estimatedMinutes: 8,
    summary: 'Dive into the digital streets of Neo-Mumbai where Inspector Sharma and Detective Priya investigate a midnight corporate data theft using the Information Technology Act, 2000.',
    learningObjectives: [
      'Understand the scope and applicability of the IT Act, 2000 (Section 1 & 2)',
      'Recognize legal recognition of electronic records and digital signatures (Sections 3-5)',
      'Master civil liabilities and compensation under Section 43 for unauthorized data access and malware attacks'
    ],
    panels: [
      {
        id: 'p1-1',
        speaker: 'Inspector Sharma',
        speakerRole: 'Cyber Cell Head',
        avatarIcon: 'ShieldAlert',
        dialogue: 'Hold it right there, Malware Mac! You thought encrypting Apex Corp servers at 3:00 AM would hide your digital footprint? Section 43 of the Information Technology Act, 2000 has your name on it!',
        caption: 'NEO-MUMBAI POLICE CYBER WING - 03:14 AM',
        soundEffect: 'BZZZT! CRASH!',
        visualType: 'hero',
        legalNote: 'IT Act Section 43 penalizes downloading, copying, extracting data, introducing malware, or damaging computer systems without permission, making offenders liable for damages up to ₹1 Crore.'
      },
      {
        id: 'p1-2',
        speaker: 'Malware Mac',
        speakerRole: 'Cybercriminal',
        avatarIcon: 'Terminal',
        dialogue: 'You are too late, Inspector! The servers are wiped, backups are encrypted, and everything is on the dark web! Besides, this is just a virtual breach in the cloud!',
        soundEffect: 'TYPING FURY',
        visualType: 'action'
      },
      {
        id: 'p1-3',
        speaker: 'Detective Priya',
        speakerRole: 'Privacy Investigator',
        avatarIcon: 'UserCheck',
        dialogue: 'Think again, Mac. Section 3 and Section 4 of the IT Act give full legal recognition to electronic records, digital signatures, and electronic governance. Your server logs are admissible in an Indian court of law under the Bharatiya Sakshya Adhiniyam (Indian Evidence Act).',
        visualType: 'dialogue',
        legalNote: 'Sections 3, 4, and 5 of the IT Act validate electronic communications, records, and electronic signatures, equating them with paper and ink.'
      },
      {
        id: 'p1-4',
        speaker: 'Inspector Sharma',
        speakerRole: 'Cyber Cell Head',
        avatarIcon: 'ShieldAlert',
        dialogue: 'And under Section 43(a) through (i), unauthorized access, downloading of data, and computer contamination are civil wrongs attracting heavy compensation. Let us see how your crypto wallet handles a ₹5 Crore civil damage claim!',
        soundEffect: 'CLICK! CUFFED!',
        visualType: 'legal',
        legalNote: 'Section 43 empowers the Adjudicating Officer to award compensation by way of damages to the affected person for unauthorized access, data theft, and denial of access.'
      }
    ],
    decisionPoint: {
      question: 'Scenario Check: A disgruntled ex-employee secretly copies client database files onto a thumb drive before leaving. Under which provision of the IT Act 2000 is this primarily actionable?',
      scenario: 'Apex Corp discovers sensitive client database extraction by an insider.',
      choices: [
        {
          id: 'c1',
          text: 'Section 43 (Damage to computer, computer system, etc., and downloading data without permission)',
          isCorrect: true,
          feedback: 'Spot on! Section 43 explicitly covers downloading, copying, or extracting data from any computer system without permission.',
          xpReward: 100
        },
        {
          id: 'c2',
          text: 'Section 3 (Legal recognition of electronic records)',
          isCorrect: false,
          feedback: 'Incorrect. Section 3 deals with how electronic records are recognized legally, not unauthorized data extraction.',
          xpReward: 10
        },
        {
          id: 'c3',
          text: 'Section 1 (Short title, extent, and commencement)',
          isCorrect: false,
          feedback: 'Incorrect. Section 1 only defines the territorial scope of the Act.',
          xpReward: 10
        }
      ]
    }
  },
  {
    id: 'issue-2',
    issueNumber: 2,
    title: 'The Dark Web Syndicate',
    subtitle: 'IT Act Sections 66, 66C (Identity Theft), 66D (Cheating by Personation), and 67 (Obscenity)',
    coverImageTheme: 'from-purple-700 to-slate-900',
    themeColor: 'purple',
    estimatedMinutes: 9,
    summary: 'The investigation deepens as Inspector Sharma and Detective Priya trace stolen digital identities and phishing scams across state borders, tackling serious cybercrimes carrying imprisonment.',
    learningObjectives: [
      'Differentiate between civil liabilities (Sec 43) and criminal offenses (Sec 66 onwards)',
      'Analyze Section 66C (Identity Theft) and Section 66D (Cheating by Personation using computer resource)',
      'Understand penalties for publishing obscene material (Section 67) and sexually explicit acts (Section 67A & 67B)'
    ],
    panels: [
      {
        id: 'p2-1',
        speaker: 'Detective Priya',
        speakerRole: 'Privacy Investigator',
        avatarIcon: 'UserCheck',
        dialogue: 'Look at this phishing portal, Inspector! The syndicate cloned the National Banking Portal, harvested Aadhaar and PAN credentials, and is transferring funds using stolen biometric profiles.',
        caption: 'CYBER CELL MONITORING ROOM - 11:45 AM',
        soundEffect: 'ALARM! BEEP BEEP!',
        visualType: 'warning',
        legalNote: 'Section 66D penalizes cheating by personation by using any communication device or computer resource with imprisonment up to 3 years and fine up to ₹1 Lakh.'
      },
      {
        id: 'p2-2',
        speaker: 'Inspector Sharma',
        speakerRole: 'Cyber Cell Head',
        avatarIcon: 'ShieldAlert',
        dialogue: 'That is not just cheating—that is a grave criminal offense! Section 66C covers Identity Theft for fraudulently using electronic signatures, passwords, or unique identification features.',
        visualType: 'hero',
        legalNote: 'Section 66C punishes identity theft with imprisonment up to 3 years and a fine up to ₹1 Lakh.'
      },
      {
        id: 'p2-3',
        speaker: 'Barrister Verma',
        speakerRole: 'Legal Advisor',
        avatarIcon: 'Scale',
        dialogue: 'And remember, when computer-related offenses are committed with dishonest or fraudulent intent under Section 66, imprisonment can extend up to 3 years or a fine up to ₹5 Lakhs, or both!',
        visualType: 'legal',
        legalNote: 'Section 66 is the umbrella criminal provision for computer-related offenses when done with intent to cause wrongful loss or damage.'
      }
    ],
    decisionPoint: {
      question: 'Scenario Check: A fraudster creates a fake social media profile impersonating a bank CEO to trick customers into depositing money into a mule account. Which exact section applies?',
      scenario: 'Impersonation scam targeting bank customers.',
      choices: [
        {
          id: 'c1',
          text: 'Section 66D (Cheating by personation by using computer resource)',
          isCorrect: true,
          feedback: 'Correct! Section 66D specifically targets cheating by personation through computer resources or communication devices.',
          xpReward: 150
        },
        {
          id: 'c2',
          text: 'Section 43 (Only civil compensation)',
          isCorrect: false,
          feedback: 'Incorrect. Criminal impersonation with fraudulent intent goes far beyond civil damages into Section 66D imprisonment offenses.',
          xpReward: 10
        },
        {
          id: 'c3',
          text: 'Section 69 (Power to issue directions for interception)',
          isCorrect: false,
          feedback: 'Incorrect. Section 69 relates to government interception powers, not individual fraud.',
          xpReward: 10
        }
      ]
    }
  },
  {
    id: 'issue-3',
    issueNumber: 3,
    title: 'The Intermediary Labyrinth',
    subtitle: 'Section 79 Safe Harbour, Due Diligence Guidelines, and Government Interception (Sec 69, 69A)',
    coverImageTheme: 'from-emerald-700 to-teal-900',
    themeColor: 'emerald',
    estimatedMinutes: 10,
    summary: 'Explore how online platforms, social media giants, and cloud providers maintain immunity under Section 79, and when the government can order content blocking or interception.',
    learningObjectives: [
      'Master the conditions for Safe Harbour immunity under Section 79 of the IT Act',
      'Understand intermediary due diligence guidelines (IT Intermediary Guidelines & Digital Media Ethics Code Rules)',
      'Examine Section 69 (Interception/Decryption) and Section 69A (Power to issue directions for blocking public access)'
    ],
    panels: [
      {
        id: 'p3-1',
        speaker: 'Corporate Carl',
        speakerRole: 'Social Media CTO',
        avatarIcon: 'Lock',
        dialogue: 'Help! A user uploaded illegal content on our platform! Will our company executives be arrested immediately? Aren’t we protected by Safe Harbour?',
        caption: 'TECHTOWN HQ - EMERGENCY BOARDROOM',
        soundEffect: 'PANIC!',
        visualType: 'warning',
        legalNote: 'Section 79 grants safe harbour protection to intermediaries from third-party liability IF they observe statutory due diligence and remove unlawful content upon receiving actual knowledge or court/government orders.'
      },
      {
        id: 'p3-2',
        speaker: 'Detective Priya',
        speakerRole: 'Privacy Investigator',
        avatarIcon: 'UserCheck',
        dialogue: 'Safe harbour is not a blank check, Carl! Under Section 79(2) and Intermediary Guidelines, you must publish privacy policies, disable access to unlawful content within 36 hours of notice, and assist law enforcement.',
        visualType: 'dialogue',
        legalNote: 'Intermediaries must appoint Grievance Officers, publish compliance details, and action takedown requests promptly to retain safe harbour.'
      },
      {
        id: 'p3-3',
        speaker: 'Inspector Sharma',
        speakerRole: 'Cyber Cell Head',
        avatarIcon: 'ShieldAlert',
        dialogue: 'And under Section 69A, the Central Government can direct any agency or intermediary to block public access to any information on sovereignty, integrity, security of the state, or public order grounds.',
        visualType: 'hero',
        legalNote: 'Section 69A empowers central/state authorities to block public access to online content under strict national security and public order parameters.'
      }
    ],
    decisionPoint: {
      question: 'Scenario Check: A social media platform receives a lawful takedown order under Section 69A from the Ministry for national security reasons. How long do they have to comply to retain safe harbour?',
      scenario: 'Lawful government blocking order issued under Section 69A.',
      choices: [
        {
          id: 'c1',
          text: 'Promptly and mandatorily as prescribed by statutory rules (typically within 48 hours or expedited timelines)',
          isCorrect: true,
          feedback: 'Correct! Intermediaries must act expeditiously upon receiving lawful government blocking orders under Section 69A.',
          xpReward: 150
        },
        {
          id: 'c2',
          text: 'They can ignore it for 6 months if they disagree',
          isCorrect: false,
          feedback: 'Dangerous mistake! Ignoring government directions under Section 69A forfeits safe harbour and attracts criminal penalties.',
          xpReward: 10
        },
        {
          id: 'c3',
          text: 'Only if users vote on it',
          isCorrect: false,
          feedback: 'Incorrect. Statutory blocking orders are mandatory government directives.',
          xpReward: 10
        }
      ]
    }
  },
  {
    id: 'issue-4',
    issueNumber: 4,
    title: 'The DPDP Act Revolution',
    subtitle: 'Digital Personal Data Protection Act, 2023: Principles, Data Fiduciaries, and Notice',
    coverImageTheme: 'from-amber-600 to-orange-900',
    themeColor: 'amber',
    estimatedMinutes: 10,
    summary: 'Enter the era of modern privacy! The DPDP Act 2023 replaces archaic data protection rules with a robust framework centering on Data Fiduciaries, Data Principals, and lawful consent.',
    learningObjectives: [
      'Understand the core objectives and extraterritorial reach of the DPDP Act 2023',
      'Define key terms: Data Fiduciary, Data Principal, Personal Data, and Processing',
      'Master the mandate for clear, accessible Notice in English and specified Indian languages prior to consent'
    ],
    panels: [
      {
        id: 'p4-1',
        speaker: 'Barrister Verma',
        speakerRole: 'Legal Advisor',
        avatarIcon: 'Scale',
        dialogue: 'Welcome to a new dawn of Indian privacy law! The Digital Personal Data Protection (DPDP) Act, 2023 applies to processing digital personal data within India and even overseas when offering goods or services to profiling individuals in India!',
        caption: 'NATIONAL ACADEMY OF CYBER LAW',
        soundEffect: 'SHINE ON!',
        visualType: 'hero',
        legalNote: 'The DPDP Act 2023 applies to digital personal data inside India, and to data processing outside India if it relates to profiling or offering goods/services to individuals in India.'
      },
      {
        id: 'p4-2',
        speaker: 'Detective Priya',
        speakerRole: 'Privacy Investigator',
        avatarIcon: 'UserCheck',
        dialogue: 'No more 50-page unreadable terms and conditions! Under Section 5, every Data Fiduciary must give a clear, itemized Notice in English or regional scheduled languages before or at the time of collecting consent.',
        visualType: 'dialogue',
        legalNote: 'Section 5 mandates that notices must be clear, plain, and provide contact details of the Data Protection Officer or Grievance Redressal Officer.'
      },
      {
        id: 'p4-3',
        speaker: 'Corporate Carl',
        speakerRole: 'Social Media CTO',
        avatarIcon: 'Lock',
        dialogue: 'So we cannot bundle marketing consent with our core app terms anymore? Users must give explicit, free, specific, informed, and unconditional consent?',
        visualType: 'warning',
        legalNote: 'Section 6 specifies that consent must be free, specific, informed, unconditional, and unambiguous, with a clear withdrawal mechanism as easy as giving consent.'
      }
    ],
    decisionPoint: {
      question: 'Scenario Check: A retail app pre-ticks the consent box for sharing user data with 50 third-party advertisers as a mandatory condition for downloading the app. Is this valid under the DPDP Act 2023?',
      scenario: 'Retail app using bundled pre-ticked consent checkboxes.',
      choices: [
        {
          id: 'c1',
          text: 'Invalid. Consent must be free, specific, informed, unconditional, and affirmative (no pre-ticked boxes or bundling).',
          isCorrect: true,
          feedback: 'Spot on! Bundled and pre-ticked consent violates Section 6 of the DPDP Act 2023.',
          xpReward: 150
        },
        {
          id: 'c2',
          text: 'Valid, as long as it is buried in page 42 of the Terms of Service',
          isCorrect: false,
          feedback: 'Incorrect. Hidden consent terms and pre-ticked boxes are strictly outlawed under DPDP.',
          xpReward: 10
        },
        {
          id: 'c3',
          text: 'Valid if users do not notice within 7 days',
          isCorrect: false,
          feedback: 'Incorrect. Transparency and valid affirmative consent are fundamental mandates.',
          xpReward: 10
        }
      ]
    }
  },
  {
    id: 'issue-5',
    issueNumber: 5,
    title: 'Rights, Duties, and Young Minds',
    subtitle: 'Data Principal Rights, Grievance Redressal, Children Data, and Significant Data Fiduciaries',
    coverImageTheme: 'from-rose-700 to-pink-900',
    themeColor: 'rose',
    estimatedMinutes: 10,
    summary: 'Explore the powerful rights granted to citizens (Data Principals), strict safeguards for children under 18, and obligations for Significant Data Fiduciaries (SDFs).',
    learningObjectives: [
      'Master Data Principal rights: Right to Information, Correction, Erasure, and Grievance Redressal (Sec 11-14)',
      'Understand strict prohibitions on tracking, behavioral monitoring, and targeted advertising directed at children (under 18)',
      'Recognize obligations of Significant Data Fiduciaries (DPO, Data Protection Impact Assessment, Independent Audit)'
    ],
    panels: [
      {
        id: 'p5-1',
        speaker: 'Detective Priya',
        speakerRole: 'Privacy Investigator',
        avatarIcon: 'UserCheck',
        dialogue: 'Citizens are no longer data subjects; they are Data Principals with teeth! Under Sections 11 through 14, any citizen can demand access to their data summary, correction of inaccuracies, and complete erasure.',
        caption: 'DATA GOVERNANCE FORUM',
        soundEffect: 'POWER UP!',
        visualType: 'hero',
        legalNote: 'Sections 11 to 14 grant Data Principals rights to access data summaries, correct/complete data, erase data, and seek grievance redressal from Fiduciaries and Consent Managers.'
      },
      {
        id: 'p5-2',
        speaker: 'Inspector Sharma',
        speakerRole: 'Cyber Cell Head',
        avatarIcon: 'ShieldAlert',
        dialogue: 'And what about children? Section 9 states that Fiduciaries must obtain verifiable parental consent before processing any child under 18 data, and absolutely NO tracking, behavioral monitoring, or targeted ads!',
        visualType: 'warning',
        legalNote: 'Section 9 mandates verifiable parental consent for processing children (under 18) data and strictly prohibits harmful tracking or targeted advertising.'
      },
      {
        id: 'p5-3',
        speaker: 'Barrister Verma',
        speakerRole: 'Legal Advisor',
        avatarIcon: 'Scale',
        dialogue: 'Additionally, Central Government can notify certain large entities as Significant Data Fiduciaries (SDFs) based on volume and sensitivity, requiring a Data Protection Officer based in India, periodic Data Protection Impact Assessments (DPIA), and independent audits.',
        visualType: 'legal',
        legalNote: 'Significant Data Fiduciaries face heightened compliance duties including appointing an India-based DPO, periodic DPIAs, and independent audits.'
      }
    ],
    decisionPoint: {
      question: 'Scenario Check: A gaming app targeted at 14-year-olds tracks their precise location and serves personalized behavioral ads without parental consent. What is the legal status under the DPDP Act 2023?',
      scenario: 'Gaming app tracking minors without parental consent.',
      choices: [
        {
          id: 'c1',
          text: 'Severe violation of Section 9 (prohibition on processing that causes detrimental effect to children and lack of verifiable parental consent)',
          isCorrect: true,
          feedback: 'Spot on! Children under 18 require verifiable parental consent and protection from harmful tracking and targeted ads.',
          xpReward: 150
        },
        {
          id: 'c2',
          text: 'Completely legal if the game is free to play',
          isCorrect: false,
          feedback: 'Incorrect. Financial model does not exempt a Fiduciary from child protection rules.',
          xpReward: 10
        },
        {
          id: 'c3',
          text: 'Allowed if users click "Skip for Kids"',
          isCorrect: false,
          feedback: 'Incorrect. Verifiable parental consent is mandatory.',
          xpReward: 10
        }
      ]
    }
  },
  {
    id: 'issue-6',
    issueNumber: 6,
    title: 'The Penalty Chamber & Boardroom Audit',
    subtitle: 'Data Protection Board of India (DPBI), Penalties up to ₹250 Crores, and Cross-Border Transfers',
    coverImageTheme: 'from-violet-800 to-stone-900',
    themeColor: 'violet',
    estimatedMinutes: 10,
    summary: 'The final showdown! Discover the Data Protection Board of India (DPBI), colossal penalties up to ₹250 Crores for data breaches, cross-border transfers, and the ultimate audit checklist.',
    learningObjectives: [
      'Understand the setup and adjudicatory powers of the Data Protection Board of India (DPBI)',
      'Analyze the Schedule of Penalties under the DPDP Act (breaches up to ₹250 Crores for failure to take security safeguards)',
      'Master cross-border data transfer rules (permitted globally except to restricted notified countries/territories)'
    ],
    panels: [
      {
        id: 'p6-1',
        speaker: 'Inspector Sharma',
        speakerRole: 'Cyber Cell Head',
        avatarIcon: 'ShieldAlert',
        dialogue: 'Here is the ultimate verdict! The Data Protection Board of India (DPBI) and appellate tribunals hold massive enforcement teeth. Fail to prevent a major data breach, and penalties can soar up to ₹250 Crores!',
        caption: 'HIGH STAKES AUDIT CHAMBER',
        soundEffect: 'GAVEL SLAM! BOOM!',
        visualType: 'hero',
        legalNote: 'The Schedule to the DPDP Act 2023 prescribes penalties up to ₹250 Crores for failing to take adequate security safeguards to prevent personal data breaches.'
      },
      {
        id: 'p6-2',
        speaker: 'Detective Priya',
        speakerRole: 'Privacy Investigator',
        avatarIcon: 'UserCheck',
        dialogue: 'And data breaches must be reported immediately to the DPBI and affected Data Principals! Plus, cross-border transfers are allowed freely to global jurisdictions unless specifically restricted by the Central Government.',
        visualType: 'dialogue',
        legalNote: 'Data fiduciaries must report personal data breaches to the DPBI and affected individuals without undue delay.'
      },
      {
        id: 'p6-3',
        speaker: 'Corporate Carl',
        speakerRole: 'Social Media CTO',
        avatarIcon: 'Lock',
        dialogue: 'We have updated all our security controls, appointed an India DPO, set up grievance redressal, and eliminated dark patterns. We are finally 100% compliant with Indian Cyber Law!',
        soundEffect: 'SUCCESS! CHEERS!',
        visualType: 'legal',
        legalNote: 'Continuous compliance, employee training, and robust technical safeguards are the hallmarks of modern Indian digital governance.'
      }
    ],
    decisionPoint: {
      question: 'Scenario Check: A major e-commerce platform suffers a massive credential leak affecting 10 million users due to outdated server software, and fails to notify the Data Protection Board. What is the exposure?',
      scenario: 'Major data breach left unreported with lax security.',
      choices: [
        {
          id: 'c1',
          text: 'Enormous penalties up to ₹250 Crores for breach of security safeguards and failure to notify DPBI',
          isCorrect: true,
          feedback: 'Spot on! Penalties under the DPDP Act can reach up to ₹250 Crores for failing to prevent data breaches.',
          xpReward: 200
        },
        {
          id: 'c2',
          text: 'A polite warning letter and a ₹500 fine',
          isCorrect: false,
          feedback: 'Unrealistic. Penalties under the DPDP Act are among the strictest globally to ensure rigorous cybersecurity.',
          xpReward: 10
        },
        {
          id: 'c3',
          text: 'No penalty if users delete their accounts',
          isCorrect: false,
          feedback: 'Incorrect. Post-breach cleanup does not erase liability for past failure to maintain security safeguards.',
          xpReward: 10
        }
      ]
    }
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    chapterId: 'issue-1',
    question: 'What is the primary legal consequence under Section 43 of the IT Act 2000 for unauthorized downloading or extraction of data from a computer system?',
    options: [
      'Civil liability for damages/compensation up to ₹1 Crore to the affected person',
      'Automatic death penalty for cyber espionage',
      'Mandatory community service for 10 hours',
      'Zero liability if the data was unencrypted'
    ],
    correctIndex: 0,
    explanation: 'Section 43 of the IT Act provides for civil compensation (damages) up to ₹1 Crore for unauthorized access, extraction, downloading, or computer contamination.',
    statuteRef: 'IT Act, 2000 - Section 43',
    difficulty: 'Easy'
  },
  {
    id: 'q2',
    chapterId: 'issue-1',
    question: 'Which sections of the IT Act 2000 grant legal recognition to electronic records, electronic documents, and digital signatures?',
    options: [
      'Sections 66 and 67',
      'Sections 3, 4, and 5',
      'Sections 79 and 80',
      'Sections 43A and 85B'
    ],
    correctIndex: 1,
    explanation: 'Sections 3, 4, and 5 of the IT Act establish legal recognition for electronic records, secure electronic records, and digital/electronic signatures.',
    statuteRef: 'IT Act, 2000 - Sections 3, 4, 5',
    difficulty: 'Medium'
  },
  {
    id: 'q3',
    chapterId: 'issue-2',
    question: 'Under Section 66D of the IT Act, what offense is committed when someone cheats by personating using a communication device or computer resource?',
    options: [
      'Spamming promotional emails',
      'Phishing / impersonating someone online to cheat others, punishable with up to 3 years imprisonment',
      'Failing to update operating system software',
      'Using public Wi-Fi without a password'
    ],
    correctIndex: 1,
    explanation: 'Section 66D specifically penalizes cheating by personation by using computer resources or communication devices with up to 3 years imprisonment and fine up to ₹1 Lakh.',
    statuteRef: 'IT Act, 2000 - Section 66D',
    difficulty: 'Medium'
  },
  {
    id: 'q4',
    chapterId: 'issue-2',
    question: 'What does Section 66C penalize in Indian cyber law?',
    options: [
      'Identity Theft (fraudulently using electronic signature, password, or unique identification feature of another person)',
      'Unauthorized parking near server rooms',
      'Exporting encryption software without a permit',
      'Copyright infringement of music files'
    ],
    correctIndex: 0,
    explanation: 'Section 66C criminalizes identity theft for fraudulently using passwords, digital signatures, or unique biometric identifiers.',
    statuteRef: 'IT Act, 2000 - Section 66C',
    difficulty: 'Easy'
  },
  {
    id: 'q5',
    chapterId: 'issue-3',
    question: 'What is the core purpose of "Safe Harbour" immunity under Section 79 of the IT Act for intermediaries?',
    options: [
      'To allow intermediaries to host malware without penalty',
      'To protect intermediaries from third-party liability for user-generated content, provided they observe due diligence and takedown rules',
      'To exempt tech companies from paying corporate income tax in India',
      'To allow unlimited data scraping without user consent'
    ],
    correctIndex: 1,
    explanation: 'Section 79 protects intermediaries from liability for third-party content provided they comply with due diligence guidelines and act promptly on lawful takedown requests.',
    statuteRef: 'IT Act, 2000 - Section 79',
    difficulty: 'Medium'
  },
  {
    id: 'q6',
    chapterId: 'issue-3',
    question: 'Under Section 69A of the IT Act, who has the authority to issue directions for blocking public access to information through any computer resource?',
    options: [
      'Any individual internet user who files a complaint',
      'The Central Government (or authorized officer) in the interest of sovereignty, integrity, defense, security, or public order',
      'Local municipal corporation mayors',
      'Private cybersecurity consulting firms'
    ],
    correctIndex: 1,
    explanation: 'Section 69A empowers the Central Government or authorized officers to block public access to content on specific national security and public order grounds.',
    statuteRef: 'IT Act, 2000 - Section 69A',
    difficulty: 'Hard'
  },
  {
    id: 'q7',
    chapterId: 'issue-4',
    question: 'What is the definition of a "Data Fiduciary" under the Digital Personal Data Protection (DPDP) Act, 2023?',
    options: [
      'Any individual who browses the internet',
      'Any person who alone or in conjunction with other persons determines the purpose and means of processing personal data',
      'A government bank auditor',
      'A cloud server hardware manufacturer'
    ],
    correctIndex: 1,
    explanation: 'A Data Fiduciary is the entity (individual, company, association, or state) that decides the purpose and means of processing personal data.',
    statuteRef: 'DPDP Act, 2023 - Section 2(i)',
    difficulty: 'Easy'
  },
  {
    id: 'q8',
    chapterId: 'issue-4',
    question: 'According to Section 5 of the DPDP Act 2023, what must be provided to a Data Principal before or at the time of collecting personal data?',
    options: [
      'A free smartphone',
      'A clear and plain Notice in English or specified regional languages detailing what data is collected and why',
      'A printed paper copy mailed via postal service',
      'An encrypted RSA private key'
    ],
    correctIndex: 1,
    explanation: 'Section 5 mandates giving a clear, accessible notice detailing the personal data to be collected and the purpose of processing.',
    statuteRef: 'DPDP Act, 2023 - Section 5',
    difficulty: 'Medium'
  },
  {
    id: 'q9',
    chapterId: 'issue-4',
    question: 'Which of the following describes valid consent under Section 6 of the DPDP Act 2023?',
    options: [
      'Free, specific, informed, unconditional, and unambiguous with a clear affirmative action',
      'Silent acquiescence where failure to uncheck a box equals agreement',
      'Forced consent bundled with software license terms',
      'Verbal agreement over an unrecorded phone call'
    ],
    correctIndex: 0,
    explanation: 'DPDP Act requires consent to be free, specific, informed, unconditional, and unambiguous, given through clear affirmative action.',
    statuteRef: 'DPDP Act, 2023 - Section 6',
    difficulty: 'Medium'
  },
  {
    id: 'q10',
    chapterId: 'issue-5',
    question: 'What specific obligations does Section 9 of the DPDP Act impose regarding children (individuals under 18 years of age)?',
    options: [
      'Children are barred from owning digital devices entirely',
      'Data Fiduciaries must obtain verifiable parental consent and must not undertake tracking, behavioral monitoring, or targeted advertising directed at children',
      'Children can give unconditional consent for any app without parents knowing',
      'No special rules exist for children under DPDP Act'
    ],
    correctIndex: 1,
    explanation: 'Section 9 mandates verifiable parental consent and strictly prohibits tracking, behavioral monitoring, and targeted ads harmful to children.',
    statuteRef: 'DPDP Act, 2023 - Section 9',
    difficulty: 'Hard'
  },
  {
    id: 'q11',
    chapterId: 'issue-5',
    question: 'What are the core rights of a Data Principal under Sections 11 to 14 of the DPDP Act?',
    options: [
      'Right to access data summary, correction/completion of personal data, erasure, and grievance redressal',
      'Right to manage corporate stock shares',
      'Right to bypass server firewalls',
      'Right to demand free cloud storage from the government'
    ],
    correctIndex: 0,
    explanation: 'Data Principals possess robust rights to access data summaries, request correction or erasure, and utilize grievance redressal mechanisms.',
    statuteRef: 'DPDP Act, 2023 - Sections 11-14',
    difficulty: 'Medium'
  },
  {
    id: 'q12',
    chapterId: 'issue-5',
    question: 'Who can be notified as a "Significant Data Fiduciary" (SDF) under the DPDP Act?',
    options: [
      'Any individual blogger with 10 followers',
      'Data Fiduciaries notified by the Central Government based on volume/sensitivity of personal data, risk of harm, and national security factors',
      'Only foreign embassies operating in New Delhi',
      'State electricity boards'
    ],
    correctIndex: 1,
    explanation: 'Significant Data Fiduciaries are designated based on data volume, sensitivity, and risk factors, attracting stricter obligations like DPIAs and independent audits.',
    statuteRef: 'DPDP Act, 2023 - Section 10',
    difficulty: 'Hard'
  },
  {
    id: 'q13',
    chapterId: 'issue-6',
    question: 'What is the maximum penalty prescribed under the Schedule to the DPDP Act 2023 for failing to take adequate security safeguards to prevent personal data breaches?',
    options: [
      'Up to ₹10,000',
      'Up to ₹5 Lakhs',
      'Up to ₹250 Crores',
      'No monetary penalty, only a verbal warning'
    ],
    correctIndex: 2,
    explanation: 'Failure by a Data Fiduciary to implement reasonable security safeguards leading to a personal data breach can attract penalties up to ₹250 Crores under the DPDP Act Schedule.',
    statuteRef: 'DPDP Act, 2023 - Schedule (Item 1)',
    difficulty: 'Hard'
  },
  {
    id: 'q14',
    chapterId: 'issue-6',
    question: 'What is the role of the Data Protection Board of India (DPBI) established under the DPDP Act?',
    options: [
      'To manage commercial advertising rates on television',
      'To adjudicate grievances, inquire into data breaches, impose statutory penalties, and enforce DPDP compliance',
      'To design government computer hardware',
      'To issue driving licenses'
    ],
    correctIndex: 1,
    explanation: 'The DPBI is the independent regulatory body tasked with monitoring compliance, inquiring into breaches, and imposing statutory penalties under the DPDP Act.',
    statuteRef: 'DPDP Act, 2023 - Section 18',
    difficulty: 'Medium'
  },
  {
    id: 'q15',
    chapterId: 'issue-6',
    question: 'How are cross-border transfers of personal data handled under the DPDP Act 2023?',
    options: [
      'All cross-border transfers are strictly banned worldwide',
      'Personal data can be transferred to any country globally, except to territories restricted by the Central Government via notification',
      'Data can only be transferred if stored on physical paper',
      'Only local intra-city transfers are allowed'
    ],
    correctIndex: 1,
    explanation: 'The DPDP Act permits cross-border transfer of personal data to countries globally, except where restricted by the Central Government for specific jurisdictions.',
    statuteRef: 'DPDP Act, 2023 - Section 16',
    difficulty: 'Hard'
  }
];

export const INTERACTIVE_SCENARIOS: InteractiveScenario[] = [
  {
    id: 'scen-1',
    title: 'The FinTech Startup Data Crisis',
    difficulty: 'Advanced',
    companyName: 'RupeeSwift Technologies',
    situation: 'Your fast-growing fintech app collects KYC data, PAN cards, bank statements, and location logs of 5 million Indian users. A junior engineer accidentally leaves an AWS S3 bucket public on a Friday evening, exposing user KYC records. Hackers claim they downloaded the database.',
    stages: [
      {
        id: 1,
        prompt: 'First Response: What is your immediate priority within the first 24 hours under Indian cyber law and the DPDP Act?',
        options: [
          {
            text: 'Keep quiet over the weekend and hope nobody notices while we patch the S3 bucket.',
            outcomeText: 'Disastrous! Concealing a data breach violates statutory reporting mandates, compounding liabilities and inviting maximum penalties.',
            complianceScoreDelta: -40,
            isBest: false,
            legalTip: 'Concealing breaches escalates penalties under both the IT Act and DPDP Act.'
          },
          {
            text: 'Immediately secure the S3 bucket, initiate forensic logging, and prepare breach notifications for the Data Protection Board of India (DPBI) and affected users.',
            outcomeText: 'Excellent! Immediate containment, technical forensic preservation, and prompt reporting to the DPBI demonstrate good faith and compliance.',
            complianceScoreDelta: 50,
            isBest: true,
            legalTip: 'Prompt incident response and DPBI notification are mandatory under the DPDP Act.'
          },
          {
            text: 'Blame the cloud provider on social media and delete all server logs.',
            outcomeText: 'Reckless! Deleting server logs amounts to spoliation of evidence under IT Act Section 43/66 and criminal obstruction.',
            complianceScoreDelta: -60,
            isBest: false,
            legalTip: 'Never destroy or tamper with digital evidence or server access logs.'
          }
        ]
      },
      {
        id: 2,
        prompt: 'Notice & Consent Audit: Looking at your signup flow, you realize users never received a clear itemized Notice in English or regional languages before KYC collection.',
        options: [
          {
            text: 'Leave it as is since users just click "Accept All" anyway.',
            outcomeText: 'Violation! Section 5 of the DPDP Act strictly requires clear, itemized Notice before collecting personal data.',
            complianceScoreDelta: -30,
            isBest: false,
            legalTip: 'Notice is a mandatory precondition to valid consent under DPDP.'
          },
          {
            text: 'Deploy an immediate update featuring a clear, plain-language Notice in English and 8 scheduled regional languages with opt-in controls.',
            outcomeText: 'Fantastic! Transparent notices in accessible languages fulfill Section 5 and Section 6 requirements.',
            complianceScoreDelta: 50,
            isBest: true,
            legalTip: 'Multilingual clarity and transparent notices build consumer trust and legal compliance.'
          }
        ]
      },
      {
        id: 3,
        prompt: 'Children & Minor Accounts: An audit reveals 150,000 users are under 18 years old, and your app has been serving behavioral loan ads to them without parental consent.',
        options: [
          {
            text: 'Immediately freeze minor accounts, halt all behavioral tracking and targeted ads, and implement verifiable parental consent mechanisms.',
            outcomeText: 'Perfect compliance! Section 9 strict child protection safeguards are fully respected.',
            complianceScoreDelta: 60,
            isBest: true,
            legalTip: 'Protecting children under 18 with verifiable parental consent is non-negotiable.'
          },
          {
            text: 'Ignore the age issue since teenagers love quick loans.',
            outcomeText: 'Catastrophic violation of Section 9, inviting severe DPBI penalties up to ₹250 Crores.',
            complianceScoreDelta: -80,
            isBest: false,
            legalTip: 'Violating child protection rules carries the highest tier of statutory penalties.'
          }
        ]
      }
    ]
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Data Fiduciary',
    category: 'DPDP Act',
    definition: 'Any person who alone or in conjunction with other persons determines the purpose and means of processing personal data.',
    statute: 'DPDP Act, 2023 - Sec 2(i)'
  },
  {
    term: 'Data Principal',
    category: 'DPDP Act',
    definition: 'The individual to whom the personal data relates. In the case of a child, includes parents or lawful guardians.',
    statute: 'DPDP Act, 2023 - Sec 2(j)'
  },
  {
    term: 'Significant Data Fiduciary (SDF)',
    category: 'DPDP Act',
    definition: 'A Data Fiduciary notified by the Central Government based on volume/sensitivity of personal data, risk to electoral democracy, and national security.',
    statute: 'DPDP Act, 2023 - Sec 10'
  },
  {
    term: 'Consent Manager',
    category: 'DPDP Act',
    definition: 'A registered entity acting on behalf of the Data Principal to give, manage, review, and withdraw consent through an accessible interface.',
    statute: 'DPDP Act, 2023 - Sec 6(7)'
  },
  {
    term: 'Section 43 (IT Act)',
    category: 'IT Act',
    definition: 'Civil liability provisions penalizing unauthorized access, downloading, data extraction, and introduction of computer viruses with damages up to ₹1 Crore.',
    statute: 'IT Act, 2000 - Sec 43'
  },
  {
    term: 'Section 66D (IT Act)',
    category: 'IT Act',
    definition: 'Criminal offense punishing cheating by personation by using a computer resource or communication device with up to 3 years imprisonment.',
    statute: 'IT Act, 2000 - Sec 66D'
  },
  {
    term: 'Section 79 (IT Act)',
    category: 'IT Act',
    definition: 'Safe Harbour immunity protecting intermediaries from third-party liability if they observe due diligence and takedown protocols.',
    statute: 'IT Act, 2000 - Sec 79'
  },
  {
    term: 'DPBI (Data Protection Board of India)',
    category: 'DPDP Act',
    definition: 'The statutory adjudicatory board established under the DPDP Act to inquire into breaches, direct remedies, and impose penalties.',
    statute: 'DPDP Act, 2023 - Sec 18'
  },
  {
    term: 'CERT-In',
    category: 'IT Act',
    definition: 'Indian Computer Emergency Response Team, the national nodal agency for responding to cybersecurity incidents and issuing mandatory reporting directives.',
    statute: 'IT Act, 2000 - Sec 70B'
  },
  {
    term: 'Data Protection Impact Assessment (DPIA)',
    category: 'DPDP Act',
    definition: 'A rigorous evaluation required of Significant Data Fiduciaries to assess risks and safeguards for high-risk personal data processing.',
    statute: 'DPDP Act, 2023 - Sec 10(2)(a)'
  }
];
