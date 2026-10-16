import { Chapter } from '../types';

export const storyData: Chapter[] = [
  {
    id: "ch1",
    title: "Chapter 1: The Core Principles",
    description: "Welcome to DataCorp! Learn what Personal Data is and the fundamental principles of processing it.",
    estimatedMinutes: 5,
    deepDive: {
      title: "GDPR Article 4 & 5 - Definitions and Principles",
      content: `Article 4 (Definitions):\n- 'Personal Data' means any information relating to an identified or identifiable natural person ('data subject').\n- 'Processing' means any operation performed on personal data (collection, recording, storage, alteration, etc.).\n- 'Controller' determines the purposes and means of processing.\n- 'Processor' processes data on behalf of the controller.\n\nArticle 5 (Principles):\n1. Lawfulness, fairness, and transparency.\n2. Purpose limitation (collected for specified, explicit, and legitimate purposes).\n3. Data minimisation (adequate, relevant, and limited to what is necessary).\n4. Accuracy (kept up to date).\n5. Storage limitation (kept in a form which permits identification for no longer than necessary).\n6. Integrity and confidentiality (processed securely).`
    },
    dialogs: [
      {
        id: "d1",
        character: "narrator",
        speakerName: "Narrator",
        text: "It is your first day at DataCorp, a rapidly growing tech startup. You just sat down at your desk...",
      },
      {
        id: "d2",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Welcome aboard! We have millions of users, and we are going to collect ALL their data! Names, emails, shoe sizes, locations, everything! Data is the new oil!",
        expression: "happy",
      },
      {
        id: "d3",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Hold it right there, Sterling! Have you forgotten about the GDPR? We can't just collect 'everything'!",
        expression: "angry",
      },
      {
        id: "d4",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Nonsense. The more data we have, the better we can target ads. New employee, what do you think we should do?",
        expression: "thinking",
        choices: [
          {
            text: "Agree with the CEO. Collect everything just in case.",
            isCorrect: false,
            scoreChange: -15,
            feedback: "Incorrect! Collecting data 'just in case' violates the Data Minimisation principle (Article 5)."
          },
          {
            text: "Side with Diana. Only collect what is strictly necessary.",
            isCorrect: true,
            scoreChange: 15,
            feedback: "Correct! The GDPR requires Data Minimisation. You should only collect what is adequate and relevant for your specific purpose."
          }
        ]
      },
      {
        id: "d5",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Exactly. Article 5 states the 'Data Minimisation' principle. We can only collect what is adequate, relevant, and strictly necessary. No shoe sizes unless we are selling shoes!",
        expression: "neutral",
      }
    ],
    recap: [
      "Lawfulness, Fairness, and Transparency are the foundation of data processing.",
      "Purpose Limitation means you can only use data for the specific reason it was collected.",
      "Data Minimization requires collecting only the data absolutely necessary for your purpose."
    ],
    quiz: [
      {
        question: "Under GDPR Article 5, which principle dictates that you should only collect the data you strictly need?",
        options: ["Storage Limitation", "Data Minimisation", "Accuracy", "Transparency"],
        correctAnswerIndex: 1,
        explanation: "Data minimisation ensures that personal data collected is adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed."
      },
      {
        question: "Is an IP address considered 'Personal Data' under GDPR?",
        options: ["No, it only identifies a computer.", "Yes, because it can be used to identify a natural person.", "Only if it is linked to a name.", "Only for static IPs."],
        correctAnswerIndex: 1,
        explanation: "Yes. An IP address can be used to single out an individual and link their online activities, thus it is considered personal data."
      }
    ]
  },
  {
    id: "ch2",
    title: "Chapter 2: The Consent Conundrum",
    description: "Marketing wants to launch a massive email campaign. Are our consent forms legal?",
    estimatedMinutes: 5,
    deepDive: {
      title: "GDPR Article 7 - Conditions for Consent",
      content: "1. The controller must be able to demonstrate that the data subject has consented to processing.\n2. If consent is given in a written declaration concerning other matters, the request for consent must be clearly distinguishable from other matters, in an intelligible and easily accessible form, using clear and plain language.\n3. The data subject has the right to withdraw consent at any time. It shall be as easy to withdraw as to give consent.\n4. Consent must be 'freely given', meaning pre-ticked boxes or implied consent are NOT valid."
    },
    dialogs: [
      {
        id: "d6",
        character: "narrator",
        speakerName: "Narrator",
        text: "Week 2. Marketing is preparing to launch the new DataCorp App.",
      },
      {
        id: "d7",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "I want a million signups by Friday! Make sure the 'Subscribe to Newsletter' checkbox is pre-ticked when they create an account. No one ever un-ticks it!",
        expression: "happy",
      },
      {
        id: "d8",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Sir, that is highly illegal under Article 7. Consent must be a clear, affirmative action.",
        expression: "shocked",
      },
      {
        id: "d9",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Fine. What if we just hide it in the Terms and Conditions? 'By using the app, you consent to marketing emails.'",
        expression: "thinking",
        choices: [
          {
            text: "That sounds like a good workaround.",
            isCorrect: false,
            scoreChange: -15,
            feedback: "Incorrect! Consent cannot be bundled with Terms & Conditions. It must be clearly distinguishable."
          },
          {
            text: "That's also illegal. Consent must be specific and distinguishable.",
            isCorrect: true,
            scoreChange: 15,
            feedback: "Correct! Consent must be specific, unbundled from T&Cs, and freely given. You cannot force consent as a condition of service."
          }
        ]
      },
      {
        id: "d10",
        character: "hero",
        speakerName: "You",
        text: "Diana is right. We need an empty checkbox that the user actively clicks, and a clear explanation of what they are subscribing to.",
        expression: "thinking",
      }
    ],
    recap: [
      "Consent must be freely given, specific, informed, and unambiguous.",
      "Pre-ticked boxes do not constitute valid consent.",
      "Users must be able to withdraw their consent as easily as they gave it."
    ],
    quiz: [
      {
        question: "Which of the following is considered valid consent under GDPR?",
        options: ["A pre-ticked checkbox.", "Silence or inactivity.", "An unticked checkbox requiring the user to click it.", "Accepting general Terms and Conditions."],
        correctAnswerIndex: 2,
        explanation: "Consent must be a freely given, specific, informed and unambiguous indication of the data subject's wishes by a statement or by a clear affirmative action."
      },
      {
        question: "How easy should it be to withdraw consent?",
        options: ["It requires a written letter to the DPO.", "It must be as easy to withdraw as it was to give.", "Users must call customer support.", "It cannot be withdrawn for 30 days."],
        correctAnswerIndex: 1,
        explanation: "Article 7(3) explicitly states that it shall be as easy to withdraw as to give consent."
      }
    ]
  },
{
    id: "ch_mkt_1",
    title: "Chapter 3a: The Marketing Campaign (Marketing Path)",
    description: "The marketing team wants to scrape LinkedIn for leads and email them all.",
    estimatedMinutes: 4,
    roles: ['marketing'],
    deepDive: {
      title: "GDPR Article 14 - Information to be provided where personal data have not been obtained from the data subject",
      content: "If you obtain data from a third party or public source (like LinkedIn), you must inform the data subject within one month or at the time of first communication, providing the source of the data and your lawful basis."
    },
    dialogs: [
      {
        id: "d_m1",
        character: "narrator",
        speakerName: "Narrator",
        text: "You are the Marketing Lead. Your team just bought a tool to scrape 10,000 email addresses from LinkedIn for a cold-email campaign.",
      },
      {
        id: "d_m2",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Great initiative! Send them all an email right now. Tell them about our new product. If it's public on LinkedIn, it's free real estate!",
        expression: "happy",
      },
      {
        id: "d_m3",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Hold on. Just because data is public doesn't mean GDPR doesn't apply. We didn't collect this directly from them.",
        expression: "urgent",
      },
      {
        id: "d_m4",
        character: "hero",
        speakerName: "You",
        text: "Wait, so if we scrape data, what do we have to do?",
        expression: "thinking",
        choices: [
          {
            text: "Nothing, public data is exempt from GDPR.",
            isCorrect: false,
            scoreChange: -20,
            feedback: "Incorrect! Publicly available personal data is still personal data. You must still establish a lawful basis and inform the users."
          },
          {
            text: "We must provide them with a privacy notice within one month or at the first communication.",
            isCorrect: true,
            scoreChange: 20,
            feedback: "Correct. Under Article 14, if data is not obtained from the subject directly, you must provide them with information about the processing."
          }
        ]
      }
    ],
    recap: [
      "Publicly available personal data is still subject to GDPR rules.",
      "If you obtain data from a third party, you must inform the data subject.",
      "The privacy notice must be provided within one month or at the first communication."
    ],
    quiz: [
      {
        question: "Under Article 14, if you scrape email addresses from a public website, when must you provide the data subjects with your privacy information?",
        options: ["Never", "Within a reasonable period, at latest within one month, or at first communication.", "Within 1 year", "Only if they ask for it"],
        correctAnswerIndex: 1,
        explanation: "Article 14 requires providing the privacy information within a reasonable period but maximum one month, or if used for communication, at the latest at the time of the first communication."
      }
    ]
  },
{
    id: "ch_it_1",
    title: "Chapter 3b: The Shadow IT (IT Path)",
    description: "A developer spun up an unsecured database to run quick tests.",
    estimatedMinutes: 4,
    roles: ['it'],
    deepDive: {
      title: "GDPR Article 32 - Security of processing",
      content: "The controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including inter alia the pseudonymisation and encryption of personal data."
    },
    dialogs: [
      {
        id: "d_it1",
        character: "narrator",
        speakerName: "Narrator",
        text: "You are the IT Lead. One of your junior developers, 'Dave', just copied the production database to an unprotected public AWS bucket to run some test queries.",
      },
      {
        id: "d_it2",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Dave is working so fast! Look at that productivity. Don't bother him with security paperwork.",
        expression: "happy",
      },
      {
        id: "d_it3",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "An unsecured bucket with production data? That violates Article 32! It needs to be encrypted and access-controlled.",
        expression: "angry",
      },
      {
        id: "d_it4",
        character: "hero",
        speakerName: "You",
        text: "What's the best immediate action?",
        expression: "thinking",
        choices: [
          {
            text: "Leave it up so Dave can finish his tests, then delete it.",
            isCorrect: false,
            scoreChange: -20,
            feedback: "Incorrect! Leaving an exposed database up is a massive security risk and a direct violation of the security principle."
          },
          {
            text: "Take the bucket down immediately and mandate encryption for all test environments.",
            isCorrect: true,
            scoreChange: 20,
            feedback: "Correct. You must implement appropriate technical measures, like encryption and access controls, to ensure data security."
          }
        ]
      }
    ],
    recap: [
      "Appropriate technical and organizational measures must be implemented for security.",
      "Pseudonymisation and encryption are explicitly recommended security measures.",
      "Test environments must be secured just like production databases."
    ],
    quiz: [
      {
        question: "According to Article 32, what is explicitly mentioned as an appropriate technical measure for security?",
        options: ["Printing out all records", "Pseudonymisation and encryption of personal data", "Storing data in plain text", "Using common passwords"],
        correctAnswerIndex: 1,
        explanation: "Article 32 specifically mentions the pseudonymisation and encryption of personal data as examples of appropriate security measures."
      }
    ]
  },
  {
    id: "ch3",
    title: "Chapter 3: The Breach",
    description: "A hacker has breached DataCorp's servers! Time is ticking. What do you do?",
    estimatedMinutes: 8,
    deepDive: {
      title: "GDPR Article 33 & 34 - Data Breaches",
      content: "Article 33:\nIn the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority... unless the breach is unlikely to result in a risk to the rights and freedoms of natural persons.\n\nArticle 34:\nWhen the personal data breach is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall communicate the personal data breach to the data subject without undue delay."
    },
    dialogs: [
      {
        id: "d11",
        character: "narrator",
        speakerName: "Narrator",
        text: "Friday night, 11:45 PM. The office is empty, except for you and a frantic IT intern.",
      },
      {
        id: "d12",
        character: "hacker",
        speakerName: "Anonymous Hacker (Message on Screen)",
        text: "All your database are belong to us. I have downloaded 500,000 unencrypted passwords and emails. Pay me 50 Bitcoin or I leak them.",
        expression: "urgent",
      },
      {
        id: "d13",
        character: "boss",
        speakerName: "Mr. Sterling (CEO on phone)",
        text: "What?! Do NOT tell anyone! If this gets out, our stock will plummet! We fix it silently. No one has to know.",
        expression: "angry",
      },
      {
        id: "d14",
        character: "hero",
        speakerName: "You",
        text: "But Mr. Sterling, the GDPR has strict breach notification rules!",
        expression: "shocked",
      },
      {
        id: "d15",
        character: "boss",
        speakerName: "Mr. Sterling (CEO on phone)",
        text: "I don't care! I forbid you from reporting this. What are you going to do?",
        expression: "angry",
        choices: [
          {
            text: "Obey the CEO. Delete the logs and cover it up.",
            isCorrect: false,
            scoreChange: -30,
            feedback: "Disastrous choice! Covering up a breach of unencrypted passwords violates Articles 33 and 34, leading to massive maximum fines."
          },
          {
            text: "Notify the Supervisory Authority within 72 hours and inform users.",
            isCorrect: true,
            scoreChange: 30,
            feedback: "Correct. Because the data includes unencrypted passwords, it's high risk. You must report it to the DPA within 72 hours and notify the users."
          }
        ]
      },
      {
        id: "d16",
        character: "dpo",
        speakerName: "Diana (DPO, walking in)",
        text: "Good choice. Under Article 33, we have 72 hours to notify the Supervisory Authority. And because passwords are in plaintext, we have to tell the users immediately.",
        expression: "neutral",
      }
    ],
    recap: [
      "Data breaches must be reported to the Supervisory Authority within 72 hours.",
      "If a breach poses a high risk to individuals, they must be notified without undue delay.",
      "Documenting all breaches, regardless of severity, is a mandatory requirement."
    ],
    quiz: [
      {
        question: "What is the maximum time allowed to report a reportable data breach to the supervisory authority?",
        options: ["24 hours", "48 hours", "72 hours", "7 days"],
        correctAnswerIndex: 2,
        explanation: "Article 33 states the controller must notify the supervisory authority without undue delay and, where feasible, not later than 72 hours."
      },
      {
        question: "When do you also have to notify the individual users (Data Subjects) about a breach?",
        options: ["Always, for every breach.", "Never, only the authority needs to know.", "When the breach is likely to result in a HIGH RISK to their rights and freedoms.", "Only if they ask."],
        correctAnswerIndex: 2,
        explanation: "Article 34: Communication to the data subject is required when the breach is likely to result in a high risk to their rights and freedoms (e.g., stolen plaintext passwords, credit cards)."
      }
    ]
  },
  {
    id: "ch4",
    title: "Chapter 4: The Angry User & Subject Rights",
    description: "A user is demanding all their data be deleted. Can we refuse?",
    estimatedMinutes: 6,
    deepDive: {
      title: "GDPR Articles 15-22 - Data Subject Rights",
      content: "- Right of Access (Art. 15): Users can request a copy of all their data.\n- Right to Rectification (Art. 16): Users can correct inaccurate data.\n- Right to Erasure / 'Right to be forgotten' (Art. 17): Users can demand deletion of data under certain conditions (e.g., consent withdrawn, no longer necessary).\n- Right to Data Portability (Art. 20): Right to receive data in a structured, machine-readable format.\n- Right to Object (Art. 21): Right to object to processing, especially direct marketing.\n\n*Controllers generally have 1 month to respond to requests.*"
    },
    dialogs: [
      {
        id: "d17",
        character: "narrator",
        speakerName: "Narrator",
        text: "Monday morning. The customer support inbox is flooded with a specific angry email.",
      },
      {
        id: "d18",
        character: "hacker",
        speakerName: "Angry User 'PrivacyHawk99'",
        text: "I demand you delete every piece of data you have on me immediately under my 'Right to be Forgotten'! Also, send me a copy of everything first!",
        expression: "urgent",
      },
      {
        id: "d19",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Who does this guy think he is? Tell him our servers are 'down' and we can't do it. Or charge him a $500 'processing fee'.",
        expression: "angry",
        choices: [
          {
            text: "Charge the $500 fee. It takes engineering time to get the data.",
            isCorrect: false,
            scoreChange: -15,
            feedback: "Incorrect. GDPR explicitly states these rights must be exercised free of charge (unless manifestly unfounded/excessive)."
          },
          {
            text: "Ignore the deletion request, but send the data.",
            isCorrect: false,
            scoreChange: -15,
            feedback: "Incorrect. You must honor the Right to Erasure if there is no lawful reason to keep the data."
          },
          {
            text: "Provide the data for free within 1 month, then delete it.",
            isCorrect: true,
            scoreChange: 15,
            feedback: "Correct. Subject Access Requests and Erasure Requests must be handled free of charge, generally within one month."
          }
        ]
      },
      {
        id: "d20",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Exactly. Article 12 requires us to provide this free of charge within one month. And under Article 17, since he is withdrawing consent, we must erase his profile.",
        expression: "happy",
      }
    ],
    recap: [
      "Data subjects have the right to access, rectify, and erase their personal data.",
      "Requests must generally be fulfilled within 30 days without charge.",
      "The Right to Erasure is not absolute and has specific exemptions."
    ],
    quiz: [
      {
        question: "How long does a Controller typically have to respond to a Data Subject Access Request (DSAR)?",
        options: ["72 hours", "1 week", "1 month", "3 months"],
        correctAnswerIndex: 2,
        explanation: "Article 12(3) states the controller shall provide information on action taken without undue delay and in any event within one month of receipt of the request."
      },
      {
        question: "Can a company charge a fee for processing a standard Right of Access request?",
        options: ["Yes, a reasonable administrative fee.", "No, it must be provided free of charge.", "Yes, if the data is larger than 1GB.", "Yes, if the CEO approves it."],
        correctAnswerIndex: 1,
        explanation: "Under Article 12(5), information and actions taken under Articles 15 to 22 shall be provided free of charge."
      }
    ]
  },
  {
    id: "ch5",
    title: "Chapter 5: The Special Category Trap",
    description: "The product team wants to use facial recognition. Wait, isn't that special data?",
    estimatedMinutes: 7,
    deepDive: {
      title: "GDPR Article 9 - Processing of Special Categories of Personal Data",
      content: "1. Processing of personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data, biometric data for the purpose of uniquely identifying a natural person, data concerning health or data concerning a natural person's sex life or sexual orientation shall be PROHIBITED.\n\n2. EXCEPTIONS:\n- Explicit consent from the data subject.\n- Necessary for employment/social security law.\n- Vital interests (life or death).\n- Manifestly made public by the data subject.\n- Substantial public interest."
    },
    dialogs: [
      {
        id: "d21",
        character: "narrator",
        speakerName: "Narrator",
        text: "Product strategy meeting. The lead engineer is presenting a new feature.",
      },
      {
        id: "d22",
        character: "hero",
        speakerName: "Lead Engineer",
        text: "We want to make logging in easier! Instead of passwords, our app will secretly scan the user's face using their camera while they type their username, and generate a biometric hash!",
        expression: "happy",
      },
      {
        id: "d23",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Brilliant! Frictionless! Ship it tomorrow!",
        expression: "happy",
      },
      {
        id: "d24",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Hold on. Biometric data used to uniquely identify someone is 'Special Category' data under Article 9. Processing it is inherently prohibited unless we have a specific exception.",
        expression: "shocked",
      },
      {
        id: "d25",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "Exception? Well, it's in our legitimate interest to have a cool app, right? So we don't need their permission?",
        expression: "thinking",
        choices: [
          {
            text: "Yes, Legitimate Interest is enough for Biometric data.",
            isCorrect: false,
            scoreChange: -20,
            feedback: "Incorrect. Legitimate Interest is NOT an exception for Article 9 Special Category data."
          },
          {
            text: "No, we need their EXPLICIT consent for this.",
            isCorrect: true,
            scoreChange: 20,
            feedback: "Correct! Biometric data requires Explicit Consent under Article 9(2)(a), or another very narrow exception."
          }
        ]
      },
      {
        id: "d26",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Spot on. For Special Category data, regular consent isn't even enough. It must be EXPLICIT consent. And we definitely can't do it 'secretly'.",
        expression: "neutral",
      }
    ],
    recap: [
      "Special categories include health, biometric, genetic, and revealing data (e.g., race, religion).",
      "Processing special category data requires explicit consent or a specific legal exemption.",
      "Biometric data used for identification is always classified as special category data."
    ],
    quiz: [
      {
        question: "Which of the following is considered 'Special Category' data under Article 9?",
        options: ["Email address", "IP Address", "Biometric data (e.g. facial recognition hash)", "Job Title"],
        correctAnswerIndex: 2,
        explanation: "Biometric data, health data, racial/ethnic origin, religious beliefs, etc., are Special Category data and have much stricter rules."
      },
      {
        question: "Is 'Legitimate Interest' a valid lawful basis for processing Special Category data without any other exception?",
        options: ["Yes, if documented properly.", "No, Article 9 strictly prohibits it without specific exceptions like Explicit Consent.", "Yes, but only for tech companies.", "Yes, if the CEO signs off."],
        correctAnswerIndex: 1,
        explanation: "Article 9 prohibits processing special category data. Legitimate interest (from Art 6) is not one of the exceptions listed in Art 9(2)."
      }
    ]
  },
  {
    id: "ch6",
    title: "Chapter 6: High Risk & DPIAs",
    description: "The new biometric feature poses a high risk. We need a DPIA.",
    estimatedMinutes: 6,
    deepDive: {
      title: "GDPR Article 35 - Data Protection Impact Assessment (DPIA)",
      content: "1. Where a type of processing in particular using new technologies... is likely to result in a HIGH RISK to the rights and freedoms of natural persons, the controller shall, prior to the processing, carry out an assessment of the impact of the envisaged processing operations.\n\nA DPIA is MANDATORY when:\n- Systematic and extensive automated profiling produces legal effects.\n- Processing on a large scale of special categories of data (e.g., biometrics/health).\n- Systematic monitoring of a publicly accessible area on a large scale.\n\nThe DPO must be consulted during a DPIA."
    },
    dialogs: [
      {
        id: "d27",
        character: "narrator",
        speakerName: "Narrator",
        text: "Even though you plan to ask for explicit consent, the scale of the new biometric facial recognition system is massive.",
      },
      {
        id: "d28",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Because we are processing biometric data on a large scale using new technologies, this is considered HIGH RISK. We cannot just start coding.",
        expression: "neutral",
      },
      {
        id: "d29",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "More red tape?! What do we have to do now, fill out a form?",
        expression: "angry",
      },
      {
        id: "d30",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "We must conduct a Data Protection Impact Assessment (DPIA). It forces us to map the data flow, identify risks, and mitigate them before we build.",
        expression: "neutral",
        choices: [
          {
            text: "Let's build the app first, and write the DPIA document later.",
            isCorrect: false,
            scoreChange: -15,
            feedback: "Incorrect. Article 35 mandates the DPIA must be carried out PRIOR to the processing."
          },
          {
            text: "We must pause development and complete the DPIA first.",
            isCorrect: true,
            scoreChange: 15,
            feedback: "Correct. A DPIA must be conducted prior to the processing when high risks are identified."
          }
        ]
      },
      {
        id: "d31",
        character: "auditor",
        speakerName: "External Auditor",
        text: "Excellent. Implementing 'Privacy by Design' (Article 25) means thinking about data protection at the design phase, not as an afterthought.",
        expression: "neutral",
      }
    ],
    recap: [
      "A Data Protection Impact Assessment (DPIA) is required for high-risk processing.",
      "The Data Protection Officer (DPO) must be consulted during the DPIA process.",
      "DPIAs help identify and mitigate risks before processing begins."
    ],
    quiz: [
      {
        question: "When is a Data Protection Impact Assessment (DPIA) mandatory?",
        options: ["For all data processing activities.", "Only when the company has more than 250 employees.", "When processing is likely to result in a HIGH RISK to individuals' rights.", "When transferring data to the US."],
        correctAnswerIndex: 2,
        explanation: "Article 35: A DPIA is required when processing is likely to result in a high risk to the rights and freedoms of natural persons."
      },
      {
        question: "Who must the Controller consult when carrying out a DPIA?",
        options: ["The Data Protection Officer (DPO)", "The CEO", "The Marketing Director", "The Police"],
        correctAnswerIndex: 0,
        explanation: "Article 35(2): The controller shall seek the advice of the data protection officer, where designated, when carrying out a DPIA."
      }
    ]
  },
  {
    id: "ch7",
    title: "Chapter 7: Third-Party Processors & The Cloud",
    description: "DataCorp wants to use a new analytics vendor. But who are they?",
    estimatedMinutes: 6,
    deepDive: {
      title: "GDPR Article 28 - Processors",
      content: "1. Where processing is to be carried out on behalf of a controller, the controller shall use only processors providing sufficient guarantees to implement appropriate technical and organisational measures.\n\n2. The processor shall not engage another processor (sub-processor) without prior specific or general written authorisation of the controller.\n\n3. Processing by a processor shall be governed by a contract (Data Processing Agreement - DPA) that sets out the subject-matter, duration, nature, and purpose of the processing, and obligations of both parties."
    },
    dialogs: [
      {
        id: "d32",
        character: "narrator",
        speakerName: "Narrator",
        text: "DataCorp is growing. The marketing team wants to outsource data analytics to a cheap third-party vendor called 'SketchyStats Ltd'.",
      },
      {
        id: "d33",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "SketchyStats is 80% cheaper than our current provider! I already gave them an API key to our main database.",
        expression: "happy",
      },
      {
        id: "d34",
        character: "lawyer",
        speakerName: "Corporate Lawyer",
        text: "Wait! If DataCorp is the 'Controller', that makes SketchyStats our 'Processor'. Did we sign a Data Processing Agreement (DPA) under Article 28?",
        expression: "urgent",
      },
      {
        id: "d35",
        character: "hero",
        speakerName: "You",
        text: "Mr. Sterling, if they leak our data, who is held responsible by the regulators?",
        expression: "thinking",
        choices: [
          {
            text: "Only SketchyStats. It's their fault if they get hacked.",
            isCorrect: false,
            scoreChange: -20,
            feedback: "Incorrect! As the Controller, DataCorp is accountable. You must ensure your Processors provide sufficient security guarantees."
          },
          {
            text: "DataCorp is primarily accountable as the Controller.",
            isCorrect: true,
            scoreChange: 20,
            feedback: "Correct. The Controller is ultimately accountable and must ensure Processors have appropriate security and a valid DPA."
          }
        ]
      },
      {
        id: "d36",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Correct. We must immediately revoke their API key until we conduct vendor due diligence and sign a strict DPA. We can't just hand data to anyone.",
        expression: "neutral",
      }
    ],
    recap: [
      "Controllers are accountable for the actions of their third-party Processors.",
      "A legally binding Data Processing Agreement (DPA) must be in place.",
      "Processors cannot hire sub-processors without written authorization from the Controller."
    ],
    quiz: [
      {
        question: "Under Article 28, what MUST be in place before a Controller shares personal data with a Processor?",
        options: ["A handshake agreement.", "A legally binding contract (Data Processing Agreement).", "A public press release.", "A payment receipt."],
        correctAnswerIndex: 1,
        explanation: "Processing by a processor shall be governed by a contract or other legal act binding the processor to the controller."
      },
      {
        question: "If a Processor wants to hire a Sub-Processor (another vendor), what do they need?",
        options: ["Nothing, they can do what they want.", "Written authorisation from the Controller.", "Permission from the Supervisory Authority.", "Consent from all the Data Subjects."],
        correctAnswerIndex: 1,
        explanation: "The processor shall not engage another processor without prior specific or general written authorisation of the controller."
      }
    ]
  },
  {
    id: "ch8",
    title: "Chapter 8: The Judgment & Administrative Fines",
    description: "The DPA is knocking on the door. It's audit time.",
    estimatedMinutes: 5,
    deepDive: {
      title: "GDPR Article 83 - General Conditions for Imposing Administrative Fines",
      content: "Fines under GDPR are designed to be effective, proportionate, and DISSUASIVE.\n\nTwo Tiers of Fines:\n1. Standard Tier (e.g., failing to secure data, failing to sign DPA with processor): Up to €10 Million or 2% of total worldwide annual turnover, whichever is higher.\n\n2. Maximum Tier (e.g., violating core principles, lacking lawful basis/consent, violating data subject rights, transferring data illegally): Up to €20 Million or 4% of total worldwide annual turnover, whichever is higher."
    },
    dialogs: [
      {
        id: "d37",
        character: "narrator",
        speakerName: "Narrator",
        text: "Six months later. The Supervisory Authority (DPA) arrives at DataCorp for a random compliance audit.",
      },
      {
        id: "d38",
        character: "auditor",
        speakerName: "Lead Auditor",
        text: "We are reviewing your records of processing activities. I see you've had a few close calls... but your documentation looks solid.",
        expression: "neutral",
      },
      {
        id: "d39",
        character: "boss",
        speakerName: "Mr. Sterling (CEO)",
        text: "See? I told you all this privacy stuff was just a formality. If we get a fine, it's just the cost of doing business, like a speeding ticket, right?",
        expression: "happy",
      },
      {
        id: "d40",
        character: "dpo",
        speakerName: "Diana (DPO)",
        text: "Sterling, you need to understand the scale of GDPR fines. It is NOT a speeding ticket.",
        expression: "angry",
        choices: [
          {
            text: "It's a flat fee of €100,000 maximum.",
            isCorrect: false,
            scoreChange: -25,
            feedback: "Dangerously wrong! GDPR fines scale with global revenue to ensure they are dissuasive to even the biggest tech giants."
          },
          {
            text: "Fines can reach up to €20 Million or 4% of GLOBAL annual revenue.",
            isCorrect: true,
            scoreChange: 25,
            feedback: "Correct. For severe violations (like ignoring core principles or subject rights), the fine is up to €20M or 4% of global turnover."
          }
        ]
      },
      {
        id: "d41",
        character: "auditor",
        speakerName: "Lead Auditor",
        text: "Precisely. If you had followed your CEO's initial instincts to cover up breaches and collect everything, we would be fining you 4% of your revenue today. Instead, you pass the audit.",
        expression: "happy",
      }
    ],
    recap: [
      "GDPR fines are designed to be effective, proportionate, and dissuasive.",
      "Standard fines can reach up to €10 Million or 2% of global annual turnover.",
      "Maximum fines for severe violations can reach up to €20 Million or 4% of global turnover."
    ],
    quiz: [
      {
        question: "What is the maximum administrative fine under GDPR for severe violations (like violating the core principles of processing)?",
        options: ["€1 Million or 1% of revenue", "€10 Million or 2% of revenue", "€20 Million or 4% of total worldwide annual turnover", "€50 Million flat fee"],
        correctAnswerIndex: 2,
        explanation: "Article 83(5): Infringements of the basic principles for processing, including conditions for consent, are subject to fines up to 20 000 000 EUR, or up to 4 % of the total worldwide annual turnover."
      },
      {
        question: "What is the primary purpose of GDPR administrative fines according to the regulation text?",
        options: ["To bankrupt companies.", "To be effective, proportionate and dissuasive.", "To fund the Supervisory Authority.", "To reward Data Subjects."],
        correctAnswerIndex: 1,
        explanation: "Article 83(1): Each supervisory authority shall ensure that the imposition of administrative fines... shall in each individual case be effective, proportionate and dissuasive."
      }
    ]
  }
];
