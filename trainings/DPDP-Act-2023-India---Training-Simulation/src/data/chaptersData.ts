import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  // CHAPTER 1
  {
    id: 1,
    slug: 'genesis-and-scope',
    title: 'Episode 1: The Genesis & Scope',
    subtitle: 'Welcome to India\'s Data Protection Era! What is DPDP Act 2023?',
    estimatedMinutes: 7,
    coverImageTheme: 'from-amber-400 to-yellow-500',
    summary: 'Discover why India enacted DPDP Act 2023, its scope, territorial jurisdiction, and the key definitions of Data Principal, Data Fiduciary, and Data Processor.',
    badgeToUnlock: {
      id: 'badge-scope-master',
      name: 'Scope Master',
      description: 'Mastered territorial jurisdiction & key definitions of DPDP Act 2023!',
      icon: 'Shield'
    },
    panels: [
      {
        id: 'c1-p1',
        title: 'Panel 1: The Surprise Inspection at TechNova',
        dialogues: [
          {
            characterId: 'aarav',
            expression: 'confident',
            text: 'Welcome to TechNova! Our new photo app "FaceGlow" just hit 10 Million downloads in India! We store face scans, phone numbers, and location logs in foreign servers to keep our cloud cheap!',
            soundEffect: 'BOOM! 10M DOWNLOADS!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Hold your horses, Aarav! I am Inspector Priya from the DPDP Audit Wing. Under India\'s Digital Personal Data Protection Act 2023, your app might be facing massive legal exposure!',
            soundEffect: 'HALT! DPDP ACT 2023!',
            side: 'right',
            bubbleType: 'shout'
          },
          {
            characterId: 'aarav',
            expression: 'shocked',
            text: 'Wait! But our servers are in Singapore and my company is registered in Delaware! How can Indian law apply to us?!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'triumphant',
            text: 'Section 3(b)! If you process digital personal data outside India connected to offering goods or services to Data Principals within India, the DPDP Act 2023 applies 100%! Distance won\'t shield you!',
            soundEffect: 'SECTION 3(b) CITATION!',
            side: 'right',
            bubbleType: 'legal'
          }
        ],
        keyTakeaways: [
          {
            concept: 'Digital Personal Data Scope',
            description: 'Applies to personal data collected digitally OR collected physically and subsequently digitized.',
            actReference: 'Section 3(a)'
          },
          {
            concept: 'Extraterritorial Jurisdiction',
            description: 'Applies to entities operating outside India if they process data while offering goods/services to individuals in India.',
            actReference: 'Section 3(b)'
          }
        ]
      },
      {
        id: 'c1-p2',
        title: 'Panel 2: Decoding the Cast - Who is Who?',
        dialogues: [
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Before we audit TechNova, let us get the legal cast straight! In DPDP terminology, terms like "Data Controller" or "Subject" don\'t exist. Here is the Indian terminology:',
            side: 'right',
            bubbleType: 'speech'
          },
          {
            characterId: 'ananya',
            expression: 'confident',
            text: 'I am Ananya, the "Data Principal" — the individual to whom the personal data relates! The law grants ME ownership and statutory rights over my data!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'aarav',
            expression: 'thinking',
            text: 'And TechNova is the "Data Fiduciary" because WE determine the purpose and means of processing Ananya\'s data!',
            side: 'right',
            bubbleType: 'speech'
          },
          {
            characterId: 'dev',
            expression: 'neutral',
            text: 'I am Dev, the "Data Processor". My cloud company processes data on behalf of TechNova under a strict contract. I don\'t determine the purpose!',
            side: 'left',
            bubbleType: 'speech'
          }
        ],
        scenario: {
          id: 's1-classification',
          title: 'Case Scenario: Is it Personal Data under DPDP Act 2023?',
          description: 'Aarav shows you 4 data streams processed in TechNova. Identify which scenario represents "Digital Personal Data" covered under Section 2(t) of DPDP Act 2023.',
          contextBanner: 'SCENARIO AUDIT: Help Aarav classify data correctly!',
          requiredScoreToPass: 20,
          choices: [
            {
              id: 'opt-a',
              label: 'Paper survey forms filed in a physical filing cabinet (never scanned or entered into a computer).',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Non-digital paper data that is never digitized falls OUTSIDE the scope of DPDP Act 2023 per Section 3.',
              legalRationale: 'Section 3 states DPDP Act applies ONLY to personal data in digital form or non-digital data that is subsequently digitized.'
            },
            {
              id: 'opt-b',
              label: 'Anonymized corporate revenue statistics aggregated at city level with no link to any individual.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Fully anonymized statistical data from which no individual can be identified is NOT personal data.',
              legalRationale: 'Section 2(t) defines personal data as any data about an individual who is identifiable by or in relation to such data.'
            },
            {
              id: 'opt-c',
              label: 'A user profile containing Aadhaar-linked mobile number, selfie photograph, and device ID stored on a cloud database.',
              impactScore: 25,
              isCorrect: true,
              feedback: 'CORRECT! SPOT ON! This is digital personal data relating to an identifiable individual (Data Principal).',
              legalRationale: 'Section 2(t) & Section 3(a): Stored digitally on cloud relating to identifiable Data Principal = Fully covered under DPDP Act 2023.'
            },
            {
              id: 'opt-d',
              label: 'Internal source code algorithms of the software with no user information.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Internal source code with no individual user data is intellectual property, not personal data.',
              legalRationale: 'Personal data requires a link to an identifiable natural person.'
            }
          ]
        }
      },
      {
        id: 'c1-p3',
        title: 'Panel 3: The Cross-Border Jurisdiction Detective',
        dialogues: [
          {
            characterId: 'aarav',
            expression: 'thinking',
            text: 'Okay Priya, I get it now! But what if a firm in Munich processes data for an Indian bank\'s customers traveling abroad?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'triumphant',
            text: 'If the data belongs to Data Principals in India or relates to offering goods/services to persons in India, DPDP Act follows the data wherever it travels globally!',
            soundEffect: 'GLOBAL REACH!',
            side: 'right',
            bubbleType: 'shout'
          }
        ],
        scenario: {
          id: 's1-jurisdiction',
          title: 'Jurisdiction Challenge: The Singapore E-Commerce Hub',
          description: 'A Singapore company "AsiaMart" hosts an e-commerce website targeting consumers in Delhi, accepting Indian Rupee payments via UPI. Does AsiaMart fall under DPDP Act 2023?',
          choices: [
            {
              id: 'j-yes',
              label: 'YES: AsiaMart is bound by DPDP Act 2023 because it offers goods/services to Data Principals in India.',
              impactScore: 25,
              isCorrect: true,
              feedback: 'CORRECT! Section 3(b) explicitly establishes extraterritorial jurisdiction when offering goods or services to Data Principals within India.',
              legalRationale: 'Section 3(b): Processing outside India connected to offering goods or services to Data Principals in India is covered.'
            },
            {
              id: 'j-no',
              label: 'NO: Because the server is in Singapore and AsiaMart has no physical office in India.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Physical presence is NOT required for DPDP Act 2023 jurisdiction.',
              legalRationale: 'Targeting Indian consumers digitally triggers Section 3(b) obligations regardless of physical offices.'
            }
          ]
        }
      }
    ]
  },

  // CHAPTER 2
  {
    id: 2,
    slug: 'consent-and-notice',
    title: 'Episode 2: The Consent & Notice Matrix',
    subtitle: 'Say Goodbye to Dark Patterns! The Standard of Notice (Sec 5) & Consent (Sec 6)',
    estimatedMinutes: 8,
    coverImageTheme: 'from-cyan-400 to-blue-500',
    summary: 'Learn the strict requirements for legal Notice under Section 5, valid Consent under Section 6, the ban on dark patterns, and Certain Legitimate Uses under Section 7.',
    badgeToUnlock: {
      id: 'badge-notice-ninja',
      name: 'Notice Ninja',
      description: 'Mastered clear notice requirements, 22 schedule languages & dark pattern destruction!',
      icon: 'FileText'
    },
    panels: [
      {
        id: 'c2-p1',
        title: 'Panel 1: The Dark Pattern Trap',
        dialogues: [
          {
            characterId: 'rohan',
            expression: 'confident',
            text: 'At OmniRetail, our signup screen has a pre-ticked checkbox saying "I agree to 45 pages of Privacy Policy and share my location, contact list, and financial history with 80 marketing partners!" It is super efficient!',
            soundEffect: 'CLICK! BUNDLED CONSENT!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'ananya',
            expression: 'furious',
            text: 'HELL NO! I just wanted to buy a pair of shoes! Why are you forcing me to give access to my phone contacts and location?!',
            soundEffect: 'OBJECTION! FORCED CONSENT!',
            side: 'right',
            bubbleType: 'shout'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Section 6(1) SLAMS THE DOOR on dark patterns! Consent MUST be Free, Specific, Informed, Unconditional, and Unambiguous with a clear affirmative action! Pre-ticked boxes are ILLEGAL!',
            soundEffect: 'SECTION 6(1) INVALID!',
            side: 'right',
            bubbleType: 'legal'
          }
        ],
        noticeAuditGame: {
          id: 'g1-dark-pattern-audit',
          title: 'Interactive Audit: Audit OmniRetail\'s Consent Screen',
          description: 'Review OmniRetail\'s signup wireframe below. Select all non-compliant dark pattern elements under Section 5 & Section 6 of DPDP Act 2023.',
          uiWireframeText: '[x] Pre-ticked: "I agree to Terms & allow sharing my data with undisclosed 3rd party advert partners." \n[ ] "By clicking register, you waive your right to delete data." \n"Privacy Notice available ONLY in English fine print (font size 6pt)."',
          issuesPresent: [
            'Pre-ticked checkboxes violate Clear Affirmative Action',
            'Bundling advertising data sharing with primary service violates Specific & Unconditional consent',
            'Waiving deletion rights violates statutory Right to Erasure under Section 12',
            'Single language fine print violates Section 5(3) language option requirement'
          ],
          options: [
            {
              id: 'issue-1',
              text: 'Pre-ticked checkbox for marketing data sharing',
              isFlaw: true,
              explanation: 'Section 6(1) mandates clear affirmative action (opt-in). Pre-ticked boxes are invalid.'
            },
            {
              id: 'issue-2',
              text: 'Waiver of right to delete personal data',
              isFlaw: true,
              explanation: 'Statutory rights under Section 12 cannot be contracted away or waived by Data Fiduciary.'
            },
            {
              id: 'issue-3',
              text: 'Lack of option to view notice in Eighth Schedule languages',
              isFlaw: true,
              explanation: 'Section 5(3) explicitly requires giving the Data Principal option to view notice in English or any 22 languages specified in Eighth Schedule to the Constitution of India.'
            },
            {
              id: 'issue-4',
              text: 'Asking for phone number required to deliver order',
              isFlaw: false,
              explanation: 'Collecting necessary data for the primary purpose (order delivery) is lawful if accompanied by clear notice.'
            }
          ]
        }
      },
      {
        id: 'c2-p2',
        title: 'Panel 2: The 22 Languages Mandate & Withdrawal Right',
        dialogues: [
          {
            characterId: 'ananya',
            expression: 'thinking',
            text: 'Priya, my grandmother in Jaipur prefers reading Hindi, and my cousin in Chennai prefers Tamil. Can they request the notice in their native language?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'triumphant',
            text: 'YES! Section 5(3) empowers Data Principals to access the notice in English OR any of the 22 languages specified in the Eighth Schedule to the Constitution (Hindi, Tamil, Bengali, Marathi, Telugu, Gujarati, etc.)!',
            soundEffect: '22 SCHEDULE LANGUAGES!',
            side: 'right',
            bubbleType: 'legal'
          },
          {
            characterId: 'aarav',
            expression: 'shocked',
            text: 'What if Ananya gives consent today, but decides to withdraw it tomorrow?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Section 6(4): Withdrawing consent MUST be as easy as giving it! Once withdrawn, the Data Fiduciary MUST stop processing and erase data within a reasonable time!',
            soundEffect: 'EASY WITHDRAWAL!',
            side: 'right',
            bubbleType: 'speech'
          }
        ],
        scenario: {
          id: 's2-legitimate-use',
          title: 'Section 7 Scenario: "Certain Legitimate Uses" (No Consent Required)',
          description: 'A major flood hits Chennai. OmniRetail\'s warehouse staff uses employee blood group data stored in HR files to organize urgent blood transfusions without waiting for fresh consent. Is this legal?',
          choices: [
            {
              id: 'legit-yes',
              label: 'LEGAL: Covered under Section 7(d) as processing necessary to respond to a medical emergency or threat to life/health.',
              impactScore: 25,
              isCorrect: true,
              feedback: 'CORRECT! Section 7(d) permits processing personal data without explicit fresh consent for medical emergencies or threats to life/health.',
              legalRationale: 'Section 7 outlines Certain Legitimate Uses including medical emergencies, epidemics, disasters, and statutory functions of the State.'
            },
            {
              id: 'legit-no',
              label: 'ILLEGAL: Consent is mandatory in ALL circumstances without any exception under DPDP Act.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Section 7 provides explicit grounds for Certain Legitimate Uses where consent is not required.',
              legalRationale: 'Section 7 creates specific exceptions for medical emergency, State subsidies, voluntary disclosure, and employment purposes.'
            }
          ]
        }
      }
    ]
  },

  // CHAPTER 3
  {
    id: 3,
    slug: 'rights-duties-children',
    title: 'Episode 3: Rights, Duties & Children\'s Protection',
    subtitle: 'Empowering Citizens (Sec 11-14), Parental Safeguards (Sec 9) & The ₹10,000 Duty Fine (Sec 15)',
    estimatedMinutes: 8,
    coverImageTheme: 'from-emerald-400 to-teal-500',
    summary: 'Explore Data Principal rights, strict parental consent for children under Section 9, and the surprising statutory duties & fines for citizens under Section 15.',
    badgeToUnlock: {
      id: 'badge-child-guardian',
      name: 'Child Guard',
      description: 'Mastered Section 9 children protection rules & Data Principal rights/duties!',
      icon: 'Heart'
    },
    panels: [
      {
        id: 'c3-p1',
        title: 'Panel 1: The Children\'s Data Gaming Dilemma',
        dialogues: [
          {
            characterId: 'aarav',
            expression: 'thinking',
            text: 'Priya, TechNova is launching a multiplayer game "CyberQuest" popular among 13-year-olds. We track their gameplay habits to sell targeted loot boxes and push targeted ads!',
            soundEffect: 'TARGETED ADS FOR KIDS!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'furious',
            text: 'STOP RIGHT THERE! Section 9 imposes a STRICT PROHIBITION! You CANNOT do behavioral tracking or targeted advertising directed at children (<18 years)! You also NEED verifiable parental consent!',
            soundEffect: 'SECTION 9 RED ALERT!',
            side: 'right',
            bubbleType: 'shout'
          },
          {
            characterId: 'aarav',
            expression: 'shocked',
            text: 'Under 18?! What happens if I ignore Section 9 and keep tracking kids without parental consent?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'triumphant',
            text: 'Schedule 1 Penalty: UP TO ₹200 CRORE FINE! Non-compliance with Section 9 is one of the highest penalty categories in the entire Act!',
            soundEffect: '₹200 CRORE PENALTY!',
            side: 'right',
            bubbleType: 'legal'
          }
        ],
        scenario: {
          id: 's3-children-compliance',
          title: 'Scenario: Designing CyberQuest for Minors',
          description: 'Aarav must re-architect "CyberQuest" to comply with Section 9 before launching in India. Which feature setup is FULLY COMPLIANT?',
          choices: [
            {
              id: 'child-opt-a',
              label: 'Require verifiable consent from parent/guardian, disable all behavioral tracking, disable targeted ads, and disable push nudges aimed at children.',
              impactScore: 25,
              isCorrect: true,
              feedback: 'CORRECT! Section 9 requires verifiable parental consent, bans behavioral tracking, and bans targeted ads directed at children.',
              legalRationale: 'Section 9(1) & Section 9(3): Verifiable parental consent mandatory + total prohibition on behavioral tracking or targeted advertising to children.'
            },
            {
              id: 'child-opt-b',
              label: 'Include a disclaimer in 4pt text saying "Kids ask your parents before playing", but continue behavioral ad profiling.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Disclaimers do not constitute verifiable parental consent, and behavioral tracking remains illegal.',
              legalRationale: 'Section 9 strictly prohibits targeted advertising to children regardless of disclaimers.'
            }
          ]
        }
      },
      {
        id: 'c3-p2',
        title: 'Panel 2: Data Principal Rights vs The ₹10,000 Duty Penalty',
        dialogues: [
          {
            characterId: 'ananya',
            expression: 'confident',
            text: 'As a Data Principal, I have 4 powerful statutory rights under Sections 11 to 14! 1) Right to Access summary of my data, 2) Right to Correction/Erasure, 3) Right to Grievance Redressal, 4) Right to Nominate a person in case of death/incapacity!',
            soundEffect: '4 POWERFUL RIGHTS!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'rohan',
            expression: 'thinking',
            text: 'What if an angry customer submits 500 fake complaints using stolen Aadhaar numbers just to harass our customer support team?',
            side: 'right',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Section 15 sets Statutory DUTIES for Data Principals! You must not impersonate another person, furnish false details, or file frivolous complaints! Violators face penalties up to ₹10,000 under Schedule 1!',
            soundEffect: 'SECTION 15 DUTY FINE!',
            side: 'right',
            bubbleType: 'legal'
          }
        ],
        scenario: {
          id: 's3-frivolous-complaint',
          title: 'Case Study: The Fake Identity Complaint',
          description: 'A competitor "Karan" creates a fake account using Ananya\'s email address and registers 30 false complaints with DPBI claiming OmniRetail leaked his data. What legal consequences apply?',
          choices: [
            {
              id: 'friv-a',
              label: 'Karan has breached Section 15 duties (furnishing false particulars/impersonation) and can be penalized up to ₹10,000 by DPBI.',
              impactScore: 25,
              isCorrect: true,
              feedback: 'CORRECT! Section 15 prohibits impersonation and false complaints. Schedule 1 Item 5 specifies penalties up to ₹10,000.',
              legalRationale: 'Section 15(a) & (c) + Schedule 1(5): Data Principals must not impersonate or file false/frivolous complaints.'
            },
            {
              id: 'friv-b',
              label: 'Data Principals have absolute immunity and can never be penalized under DPDP Act 2023.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! DPDP Act 2023 is unique in specifying statutory duties and penalties for Data Principals under Section 15.',
              legalRationale: 'Section 15 balances rights with duties to prevent abuse of grievance systems.'
            }
          ]
        }
      }
    ]
  },

  // CHAPTER 4
  {
    id: 4,
    slug: 'breach-command-center',
    title: 'Episode 4: Data Fiduciary Obligations & Breach Emergency',
    subtitle: 'Code Red! AWS Storage Bucket Leak & The Mandatory Breach Notification (Sec 8)',
    estimatedMinutes: 9,
    coverImageTheme: 'from-red-500 to-rose-600',
    summary: 'Experience a live midnight data breach simulation! Learn Section 8 obligations: reasonable security safeguards, mandatory breach reporting to DPBI & users, and vendor data processor management.',
    badgeToUnlock: {
      id: 'badge-breach-commander',
      name: 'Breach Commander',
      description: 'Navigated a high-stakes data breach incident command & DPBI notification protocol!',
      icon: 'AlertTriangle'
    },
    panels: [
      {
        id: 'c4-p1',
        title: 'Panel 1: The Midnight Alarm - 02:00 AM',
        dialogues: [
          {
            characterId: 'dev',
            expression: 'shocked',
            text: 'CODE RED! CEO Aarav, wake up! Our cloud database with 500,000 user phone numbers, hashed passwords, and profile photos was left unencrypted on an open S3 bucket! Hackers just downloaded the entire dump!',
            soundEffect: 'SIREN! DATA BREACH!',
            side: 'left',
            bubbleType: 'shout'
          },
          {
            characterId: 'aarav',
            expression: 'furious',
            text: 'Oh no! Quick, let us sweep this under the rug! Patch the bucket silently and don\'t tell anyone! If investors find out, TechNova is dead!',
            side: 'right',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'furious',
            text: 'IF YOU COVER IT UP, YOU FACE A COMBINED FINE OF UP TO ₹450 CRORES! Section 8(6) MANDATES notifying the Data Protection Board AND every affected Data Principal without delay!',
            soundEffect: 'SECTION 8(6) MANDATE!',
            side: 'right',
            bubbleType: 'shout'
          }
        ],
        breachSim: true,
        keyTakeaways: [
          {
            concept: 'Reasonable Security Safeguards',
            description: 'Data Fiduciaries MUST implement technical safeguards like encryption, access control, and vulnerability patching.',
            actReference: 'Section 8(5)'
          },
          {
            concept: 'Mandatory Breach Reporting',
            description: 'In the event of a personal data breach, the Fiduciary MUST notify DPBI and every affected Data Principal in prescribed form.',
            actReference: 'Section 8(6)'
          }
        ]
      },
      {
        id: 'c4-p2',
        title: 'Panel 2: Breach Command Center Triage',
        dialogues: [
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Aarav, put on your Breach Incident Commander hat! We have 4 critical decisions to make in the next 12 hours. Choose wisely to protect users and mitigate statutory penalties under Section 8!',
            side: 'right',
            bubbleType: 'speech'
          }
        ],
        scenario: {
          id: 's4-breach-triage',
          title: 'Incident Command Decision: Breach Notification & Containment',
          description: 'TechNova\'s database leak affects 500,000 Indian users. Select the MANDATORY legal course of action under Section 8(5) & Section 8(6) of DPDP Act 2023.',
          choices: [
            {
              id: 'breach-opt-a',
              label: 'Immediately revoke public bucket permissions, isolate breach scope, draft mandatory breach notification to DPBI and send individual email/SMS alert to all 500,000 affected Data Principals detailing safety steps.',
              impactScore: 30,
              isCorrect: true,
              feedback: 'EXCELLENT INCIDENT COMMAND! Section 8(5) requires containment & safeguards, while Section 8(6) mandates notice to BOTH DPBI and affected individuals.',
              legalRationale: 'Section 8(5) & Section 8(6): Full containment + reporting to Board & Principals is mandatory. Swift remediation also acts as a mitigating factor in penalty determination.'
            },
            {
              id: 'breach-opt-b',
              label: 'Notify only the Data Protection Board of India (DPBI), but keep affected users in the dark to avoid panic and media bad publicity.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Section 8(6) explicitly mandates notifying BOTH the Board AND the affected Data Principals.',
              legalRationale: 'Failing to notify affected users triggers penalties up to ₹200 Crore under Schedule 1(2).'
            },
            {
              id: 'breach-opt-c',
              label: 'Wait 30 days to conduct an internal forensic audit before taking any containment measures or notifying authorities.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! Delaying containment increases user damage and constitutes failure of security safeguards under Section 8(5).',
              legalRationale: 'Unreasonable delay severely escalates penalty exposure under Section 8(5) [Up to ₹250 Crore].'
            }
          ]
        }
      }
    ]
  },

  // CHAPTER 5
  {
    id: 5,
    slug: 'significant-fiduciaries-and-crossborder',
    title: 'Episode 5: Significant Data Fiduciaries & Cross-Border',
    subtitle: 'Scaling Up! Designation as SDF (Sec 10) & International Data Transfers (Sec 16)',
    estimatedMinutes: 7,
    coverImageTheme: 'from-purple-500 to-indigo-600',
    summary: 'Understand the criteria for Significant Data Fiduciary (SDF) designation, mandatory DPO & DPIA requirements under Section 10, and India\'s cross-border data transfer framework under Section 16.',
    badgeToUnlock: {
      id: 'badge-sdf-strategist',
      name: 'SDF Strategist',
      description: 'Mastered Significant Data Fiduciary obligations, India-resident DPO & DPIA standards!',
      icon: 'Building'
    },
    panels: [
      {
        id: 'c5-p1',
        title: 'Panel 1: The Big League - OmniRetail becomes an SDF',
        dialogues: [
          {
            characterId: 'rohan',
            expression: 'confident',
            text: 'OmniRetail now processes personal data of 80 Million Indian citizens, including credit scores, biometric logins, and AI shopping preferences! Central Government just notified us as a "Significant Data Fiduciary" (SDF) under Section 10!',
            soundEffect: 'SDF DESIGNATION!',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Congratulations Rohan, you are in the big league! But with great scale comes heavy statutory responsibility under Section 10. You must fulfill 3 MANDATORY additional obligations!',
            side: 'right',
            bubbleType: 'speech'
          },
          {
            characterId: 'rohan',
            expression: 'thinking',
            text: 'What are those 3 extra SDF obligations under Section 10?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'triumphant',
            text: '1) Appoint a Data Protection Officer (DPO) BASED IN INDIA who reports directly to your Board of Directors! 2) Appoint an Independent Data Auditor! 3) Conduct periodic Data Protection Impact Assessments (DPIA)!',
            soundEffect: 'DPO + AUDITOR + DPIA!',
            side: 'right',
            bubbleType: 'legal'
          }
        ],
        keyTakeaways: [
          {
            concept: 'Criteria for SDF Designation',
            description: 'Central Govt considers volume/sensitivity of data, risk to electoral democracy, sovereignty, and public order.',
            actReference: 'Section 10(1)'
          },
          {
            concept: 'DPO Location Rule',
            description: 'The Data Protection Officer for an SDF MUST be based in India and represent the Fiduciary.',
            actReference: 'Section 10(2)(a)'
          }
        ]
      },
      {
        id: 'c5-p2',
        title: 'Panel 2: The Cross-Border Data Routing Dilemma',
        dialogues: [
          {
            characterId: 'dev',
            expression: 'thinking',
            text: 'Priya, OmniRetail uses global cloud servers in US, Frankfurt, and Tokyo. Does DPDP Act 2023 allow sending Indian personal data across international borders?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Section 16 adopts a "Negative List / Blacklisting" approach! You CAN transfer data abroad UNLESS the Central Government explicitly restricts or blacklists that country or territory!',
            soundEffect: 'SECTION 16 BLACKLIST MODEL!',
            side: 'right',
            bubbleType: 'legal'
          },
          {
            characterId: 'rohan',
            expression: 'shocked',
            text: 'So we don\'t need prior government approval for every country unless it is blacklisted?',
            side: 'right',
            bubbleType: 'speech'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Correct! BUT beware: if sectoral regulators like RBI mandate local data storage for payments, that stricter sectoral rule takes precedence over Section 16!',
            side: 'right',
            bubbleType: 'speech'
          }
        ],
        scenario: {
          id: 's5-sdf-compliance',
          title: 'SDF Audit Challenge: Appointing the Right DPO',
          description: 'OmniRetail needs to appoint its Data Protection Officer (DPO) under Section 10. Which candidate configuration satisfies Section 10 requirements?',
          choices: [
            {
              id: 'dpo-a',
              label: 'An experienced privacy lawyer residing in New Delhi, India, who reports directly to OmniRetail\'s Board of Directors and acts as single point of contact for Data Principals.',
              impactScore: 25,
              isCorrect: true,
              feedback: 'CORRECT! Section 10(2)(a) mandates that the DPO must be based in India, represent the SDF, and be accountable to the Board.',
              legalRationale: 'Section 10(2)(a): DPO must be based in India and serve as key liaison for grievance redressal and DPBI communications.'
            },
            {
              id: 'dpo-b',
              label: 'A remote software consultant living in California, US, who only works 2 hours a week and has no direct access to the Board.',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! The DPO must be BASED IN INDIA per Section 10(2)(a). A remote US resident does not comply.',
              legalRationale: 'Section 10(2)(a) explicitly specifies that the DPO must be based in India.'
            }
          ]
        }
      }
    ]
  },

  // CHAPTER 6
  {
    id: 6,
    slug: 'courtroom-board-trial',
    title: 'Episode 6: The Board, Penalties & Real-World Courtroom Trial',
    subtitle: 'Standing Before the Data Protection Board of India (DPBI) & Calculating Up To ₹250 Crore Fines!',
    estimatedMinutes: 9,
    coverImageTheme: 'from-amber-600 to-orange-700',
    summary: 'Preside as Judge Sharma in the Data Protection Board of India (DPBI) tribunal! Evaluate multi-count violations, apply Section 33 Voluntary Undertakings, and calculate statutory fines under Schedule 1.',
    badgeToUnlock: {
      id: 'badge-dpbi-champion',
      name: 'DPBI Champion',
      description: 'Mastered DPBI inquiry procedures, Voluntary Undertakings & Schedule 1 penalty calculations!',
      icon: 'Gavel'
    },
    panels: [
      {
        id: 'c6-p1',
        title: 'Panel 1: Opening Session of the Data Protection Board',
        dialogues: [
          {
            characterId: 'judge',
            expression: 'explaining',
            text: 'ORDER IN THE TRIBUNAL! I am Chairperson Justice Sharma of the Data Protection Board of India (DPBI). We function digitally by design under Section 27. Today we hear the consolidated case against TechNova Apps and OmniRetail!',
            soundEffect: 'GAVEL SLAM! COURT IN SESSION!',
            side: 'left',
            bubbleType: 'shout'
          },
          {
            characterId: 'priya',
            expression: 'explaining',
            text: 'Your Honor, TechNova suffered an unencrypted cloud breach exposing 500,000 users (Sec 8(5)), delayed breach notification by 5 days (Sec 8(6)), and collected minor data without parental consent (Sec 9)!',
            side: 'right',
            bubbleType: 'legal'
          },
          {
            characterId: 'aarav',
            expression: 'thinking',
            text: 'Your Honor, we admit our failure! Can we submit a Voluntary Undertaking under Section 33 to take corrective actions, compensate affected users, and settle proceedings?',
            side: 'left',
            bubbleType: 'speech'
          },
          {
            characterId: 'judge',
            expression: 'thinking',
            text: 'Section 33 allows the Board to accept Voluntary Undertakings at any stage! If accepted, formal inquiry stops. But if you breach the undertaking, maximum statutory penalties re-apply!',
            soundEffect: 'SECTION 33 VOLUNTARY UNDERTAKING!',
            side: 'left',
            bubbleType: 'legal'
          }
        ],
        courtroomSim: true,
        keyTakeaways: [
          {
            concept: 'Data Protection Board Powers',
            description: 'DPBI has powers of a Civil Court to summon persons, inspect digital evidence, and levy monetary penalties.',
            actReference: 'Section 27 & 28'
          },
          {
            concept: 'Voluntary Undertaking (Sec 33)',
            description: 'Allows Fiduciaries to voluntarily commit to remediation steps and financial commitments to resolve inquiry.',
            actReference: 'Section 33'
          },
          {
            concept: 'Appeals to TDSAT',
            description: 'Appeals against Board decisions go to Telecom Disputes Settlement and Appellate Tribunal (TDSAT) within 60 days.',
            actReference: 'Section 29'
          }
        ]
      },
      {
        id: 'c6-p2',
        title: 'Panel 2: The Master Penalty Judge Simulation',
        dialogues: [
          {
            characterId: 'judge',
            expression: 'explaining',
            text: 'Now, student! Step up as Associate Judge on the DPBI Bench! Review the 3 statutory offences below and determine the maximum statutory penalty cap under Schedule 1 of DPDP Act 2023!',
            soundEffect: 'YOU ARE THE JUDGE!',
            side: 'left',
            bubbleType: 'speech'
          }
        ],
        scenario: {
          id: 's6-penalty-adjudication',
          title: 'Courtroom Trial: Statutory Fine Calculation under Schedule 1',
          description: 'A major telecom company failed to maintain reasonable security safeguards, resulting in a massive leak of 2 Million subscriber records. What is the MAXIMUM penalty cap DPBI can levy under Schedule 1 Item 1?',
          choices: [
            {
              id: 'pen-250',
              label: 'Up to ₹250 Crore (Schedule 1 Item 1 for failure of reasonable security safeguards preventing personal data breach)',
              impactScore: 30,
              isCorrect: true,
              feedback: 'CORRECT JUDGMENT! Under Schedule 1 Item 1, failure to take reasonable security safeguards carries the highest statutory cap of Up to ₹250 Crore.',
              legalRationale: 'Schedule 1(1): Failure to implement reasonable security safeguards under Section 8(5) = Fine up to ₹250 Crore.'
            },
            {
              id: 'pen-100',
              label: 'Up to ₹10 Crore',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! ₹10 Crore was under old draft rules. DPDP Act 2023 specifies caps up to ₹250 Crore!',
              legalRationale: 'Schedule 1 sets maximum penalties ranging from ₹10,000 (Data Principal) up to ₹250 Crore (Security safeguards breach).'
            },
            {
              id: 'pen-500',
              label: 'Up to ₹500 Crore',
              impactScore: 0,
              isCorrect: false,
              feedback: 'INCORRECT! The single highest statutory cap under DPDP Act 2023 is ₹250 Crore per instance.',
              legalRationale: 'Schedule 1 Item 1 caps security safeguard failures at ₹250 Crore.'
            }
          ]
        }
      }
    ]
  }
];
