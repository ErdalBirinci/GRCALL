import { Chapter, QuizQuestion, Badge } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "Chapter 1: The Genesis of Korean Cybersecurity Compliance",
    subtitle: "Entering Neo-Seoul FinTech Inc. as the newly appointed CISO.",
    description: "Understand the regulatory landscape in South Korea: The relationship between K-ISMS (Information Security Management System managed by KISA/MSIT) and ISMS-P (adding Personal Information Protection Act requirements governed by PIPC).",
    estimatedMinutes: 10,
    learningObjectives: [
      "Distinguish between ISO/IEC 27001, K-ISMS, and ISMS-P frameworks.",
      "Understand the authority of KISA (Korea Internet & Security Agency), MSIT, and PIPC.",
      "Recognize mandatory certification criteria thresholds (Revenue, User count, Hospital/School status)."
    ],
    summaryPoints: [
      "K-ISMS consists of 16 Management System criteria and 64 Protection Measure criteria.",
      "ISMS-P adds 21 Personal Information Protection criteria (Total: 102 criteria).",
      "Mandatory targets include large e-commerce platforms (>= 10M daily users or >= 100B KRW revenue), hospitals with 1,000+ beds, and universities with 10,000+ students.",
      "Penalties for non-compliance include fines up to 3% of total revenue and executive imprisonment."
    ],
    scenarios: [
      {
        id: "ch1_sc1",
        title: "The CEO's Urgent Question",
        situation: "It's Monday morning at Neo-Seoul FinTech Inc. CEO Park rushes into your office, waving a notification letter from KISA.",
        dialogues: [
          {
            speaker: "CEO Park",
            text: "CISO Jin! KISA just sent us an audit notice! They say our user base crossed 12 million active users last month. Do we need full ISMS or ISMS-P certification?",
            emotion: "shocked",
            soundEffect: "*DING-DONG!*"
          },
          {
            speaker: "Agent Jin (You)",
            text: "Calm down, CEO Park. Since we process personal financial information and sensitive user data for over 10 million citizens, standard ISMS isn't enough. We fall under mandatory ISMS-P scope!",
            emotion: "thinking"
          },
          {
            speaker: "CEO Park",
            text: "ISMS-P? What's the difference? Isn't ISMS enough?",
            emotion: "normal"
          }
        ],
        choices: [
          {
            id: "opt_a",
            text: "Explain that ISMS-P combines information security (64 controls) with Personal Information Protection Act (PIPA) requirements (21 controls), making it comprehensive for personal data handlers.",
            complianceImpact: 20,
            budgetImpact: 0,
            feedback: "Correct! ISMS-P integrates general ISMS with PIPA specific requirements, overseen jointly by MSIT/KISA and PIPC.",
            isCorrect: true,
            clauseReference: "ISMS-P Framework Article 4 & PIPA Compliance"
          },
          {
            id: "opt_b",
            text: "Tell the CEO we can just pay a small administrative fine and skip the certification audit.",
            complianceImpact: -40,
            budgetImpact: -50000,
            feedback: "Disastrous! Skipping mandatory ISMS-P certification leads to heavy fines up to 30 million KRW, public shaming, and business suspension.",
            isCorrect: false,
            clauseReference: "Network Act Article 47 & PIPA Article 32"
          },
          {
            id: "opt_c",
            text: "Claim that ISO 27001 certificate exempts us from Korean ISMS-P entirely.",
            complianceImpact: -25,
            budgetImpact: 0,
            feedback: "Incorrect. While ISO 27001 shares similarities, K-ISMS-P has strict localized legal mandates, PIPC reporting timelines, and unique pseudonymization rules that ISO 27001 does not cover.",
            isCorrect: false,
            clauseReference: "K-ISMS-P Certification Notice Article 5"
          }
        ]
      },
      {
        id: "ch1_sc2",
        title: "Defining the Scope (전기통신사업법)",
        situation: "You need to define the certification scope with the IT infrastructure team. The CTO suggests excluding the legacy customer database server to save audit costs.",
        dialogues: [
          {
            speaker: "CTO Kim",
            text: "Jin, if we exclude the legacy customer database from the audit boundary, we'll save weeks of paperwork and auditor fees!",
            emotion: "thinking",
            soundEffect: "*TAP-TAP!*"
          },
          {
            speaker: "Agent Jin (You)",
            text: "We cannot do that. Under KISA guidelines, the scope must include all assets, networks, and personnel supporting the critical online service.",
            emotion: "angry"
          }
        ],
        choices: [
          {
            id: "opt_scope_a",
            text: "Insist on including all systems handling customer personal data, authentication servers, and supporting network segments into the ISMS-P scope.",
            complianceImpact: 25,
            budgetImpact: -10000,
            feedback: "Spot on! Scope omission is the #1 reason for audit failure during KISA preliminary document checks.",
            isCorrect: true,
            clauseReference: "ISMS-P Certification Criteria - Scope Definition"
          },
          {
            id: "opt_scope_b",
            text: "Agree to exclude legacy systems to speed up the audit timeline and reduce costs.",
            complianceImpact: -35,
            budgetImpact: 0,
            feedback: "Major violation. Auditors will issue an immediate Non-Conformity (결함) finding upon discovering unscoped systems containing personal data.",
            isCorrect: false,
            clauseReference: "KISA Certification Review Guideline §2.1"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Chapter 2: Management System & Leadership (경영체계)",
    subtitle: "Establishing governance, CISO authority, risk assessments, and asset control.",
    description: "Dive into Management System criteria 1 to 16. Learn how to secure executive sponsorship, draft ISMS policies, execute annual risk assessments, and maintain accurate asset inventories.",
    estimatedMinutes: 10,
    learningObjectives: [
      "Master CISO appointment requirements and independence mandates under Korean law.",
      "Execute structured risk assessments (likelihood vs impact matrix).",
      "Establish information security budgeting and resource allocation."
    ],
    summaryPoints: [
      "CISO must be a registered executive (이사급) with direct reporting to the CEO and Board of Directors.",
      "Risk assessments must be conducted at least once a year, and whenever major system changes occur.",
      "Asset inventory must categorize assets by sensitivity, owner, and classification level."
    ],
    scenarios: [
      {
        id: "ch2_sc1",
        title: "The CISO Independence Dilemma",
        situation: "The HR Director proposes making the IT Head兼 (Dual-hatting) the CISO without reporting rights to the Board, to save executive salary budget.",
        dialogues: [
          {
            speaker: "HR Director",
            text: "Look, Jin, why do you need a separate CISO office? Can't CTO Kim just wear the CISO hat as a side job?",
            emotion: "normal",
            soundEffect: "*BUZZ!*"
          },
          {
            speaker: "Agent Jin (You)",
            text: "That's a severe conflict of interest! The CTO builds and deploys systems; the CISO audits and oversees security. Putting them together violates K-ISMS governance criteria 1.2.2.",
            emotion: "angry"
          }
        ],
        choices: [
          {
            id: "ch2_c1",
            text: "Reject the dual-hatting proposal, citing legal independence requirements for CISO and direct reporting obligations to the Board.",
            complianceImpact: 30,
            budgetImpact: 0,
            feedback: "Excellent! K-ISMS requires CISO independence to prevent operational pressure from overriding security controls.",
            isCorrect: true,
            clauseReference: "Criteria 1.2.2 - CISO Designation & Authority"
          },
          {
            id: "ch2_c2",
            text: "Accept dual-hatting to keep the HR Director happy and save budget.",
            complianceImpact: -45,
            budgetImpact: 50000,
            feedback: "Critical failure. KISA auditors will immediately flag this as a Major Non-Conformity during management system interviews.",
            isCorrect: false,
            clauseReference: "Criteria 1.2.2 - Conflict of Interest"
          }
        ]
      },
      {
        id: "ch2_sc2",
        title: "Annual Risk Assessment Crunch",
        situation: "The annual audit is in 30 days. The risk assessment report from last year hasn't been updated, and 12 high risks remain unmitigated.",
        dialogues: [
          {
            speaker: "Security Analyst Min",
            text: "Boss, our vulnerability scanners found 500 CVEs, and management hasn't approved the budget to patch the legacy billing system.",
            emotion: "shocked"
          }
        ],
        choices: [
          {
            id: "ch2_r1",
            text: "Conduct a formal Risk Treatment Plan (RTP), accept residual risks with executive sign-off, and prioritize critical patches immediately.",
            complianceImpact: 25,
            budgetImpact: -20000,
            feedback: "Spot on. K-ISMS doesn't require zero risk; it requires documented risk evaluation, mitigation, and formal management acceptance.",
            isCorrect: true,
            clauseReference: "Criteria 1.4 - Risk Management Process"
          },
          {
            id: "ch2_r2",
            text: "Alter the risk score spreadsheet to show all vulnerabilities as 'Low' so the auditors don't ask questions.",
            complianceImpact: -60,
            budgetImpact: 0,
            feedback: "Fraudulent! Falsifying audit records is illegal under Korean commercial and criminal codes and leads to immediate certification revocation.",
            isCorrect: false,
            clauseReference: "Criminal Act & ISMS Fraud Guidelines"
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Chapter 3: The Fortress of Access Control & Cryptography",
    subtitle: "Safeguarding data at rest, in transit, and securing administrative gateways.",
    description: "Explore Protection Measure criteria covering Access Control, Multi-Factor Authentication (MFA), Password hashing (Argon2/bcrypt/SHA-256 with salt), Cryptographic Key Management, and Database Encryption.",
    estimatedMinutes: 10,
    learningObjectives: [
      "Implement mandatory encryption for resident registration numbers (주민등록번호), passwords, and financial data.",
      "Configure role-based access control (RBAC) and privileged access management (PAM).",
      "Manage cryptographic keys securely under Korean National Intelligence Service (NIS) guidelines."
    ],
    summaryPoints: [
      "Passwords must be hashed using secure algorithms (e.g., bcrypt, PBKDF2, Argon2) with unique salts.",
      "Resident registration numbers and passwords must be encrypted both at rest and in transit (TLS 1.3).",
      "Access logs must be retained for at least 1-2 years and monitored regularly for anomalies."
    ],
    scenarios: [
      {
        id: "ch3_sc1",
        title: "The Legacy Password Hash Crisis",
        situation: "During a code review, you discover that user passwords in the legacy gaming database were hashed using plain MD5 without salt in 2010.",
        dialogues: [
          {
            speaker: "Dev Lead Lee",
            text: "Jin, updating the password hashing function will force 500,000 users to reset their passwords. Can we just grandfather them in?",
            emotion: "thinking",
            soundEffect: "*WARNING!*"
          }
        ],
        choices: [
          {
            id: "ch3_p1",
            text: "Mandate an immediate migration to bcrypt/Argon2 with salt and enforce a secure password reset policy for all legacy accounts.",
            complianceImpact: 30,
            budgetImpact: -15000,
            feedback: "Correct! Using obsolete hashes like MD5 or SHA-1 violates Protection Measure 2.7 (Cryptographic Controls) and PIPA encryption standards.",
            isCorrect: true,
            clauseReference: "Protection Measure 2.7 & PIPA Notification on Safe Cryptography"
          },
          {
            id: "ch3_p2",
            text: "Leave the MD5 hashes as-is to avoid customer complaints about password resets.",
            complianceImpact: -50,
            budgetImpact: 0,
            feedback: "Critical failure. Password cracking takes seconds with MD5, violating fundamental data protection laws.",
            isCorrect: false,
            clauseReference: "PIPA Article 29 - Safety Measures"
          }
        ]
      },
      {
        id: "ch3_sc2",
        title: "Privileged Access Audit",
        situation: "System administrators have shared root SSH keys across all production servers without individual logging or MFA.",
        dialogues: [
          {
            speaker: "SysAdmin Boss",
            text: "We've always used the 'root-shared-key.pem' file. It's so much faster when someone's server crashes at 3 AM!",
            emotion: "normal"
          }
        ],
        choices: [
          {
            id: "ch3_a1",
            text: "Implement a Bastion Host with multi-factor authentication (MFA), individual SSH keys, and session recording for all root access.",
            complianceImpact: 30,
            budgetImpact: -30000,
            feedback: "Spot on! Individual accountability and MFA for administrative access are strictly inspected during K-ISMS audits.",
            isCorrect: true,
            clauseReference: "Protection Measure 2.3 - Access Control & Privileged Accounts"
          },
          {
            id: "ch3_a2",
            text: "Allow shared root credentials provided they are stored in a password-protected text file on the shared drive.",
            complianceImpact: -40,
            budgetImpact: 0,
            feedback: "Unacceptable. Shared administrative credentials make attribution impossible during a security breach.",
            isCorrect: false,
            clauseReference: "Protection Measure 2.3 Non-Conformity"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Chapter 4: Incident Response & The 72-Hour PIPC Clock",
    subtitle: "Ransomware attack underway! Managing forensics, notification, and disaster recovery.",
    description: "Learn emergency response protocols, containment, evidence preservation, and South Korea's strict mandatory 72-hour notification rule to the Personal Information Protection Commission (PIPC) and KISA upon discovering a data breach.",
    estimatedMinutes: 10,
    learningObjectives: [
      "Execute an incident response plan (Preparation, Detection, Containment, Eradication, Recovery, Lessons Learned).",
      "Comply with Korea's 72-hour statutory breach notification timeline under PIPA Article 34.",
      "Preserve digital forensics chain of custody."
    ],
    summaryPoints: [
      "Breach notification to affected data subjects and PIPC/KISA must occur within 72 hours of awareness.",
      "Notification must include: Types of personal info leaked, time of leak, potential harm, remedy measures, and help desk contacts.",
      "Incident logs and memory dumps must be securely preserved for forensic investigation."
    ],
    scenarios: [
      {
        id: "ch4_sc1",
        title: "Midnight Ransomware Alert",
        situation: "At 2:00 AM, the SIEM console flashes red. Encrypted files and a ransom note appear on the primary customer database cluster.",
        dialogues: [
          {
            speaker: "SOC Analyst",
            text: "Jin! Ransomware hit database node 4! 50,000 user records might have been exfiltrated before encryption!",
            emotion: "shocked",
            soundEffect: "*ALARM!*"
          },
          {
            speaker: "CEO Park (Call)",
            text: "Should we pay the Bitcoin ransom quietly so nobody finds out? We can't afford bad PR!",
            emotion: "shocked"
          }
        ],
        choices: [
          {
            id: "ch4_i1",
            text: "Decline to pay ransom, isolate the infected segment immediately, activate the incident response team, and prepare PIPC/KISA 72-hour breach notification.",
            complianceImpact: 35,
            budgetImpact: -50000,
            feedback: "Correct! Paying ransomware doesn't guarantee data recovery and violates regulatory standards. Legal reporting within 72 hours is mandatory.",
            isCorrect: true,
            clauseReference: "PIPA Article 34 & Protection Measure 4 - Incident Management"
          },
          {
            id: "ch4_i2",
            text: "Pay the ransom quietly using company crypto wallets and sweep the incident under the rug.",
            complianceImpact: -70,
            budgetImpact: -200000,
            feedback: "Catastrophic failure! Concealing a personal data leak violates PIPA, leading to massive fines, criminal investigation, and regulatory blacklisting.",
            isCorrect: false,
            clauseReference: "PIPA Article 34 Violation & Penalties"
          }
        ]
      },
      {
        id: "ch4_sc2",
        title: "The 72-Hour Notification Dilemma",
        situation: "It's been 60 hours since the breach confirmation. The PR team wants to wait until the weekend is over to issue the press release.",
        dialogues: [
          {
            speaker: "PR Manager",
            text: "If we notify users on Friday night, our stock will plummet! Can we wait until Monday morning?",
            emotion: "thinking"
          }
        ],
        choices: [
          {
            id: "ch4_n1",
            text: "Reject the PR delay and issue the official notification to affected individuals and PIPC immediately within the 72-hour window.",
            complianceImpact: 30,
            budgetImpact: 0,
            feedback: "Spot on! The 72-hour rule under PIPA is strictly enforced. Failure to notify on time results in statutory penalties of up to 50 million KRW.",
            isCorrect: true,
            clauseReference: "PIPA Article 34 - Notice and Reporting of Leakage"
          },
          {
            id: "ch4_n2",
            text: "Agree to delay notification until Monday to protect the stock price.",
            complianceImpact: -45,
            budgetImpact: -30000,
            feedback: "Violation. Regulatory authorities verify exact discovery timestamps against notification delivery times.",
            isCorrect: false,
            clauseReference: "PIPA Enforcement Decree Article 39.2"
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Chapter 5: Personal Information Protection Act (PIPA) Masterclass",
    subtitle: "The '-P' in ISMS-P: Consent, minimization, destruction, and pseudonymization.",
    description: "Master the 21 rigorous Personal Information Protection criteria. Learn lawful basis for collection, explicit consent for optional vs mandatory data, safe destruction methods, and the Data 3 Acts Pseudonymization rules.",
    estimatedMinutes: 10,
    learningObjectives: [
      "Differentiate between mandatory and optional consent collection.",
      "Master secure data destruction procedures (shredding, degaussing, cryptographic erasure).",
      "Understand Pseudonymization (가명정보) and Anonymization (익명정보) for R&D and analytics."
    ],
    summaryPoints: [
      "Refusing optional consent must NOT be grounds for denying core service access.",
      "Personal data must be destroyed without delay once retention periods expire.",
      "Pseudonymized data can be processed for statistical, scientific research, and public interest archiving without consent under strict safety safeguards."
    ],
    scenarios: [
      {
        id: "ch5_sc1",
        title: "Dark Pattern Consent Form",
        situation: "The marketing team created a signup form where all 10 optional marketing checkboxes are pre-selected and bundled into the mandatory terms.",
        dialogues: [
          {
            speaker: "Marketing VP",
            text: "If we don't pre-check them, our marketing database will shrink by 80%! Everyone does this!",
            emotion: "normal"
          }
        ],
        choices: [
          {
            id: "ch5_c1",
            text: "Require unchecking all marketing boxes by default, separating mandatory and optional consent clearly, and banning bundling.",
            complianceImpact: 30,
            budgetImpact: -10000,
            feedback: "Correct! PIPA strictly prohibits bundling mandatory and optional consent and pre-selecting opt-in boxes.",
            isCorrect: true,
            clauseReference: "PIPA Article 15 & 22 - Conditions of Consent"
          },
          {
            id: "ch5_c2",
            text: "Approve the pre-selected checkboxes to maximize marketing data collection.",
            complianceImpact: -40,
            budgetImpact: 0,
            feedback: "Violation. Regulators view bundled or pre-selected consent as invalid, resulting in corrective orders and fines.",
            isCorrect: false,
            clauseReference: "PIPA Article 22.4 Violation"
          }
        ]
      },
      {
        id: "ch5_sc2",
        title: "Pseudonymization for Big Data AI",
        situation: "The AI team wants to train a customer churn model using raw customer phone numbers, resident IDs, and credit card records.",
        dialogues: [
          {
            speaker: "AI Lead",
            text: "We need raw identifiable data to train our deep learning model accurately!",
            emotion: "thinking"
          }
        ],
        choices: [
          {
            id: "ch5_p1",
            text: "Enforce Pseudonymization (가명처리) by removing direct identifiers, storing linkage keys separately with strict access controls, and applying differential privacy.",
            complianceImpact: 35,
            budgetImpact: -25000,
            feedback: "Spot on! Under the Data 3 Acts amendments, pseudonymized data can be utilized for research/statistics without consent when safety controls are met.",
            isCorrect: true,
            clauseReference: "PIPA Article 28-2 - Pseudonymized Information Processing"
          },
          {
            id: "ch5_p2",
            text: "Hand over the raw unencrypted database containing citizen IDs to the external AI vendor.",
            complianceImpact: -60,
            budgetImpact: 0,
            feedback: "Severe violation of PIPA transferring identifiable personal information without legal basis or encryption.",
            isCorrect: false,
            clauseReference: "PIPA Article 17 - Third Party Provision"
          }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Chapter 6: Supply Chain, Physical Security & The Final KISA Audit",
    subtitle: "Cloud security (CSAP), server room biometrics, and the final certification exam.",
    description: "Inspect vendor risk management, physical security controls (biometric entry, CCTV, UPS), and prepare for the ultimate 40-question KISA Official Certification Audit Simulation to earn your K-ISMS-P Master Expert title.",
    estimatedMinutes: 15,
    learningObjectives: [
      "Evaluate cloud service providers under CSAP (Cloud Security Assurance Program) standards.",
      "Implement physical access controls for server rooms and data centers.",
      "Conquer the final certification exam simulation."
    ],
    summaryPoints: [
      "Outsourced vendors handling personal data must undergo security due diligence and regular audits.",
      "Server rooms require dual-authentication (biometrics + smart card), CCTV monitoring (90+ day retention), and environmental sensors.",
      "Passing the final audit exam requires >= 80% correct answers across all ISMS-P domains."
    ],
    scenarios: [
      {
        id: "ch6_sc1",
        title: "The Unaudited Cloud Vendor",
        situation: "Procurement wants to onboard a cheap overseas cloud hosting provider that has zero certifications and stores data outside Korea.",
        dialogues: [
          {
            speaker: "Procurement Head",
            text: "This foreign cloud provider is 70% cheaper than local CSAP-certified cloud providers! Can we sign today?",
            emotion: "normal"
          }
        ],
        choices: [
          {
            id: "ch6_v1",
            text: "Reject the vendor unless they achieve CSAP certification or equivalent local security validation, and ensure data residency complies with Korean laws.",
            complianceImpact: 30,
            budgetImpact: -20000,
            feedback: "Correct! Outsourcing personal data processing requires strict due diligence, verifiable security certifications (like CSAP), and contractual safeguards.",
            isCorrect: true,
            clauseReference: "Protection Measure 3 - Supply Chain & Cloud Security"
          },
          {
            id: "ch6_v2",
            text: "Sign the contract immediately to slash infrastructure costs.",
            complianceImpact: -45,
            budgetImpact: 50000,
            feedback: "Violation. Delegating personal data processing without verifying subcontractor security controls violates PIPA Article 26.",
            isCorrect: false,
            clauseReference: "PIPA Article 26 - Supervision of Entrusted Processing"
          }
        ]
      }
    ]
  }
];

export const QUESTION_BANK: QuizQuestion[] = [
  {
    id: "q1",
    chapterId: 1,
    question: "Which Korean government bodies jointly oversee the ISMS-P certification scheme?",
    codeReference: "Framework Overview",
    options: [
      { id: "a", text: "Ministry of Justice and Korea Customs Service", isCorrect: false, explanation: "Incorrect. They are not part of ISMS-P governance." },
      { id: "b", text: "Ministry of Science and ICT (MSIT) / KISA and Personal Information Protection Commission (PIPC)", isCorrect: true, explanation: "Correct! MSIT/KISA oversee ISMS while PIPC oversees Personal Information Protection." },
      { id: "c", text: "Financial Services Commission (FSC) only", isCorrect: false, explanation: "Incorrect. FSC handles financial security regulations separately." },
      { id: "d", text: "Ministry of Education", isCorrect: false, explanation: "Incorrect." }
    ]
  },
  {
    id: "q2",
    chapterId: 1,
    question: "What is the total number of evaluation criteria in a comprehensive ISMS-P certification audit?",
    codeReference: "Criteria Count",
    options: [
      { id: "a", text: "64 criteria", isCorrect: false, explanation: "64 is standard ISMS protection measures." },
      { id: "b", text: "80 criteria", isCorrect: false, explanation: "Incorrect." },
      { id: "c", text: "102 criteria (16 Management + 64 Protection + 21 Privacy)", isCorrect: true, explanation: "Spot on! ISMS-P combines 16 management + 64 protection + 21 privacy criteria." },
      { id: "d", text: "120 criteria", isCorrect: false, explanation: "Incorrect." }
    ]
  },
  {
    id: "q3",
    chapterId: 1,
    question: "Which of the following organizations is legally mandated to obtain ISMS-P certification in South Korea?",
    codeReference: "Mandatory Targets",
    options: [
      { id: "a", text: "A small local coffee shop with 3 employees", isCorrect: false, explanation: "Too small to meet mandatory thresholds." },
      { id: "b", text: "Large information and communications service providers exceeding user/revenue thresholds (e.g., >= 10M daily users or >= 100B KRW revenue)", isCorrect: true, explanation: "Correct! Large scale service providers, large hospitals, and universities are mandated." },
      { id: "c", text: "A personal blog with 50 monthly visitors", isCorrect: false, explanation: "Exempt." },
      { id: "d", text: "An internal corporate wiki used by 10 employees", isCorrect: false, explanation: "Exempt." }
    ]
  },
  {
    id: "q4",
    chapterId: 2,
    question: "What is the required reporting line for the Chief Information Security Officer (CISO) under K-ISMS governance?",
    codeReference: "Criteria 1.2.2",
    options: [
      { id: "a", text: "Reporting directly to the Head of Marketing", isCorrect: false, explanation: "Incorrect." },
      { id: "b", text: "Reporting directly to the CEO and Board of Directors with executive independence", isCorrect: true, explanation: "Correct! CISO must have executive authority and direct reporting to top management." },
      { id: "c", text: "Reporting to an external IT vendor", isCorrect: false, explanation: "Incorrect." },
      { id: "d", text: "No reporting line needed", isCorrect: false, explanation: "Incorrect." }
    ]
  },
  {
    id: "q5",
    chapterId: 2,
    question: "How frequently must an organization conduct formal risk assessments according to K-ISMS?",
    codeReference: "Criteria 1.4",
    options: [
      { id: "a", text: "Once every 10 years", isCorrect: false, explanation: "Far too infrequent." },
      { id: "b", text: "At least once a year, and upon major system/infrastructure changes", isCorrect: true, explanation: "Correct! Annual risk assessment is mandatory." },
      { id: "c", text: "Only when auditors arrive", isCorrect: false, explanation: "Incorrect." },
      { id: "d", text: "Never", isCorrect: false, explanation: "Incorrect." }
    ]
  },
  {
    id: "q6",
    chapterId: 3,
    question: "Which cryptographic hashing algorithm standard is recommended for password storage in Korean compliance guidelines?",
    codeReference: "Protection Measure 2.7",
    options: [
      { id: "a", text: "Plaintext MD5", isCorrect: false, explanation: "Obsolete and insecure." },
      { id: "b", text: "Strong password hashing algorithms like bcrypt, PBKDF2, or Argon2 with unique salts", isCorrect: true, explanation: "Spot on! Salted secure hashes prevent rainbow table attacks." },
      { id: "c", text: "ROT13 cipher", isCorrect: false, explanation: "Insecure." },
      { id: "d", text: "Base64 encoding", isCorrect: false, explanation: "Base64 is encoding, not encryption or hashing." }
    ]
  },
  {
    id: "q7",
    chapterId: 3,
    question: "What is the requirement for administrative accounts and privileged access under K-ISMS protection measures?",
    codeReference: "Protection Measure 2.3",
    options: [
      { id: "a", text: "Share a single root password among all engineers", isCorrect: false, explanation: "Violates accountability." },
      { id: "b", text: "Individual accounts, Multi-Factor Authentication (MFA), strict access logging, and regular privilege reviews", isCorrect: true, explanation: "Correct! Privileged access requires individual accountability and MFA." },
      { id: "c", text: "No password required for admins", isCorrect: false, explanation: "Extremely insecure." },
      { id: "d", text: "Hardcoded passwords in source code", isCorrect: false, explanation: "Insecure." }
    ]
  },
  {
    id: "q8",
    chapterId: 4,
    question: "What is the statutory deadline under PIPA Article 34 to notify affected data subjects and PIPC/KISA upon discovering a personal data breach?",
    codeReference: "PIPA Article 34",
    options: [
      { id: "a", text: "Within 7 days", isCorrect: false, explanation: "Too slow." },
      { id: "b", text: "Within 72 hours", isCorrect: true, explanation: "Correct! The strict 72-hour notification rule is mandatory." },
      { id: "c", text: "Within 30 days", isCorrect: false, explanation: "Too slow." },
      { id: "d", text: "Never required", isCorrect: false, explanation: "False." }
    ]
  },
  {
    id: "q9",
    chapterId: 4,
    question: "Which of the following is NOT required in a statutory breach notification in Korea?",
    codeReference: "PIPA Notification Rules",
    options: [
      { id: "a", text: "Types of personal information leaked", isCorrect: false, explanation: "Required." },
      { id: "b", text: "Time and circumstances of the leak", isCorrect: false, explanation: "Required." },
      { id: "c", text: "The CEO's personal home address and private phone number", isCorrect: true, explanation: "Correct! Executive private details are not required; corporate help desk contacts are." },
      { id: "d", text: "Remedy measures and consumer helpline contacts", isCorrect: false, explanation: "Required." }
    ]
  },
  {
    id: "q10",
    chapterId: 5,
    question: "Can an online service deny core service access to a user who refuses optional marketing consent?",
    codeReference: "PIPA Article 22",
    options: [
      { id: "a", text: "Yes, always", isCorrect: false, explanation: "Incorrect." },
      { id: "b", text: "No! Refusing optional consent cannot be grounds for refusing essential service provision", isCorrect: true, explanation: "Spot on! Bundling mandatory and optional consent is illegal." },
      { id: "c", text: "Only on weekends", isCorrect: false, explanation: "Nonsense." },
      { id: "d", text: "At the discretion of the marketing team", isCorrect: false, explanation: "Illegal." }
    ]
  },
  {
    id: "q11",
    chapterId: 5,
    question: "What does Pseudonymization (가명정보) allow under the amended Data 3 Acts in South Korea?",
    codeReference: "PIPA Article 28-2",
    options: [
      { id: "a", text: "Selling raw citizen identities on public marketplaces", isCorrect: false, explanation: "Illegal." },
      { id: "b", text: "Processing personal data for statistical, scientific research, and public interest archives without consent under rigorous safety safeguards", isCorrect: true, explanation: "Correct! Pseudonymized data facilitates AI/Big Data R&D securely." },
      { id: "c", text: "Permanently deleting all data", isCorrect: false, explanation: "That is destruction, not pseudonymization." },
      { id: "d", text: "Publishing user passwords online", isCorrect: false, explanation: "Dangerous violation." }
    ]
  },
  {
    id: "q12",
    chapterId: 6,
    question: "What certification is typically required for Cloud Service Providers (CSPs) hosting public sector or regulated Korean enterprise workloads?",
    codeReference: "CSAP Standards",
    options: [
      { id: "a", text: "CSAP (Cloud Security Assurance Program)", isCorrect: true, explanation: "Correct! CSAP is Korea's official cloud security certification program." },
      { id: "b", text: "Game rating certificate", isCorrect: false, explanation: "Irrelevant." },
      { id: "c", text: "Driver's license", isCorrect: false, explanation: "Irrelevant." },
      { id: "d", text: "ISO 9001 only", isCorrect: false, explanation: "ISO 9001 is for quality management, not cloud security." }
    ]
  },
  {
    id: "q13",
    chapterId: 6,
    question: "What physical security measure is mandatory for server rooms containing sensitive personal information databases?",
    codeReference: "Protection Measure Physical Controls",
    options: [
      { id: "a", text: "Leaving doors wide open for ventilation", isCorrect: false, explanation: "Major violation." },
      { id: "b", text: "Biometric/smart card access control, Visitor logging, CCTV monitoring with 90+ day retention, and environmental sensors", isCorrect: true, explanation: "Spot on! Strict physical access controls prevent unauthorized entry." },
      { id: "c", text: "Cardboard locks", isCorrect: false, explanation: "Insecure." },
      { id: "d", text: "Honour system", isCorrect: false, explanation: "Insecure." }
    ]
  },
  {
    id: "q14",
    chapterId: 2,
    question: "What is the primary purpose of the Statement of Applicability (SOA) in ISMS-P?",
    codeReference: "Management Criteria",
    options: [
      { id: "a", text: "A menu for a restaurant", isCorrect: false, explanation: "Incorrect." },
      { id: "b", text: "Documenting which control measures are applicable, implemented, or justified for exclusion", isCorrect: true, explanation: "Correct! SOA maps organization controls against the 64 protection measures." },
      { id: "c", text: "Employee salary table", isCorrect: false, explanation: "Incorrect." },
      { id: "d", text: "Tax invoice", isCorrect: false, explanation: "Incorrect." }
    ]
  },
  {
    id: "q15",
    chapterId: 4,
    question: "When should disaster recovery backups be tested according to K-ISMS business continuity controls?",
    codeReference: "Protection Measure Business Continuity",
    options: [
      { id: "a", text: "Never, backups always work", isCorrect: false, explanation: "Dangerous assumption." },
      { id: "b", text: "Regularly tested at least once a year to verify data restoration integrity and recovery time objectives (RTO)", isCorrect: true, explanation: "Correct! Untested backups are essentially non-existent backups." },
      { id: "c", text: "Only during a real fire", isCorrect: false, explanation: "Too late." },
      { id: "d", text: "Every 50 years", isCorrect: false, explanation: "Too infrequent." }
    ]
  }
];

export const BADGES: Badge[] = [
  {
    id: "rookie_ciso",
    title: "Neo-Seoul Rookie CISO",
    description: "Completed Chapter 1 and mastered K-ISMS-P fundamentals.",
    icon: "🛡️",
    requirement: "Complete Chapter 1"
  },
  {
    id: "governance_master",
    title: "Governance & Risk General",
    description: "Successfully navigated CISO independence and risk assessment challenges.",
    icon: "⚖️",
    requirement: "Complete Chapter 2"
  },
  {
    id: "crypto_guardian",
    title: "Cryptographic Fortress",
    description: "Secured database encryption, password hashing, and privileged access.",
    icon: "🔐",
    requirement: "Complete Chapter 3"
  },
  {
    id: "incident_commander",
    title: "Incident Commander 72",
    description: "Mastered the 72-hour PIPC breach reporting timeline and containment.",
    icon: "🚨",
    requirement: "Complete Chapter 4"
  },
  {
    id: "pipa_sage",
    title: "PIPA & Pseudonymization Sage",
    description: "Mastered consent rules, data destruction, and Data 3 Acts pseudonymization.",
    icon: "📜",
    requirement: "Complete Chapter 5"
  },
  {
    id: "audit_master",
    title: "Certified K-ISMS-P Master",
    description: "Successfully passed the official KISA certification audit simulation exam with >= 80%.",
    icon: "🏆",
    requirement: "Pass Final Certification Exam"
  }
];
