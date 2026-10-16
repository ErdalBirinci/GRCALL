import { ModuleData } from '../types';

export const MODULES_DATA: ModuleData[] = [
  {
    id: 1,
    title: 'Module 1: The AI Risk Tiering Trap',
    subtitle: 'EU AI Act Classification & Tiers',
    description: 'You join OmnisCorp AI as Chief Compliance Officer. The engineering team is rushing to launch four new AI systems. You must classify them under EU AI Act risk tiers before Brussels fines the company into oblivion.',
    badgeName: 'Classification Strategist',
    iconName: 'ShieldAlert',
    steps: [
      {
        id: 'm1_intro',
        title: 'Welcome to OmnisCorp AI HQ',
        speaker: 'Sarah (CEO)',
        speakerAvatar: '👩‍💼',
        dialogue: 'Welcome aboard! We are launching our flagship products next Monday. The board expects zero regulatory friction and maximum market velocity. Don’t let boring bureaucratic rules stall our IPO!',
        comicVisualPrompt: 'CEO Sarah standing in a sleek glass boardroom pointing at futuristic holographic dashboards displaying AI metrics.',
        nextActionLabel: 'Review Pipeline Systems'
      },
      {
        id: 'm1_system1',
        title: 'System #1: "VeriHire CV Screener"',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'System 1 is VeriHire: an automated recruitment tool that scans CVs, analyzes facial micro-expressions in video interviews, and ranks job candidates automatically for HR.',
        comicVisualPrompt: 'CTO Marcus showing a resume parsing interface with candidate scorecards and video emotion graphs.',
        question: 'Under the EU AI Act (Article 6 & Annex III), how must VeriHire be classified?',
        options: [
          {
            id: 'opt_m1_1_a',
            text: 'Minimal Risk: Standard software, no special requirements needed.',
            comicReaction: 'Auditor Elena bursts in: "Disaster! AI in employment and recruitment is explicitly High-Risk under Annex III! You face immediate shutdown."',
            complianceImpact: -30,
            speedImpact: +15,
            budgetImpact: -8.0,
            isCorrect: false,
            explanation: 'Incorrect! AI systems used in recruitment, worker management, and access to self-employment are classified as High-Risk due to their profound impact on livelihoods.',
            articleRef: 'Annex III, Point 4 (Employment & Worker Management)'
          },
          {
            id: 'opt_m1_1_b',
            text: 'High-Risk AI System: Requires strict conformity assessments, data governance, and human oversight.',
            comicReaction: 'Auditor Elena nods approvingly: "Spot on! Annex III classifies employment screening as High-Risk. Prepare for rigorous technical audits."',
            complianceImpact: +25,
            speedImpact: -10,
            budgetImpact: -1.5,
            isCorrect: true,
            explanation: 'Correct! Employment and recruitment AI falls squarely under Annex III High-Risk rules, requiring full compliance prior to EU market placement.',
            articleRef: 'Article 6 & Annex III'
          },
          {
            id: 'opt_m1_1_c',
            text: 'Prohibited Unacceptable Risk: Must be completely destroyed and banned.',
            comicReaction: 'CTO Marcus looks relieved: "Wait, it is not biometric categorization or social scoring; emotion recognition in workplace is restricted, but recruitment itself is High-Risk, not outright banned unless biometric profiling violates Article 5."',
            complianceImpact: -10,
            speedImpact: -5,
            budgetImpact: -3.0,
            isCorrect: false,
            explanation: 'Not quite. While emotion recognition in workplaces has severe restrictions under Article 5 / 52, recruitment AI itself is High-Risk (Annex III), not outright prohibited.',
            articleRef: 'Article 5 & Annex III'
          }
        ]
      },
      {
        id: 'm1_system2',
        title: 'System #2: "Subliminal Subversive App"',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'System 2 is an experimental advertising module that uses subliminal audio frequencies to bypass conscious awareness and manipulate consumer spending habits.',
        comicVisualPrompt: 'Dark glowing terminal screen flashing rapid subliminal audio waves and neural stimulation charts.',
        question: 'How does the EU AI Act treat subliminal manipulation techniques?',
        options: [
          {
            id: 'opt_m1_2_a',
            text: 'Permitted with a standard user warning banner.',
            comicReaction: 'Auditor Elena slams her clipboard down: "Unacceptable! Article 5 explicitly bans AI deploying subliminal techniques beyond a person’s consciousness to materially distort behavior!"',
            complianceImpact: -35,
            speedImpact: +20,
            budgetImpact: -15.0,
            isCorrect: false,
            explanation: 'Catastrophic error! Article 5 classifies subliminal manipulation as an Unacceptable Risk, carrying fines up to €35 million or 7% of global turnover.',
            articleRef: 'Article 5(1)(a) - Prohibited AI Practices'
          },
          {
            id: 'opt_m1_2_b',
            text: 'Prohibited (Unacceptable Risk): Shut it down immediately before regulators inspect us.',
            comicReaction: 'Auditor Elena smiles: "Wise decision! Article 5 bans this outright. Killing this project saved OmnisCorp from existential bankruptcy."',
            complianceImpact: +30,
            speedImpact: -15,
            budgetImpact: +2.0,
            isCorrect: true,
            explanation: 'Correct! AI practices that deploy subliminal techniques causing significant harm are strictly prohibited under Article 5.',
            articleRef: 'Article 5(1)(a)'
          },
          {
            id: 'opt_m1_2_c',
            text: 'Transparency Risk: Allowed if we include a small footer disclaimer.',
            comicReaction: 'Auditor Elena shakes her head: "A footer disclaimer does not cure a prohibited weapon of psychological manipulation."',
            complianceImpact: -20,
            speedImpact: 0,
            budgetImpact: -5.0,
            isCorrect: false,
            explanation: 'Incorrect. Subliminal manipulation is not merely a transparency obligation; it is a prohibited practice under Article 5.',
            articleRef: 'Article 5'
          }
        ]
      },
      {
        id: 'm1_system3',
        title: 'System #3: "ChatBot Buddy"',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'System 3 is ChatBot Buddy, a friendly customer support chatbot answering FAQs on our e-commerce store.',
        comicVisualPrompt: 'Friendly robot mascot speech bubble saying "Hello! How can I help you buy shoes today?"',
        question: 'What are the EU AI Act compliance obligations for ChatBot Buddy?',
        options: [
          {
            id: 'opt_m1_3_a',
            text: 'Specific Transparency Risk (Article 52/50): Users must be explicitly informed they are interacting with an AI.',
            comicReaction: 'Auditor Elena: "Spot on! Transparency obligations ensure users never mistake a bot for a human agent."',
            complianceImpact: +20,
            speedImpact: +5,
            budgetImpact: -0.5,
            isCorrect: true,
            explanation: 'Correct! General-purpose and interactive chatbots require clear disclosure that the user is talking to an AI, unless obvious from context.',
            articleRef: 'Article 52 (Transparency obligations)'
          },
          {
            id: 'opt_m1_3_b',
            text: 'Full Annex IV High-Risk audit with independent notified body certification.',
            comicReaction: 'Marcus sighs: "That would cost a fortune and take 9 months for a simple customer FAQ bot!"',
            complianceImpact: -10,
            speedImpact: -20,
            budgetImpact: -4.0,
            isCorrect: false,
            explanation: 'Overkill. Standard chatbots are not High-Risk; they fall under transparency rules rather than heavy Annex III conformity assessments.',
            articleRef: 'Article 52'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Module 2: The High-Risk CV Screening Audit',
    subtitle: 'Data Bias & Proxy Discovery (Article 10)',
    description: 'VeriHire is flagged for a pre-market audit. Auditor Elena discovers that the model systematically downgrades female applicants and candidates from certain postal codes.',
    badgeName: 'Bias Detective',
    iconName: 'Search',
    steps: [
      {
        id: 'm2_intro',
        title: 'The Audit Begins',
        speaker: 'Elena (EU Auditor)',
        speakerAvatar: '🔍',
        dialogue: 'Let’s look under the hood of VeriHire. Your training dataset consists of 10 years of past hiring data. Guess what? For 8 of those years, your hiring managers mostly hired alumni from a single local fraternity and predominantly male candidates. Your AI has learned institutional sexism!',
        comicVisualPrompt: 'Auditor Elena pointing a red laser pointer at scatter plots showing biased clustering in applicant evaluation.',
        nextActionLabel: 'Inspect Dataset Features'
      },
      {
        id: 'm2_step1',
        title: 'Identifying Proxy Variables',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'We removed explicit gender ("Male"/"Female") from the training table. Surely that guarantees fairness, right?',
        comicVisualPrompt: 'CTO Marcus pointing at a database schema table with the gender column greyed out.',
        question: 'How do hidden proxy variables undermine bias removal in high-risk AI?',
        options: [
          {
            id: 'opt_m2_1_a',
            text: 'Proxy variables like residential postal codes, alumni club affiliations, and hobby terms correlate heavily with protected demographics, reintroducing bias.',
            comicReaction: 'Auditor Elena smiles: "Precisely! Removing the gender column while keeping zip codes and private club memberships still lets the AI reconstruct protected traits with 91% accuracy."',
            complianceImpact: +25,
            speedImpact: -5,
            budgetImpact: -1.0,
            isCorrect: true,
            explanation: 'Correct! Machine learning models easily infer protected characteristics through proxy correlations in unstructured text and metadata.',
            articleRef: 'Article 10(2)(f) - Examination of possible biases'
          },
          {
            id: 'opt_m2_1_b',
            text: 'Once the explicit gender column is deleted, the algorithm is mathematically 100% unbiased by definition.',
            comicReaction: 'Auditor Elena facepalms: "That is a rookie mistake that guarantees an immediate Article 10 regulatory fine."',
            complianceImpact: -30,
            speedImpact: +10,
            budgetImpact: -5.0,
            isCorrect: false,
            explanation: 'Dangerous misconception! Proxy variables act as silent vectors for historical discrimination.',
            articleRef: 'Article 10'
          }
        ]
      },
      {
        id: 'm2_step2',
        title: 'Bias Mitigation Strategy',
        speaker: 'Elena (EU Auditor)',
        speakerAvatar: '🔍',
        dialogue: 'Article 10 mandates that training, validation, and testing datasets must undergo rigorous bias examination and mitigation before deployment.',
        comicVisualPrompt: 'A glowing flowchart showing data curation: Raw Data -> Bias Audit -> Synthetic Augmentation -> Fairness Validation.',
        question: 'Which mitigation protocol should you enforce?',
        options: [
          {
            id: 'opt_m2_2_a',
            text: 'Scrape 50% more unfiltered data from the internet to drown out the historical bias with volume.',
            comicReaction: 'Elena groans: "Unfiltered internet scrape will just ingest more toxic bias from unverified forums!"',
            complianceImpact: -20,
            speedImpact: +5,
            budgetImpact: -2.5,
            isCorrect: false,
            explanation: 'More bad data compounds bias rather than curing it.',
            articleRef: 'Article 10(3)'
          },
          {
            id: 'opt_m2_2_b',
            text: 'Implement balanced dataset reweighting, remove discriminatory proxy features, and curate synthetic demographic parity validation sets.',
            comicReaction: 'Elena nods: "Exemplary! This fulfills Article 10 data governance mandates and ensures statistical fairness across demographic groups."',
            complianceImpact: +30,
            speedImpact: -15,
            budgetImpact: -3.0,
            isCorrect: true,
            explanation: 'Correct! Active data curation, bias mitigation algorithms, and demographic parity checks are required for high-risk compliance.',
            articleRef: 'Article 10(2) & (3)'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Module 3: Data Quality & Governance Management',
    subtitle: 'Pipeline Integrity & Provenance (Article 10)',
    description: 'Your team is building the CrediScore AI model for loan approvals. You need to establish an end-to-end data provenance and quality management pipeline to comply with strict EU standards.',
    badgeName: 'Data Governance Guru',
    iconName: 'Database',
    steps: [
      {
        id: 'm3_intro',
        title: 'The Credit Scoring Dilemma',
        speaker: 'Sarah (CEO)',
        speakerAvatar: '👩‍💼',
        dialogue: 'CrediScore AI evaluates consumer loan applications instantly. Banks are lining up to buy it. But our lead data scientist just admitted we bought credit bureau feeds from an unregulated broker with zero data provenance records!',
        comicVisualPrompt: 'CEO Sarah holding financial ledger sheets looking worried while stock tickers flash red.',
        nextActionLabel: 'Assess Data Provenance'
      },
      {
        id: 'm3_step1',
        title: 'Traceability and Provenance',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'The broker claims the data is proprietary and cannot disclose how individual credit scores were collected or consented to under GDPR and the AI Act.',
        comicVisualPrompt: 'CTO Marcus shrugging in front of encrypted database servers with mysterious black-box tags.',
        question: 'Under EU AI Act Article 10, what is your compliance requirement for training data provenance?',
        options: [
          {
            id: 'opt_m3_1_a',
            text: 'Accept the broker data as-is since commercial confidentiality overrides AI transparency rules.',
            comicReaction: 'Auditor Elena steps in: "Wrong! Commercial secrecy does not exempt high-risk AI developers from proving data quality and lawfulness under Article 10."',
            complianceImpact: -25,
            speedImpact: +15,
            budgetImpact: -6.0,
            isCorrect: false,
            explanation: 'Incorrect. Article 10 requires full transparency regarding data collection, provenance, and legal compliance.',
            articleRef: 'Article 10(5)'
          },
          {
            id: 'opt_m3_1_b',
            text: 'Reject the unregulated broker feed and require certified, auditable data provenance with documented collection methodologies and GDPR compliance.',
            comicReaction: 'Auditor Elena beams: "Brilliant! Clean data provenance is the bedrock of EU AI Act compliance."',
            complianceImpact: +30,
            speedImpact: -10,
            budgetImpact: -2.0,
            isCorrect: true,
            explanation: 'Correct! Developers of high-risk AI systems must maintain comprehensive documentation on data provenance, collection methods, and error detection.',
            articleRef: 'Article 10(2) & (5)'
          }
        ]
      },
      {
        id: 'm3_step2',
        title: 'Data Quality & Completeness',
        speaker: 'Elena (EU Auditor)',
        speakerAvatar: '🔍',
        dialogue: 'Now, how will you handle missing financial records and statistical outliers in the credit scoring dataset?',
        comicVisualPrompt: 'A data grid highlighting missing values in red cells alongside statistical distribution curves.',
        question: 'What is the correct approach to data quality management?',
        options: [
          {
            id: 'opt_m3_2_a',
            text: 'Silently impute missing values with random median numbers to keep training pipeline speeds fast.',
            comicReaction: 'Elena shakes her head: "Arbitrary imputation introduces statistical distortion and discriminatory errors against low-income applicants."',
            complianceImpact: -15,
            speedImpact: +10,
            budgetImpact: -1.0,
            isCorrect: false,
            explanation: 'Substandard data quality management violates accuracy and robustness obligations.',
            articleRef: 'Article 10(4) & Article 15'
          },
          {
            id: 'opt_m3_2_b',
            text: 'Implement rigorous data quality protocols, assess data gaps, document statistical properties, and apply validated imputation techniques with audit trails.',
            comicReaction: 'Elena: "Spot on! High standards of data quality ensure robust, fair, and reliable AI outputs."',
            complianceImpact: +25,
            speedImpact: -5,
            budgetImpact: -1.5,
            isCorrect: true,
            explanation: 'Correct! Article 10 mandates that training, validation, and testing datasets must be relevant, representative, and free of errors to the best extent possible.',
            articleRef: 'Article 10(4)'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Module 4: Conformity Assessment & Tech Docs',
    subtitle: 'CE Marking & Annex IV Technical File (Article 43 & 11)',
    description: 'You are preparing OmnisCorp for the mandatory CE marking audit. You must assemble the Annex IV Technical Documentation dossier covering risk management, logging, cybersecurity, and architecture.',
    badgeName: 'CE Conformity Master',
    iconName: 'FileText',
    steps: [
      {
        id: 'm4_intro',
        title: 'The CE Marking Dossier',
        speaker: 'Sarah (CEO)',
        speakerAvatar: '👩‍💼',
        dialogue: 'The external notified body arrives in 48 hours to inspect our technical documentation for VeriHire and CrediScore. If we fail, we cannot place the CE mark on our AI systems, barring us from the European Single Market!',
        comicVisualPrompt: 'CEO Sarah pointing at a massive stack of 500-page ringbinder technical files stamped "CONFIDENTIAL - EU AI ACT".',
        nextActionLabel: 'Compile Dossier Sections'
      },
      {
        id: 'm4_step1',
        title: 'Risk Management System (Article 9)',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'We need to document the risk management system. Should we write a generic one-page disclaimer stating "AI can sometimes make mistakes", or build a comprehensive lifecycle risk register?',
        comicVisualPrompt: 'CTO Marcus comparing a sticky note with a multi-layered risk matrix dashboard.',
        question: 'What does Article 9 require for High-Risk AI risk management?',
        options: [
          {
            id: 'opt_m4_1_a',
            text: 'A generic liability waiver absolving the company of all foreseeable damages.',
            comicReaction: 'Elena laughs: "Regulators will tear that disclaimer to shreds in 2 seconds. Article 9 demands a continuous, iterative risk management process throughout the entire lifecycle."',
            complianceImpact: -30,
            speedImpact: +10,
            budgetImpact: -4.0,
            isCorrect: false,
            explanation: 'Disclaimers do not satisfy statutory risk management duties under Article 9.',
            articleRef: 'Article 9 - Risk Management System'
          },
          {
            id: 'opt_m4_1_b',
            text: 'An iterative, lifecycle risk register identifying known and foreseeable risks, risk elimination measures, and residual risk evaluations.',
            comicReaction: 'Elena: "Exemplary! This satisfies Article 9 to the letter."',
            complianceImpact: +30,
            speedImpact: -10,
            budgetImpact: -2.0,
            isCorrect: true,
            explanation: 'Correct! Article 9 requires a systematic risk management process covering identification, estimation, evaluation, and mitigation of risks.',
            articleRef: 'Article 9'
          }
        ]
      },
      {
        id: 'm4_step2',
        title: 'Automatic Logging & Traceability (Article 12)',
        speaker: 'Elena (EU Auditor)',
        speakerAvatar: '🔍',
        dialogue: 'How does your system ensure traceability when a high-risk decision is rendered?',
        comicVisualPrompt: 'A secure server log stream displaying cryptographic hash timestamps and decision event traces.',
        question: 'What logging capabilities are mandatory under Article 12?',
        options: [
          {
            id: 'opt_m4_2_a',
            text: 'Automatic recording of events (logs) over the system’s lifetime to ensure traceability of functioning, inputs, outputs, and operator actions.',
            comicReaction: 'Elena: "Flawless! Immutable audit logs are essential for post-market monitoring and regulatory inspection."',
            complianceImpact: +25,
            speedImpact: -5,
            budgetImpact: -1.0,
            isCorrect: true,
            explanation: 'Correct! Article 12 requires high-risk AI systems to possess technical capabilities for automatic event logging.',
            articleRef: 'Article 12 - Record-keeping'
          },
          {
            id: 'opt_m4_2_b',
            text: 'Delete application logs every 24 hours to save cloud storage costs and maintain user data privacy.',
            comicReaction: 'Elena gasps: "Deleting audit logs is a direct violation of Article 12 and triggers severe obstruction fines!"',
            complianceImpact: -35,
            speedImpact: +10,
            budgetImpact: -5.0,
            isCorrect: false,
            explanation: 'Deleting logs destroys accountability and violates traceability mandates.',
            articleRef: 'Article 12'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'Module 5: Human Oversight & Explainability Crisis',
    subtitle: 'Post-Deployment Incidents & Article 14 / 86',
    description: 'Three months after launching VeriHire across Europe, a brilliant neuroscientist, Dr. Aris Thorne, is rejected for a senior research role by the AI screener without human review. He files a formal complaint with the EU Commission.',
    badgeName: 'Crisis Commander',
    iconName: 'AlertTriangle',
    steps: [
      {
        id: 'm5_intro',
        title: 'The Headline Scandal',
        speaker: 'Sarah (CEO)',
        speakerAvatar: '👩‍💼',
        dialogue: 'Look at the front page of Le Monde and Financial Times! "AI Robot Rejects Top Scientist Based on Flawed Black-Box Score." EU regulators are demanding an emergency audit and threatening a sales suspension!',
        comicVisualPrompt: 'A dramatic newspaper front page flashing red headlines: "AI DISCRIMINATION CRISIS AT OMNISCORP!"',
        nextActionLabel: 'Deploy Crisis Response'
      },
      {
        id: 'm5_step1',
        title: 'Human-in-the-Loop Override (Article 14)',
        speaker: 'Marcus (CTO)',
        speakerAvatar: '👨‍💻',
        dialogue: 'Our engineering team set VeriHire to auto-reject applicants with a score below 80 without human intervention because HR was too busy.',
        comicVisualPrompt: 'CTO Marcus pointing at an automated conveyor belt of rejected job applications.',
        question: 'What does Article 14 require regarding Human Oversight for high-risk AI?',
        options: [
          {
            id: 'opt_m5_1_a',
            text: 'Fully automated end-to-end execution is fine as long as computers process faster than humans.',
            comicReaction: 'Elena shakes her head: "Fully automated high-risk rejections without mandatory human oversight violate Article 14 and Article 86!"',
            complianceImpact: -30,
            speedImpact: +15,
            budgetImpact: -10.0,
            isCorrect: false,
            explanation: 'Completely illegal! High-risk AI systems must enable human oversight to prevent rubber-stamping or unreviewed adverse outcomes.',
            articleRef: 'Article 14 - Human Oversight'
          },
          {
            id: 'opt_m5_1_b',
            text: 'Design systems so designated natural persons can oversee operation, interpret outputs, and intervene or override any automated decision before it takes legal effect.',
            comicReaction: 'Elena: "Spot on! Human-in-the-loop (HITL) override is non-negotiable for high-risk systems."',
            complianceImpact: +30,
            speedImpact: -15,
            budgetImpact: -3.0,
            isCorrect: true,
            explanation: 'Correct! Article 14 ensures that human overseers have the tools and authority to remain aware, override, or stop high-risk AI decisions.',
            articleRef: 'Article 14'
          }
        ]
      },
      {
        id: 'm5_step2',
        title: 'The Right to Explanation (Article 86)',
        speaker: 'Elena (EU Auditor)',
        speakerAvatar: '🔍',
        dialogue: 'Dr. Aris Thorne demands a clear, understandable explanation of why his CV was rejected and how the AI evaluated his neuroscientific credentials.',
        comicVisualPrompt: 'Auditor Elena reviewing a formal legal letter stamped "EU COMMISSION INQUIRY".',
        question: 'How should OmnisCorp respond to satisfy the Right to Explanation?',
        options: [
          {
            id: 'opt_m5_2_a',
            text: 'Send a generic automated email saying "Our proprietary neural network operates as a black box; decisions are final."',
            comicReaction: 'Elena slams her fist down: "That triggers an immediate Article 86 violation and maximum statutory penalties!"',
            complianceImpact: -35,
            speedImpact: +10,
            budgetImpact: -15.0,
            isCorrect: false,
            explanation: 'Black-box refusals violate transparency and the right to explanation under Article 86.',
            articleRef: 'Article 86 - Right to Explanation'
          },
          {
            id: 'opt_m5_2_b',
            text: 'Provide a transparent explanation report generated from feature attribution logs, reinstate Dr. Thorne for manual human review, and conduct a corrective bias audit.',
            comicReaction: 'Elena smiles: "A masterclass in compliance crisis management! You satisfied Article 86, rescued company reputation, and proved ethical AI leadership."',
            complianceImpact: +35,
            speedImpact: -10,
            budgetImpact: -2.0,
            isCorrect: true,
            explanation: 'Correct! Transparent explanations, human review channels, and corrective action turn a crisis into a showcase of robust AI governance.',
            articleRef: 'Article 86 & NIST MANAGE'
          }
        ]
      }
    ]
  }
];
