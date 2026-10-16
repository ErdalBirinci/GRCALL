import { Episode, GlossaryTerm } from '../types';

export const EPISODES: Episode[] = [
  {
    id: 1,
    title: "Episode 1: The Brazilian Data Awakening",
    subtitle: "Understanding LGPD (Lei Geral de Proteção de Dados - Law 13.709/2018)",
    description: "Welcome to SambaCorp in São Paulo! A new sheriff is in town—the LGPD. Learn what personal data is, who is affected, and why ignoring Brazil's data privacy law can lead to catastrophic fines.",
    estimatedMinutes: 10,
    iconName: "ShieldAlert",
    comicPanels: [
      {
        title: "The Panic at SambaCorp HQ",
        bgGradient: "from-amber-100 to-yellow-200",
        dialogues: [
          {
            speaker: "CEO Carlos",
            avatarMood: "shocked",
            text: "What do you mean the ANPD is auditing us?! We just collect emails for our sneaker newsletter!",
            actionEffect: "RINGGGG!"
          },
          {
            speaker: "Legal Counsel Beatriz",
            avatarMood: "serious",
            text: "Carlos, under LGPD (Lei nº 13.709), any processing of personal data in Brazil—or data collected from individuals located in Brazil—falls under strict regulation, regardless of where our servers are!"
          },
          {
            speaker: "You (The DPO)",
            avatarMood: "heroic",
            text: "Don't panic! As the new Data Protection Officer, I'm here to transform SambaCorp from a data wild-west into an LGPD fortress!",
            actionEffect: "BOOM!"
          }
        ]
      },
      {
        title: "What Exactly is LGPD?",
        bgGradient: "from-sky-100 to-blue-200",
        dialogues: [
          {
            speaker: "Legal Counsel Beatriz",
            avatarMood: "thinking",
            text: "LGPD stands for Lei Geral de Proteção de Dados. It was inspired by Europe's GDPR, giving Brazilian citizens ('titulares') absolute sovereignty over their personal data."
          },
          {
            speaker: "You (The DPO)",
            avatarMood: "happy",
            text: "And it's not just big tech. Any individual or legal entity—public or private—processing personal data for economic gain must comply!"
          }
        ]
      }
    ],
    scenarios: [
      {
        id: "ep1_q1",
        question: "SambaCorp collects IP addresses, geolocation data, and customer purchase histories of users visiting our e-commerce site from Rio de Janeiro. Does LGPD apply if our servers are physically hosted in Miami, USA?",
        context: "A debate breaks out between the IT director and the legal team regarding extraterritorial jurisdiction.",
        options: [
          {
            id: "a",
            text: "No, because the servers are outside Brazilian territory.",
            isCorrect: false,
            explanation: "Incorrect. LGPD applies whenever data processing is carried out in Brazil, OR when the processing activity has the purpose of offering goods or services to individuals located in Brazil.",
            legalReference: "LGPD Art. 3º, I & II"
          },
          {
            id: "b",
            text: "Yes! Because the data subjects (customers) are located in Brazil and services are targeted at them.",
            isCorrect: true,
            explanation: "Spot on! Article 3 of the LGPD establishes extraterritorial reach for any processing activity targeting individuals in Brazil.",
            legalReference: "LGPD Art. 3º, Inciso II"
          },
          {
            id: "c",
            text: "Only if the users explicitly request Brazilian government oversight.",
            isCorrect: false,
            explanation: "Incorrect. LGPD is mandatory by federal law for all applicable data processing activities regardless of user request.",
            legalReference: "LGPD Art. 1º"
          }
        ]
      },
      {
        id: "ep1_q2",
        question: "Which of the following falls under the definition of 'Sensitive Personal Data' (Dado Pessoal Sensível) under Article 5, II of the LGPD?",
        context: "The HR department is reorganizing employee records and needs to know which files require heightened security.",
        options: [
          {
            id: "a",
            text: "Full name and home address.",
            isCorrect: false,
            explanation: "Incorrect. Full name and home address are standard personal data, not sensitive personal data.",
            legalReference: "LGPD Art. 5º, I"
          },
          {
            id: "b",
            text: "Data regarding racial or ethnic origin, religious belief, political opinion, health or sexual life.",
            isCorrect: true,
            explanation: "Correct! Sensitive personal data receives special protective conditions due to its discriminatory potential.",
            legalReference: "LGPD Art. 5º, II"
          },
          {
            id: "c",
            text: "CPF number and Bank account details.",
            isCorrect: false,
            explanation: "Incorrect. While financial and registry data require high security, they are classified as standard personal data, not sensitive data under LGPD Art. 5º, II.",
            legalReference: "LGPD Art. 5º, I"
          }
        ]
      },
      {
        id: "ep1_q3",
        question: "Anonymized data (Dados Anonimizados) is processed by SambaCorp to analyze traffic trends. Is anonymized data subject to the LGPD?",
        context: "The marketing team wants to know if they need user consent for aggregated, anonymized statistical graphs.",
        options: [
          {
            id: "a",
            text: "Yes, anonymized data is strictly regulated the same as raw personal data.",
            isCorrect: false,
            explanation: "Incorrect.",
            legalReference: "LGPD Art. 12"
          },
          {
            id: "b",
            text: "No! According to Article 12, anonymized data is NOT considered personal data under the LGPD (unless the anonymization process can be reversed).",
            isCorrect: true,
            explanation: "Correct! When data is truly anonymized so that the data subject cannot be identified (taking into account available technical means), LGPD provisions do not apply to it.",
            legalReference: "LGPD Art. 12"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Episode 2: The 10 Principles & The 10 Legal Bases",
    subtitle: "Navigating the Legal Grounds for Data Processing",
    description: "You cannot collect data just because you want to! Every single data processing operation at SambaCorp must be backed by one of the 10 Legal Bases and abide by the 10 core principles.",
    estimatedMinutes: 12,
    iconName: "Scale",
    comicPanels: [
      {
        title: "The Marketing Maze",
        bgGradient: "from-emerald-100 to-teal-200",
        dialogues: [
          {
            speaker: "Marketing Lead Camila",
            avatarMood: "thinking",
            text: "Can we buy this mega database of 500,000 São Paulo shoppers from a data broker and spam them with discount codes?"
          },
          {
            speaker: "You (The DPO)",
            avatarMood: "shocked",
            text: "STOP! Where did that broker get consent? Do we have a valid legal basis? Under Article 7, we can't just harvest data like wild mangoes!",
            actionEffect: "HALT!"
          },
          {
            speaker: "Legal Counsel Beatriz",
            avatarMood: "heroic",
            text: "Remember the Core Principles: Purpose (Finalidade), Necessity (Necessidade), and Transparency (Transparência)!"
          }
        ]
      },
      {
        title: "Decoding the 10 Legal Bases (Bases Legais)",
        bgGradient: "from-purple-100 to-pink-200",
        dialogues: [
          {
            speaker: "You (The DPO)",
            avatarMood: "happy",
            text: "For standard data, we have 10 legal bases in Article 7. Consent is only ONE of them. Contract execution, legitimate interest, and legal obligation are also powerful pillars."
          }
        ]
      }
    ],
    scenarios: [
      {
        id: "ep2_q1",
        question: "SambaCorp's shipping partner needs customer delivery addresses and phone numbers to drop off packages. Which LGPD legal basis (Article 7) justifies this sharing?",
        context: "The logistics department is setting up automated API calls to the courier service.",
        options: [
          {
            id: "a",
            text: "Explicit Consent (Consentimento) obtained via pop-up checkbox.",
            isCorrect: false,
            explanation: "While consent could work, it is unnecessary and inefficient here because processing is strictly required to fulfill the purchase contract.",
            legalReference: "LGPD Art. 7º, V"
          },
          {
            id: "b",
            text: "Execution of a contract or preliminary procedures related to a contract (Execução de contrato).",
            isCorrect: true,
            explanation: "Spot on! When data processing is necessary to deliver what the customer purchased, contract execution is the correct and most robust legal basis.",
            legalReference: "LGPD Art. 7º, V"
          },
          {
            id: "c",
            text: "Vital interests of the data subject (Proteção da vida).",
            isCorrect: false,
            explanation: "Incorrect. Delivering sneakers is not a matter of immediate life or death.",
            legalReference: "LGPD Art. 7º, VII"
          }
        ]
      },
      {
        id: "ep2_q2",
        question: "What does the Principle of 'Necessity' (Princípio da Necessidade - Art. 6º, III) require from SambaCorp?",
        context: "An overzealous HR manager asks job applicants for their mothers' maiden names, political affiliations, and shoe sizes.",
        options: [
          {
            id: "a",
            text: "Processing must be limited to the minimum necessary for the accomplishment of its purposes, with relevant, proportional data.",
            isCorrect: true,
            explanation: "Correct! The necessity principle mandates that we collect only what is strictly required to achieve our stated purpose—no more fishing expeditions.",
            legalReference: "LGPD Art. 6º, III"
          },
          {
            id: "b",
            text: "We must collect as much data as possible in case we need it in the future.",
            isCorrect: false,
            explanation: "Incorrect. This violates the data minimization and necessity principles.",
            legalReference: "LGPD Art. 6º, III"
          }
        ]
      },
      {
        id: "ep2_q3",
        question: "When processing Sensitive Personal Data (Art. 11), can SambaCorp rely on 'Legitimate Interest' (Legítimo Interesse)?",
        context: "The health insurance division wants to process employee biometric medical records.",
        options: [
          {
            id: "a",
            text: "Yes, legitimate interest applies equally to all types of data.",
            isCorrect: false,
            explanation: "Incorrect. Legitimate interest is NOT a valid legal basis for sensitive personal data.",
            legalReference: "LGPD Art. 11"
          },
          {
            id: "b",
            text: "No! Sensitive personal data requires specific legal bases like explicit consent, legal obligation, or health protection, but NOT legitimate interest.",
            isCorrect: true,
            explanation: "Correct! Sensitive data has a strict closed list of allowable legal bases under Article 11, excluding legitimate interest.",
            legalReference: "LGPD Art. 11"
          }
        ]
      },
      {
        id: "ep2_q4",
        question: "What is the Principle of 'Transparency' (Transparência - Art. 6º, VI) in practice?",
        context: "A customer service representative is asked how SambaCorp uses customer cookies and browsing history.",
        options: [
          {
            id: "a",
            text: "Guaranteed, clear, precise and easily accessible information about the processing and the respective agents.",
            isCorrect: true,
            explanation: "Spot on! Transparency means privacy policies must be crystal clear, jargon-free, and easy for the average citizen to understand.",
            legalReference: "LGPD Art. 6º, VI"
          },
          {
            id: "b",
            text: "Hiding data collection terms in a 100-page dense legal PDF written in Latin.",
            isCorrect: false,
            explanation: "Incorrect. Obfuscation directly violates the transparency principle.",
            legalReference: "LGPD Art. 6º, VI"
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Episode 3: Rights of the Data Subject & The DPO",
    subtitle: "Empowering the Brazilian Citizen (Titular) & The Encarregado's Duty",
    description: "Citizens have 9 powerful rights under LGPD. When a citizen knocks on SambaCorp's digital door asking to delete their data or verify processing, your DPO office must respond swiftly!",
    estimatedMinutes: 10,
    iconName: "UserCheck",
    comicPanels: [
      {
        title: "The Citizen's Demand",
        bgGradient: "from-cyan-100 to-blue-200",
        dialogues: [
          {
            speaker: "Citizen João",
            avatarMood: "serious",
            text: "Hello SambaCorp! I want confirmation that you process my data, access to my records, and immediate deletion of my past purchase history!",
            actionEffect: "KNOCK KNOCK!"
          },
          {
            speaker: "You (The DPO)",
            avatarMood: "heroic",
            text: "Challenge accepted, João! Under LGPD Article 18, you have the right to confirmation, access, correction, and deletion. Let's pull up your privacy dashboard!"
          }
        ]
      }
    ],
    scenarios: [
      {
        id: "ep3_q1",
        question: "Under LGPD Article 18, within what timeframe must SambaCorp respond to a data subject's request for confirmation of data processing or access?",
        context: "The customer support team receives a formal data access request via email.",
        options: [
          {
            id: "a",
            text: "Within 30 days (or immediately if simplified format).",
            isCorrect: true,
            explanation: "Correct! Article 19 specifies that confirmation/access must be provided immediately in a simplified format, or within 15 days in a complete declaration.",
            legalReference: "LGPD Art. 19, II"
          },
          {
            id: "b",
            text: "Within 6 months, as long as business operations permit.",
            isCorrect: false,
            explanation: "Incorrect. 6 months is far too slow and violates Brazilian law.",
            legalReference: "LGPD Art. 19"
          },
          {
            id: "c",
            text: "Only if the user pays an administrative fee of 50 Reais.",
            isCorrect: false,
            explanation: "Incorrect! Exercising data subject rights is completely free of charge (Art. 18, § 2º).",
            legalReference: "LGPD Art. 18, § 2º"
          }
        ]
      },
      {
        id: "ep3_q2",
        question: "What is the primary role of the DPO (Encarregado de Dados) appointed under Article 41 of the LGPD?",
        context: "The executive board is discussing whether to outsource or assign the DPO role internally.",
        options: [
          {
            id: "a",
            text: "To accept personal criminal liability for any data breach occurring in the company.",
            isCorrect: false,
            explanation: "Incorrect. The DPO acts as a communication channel between controller, data subjects, and the ANPD; they do not shoulder personal criminal liability for corporate data breaches.",
            legalReference: "LGPD Art. 41"
          },
          {
            id: "b",
            text: "To accept complaints from data subjects, issue clarifications, adopt guidelines, and interact with the national authority (ANPD).",
            isCorrect: true,
            explanation: "Spot on! The DPO bridges communication between the company, citizens, and the ANPD.",
            legalReference: "LGPD Art. 41, § 2º"
          }
        ]
      },
      {
        id: "ep3_q3",
        question: "A customer requests the deletion of their personal data (Right to Erasure / Elimination - Art. 18, VI). Can SambaCorp refuse deletion if we are legally required by Brazilian tax law to keep invoices for 5 years?",
        context: "The finance department objects to deleting a customer's transaction records.",
        options: [
          {
            id: "a",
            text: "Yes! Retention for compliance with a legal or regulatory obligation (Art. 16, I) overrides the deletion request.",
            isCorrect: true,
            explanation: "Correct! Legal and regulatory obligations (such as tax and civil statute of limitations) allow retention of data even after a deletion request until the legal retention clock expires.",
            legalReference: "LGPD Art. 16, I"
          },
          {
            id: "b",
            text: "No, a customer deletion request always overrides tax laws.",
            isCorrect: false,
            explanation: "Incorrect. Companies must still obey Brazilian tax and accounting laws.",
            legalReference: "LGPD Art. 16"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Episode 4: Data Security, Breaches & ANPD Penalties",
    subtitle: "The Friday Night Crisis & The Wrath of the ANPD",
    description: "It's Friday at 8:00 PM. A ransomware attack hits SambaCorp's customer database! Passwords, emails, and phone numbers are exposed. As DPO, your decisions will save the company from bankruptcy.",
    estimatedMinutes: 13,
    iconName: "Flame",
    comicPanels: [
      {
        title: "ALERT! Data Breach Detected",
        bgGradient: "from-red-100 to-rose-200",
        dialogues: [
          {
            speaker: "IT Security Lead Marcus",
            avatarMood: "shocked",
            text: "DPO! Hackers exfiltrated 200,000 customer records! What do we do?! Do we pay the ransom in Bitcoin?",
            actionEffect: "CRITICAL BREACH!"
          },
          {
            speaker: "You (The DPO)",
            avatarMood: "serious",
            text: "Never pay cybercriminals! Under LGPD Article 46, we must maintain robust security measures. And under Article 48, we must notify the ANPD and affected data subjects in a 'reasonable time'!",
            actionEffect: "ACTION TIME!"
          }
        ]
      }
    ],
    scenarios: [
      {
        id: "ep4_q1",
        question: "Under LGPD Article 48, when a security incident occurs that may create a relevant risk or damage to data subjects, who must be notified and within what timeframe?",
        context: "The executive team asks how fast the notification to the ANPD must be sent.",
        options: [
          {
            id: "a",
            text: "Only internal management within 30 days, no external notification needed.",
            isCorrect: false,
            explanation: "Incorrect. External notification to ANPD and citizens is mandatory for risky breaches.",
            legalReference: "LGPD Art. 48"
          },
          {
            id: "b",
            text: "The national authority (ANPD) and the data subjects within a reasonable time, as defined by the authority.",
            isCorrect: true,
            explanation: "Correct! Article 48 mandates notification to the ANPD and affected data subjects within a reasonable timeframe, detailing nature of data, affected subjects, security measures used, and risks.",
            legalReference: "LGPD Art. 48"
          }
        ]
      },
      {
        id: "ep4_q2",
        question: "What are the maximum administrative fines that the ANPD (Autoridade Nacional de Proteção de Dados) can impose for severe LGPD violations under Article 52?",
        context: "The CFO is reviewing potential financial exposure from the breach.",
        options: [
          {
            id: "a",
            text: "A warning with a maximum fine of 5,000 Reais.",
            isCorrect: false,
            explanation: "Incorrect. Far higher penalties exist.",
            legalReference: "LGPD Art. 52"
          },
          {
            id: "b",
            text: "Up to 2% of the company's (or group's) total turnover in Brazil in its prior fiscal year, capped at 50 million Reais per infraction.",
            isCorrect: true,
            explanation: "Spot on! Fines can reach up to 2% of gross revenue in Brazil, capped at R$ 50,000,000 per infraction, alongside potential suspension of database operations.",
            legalReference: "LGPD Art. 52, II"
          }
        ]
      },
      {
        id: "ep4_q3",
        question: "What is a RIPD (Relatório de Impacto à Proteção de Dados Pessoais / DPIA) under Article 38?",
        context: "SambaCorp is launching an AI-powered facial recognition loyalty program in stores.",
        options: [
          {
            id: "a",
            text: "A documentation report containing description of data processing operations, risks, and safeguards implemented, which the ANPD may request.",
            isCorrect: true,
            explanation: "Correct! RIPD (Data Protection Impact Assessment) is mandatory for high-risk processing activities, such as profiling or extensive biometric data processing.",
            legalReference: "LGPD Art. 38"
          },
          {
            id: "b",
            text: "An optional tax audit report for the Brazilian IRS.",
            isCorrect: false,
            explanation: "Incorrect. RIPD is purely focused on data privacy and risk mitigation.",
            legalReference: "LGPD Art. 38"
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Episode 5: International Transfers & The Future",
    subtitle: "Global Data Flows and Ultimate Compliance Mastery",
    description: "SambaCorp is expanding to Europe and the US! How do we transfer Brazilian citizen data across borders legally? Time for the final challenge before your Master Certification exam.",
    estimatedMinutes: 10,
    iconName: "Globe",
    comicPanels: [
      {
        title: "Global Ambitions",
        bgGradient: "from-indigo-100 to-purple-200",
        dialogues: [
          {
            speaker: "CTO Lucas",
            avatarMood: "thinking",
            text: "We want to sync our customer database with cloud servers in Frankfurt and Virginia. Can we just pipe the data over?"
          },
          {
            speaker: "You (The DPO)",
            avatarMood: "heroic",
            text: "Hold your bandwidth! International data transfer (Art. 33) has strict rules: destination countries must ensure adequate protection, or we must use standard contractual clauses (SCCs)!"
          }
        ]
      }
    ],
    scenarios: [
      {
        id: "ep5_q1",
        question: "Under LGPD Article 33, which of the following is a valid mechanism for transferring Brazilian personal data to a country without an adequacy decision by the ANPD?",
        context: "The legal team is drafting cross-border cloud agreements.",
        options: [
          {
            id: "a",
            text: "Standard contractual clauses (SCCs), binding corporate rules (BCRs), or specific consent from the data subject.",
            isCorrect: true,
            explanation: "Spot on! Article 33 outlines approved safeguards including contractual clauses, global corporate rules, and specific user consent.",
            legalReference: "LGPD Art. 33"
          },
          {
            id: "b",
            text: "Simply sending an email to the foreign recipient promising good behavior.",
            isCorrect: false,
            explanation: "Incorrect. Informal promises do not satisfy international transfer requirements under LGPD.",
            legalReference: "LGPD Art. 33"
          }
        ]
      },
      {
        id: "ep5_q2",
        question: "What is the status of the ANPD (Autoridade Nacional de Proteção de Dados)?",
        context: "A journalist asks about enforcement independence in Brazil.",
        options: [
          {
            id: "a",
            text: "It is an independent federal public administration entity with autonomy.",
            isCorrect: true,
            explanation: "Correct! The ANPD is the regulatory body responsible for ensuring compliance, issuing guidelines, and applying sanctions under LGPD.",
            legalReference: "LGPD Art. 55-A"
          },
          {
            id: "b",
            text: "It is a private auditing firm based in São Paulo.",
            isCorrect: false,
            explanation: "Incorrect. The ANPD is a government regulatory authority.",
            legalReference: "LGPD Art. 55-A"
          }
        ]
      }
    ]
  }
];

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "LGPD",
    ptTerm: "Lei Geral de Proteção de Dados",
    definition: "Brazil's comprehensive data protection legislation (Law No. 13.709/2018), regulating the processing of personal data.",
    article: "Law 13.709/2018",
    category: "Core"
  },
  {
    term: "Titular",
    ptTerm: "Titular dos Dados",
    definition: "Natural person to whom the personal data refers (the citizen / customer / employee).",
    article: "Art. 5º, V",
    category: "Roles"
  },
  {
    term: "Controlador",
    ptTerm: "Controlador de Dados",
    definition: "Natural or legal person, under public or private law, who is responsible for decisions regarding the processing of personal data.",
    article: "Art. 5º, VI",
    category: "Roles"
  },
  {
    term: "Operador",
    ptTerm: "Operador de Dados",
    definition: "Natural or legal person, under public or private law, who carries out the processing of personal data on behalf of the controller.",
    article: "Art. 5º, VII",
    category: "Roles"
  },
  {
    term: "Encarregado (DPO)",
    ptTerm: "Encarregado de Proteção de Dados",
    definition: "Person appointed by the controller and operator to act as a communication channel between the controller, data subjects, and the ANPD.",
    article: "Art. 5º, VIII & Art. 41",
    category: "Roles"
  },
  {
    term: "ANPD",
    ptTerm: "Autoridade Nacional de Proteção de Dados",
    definition: "Federal public administration agency responsible for ensuring, implementing, and fiscalizing compliance with the LGPD in Brazil.",
    article: "Art. 55-A",
    category: "Enforcement"
  },
  {
    term: "RIPD (DPIA)",
    ptTerm: "Relatório de Impacto à Proteção de Dados Pessoais",
    definition: "Documentation containing description of personal data processing operations that may generate risks to civil liberties and fundamental rights.",
    article: "Art. 38",
    category: "Core"
  },
  {
    term: "Consentimento",
    ptTerm: "Consentimento",
    definition: "Free, informed, and unambiguous expression by which the data subject agrees to the processing of their personal data for a specific purpose.",
    article: "Art. 5º, XII & Art. 8º",
    category: "Principles"
  },
  {
    term: "Bases Legais",
    ptTerm: "Bases Legais (Art. 7º)",
    definition: "The 10 lawful justifications required to process personal data (e.g. Consent, Contract Execution, Legal Obligation, Legitimate Interest).",
    article: "Art. 7º",
    category: "Principles"
  },
  {
    term: "Anonimização",
    ptTerm: "Anonimização",
    definition: "Use of reasonable technical means available at the time of processing, through which data loses the possibility of direct or indirect association with an individual.",
    article: "Art. 5º, XI & Art. 12",
    category: "Core"
  }
];

export const FINAL_EXAM_QUESTIONS = [
  {
    id: "ex_1",
    question: "What is the primary statute number of the Brazilian LGPD?",
    options: [
      "Law No. 13.709 of August 14, 2018",
      "Law No. 12.965 of 2014 (Marco Civil da Internet)",
      "Law No. 8.078 of 1990 (Consumer Defense Code)",
      "Decree No. 10.000 of 2020"
    ],
    correctIndex: 0,
    explanation: "LGPD is officially Federal Law No. 13.709/2018."
  },
  {
    id: "ex_2",
    question: "Does LGPD apply to data processing carried out outside Brazil if the goods or services are offered to individuals located in Brazil?",
    options: [
      "No, territorial borders of servers dictate applicability exclusively.",
      "Yes, Article 3 explicitly establishes extraterritorial reach for targeting individuals in Brazil.",
      "Only if authorized by the US State Department.",
      "Only if the data subject is a Brazilian diplomat."
    ],
    correctIndex: 1,
    explanation: "Article 3, II of LGPD covers processing activities aimed at offering goods or services to individuals in Brazil."
  },
  {
    id: "ex_3",
    question: "Which of the following is classified as Sensitive Personal Data under Article 5, II?",
    options: [
      "IP address and device fingerprint",
      "Biometric data linked to a natural person, racial/ethnic origin, and health records",
      "Credit card expiration date",
      "Corporate email address"
    ],
    correctIndex: 1,
    explanation: "Biometrics, racial origin, health data, and religious beliefs are sensitive personal data under Art. 5, II."
  },
  {
    id: "ex_4",
    question: "How many legal bases exist for processing standard personal data under Article 7 of the LGPD?",
    options: [
      "3 legal bases",
      "5 legal bases",
      "10 legal bases",
      "15 legal bases"
    ],
    correctIndex: 2,
    explanation: "There are 10 distinct legal bases under Article 7 of the LGPD."
  },
  {
    id: "ex_5",
    question: "Is 'Legitimate Interest' (Legítimo Interesse) a valid legal basis for processing Sensitive Personal Data?",
    options: [
      "Yes, for any corporate purpose.",
      "No! Legitimate interest cannot be used for sensitive personal data.",
      "Only with written permission from the CEO.",
      "Only during national emergencies."
    ],
    correctIndex: 1,
    explanation: "Article 11 excludes legitimate interest as a legal basis for sensitive personal data."
  },
  {
    id: "ex_6",
    question: "What is the timeframe for a company to respond to a data subject's request for access/confirmation under Article 19?",
    options: [
      "Immediately in simplified format, or within 15 days for a complete declaration.",
      "Within 90 business days.",
      "Within 24 hours without exception.",
      "Whenever customer support is less busy."
    ],
    correctIndex: 0,
    explanation: "Article 19 specifies immediate simplified confirmation or within 15 days for full declarations."
  },
  {
    id: "ex_7",
    question: "Are fees allowed to be charged by controllers when citizens exercise their data subject rights?",
    options: [
      "Yes, a standard R$ 20 administrative fee.",
      "No, exercising rights under LGPD is completely free of charge.",
      "Only for corporate clients.",
      "Only if requested via certified mail."
    ],
    correctIndex: 1,
    explanation: "Article 18, § 2º states that the provision of information shall be free of charge."
  },
  {
    id: "ex_8",
    question: "What is the role of the Encarregado (DPO) under Article 41?",
    options: [
      "Accept complaints from data subjects, communicate with ANPD, and guide employees.",
      "Personally pay all corporate fines.",
      "Write all software code for encryption.",
      "Manage company stock portfolios."
    ],
    correctIndex: 0,
    explanation: "The DPO acts as the communication focal point between data subjects, the controller, and the ANPD."
  },
  {
    id: "ex_9",
    question: "What are the maximum administrative fines the ANPD can apply under Article 52 for severe infractions?",
    options: [
      "Up to R$ 1,000 fixed fine.",
      "Up to 2% of the company's gross revenue in Brazil in the prior fiscal year, capped at R$ 50 million per infraction.",
      "Up to 50% of global net profits.",
      "No monetary fines are allowed, only warnings."
    ],
    correctIndex: 1,
    explanation: "Article 52 specifies 2% of turnover in Brazil, capped at R$ 50 million."
  },
  {
    id: "ex_10",
    question: "When a security incident occurs that poses risk to data subjects, who must be notified under Article 48?",
    options: [
      "Only the internal IT team.",
      "The ANPD and affected data subjects within a reasonable time.",
      "Local police department only.",
      "No notification is required if the breach is kept secret."
    ],
    correctIndex: 1,
    explanation: "Article 48 mandates notifying the ANPD and affected data subjects in a reasonable time."
  },
  {
    id: "ex_11",
    question: "What is a RIPD (Relatório de Impacto à Proteção de Dados Pessoais)?",
    options: [
      "A tax return submitted to the Brazilian Ministry of Finance.",
      "A Data Protection Impact Assessment documenting high-risk processing operations and safeguards.",
      "An employee weekly timesheet.",
      "A marketing brochure."
    ],
    correctIndex: 1,
    explanation: "RIPD (DPIA) assesses risks and safeguards for high-risk data processing activities."
  },
  {
    id: "ex_12",
    question: "What is true about anonymized data under Article 12?",
    options: [
      "It is subject to all LGPD rules.",
      "It is NOT considered personal data under LGPD unless the anonymization can be reversed.",
      "It must be deleted after 30 days.",
      "It can only be sold to foreign governments."
    ],
    correctIndex: 1,
    explanation: "Article 12 establishes that anonymized data is outside LGPD scope unless re-identification occurs."
  },
  {
    id: "ex_13",
    question: "Can a user revoke their consent at any time under LGPD Article 8, § 5º?",
    options: [
      "No, once given, consent is permanent.",
      "Yes, consent may be revoked at any time by express procedure, free of charge.",
      "Only after paying a cancellation fee.",
      "Only with court approval."
    ],
    correctIndex: 1,
    explanation: "Article 8, § 5º grants the right to revoke consent at any time easily and free of charge."
  },
  {
    id: "ex_14",
    question: "What is the ANPD?",
    options: [
      "The Brazilian National Data Protection Authority responsible for enforcement and regulation.",
      "An association of software developers.",
      "A commercial bank in Brasília.",
      "A cybersecurity firewall vendor."
    ],
    correctIndex: 0,
    explanation: "ANPD is the federal regulatory authority for LGPD."
  },
  {
    id: "ex_15",
    question: "Which of the following is NOT one of the 10 core principles listed in Article 6 of the LGPD?",
    options: [
      "Purpose (Finalidade)",
      "Transparency (Transparência)",
      "Maximum Data Collection (Coleta Máxima)",
      "Security (Segurança)"
    ],
    correctIndex: 2,
    explanation: "'Maximum Data Collection' is false; the law mandates 'Necessity' and minimization, not maximum collection."
  },
  {
    id: "ex_16",
    question: "When transferring personal data internationally to a country without adequacy, what is required?",
    options: [
      "Standard contractual clauses, BCRs, or specific consent.",
      "Nothing, global internet is unregulated.",
      "Written approval from Interpol.",
      "Physical shipping of hard drives."
    ],
    correctIndex: 0,
    explanation: "Article 33 requires appropriate safeguards such as contractual clauses or binding corporate rules."
  },
  {
    id: "ex_17",
    question: "What is the legal basis for processing employee payroll and tax records?",
    options: [
      "Purely arbitrary consent",
      "Compliance with a legal or regulatory obligation (Art. 7, II) and Contract Execution (Art. 7, V)",
      "Public relations marketing",
      "Vital interests only"
    ],
    correctIndex: 1,
    explanation: "Payroll and tax processing are backed by legal obligations and employment contract execution."
  },
  {
    id: "ex_18",
    question: "What does 'Accountability' (Prestação de Contas - Art. 6º, X) mean for SambaCorp?",
    options: [
      "The obligation to demonstrate compliance with privacy laws and effectiveness of measures.",
      "Having a bank account in São Paulo.",
      "Filing quarterly tax reports.",
      "Insuring office buildings against fire."
    ],
    correctIndex: 0,
    explanation: "Accountability means proving compliance and active adherence to data protection rules."
  },
  {
    id: "ex_19",
    question: "If a child's data is processed under LGPD Article 14, what special requirement applies?",
    options: [
      "Processing must be carried out with specific and prominent consent given by at least one parent or legal guardian.",
      "Children's data cannot be collected under any circumstance.",
      "Children must sign a notarized contract.",
      "No special rules apply."
    ],
    correctIndex: 0,
    explanation: "Article 14 requires prominent consent from parents or legal guardians for children's data."
  },
  {
    id: "ex_20",
    question: "What happens if SambaCorp fails to appoint a DPO (Encarregado)?",
    options: [
      "Nothing, DPOs are completely optional.",
      "The ANPD can investigate and apply sanctions for non-compliance with Article 41.",
      "Our website will be temporarily translated to French.",
      "All employees get a bonus."
    ],
    correctIndex: 1,
    explanation: "Appointing a DPO is mandatory under Article 41, and failing to do so exposes the organization to ANPD enforcement."
  }
];

export const GLOSSARY_TERMS = GLOSSARY;
export const EXAM_QUESTIONS = FINAL_EXAM_QUESTIONS;
