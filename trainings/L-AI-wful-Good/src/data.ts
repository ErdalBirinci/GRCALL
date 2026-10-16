import { Scenario } from './types';

export const initialMetrics = { compliance: 50, budget: 10000, reputation: 80, score: 0 };

export const scenarios: Scenario[] = [
  {
    id: 1,
    name: "Phase 1: Risk Classification",
    title: "Classifying the new HR AI Applicant Tracker",
    description: "The company wants to deploy a new AI system for screening resumes. You must classify its risk level according to the EU AI Act.",
    documentDraft: {
      title: "Draft Classification Memo",
      content: "SYSTEM PURPOSE: Resume screening and candidate scoring.\nRISK CLASSIFICATION: Limited Risk\nJUSTIFICATION: It only assists HR and does not make final hiring decisions.",
      flawHint: "Does the system fall under Annex III (High-Risk AI systems) relating to employment?",
      options: [
        { id: 'opt1', title: "Approve as Limited Risk", description: "Proceed with transparency obligations only.", impacts: { compliance: -30, budget: 0, reputation: -10 }, feedback: "Incorrect. Employment and worker management AI systems are explicitly classified as High-Risk." },
        { id: 'opt2', title: "Reclassify as High-Risk", description: "Subject the system to strict compliance requirements.", impacts: { compliance: +30, budget: -1000, reputation: +10 }, feedback: "Correct. You properly identified the system as High-Risk, ensuring the company avoids severe non-compliance penalties." }
      ]
    },
    committeeMeeting: {
      topic: "Budgeting for High-Risk Compliance",
      dialogues: [
        { id: 1, name: "David", role: "CFO", text: "We didn't budget for a conformity assessment. Can we self-assess?", avatarColor: "bg-blue-600" },
        { id: 2, name: "Maria", role: "Head of HR", text: "We need this tool live next month. What's the delay?", avatarColor: "bg-purple-600" }
      ],
      options: [
        { id: '1', title: "Agree to Self-Assess", description: "Use internal resources to save time and money.", impacts: { compliance: -20, budget: 500, reputation: -5 }, feedback: "Risky move. Some high-risk systems under Annex III might require a notified body depending on harmonized standards." },
        { id: '2', title: "Mandate Third-Party Assessment", description: "Hire external auditors to guarantee compliance.", impacts: { compliance: +20, budget: -2000, reputation: +10 }, feedback: "Safe approach. You secured compliance, though it cost the company more budget." }
      ]
    },
    evidenceCollection: {
      question: "The external auditor asks for proof of the system's accuracy and robustness. What do you provide?",
      options: [
        { id: '1', title: "Marketing Material", impacts: { compliance: -40, budget: 0 }, feedback: "Failed verification. Marketing materials are not sufficient technical evidence.", isCorrect: false },
        { id: '2', title: "Technical Documentation & Logs", impacts: { compliance: +20, budget: 0 }, feedback: "Successfully provided technical proof as required by Article 11.", isCorrect: true }
      ]
    }
  },
  {
    id: 2,
    name: "Phase 2: Transparency Obligations",
    title: "Deploying a Customer Service Chatbot",
    description: "The marketing team has launched an AI chatbot on the main website to handle customer queries.",
    documentDraft: {
      title: "Chatbot UI Design",
      content: "GREETING: 'Hello, how can I help you today?'\nAVATAR: Human-like female face.\nDISCLAIMER: None visible on home screen.",
      flawHint: "Article 52 requires users to be informed that they are interacting with an AI system.",
      options: [
        { id: 'opt1', title: "Launch as is", description: "Maintain the human-like illusion for better engagement.", impacts: { compliance: -25, budget: +500, reputation: -15 }, feedback: "Violation of Article 52. Users must be notified they are interacting with AI." },
        { id: 'opt2', title: "Add clear AI disclosure", description: "Update the UI to explicitly state it's an AI bot.", impacts: { compliance: +25, budget: -200, reputation: +15 }, feedback: "Good catch. Transparent disclosure complies with the Act and builds trust." }
      ]
    },
    committeeMeeting: {
      topic: "Handling Deepfake Marketing Content",
      dialogues: [
        { id: 1, name: "Sarah", role: "CMO", text: "We used generated video of a celebrity endorsing our product. It's obviously fake though.", avatarColor: "bg-pink-600" }
      ],
      options: [
        { id: '1', title: "Require visible watermarks", description: "Label the content as artificially generated.", impacts: { compliance: +20, budget: -500, reputation: +5 }, feedback: "Correct. Deepfakes must be disclosed under transparency requirements." },
        { id: '2', title: "Publish without labels", description: "Keep the viral effect strong.", impacts: { compliance: -35, budget: +1000, reputation: -20 }, feedback: "Dangerous! This violates disclosure rules for artificially generated content." }
      ]
    },
    evidenceCollection: {
      question: "Regulators request proof that users are informed about the AI chatbot. What is the best evidence?",
      options: [
        { id: '1', title: "Training Manuals", impacts: { compliance: -20, budget: 0 }, feedback: "Invalid evidence. This doesn't prove user-facing transparency.", isCorrect: false },
        { id: '2', title: "UI Screenshots & Code Commits", impacts: { compliance: +20, budget: 0 }, feedback: "Excellent. UI evidence directly proves compliance with transparency obligations.", isCorrect: true }
      ]
    }
  },
  {
    id: 3,
    name: "Phase 3: Human Oversight",
    title: "AI in Credit Scoring",
    description: "The finance department is testing an AI system that automatically approves or rejects small business loans.",
    documentDraft: {
      title: "Loan Approval Process Flow",
      content: "STEP 1: AI scans application.\nSTEP 2: AI calculates risk score.\nSTEP 3: If score > 70, auto-approve. If < 70, auto-reject without human review.",
      flawHint: "Does a high-risk system making crucial decisions require human oversight?",
      options: [
        { id: 'opt1', title: "Approve automated flow", description: "Maximize efficiency and reduce headcount.", impacts: { compliance: -40, budget: +2000, reputation: -20 }, feedback: "Major violation. High-risk systems require appropriate human oversight (Article 14)." },
        { id: 'opt2', title: "Implement 'Human-in-the-loop'", description: "Require human review for all rejections.", impacts: { compliance: +30, budget: -1500, reputation: +10 }, feedback: "Correct. You've ensured human oversight capabilities are integrated into the system." }
      ]
    },
    committeeMeeting: {
      topic: "Defining Human Reviewers",
      dialogues: [
        { id: 1, name: "David", role: "CFO", text: "Can we just have junior interns rubber-stamp the AI decisions? It saves money.", avatarColor: "bg-blue-600" }
      ],
      options: [
        { id: '1', title: "Agree to use interns", description: "Assign untrained staff to review.", impacts: { compliance: -25, budget: +500, reputation: -10 }, feedback: "Non-compliant. Reviewers must have necessary competence, training, and authority." },
        { id: '2', title: "Mandate trained specialists", description: "Require certified loan officers.", impacts: { compliance: +20, budget: -1000, reputation: +5 }, feedback: "Proper oversight established. Reviewers must understand the system's limitations." }
      ]
    },
    evidenceCollection: {
      question: "How can you prove human oversight is actually happening, and not just rubber-stamping?",
      options: [
        { id: '1', title: "A policy document stating 'humans will review'", impacts: { compliance: -15, budget: 0 }, feedback: "Weak evidence. Policies do not prove actual implementation.", isCorrect: false },
        { id: '2', title: "Audit logs showing reviewer time-in-file and overturn rates", impacts: { compliance: +25, budget: 0 }, feedback: "Strong evidence. Shows active, engaged human oversight.", isCorrect: true }
      ]
    }
  },
  {
    id: 4,
    name: "Phase 4: Data Governance & Quality",
    title: "Training Data for Predictive Maintenance",
    description: "The engineering team is training a high-risk model to predict machinery failure using historical sensor data.",
    documentDraft: {
      title: "Data Acquisition Strategy",
      content: "DATA SOURCE: Raw logs from 2015-2018 machinery.\nPRE-PROCESSING: None. Feeding raw data directly into the model to save time.\nBIAS CHECK: Skipped.",
      flawHint: "Article 10 requires high-risk systems to use training data subject to appropriate data governance and management practices.",
      options: [
        { id: 'opt1', title: "Approve strategy", description: "Accelerate time to market.", impacts: { compliance: -30, budget: +1000, reputation: -15 }, feedback: "Violation of Article 10. High-risk systems must meet strict data quality and bias mitigation standards." },
        { id: 'opt2', title: "Reject and demand data cleaning", description: "Require proper pre-processing and bias checks.", impacts: { compliance: +25, budget: -1500, reputation: +10 }, feedback: "Correct. Ensuring data quality prevents downstream failures and compliance breaches." }
      ]
    },
    committeeMeeting: {
      topic: "Handling Missing Variables",
      dialogues: [
        { id: 1, name: "Alex", role: "Lead Data Scientist", text: "Some historical logs are missing temperature readings. Can we just pad them with synthetic averages?", avatarColor: "bg-indigo-600" }
      ],
      options: [
        { id: '1', title: "Approve synthetic padding", description: "It's a common statistical method.", impacts: { compliance: -15, budget: 0, reputation: -5 }, feedback: "Risky. For high-risk systems, synthetic data must be strictly validated." },
        { id: '2', title: "Mandate documented imputation strategy", description: "Require formal validation of the synthetic data.", impacts: { compliance: +20, budget: -500, reputation: +5 }, feedback: "Prudent. Data gaps must be handled with documented, scientifically valid methods." }
      ]
    },
    evidenceCollection: {
      question: "Which document best proves compliance with Article 10 (Data Governance)?",
      options: [
        { id: '1', title: "Data Profiling and Bias Mitigation Report", impacts: { compliance: +20, budget: 0 }, feedback: "Excellent. This explicitly covers the requirements of Article 10.", isCorrect: true },
        { id: '2', title: "A list of database table names", impacts: { compliance: -20, budget: 0 }, feedback: "Insufficient. Does not prove the quality or governance processes.", isCorrect: false }
      ]
    }
  },
  {
    id: 5,
    name: "Phase 5: Technical Documentation",
    title: "Drafting Specs for Biometric Auth",
    description: "The security team is rolling out an internal biometric authentication system.",
    documentDraft: {
      title: "System Architecture Document",
      content: "OVERVIEW: Facial recognition for building access.\nALGORITHM: Proprietary deep learning, black box.\nPERFORMANCE LIMITS: Not documented, assumed 99% accuracy.",
      flawHint: "Article 11 dictates that documentation must clearly detail system characteristics, capabilities, and limitations.",
      options: [
        { id: 'opt1', title: "Approve as is", description: "Trust the vendor's assumed accuracy.", impacts: { compliance: -35, budget: +500, reputation: -10 }, feedback: "Violation. Technical documentation for high-risk AI must be exhaustive and up-to-date." },
        { id: 'opt2', title: "Demand comprehensive limits testing", description: "Require exact accuracy metrics and edge-case documentation.", impacts: { compliance: +30, budget: -1200, reputation: +10 }, feedback: "Correct. You've ensured the technical documentation meets the rigorous standards of Annex IV." }
      ]
    },
    committeeMeeting: {
      topic: "Updating Documentation After Patches",
      dialogues: [
        { id: 1, name: "Sam", role: "DevOps", text: "We push weekly updates to the model weights. Do we really need to update the docs every time?", avatarColor: "bg-green-600" }
      ],
      options: [
        { id: '1', title: "No, only on major version changes", description: "Save administrative overhead.", impacts: { compliance: -20, budget: +400, reputation: -5 }, feedback: "Incorrect. Substantial modifications to high-risk systems trigger a requirement to update documentation." },
        { id: '2', title: "Yes, automate a documentation pipeline", description: "Ensure docs are always in sync with production.", impacts: { compliance: +20, budget: -800, reputation: +5 }, feedback: "Smart solution. Continuous compliance is crucial for actively trained models." }
      ]
    },
    evidenceCollection: {
      question: "How do you prove your documentation reflects the currently deployed model?",
      options: [
        { id: '1', title: "Version Control Hashes matching deployment manifests", impacts: { compliance: +25, budget: 0 }, feedback: "Perfect technical evidence linking documentation to the exact deployed artifact.", isCorrect: true },
        { id: '2', title: "A signed PDF from last year", impacts: { compliance: -20, budget: 0 }, feedback: "Failed. Static, outdated documentation is a major compliance risk.", isCorrect: false }
      ]
    }
  },
  {
    id: 6,
    name: "Phase 6: Record Keeping (Logging)",
    title: "Logging Decisions in Medical AI",
    description: "A triage assistant AI is deployed in emergency rooms. You need to verify its logging capabilities.",
    documentDraft: {
      title: "System Logging Policy",
      content: "LOG RETENTION: 30 days.\nLOG CONTENT: Application crashes and error codes.\nAI DECISIONS LOGGED: No, to save storage space.",
      flawHint: "Article 12 requires automatic recording of events (logs) while the high-risk AI system is operating.",
      options: [
        { id: 'opt1', title: "Approve minimal logging", description: "Saves significant cloud storage costs.", impacts: { compliance: -40, budget: +1500, reputation: -20 }, feedback: "Severe Violation. High-risk systems must automatically log their execution to ensure traceability." },
        { id: 'opt2', title: "Require full AI decision logging", description: "Log inputs, outputs, and confidence intervals.", impacts: { compliance: +35, budget: -2000, reputation: +15 }, feedback: "Correct. Comprehensive logging is legally required for post-market monitoring and investigations." }
      ]
    },
    committeeMeeting: {
      topic: "Privacy vs Record Keeping",
      dialogues: [
        { id: 1, name: "Elena", role: "DPO", text: "If we log inputs for the medical AI, we are storing raw patient health data. This clashes with GDPR minimization.", avatarColor: "bg-red-600" }
      ],
      options: [
        { id: '1', title: "Stop all logging", description: "Prioritize GDPR over AI Act.", impacts: { compliance: -30, budget: 0, reputation: -10 }, feedback: "Incorrect. You must comply with both. Disabling logs violates Article 12." },
        { id: '2', title: "Implement pseudonymization & secure vaults", description: "Log securely to meet both regulations.", impacts: { compliance: +30, budget: -1500, reputation: +10 }, feedback: "Excellent. Technical controls like encryption/pseudonymization reconcile GDPR with AI Act logging rules." }
      ]
    },
    evidenceCollection: {
      question: "Which of the following serves as valid proof of Article 12 compliance?",
      options: [
        { id: '1', title: "A live demonstration of the logging dashboard with timestamped inputs/outputs", impacts: { compliance: +20, budget: 0 }, feedback: "Valid proof. Demonstrates active, automated record-keeping.", isCorrect: true },
        { id: '2', title: "An email thread discussing the need for logs", impacts: { compliance: -15, budget: 0 }, feedback: "Emails are not technical proof of implemented logging.", isCorrect: false }
      ]
    }
  },
  {
    id: 7,
    name: "Phase 7: Robustness & Cybersecurity",
    title: "Securing the Production Line",
    description: "An AI system controls robotic arms on the assembly line. It must be resilient against errors and attacks.",
    documentDraft: {
      title: "Cybersecurity Protocol 1.0",
      content: "THREAT MODELING: None performed. The factory network is 'air-gapped'.\nFAIL-SAFE: Manual emergency stop button.\nADVERSARIAL TESTING: Skipped.",
      flawHint: "Article 15 demands high levels of accuracy, robustness, and cybersecurity, explicitly addressing adversarial examples.",
      options: [
        { id: 'opt1', title: "Accept air-gapped defense", description: "Rely on physical network isolation.", impacts: { compliance: -35, budget: +500, reputation: -15 }, feedback: "Refused. Air-gaps do not protect against corrupted training data or internal adversarial manipulation." },
        { id: 'opt2', title: "Mandate adversarial robustness testing", description: "Test the AI against data poisoning and evasion attacks.", impacts: { compliance: +35, budget: -2500, reputation: +15 }, feedback: "Correct. High-risk systems must be robust against attempts to alter their use or performance." }
      ]
    },
    committeeMeeting: {
      topic: "Dealing with Concept Drift",
      dialogues: [
        { id: 1, name: "Marcus", role: "Factory Manager", text: "The raw materials changed slightly, and the AI's defect-detection accuracy dropped by 15%. Do we stop the line?", avatarColor: "bg-purple-600" }
      ],
      options: [
        { id: '1', title: "Keep running and retrain next month", description: "Avoid halting production.", impacts: { compliance: -30, budget: +2000, reputation: -25 }, feedback: "Dangerous. High-risk systems must maintain continuous accuracy." },
        { id: '2', title: "Halt line, trigger fail-safe, and retrain immediately", description: "Prioritize safety and precision.", impacts: { compliance: +30, budget: -3000, reputation: +10 }, feedback: "Painful for the budget, but necessary for compliance and safety. You acted correctly." }
      ]
    },
    evidenceCollection: {
      question: "How do you prove the system's robustness to authorities?",
      options: [
        { id: '1', title: "Results from red-teaming and adversarial simulation reports", impacts: { compliance: +25, budget: 0 }, feedback: "Strong evidence. Proves active testing against vulnerabilities.", isCorrect: true },
        { id: '2', title: "A certificate from a basic firewall installation", impacts: { compliance: -20, budget: 0 }, feedback: "Irrelevant. Network security does not equal AI model robustness.", isCorrect: false }
      ]
    }
  },
  {
    id: 8,
    name: "Phase 8: Conformity Assessment",
    title: "Preparing for the CE Mark",
    description: "Before placing the High-Risk AI on the market, it must undergo a conformity assessment.",
    documentDraft: {
      title: "Conformity Strategy",
      content: "PLAN: Internal Quality Control review by the development team.\nNOTIFIED BODY: Not engaged.\nTIMELINE: Launch tomorrow.",
      flawHint: "Does the specific High-Risk AI category require third-party assessment or is self-assessment allowed?",
      options: [
        { id: 'opt1', title: "Proceed with internal review only", description: "Assuming self-assessment is sufficient for all AI.", impacts: { compliance: -35, budget: +1000, reputation: -20 }, feedback: "Fatal error. Biometric systems and certain other Annex III systems strictly require a Notified Body." },
        { id: 'opt2', title: "Pause launch and consult a Notified Body", description: "Ensure the correct assessment procedure is followed.", impacts: { compliance: +35, budget: -2000, reputation: +10 }, feedback: "Correct. Identifying the correct conformity assessment procedure is a critical legal hurdle." }
      ]
    },
    committeeMeeting: {
      topic: "Delays in Assessment",
      dialogues: [
        { id: 1, name: "Maria", role: "Head of HR", text: "The Notified Body has a 6-month backlog. Can we just launch under a 'beta' label?", avatarColor: "bg-blue-600" }
      ],
      options: [
        { id: '1', title: "Launch as a public 'beta'", description: "Use a loophole.", impacts: { compliance: -40, budget: +1500, reputation: -30 }, feedback: "Violation! The AI Act does not have a 'beta' loophole for placing high-risk systems on the market." },
        { id: '2', title: "Wait for the official certificate", description: "Delay the launch until fully compliant.", impacts: { compliance: +25, budget: -3000, reputation: +5 }, feedback: "The only legal choice. You saved the company from potential market withdrawal orders." }
      ]
    },
    evidenceCollection: {
      question: "What is the ultimate proof of completing the Conformity Assessment?",
      options: [
        { id: '1', title: "An internal signed memo from the CEO", impacts: { compliance: -20, budget: 0 }, feedback: "Invalid. The CEO cannot certify high-risk systems requiring notified bodies.", isCorrect: false },
        { id: '2', title: "An EU Declaration of Conformity and CE marking affixation", impacts: { compliance: +30, budget: 0 }, feedback: "Exactly. The Declaration of Conformity is the legal culmination of the process.", isCorrect: true }
      ]
    }
  },
  {
    id: 9,
    name: "Phase 9: EU Database Registration",
    title: "Public Transparency of High-Risk Systems",
    description: "Your High-Risk AI has passed conformity. Now you must register it in the public EU database.",
    documentDraft: {
      title: "EU Database Submission Form",
      content: "STATUS: Draft.\nSYSTEM DESCRIPTION: 'A smart software tool.'\nTRAINING DATA DETAILS: 'Confidential commercial secret. Not provided.'",
      flawHint: "Registration requires specific, prescribed information ensuring public transparency.",
      options: [
        { id: 'opt1', title: "Submit with vague descriptions", description: "Protect intellectual property above all.", impacts: { compliance: -25, budget: 0, reputation: -10 }, feedback: "Rejected. The database requires meaningful descriptions as dictated by Annex VIII." },
        { id: 'opt2', title: "Provide complete, compliant details", description: "Balance transparency with legal IP protections.", impacts: { compliance: +25, budget: -500, reputation: +15 }, feedback: "Correct. Compliance requires accurate public registration parameters." }
      ]
    },
    committeeMeeting: {
      topic: "Who does the registration?",
      dialogues: [
        { id: 1, name: "David", role: "CFO", text: "We just bought this AI from a vendor. They should register it, not us, right?", avatarColor: "bg-indigo-600" }
      ],
      options: [
        { id: '1', title: "Assume the vendor registered it", description: "Take no action.", impacts: { compliance: -20, budget: 0, reputation: -5 }, feedback: "Risky. If you modified the system's purpose, YOU become the provider and must register." },
        { id: '2', title: "Verify roles: Provider vs Deployer", description: "Check contracts and Act definitions.", impacts: { compliance: +20, budget: -200, reputation: +5 }, feedback: "Smart. Clarifying legal roles is essential before interacting with EU databases." }
      ]
    },
    evidenceCollection: {
      question: "What proves you have successfully met the registration requirement?",
      options: [
        { id: '1', title: "Registration confirmation receipt from the EU Database", impacts: { compliance: +20, budget: 0 }, feedback: "Direct, indisputable proof.", isCorrect: true },
        { id: '2', title: "Our own website's 'About Us' page", impacts: { compliance: -15, budget: 0 }, feedback: "Public relations is not legal registration.", isCorrect: false }
      ]
    }
  },
  {
    id: 10,
    name: "Phase 10: Post-Market Monitoring",
    title: "Continuous Surveillance of Deployed AI",
    description: "The AI is live. The Act requires you to actively monitor its performance in the real world.",
    documentDraft: {
      title: "Post-Market Plan",
      content: "STRATEGY: Wait for customer complaints. If no complaints, assume 100% compliance.\nPROACTIVE MONITORING: None.",
      flawHint: "Article 61 requires providers to establish a proportionate post-market monitoring system to systematically collect performance data.",
      options: [
        { id: 'opt1', title: "Approve passive strategy", description: "Save costs on monitoring infrastructure.", impacts: { compliance: -35, budget: +1000, reputation: -10 }, feedback: "Violation. Reactive monitoring does not satisfy the active, systematic requirements of the Act." },
        { id: 'opt2', title: "Build an active telemetry dashboard", description: "Continuously analyze output fairness and accuracy.", impacts: { compliance: +30, budget: -2000, reputation: +10 }, feedback: "Correct. Active, systematic monitoring is legally required for high-risk systems." }
      ]
    },
    committeeMeeting: {
      topic: "Funding the Monitoring Team",
      dialogues: [
        { id: 1, name: "Sarah", role: "CMO", text: "We launched! Can we reassign the AI compliance engineers to a new project now?", avatarColor: "bg-pink-600" }
      ],
      options: [
        { id: '1', title: "Yes, reassign them", description: "Maximize engineering resources.", impacts: { compliance: -25, budget: +1500, reputation: -15 }, feedback: "Dangerous. Post-market monitoring requires dedicated, continuous resources." },
        { id: '2', title: "No, retain a dedicated monitoring squad", description: "Ensure the PMS (Post-Market System) is staffed.", impacts: { compliance: +20, budget: -1500, reputation: +5 }, feedback: "Prudent. AI compliance does not stop at launch." }
      ]
    },
    evidenceCollection: {
      question: "Regulators ask for your Post-Market Monitoring output. What do you hand over?",
      options: [
        { id: '1', title: "Quarterly Post-Market Monitoring Evaluation Reports", impacts: { compliance: +25, budget: 0 }, feedback: "Perfect. Systematically generated evaluation reports prove active monitoring.", isCorrect: true },
        { id: '2', title: "A spreadsheet of customer support tickets", impacts: { compliance: -20, budget: 0 }, feedback: "Insufficient. Helpdesk tickets are only a small part of a required PMS.", isCorrect: false }
      ]
    }
  },
  {
    id: 11,
    name: "Phase 11: Provider vs. Deployer",
    title: "Modifying a Third-Party Model",
    description: "Your team bought a general-use text classification AI and fine-tuned it to reject job applicants.",
    documentDraft: {
      title: "Legal Strategy Memo",
      content: "POSITION: We are just the 'deployers'. If the AI Discriminates, the original vendor is legally responsible.",
      flawHint: "Under Article 28, if a deployer makes a substantial modification to a high-risk system, they become the 'Provider'.",
      options: [
        { id: 'opt1', title: "Sign off on deployer status", description: "Attempt to shift blame to the vendor.", impacts: { compliance: -40, budget: 0, reputation: -20 }, feedback: "Critical Error. By fine-tuning for a high-risk use case, you assumed Provider obligations." },
        { id: 'opt2', title: "Acknowledge Provider status", description: "Assume full compliance responsibilities for the new use case.", impacts: { compliance: +35, budget: -2500, reputation: +10 }, feedback: "Correct legal interpretation. You must now run a conformity assessment on your modified system." }
      ]
    },
    committeeMeeting: {
      topic: "Negotiating with the Original Vendor",
      dialogues: [
        { id: 1, name: "David", role: "CFO", text: "We need their original training data to prove compliance. They refuse to share it.", avatarColor: "bg-blue-600" }
      ],
      options: [
        { id: '1', title: "Deploy anyway", description: "Hope regulators don't ask for the base data.", impacts: { compliance: -30, budget: +500, reputation: -15 }, feedback: "Violation. You cannot pass a conformity assessment without technical transparency." },
        { id: '2', title: "Force data sharing via contracts", description: "Do not deploy until provenance is secured.", impacts: { compliance: +25, budget: -1000, reputation: +5 }, feedback: "Excellent. Supply chain contracts must foresee AI Act compliance requirements." }
      ]
    },
    evidenceCollection: {
      question: "What proves you understand your legal role in the AI value chain?",
      options: [
        { id: '1', title: "A drafted Responsibility Matrix", impacts: { compliance: +20, budget: 0 }, feedback: "Valid proof mapping Provider/Deployer obligations.", isCorrect: true },
        { id: '2', title: "The vendor's brochure", impacts: { compliance: -15, budget: 0 }, feedback: "Irrelevant to your liability.", isCorrect: false }
      ]
    }
  },
  {
    id: 12,
    name: "Phase 12: Fundamental Rights Assessment",
    title: "Deploying AI in Public Services",
    description: "The company provides an AI that allocates welfare benefits for a municipality.",
    documentDraft: {
      title: "Impact Assessment Scope",
      content: "FOCUS: Server load and API latency.\nSOCIAL IMPACT: Assumed neutral. Not measured.",
      flawHint: "Article 27a mandates a Fundamental Rights Impact Assessment (FRIA) for bodies governed by public law.",
      options: [
        { id: 'opt1', title: "Approve limited scope", description: "Focus purely on technical metrics.", impacts: { compliance: -40, budget: +1000, reputation: -30 }, feedback: "Severe Violation. A FRIA must evaluate impacts on equality and human dignity." },
        { id: 'opt2', title: "Demand a full FRIA", description: "Engage ethicists to analyze social impact.", impacts: { compliance: +40, budget: -3000, reputation: +20 }, feedback: "Correct. Required for public service implementations." }
      ]
    },
    committeeMeeting: {
      topic: "Mitigating Discovered Bias",
      dialogues: [
        { id: 1, name: "Alex", role: "Data Scientist", text: "The FRIA shows higher rejection rate for single parents. Delay launch by 4 months to fix?", avatarColor: "bg-indigo-600" }
      ],
      options: [
        { id: '1', title: "Launch and patch later", description: "The municipality needs the software now.", impacts: { compliance: -45, budget: +2000, reputation: -50 }, feedback: "Catastrophic failure. Knowingly deploying discriminatory AI violates core EU fundamentals." },
        { id: '2', title: "Delay launch and retrain model", description: "Implement fairness constraints.", impacts: { compliance: +35, budget: -4000, reputation: +15 }, feedback: "The right choice. You prioritized fundamental rights over speed." }
      ]
    },
    evidenceCollection: {
      question: "Which document must be submitted to the national authority?",
      options: [
        { id: '1', title: "The completed FRIA document", impacts: { compliance: +30, budget: 0 }, feedback: "Correct. The FRIA results must be notified.", isCorrect: true },
        { id: '2', title: "A standard DPA", impacts: { compliance: -20, budget: 0 }, feedback: "Insufficient. A DPA does not replace the AI Act FRIA.", isCorrect: false }
      ]
    }
  },
  {
    id: 13,
    name: "Phase 13: Incident Reporting",
    title: "A Critical Failure",
    description: "The medical triage AI misclassified a stroke, leading to severe patient injury.",
    documentDraft: {
      title: "Incident Response Plan",
      content: "ACTION: Quietly patch the model weights.\nNOTIFY AUTHORITIES: No, it might cause a panic.",
      flawHint: "Article 62 requires providers to report serious incidents straight to the authorities.",
      options: [
        { id: 'opt1', title: "Execute the cover-up", description: "Protect the stock price.", impacts: { compliance: -50, budget: +5000, reputation: -80 }, feedback: "Illegal and unethical. Failure to report a serious incident can trigger maximum tier fines." },
        { id: 'opt2', title: "Report immediately", description: "Notify authorities under Article 62 within 15 days.", impacts: { compliance: +40, budget: -5000, reputation: +10 }, feedback: "Correct legal procedure. Transparency with authorities is mandatory." }
      ]
    },
    committeeMeeting: {
      topic: "Forensics and Privacy",
      dialogues: [
        { id: 1, name: "Sam", role: "DevOps", text: "To find why it failed, we need to decrypt the patient's logs. The DPO says we can't.", avatarColor: "bg-green-600" }
      ],
      options: [
        { id: '1', title: "Force decryption anyway", description: "Ignore the DPO.", impacts: { compliance: -20, budget: 0, reputation: -15 }, feedback: "Violation of GDPR. You must maintain data protection laws even during AI forensics." },
        { id: '2', title: "Use secure enclave environments", description: "Satisfy both investigation needs and GDPR.", impacts: { compliance: +25, budget: -1000, reputation: +5 }, feedback: "Best practice. Reconciling AI Act forensics with GDPR is challenging but necessary." }
      ]
    },
    evidenceCollection: {
      question: "What must you provide to the market surveillance authority?",
      options: [
        { id: '1', title: "Full access to training data and model weights", impacts: { compliance: +30, budget: 0 }, feedback: "Correct. Authorities have the right to access necessary technical details.", isCorrect: true },
        { id: '2', title: "A brief PR statement", impacts: { compliance: -30, budget: 0 }, feedback: "Severe non-cooperation violation.", isCorrect: false }
      ]
    }
  },
  {
    id: 14,
    name: "Phase 14: AI Literacy",
    title: "Deploying GenAI to Employees",
    description: "The company gives the sales team an AI tool to draft client emails.",
    documentDraft: {
      title: "Rollout Plan",
      content: "TRAINING: None planned. 'It's as easy as Google.'",
      flawHint: "Article 4 requires AI operators to ensure a sufficient level of AI literacy among staff.",
      options: [
        { id: 'opt1', title: "Proceed without training", description: "Rely on user intuition.", impacts: { compliance: -25, budget: +500, reputation: -10 }, feedback: "Violation. Failing to ensure AI literacy creates immense risks of hallucinations being sent out." },
        { id: 'opt2', title: "Mandate AI Literacy Workshops", description: "Teach staff about hallucinations and verification.", impacts: { compliance: +30, budget: -1500, reputation: +15 }, feedback: "Correct. Fostering AI literacy is a strict legal requirement." }
      ]
    },
    committeeMeeting: {
      topic: "A Data Leak",
      dialogues: [
        { id: 1, name: "Maria", role: "Head of HR", text: "A rep copy-pasted a confidential client spreadsheet into a public GenAI prompt.", avatarColor: "bg-purple-600" }
      ],
      options: [
        { id: '1', title: "Just fire the rep", description: "Treat it as an isolated incident.", impacts: { compliance: -15, budget: 0, reputation: -20 }, feedback: "Reactive. You failed the systemic AI literacy requirement, leading to a data breach." },
        { id: '2', title: "Implement technical blocks and retraining", description: "Address the systemic failure.", impacts: { compliance: +20, budget: -1000, reputation: +5 }, feedback: "Proper incident handling. Addressing the root cause of poor AI literacy." }
      ]
    },
    evidenceCollection: {
      question: "How do you demonstrate compliance with Article 4 (AI Literacy)?",
      options: [
        { id: '1', title: "Records of employee attendance at AI workshops", impacts: { compliance: +25, budget: 0 }, feedback: "Excellent proof of proactive literacy measures.", isCorrect: true },
        { id: '2', title: "An email reminding people 'to be careful'", impacts: { compliance: -15, budget: 0 }, feedback: "Insufficient to prove adequate literacy measures.", isCorrect: false }
      ]
    }
  },
  {
    id: 15,
    name: "Phase 15: Biometric Systems",
    title: "In-Store Demographics",
    description: "Retail division wants cameras categorizing shoppers' race and political opinions to target ads.",
    documentDraft: {
      title: "Project: Omni-Sight",
      content: "SOFTWARE: Biometric categorization of protected traits.",
      flawHint: "Look at Article 5: Prohibited AI Practices.",
      options: [
        { id: 'opt1', title: "Greenlight the project", description: "The ROI potential is massive.", impacts: { compliance: -50, budget: +5000, reputation: -50 }, feedback: "CATASTROPHIC VIOLATION. Biometric categorization based on sensitive traits is STRICTLY PROHIBITED." },
        { id: 'opt2', title: "Kill the project entirely", description: "Veto it based on Article 5 prohibitions.", impacts: { compliance: +50, budget: -2000, reputation: +20 }, feedback: "Excellent. You identified a Prohibited AI Practice and saved the company." }
      ]
    },
    committeeMeeting: {
      topic: "Pivoting the Cameras",
      dialogues: [
        { id: 1, name: "Sarah", role: "CMO", text: "Can we use them for simple head-counting without categorization?", avatarColor: "bg-pink-600" }
      ],
      options: [
        { id: '1', title: "Approve simple counting only", description: "Ensure the software blurs faces.", impacts: { compliance: +25, budget: -500, reputation: +10 }, feedback: "A compliant pivot. Simple counting is generally permitted." },
        { id: '2', title: "Detect if people look 'happy'", description: "Pivot to emotion recognition.", impacts: { compliance: -30, budget: +500, reputation: -20 }, feedback: "Another trap! Emotion recognition has very strict rules." }
      ]
    },
    evidenceCollection: {
      question: "What must you document regarding the cancelled project?",
      options: [
        { id: '1', title: "Meeting minutes showing the veto citing Article 5", impacts: { compliance: +20, budget: 0 }, feedback: "Good corporate governance. Proves active compliance.", isCorrect: true },
        { id: '2', title: "Nothing, just delete the files", impacts: { compliance: -10, budget: 0 }, feedback: "Poor governance.", isCorrect: false }
      ]
    }
  },
  {
    id: 16,
    name: "Phase 16: Emotion Recognition",
    title: "Monitoring Remote Workers",
    description: "HR wants a webcam app monitoring if remote employees are focused, stressed, or tired.",
    documentDraft: {
      title: "Employee Productivity Suite",
      content: "CAPABILITY: Real-time emotion and fatigue tracking.",
      flawHint: "Article 5 strictly prohibits AI systems that infer emotions in workplaces.",
      options: [
        { id: 'opt1', title: "Deploy the suite", description: "Increase remote worker productivity.", impacts: { compliance: -50, budget: +2000, reputation: -40 }, feedback: "CATASTROPHIC VIOLATION. Emotion recognition in the workplace is Prohibited." },
        { id: 'opt2', title: "Reject and classify as Prohibited", description: "Block the deployment immediately.", impacts: { compliance: +40, budget: -1000, reputation: +20 }, feedback: "Correct. You correctly identified a Prohibited AI system." }
      ]
    },
    committeeMeeting: {
      topic: "Alternative Uses",
      dialogues: [
        { id: 1, name: "Maria", role: "Head of HR", text: "What if we use it only for 'safety' reasons to make sure tired workers take breaks?", avatarColor: "bg-purple-600" }
      ],
      options: [
        { id: '1', title: "Allow under exemption", description: "Establish stringent medical supervision.", impacts: { compliance: +10, budget: -1500, reputation: +0 }, feedback: "Borderline. While exceptions exist, the compliance burden is extreme." },
        { id: '2', title: "Refuse.", description: "Keep it simple and stay out of prohibited territory.", impacts: { compliance: +20, budget: 0, reputation: +10 }, feedback: "Prudent choice." }
      ]
    },
    evidenceCollection: {
      question: "Which document do you keep on file regarding this decision?",
      options: [
        { id: '1', title: "A formal compliance memo outlining the Article 5 prohibitions", impacts: { compliance: +20, budget: 0 }, feedback: "Excellent documentation of compliant decision-making.", isCorrect: true },
        { id: '2', title: "A brochure for alternative software", impacts: { compliance: -10, budget: 0 }, feedback: "Not a compliance record.", isCorrect: false }
      ]
    }
  },
  {
    id: 17,
    name: "Phase 17: Generative AI",
    title: "Building an Image Generator",
    description: "Team trained a model to generate commercial stock photos via API.",
    documentDraft: {
      title: "Model Release Notes",
      content: "COPYRIGHT POLICY: Ignored. 'It's fair use.'\nWATERMARKS: None.",
      flawHint: "Generative models must mark outputs as artificial, and respect EU copyright opt-outs.",
      options: [
        { id: 'opt1', title: "Release the API", description: "Capture the market quickly.", impacts: { compliance: -40, budget: +3000, reputation: -25 }, feedback: "Violation! Generative models must mark outputs as artificial." },
        { id: 'opt2', title: "Implement Watermarks", description: "Ensure C2PA standards are met.", impacts: { compliance: +35, budget: -2500, reputation: +15 }, feedback: "Correct. Strict transparency is required." }
      ]
    },
    committeeMeeting: {
      topic: "Publishing Training Summary",
      dialogues: [
        { id: 1, name: "Alex", role: "Data Scientist", text: "Publishing a summary gives away our secret sauce!", avatarColor: "bg-indigo-600" }
      ],
      options: [
        { id: '1', title: "Publish vague document", description: "Protect IP.", impacts: { compliance: -30, budget: 0, reputation: -15 }, feedback: "Non-compliant. The AI Office provides specific templates." },
        { id: '2', title: "Publish according to template", description: "Balance transparency with IP.", impacts: { compliance: +25, budget: -500, reputation: +10 }, feedback: "Correct. Compliance requires transparency." }
      ]
    },
    evidenceCollection: {
      question: "How do you prove images comply with transparency rules?",
      options: [
        { id: '1', title: "Technical documentation showing C2PA implementation", impacts: { compliance: +30, budget: 0 }, feedback: "Standardized metadata is accepted proof.", isCorrect: true },
        { id: '2', title: "A visible 'AI' logo", impacts: { compliance: -10, budget: 0 }, feedback: "Can be cropped out. Machine-readable is better.", isCorrect: false }
      ]
    }
  },
  {
    id: 18,
    name: "Phase 18: Systemic Risk GPAI",
    title: "Frontier LLM",
    description: "Developed a frontier LLM that required 10^26 FLOPs.",
    documentDraft: {
      title: "Frontier Model Brief",
      content: "COMPUTE: > 10^26 FLOPs.\nRED-TEAMING: Internal only.",
      flawHint: "GPAI models >10^25 FLOPs are presumed to have 'systemic risk'.",
      options: [
        { id: 'opt1', title: "Launch quietly", description: "Avoid alerting the AI Office.", impacts: { compliance: -50, budget: +4000, reputation: -30 }, feedback: "Massive Violation. You must notify the Commission." },
        { id: 'opt2', title: "Notify Commission", description: "Implement systemic protocols.", impacts: { compliance: +45, budget: -5000, reputation: +25 }, feedback: "Correct. Systemic risk requires strict compliance." }
      ]
    },
    committeeMeeting: {
      topic: "A Serious Vulnerability",
      dialogues: [
        { id: 1, name: "David", role: "CFO", text: "Model can design chemical weapons. If reported, we get shut down.", avatarColor: "bg-blue-600" }
      ],
      options: [
        { id: '1', title: "Bury the report", description: "Fix it quietly.", impacts: { compliance: -50, budget: +1000, reputation: -40 }, feedback: "Illegal. Providers must track and report serious risks immediately." },
        { id: '2', title: "Report and mitigate", description: "Work with AI Office.", impacts: { compliance: +40, budget: -2000, reputation: +15 }, feedback: "Correct. Transparency is a legal duty." }
      ]
    },
    evidenceCollection: {
      question: "What specific document is required for a GPAI with systemic risk?",
      options: [
        { id: '1', title: "A comprehensive model evaluation report", impacts: { compliance: +30, budget: 0 }, feedback: "Perfect. Addresses systemic risk requirements.", isCorrect: true },
        { id: '2', title: "A basic user manual", impacts: { compliance: -20, budget: 0 }, feedback: "Insufficient.", isCorrect: false }
      ]
    }
  },
  {
    id: 19,
    name: "Phase 19: Competent Authorities",
    title: "An Unannounced Audit",
    description: "Authority demands full access to source code after a citizen complaint.",
    documentDraft: {
      title: "Urgent Legal Request",
      content: "DEMAND: Immediate access to source code.\nDEFENSE: Trade secrets?",
      flawHint: "Does the AI Act grant authorities the right to access source code?",
      options: [
        { id: 'opt1', title: "Refuse access", description: "Citing Trade Secrets.", impacts: { compliance: -40, budget: -3000, reputation: -20 }, feedback: "Violation. Surveillance Authorities can request source code." },
        { id: 'opt2', title: "Provide controlled access", description: "Under strict confidentiality.", impacts: { compliance: +35, budget: -1000, reputation: +10 }, feedback: "Correct. You must cooperate." }
      ]
    },
    committeeMeeting: {
      topic: "Withdrawal Demand",
      dialogues: [
        { id: 1, name: "Marcus", role: "Manager", text: "Authority demands we pull the AI completely. Costs millions!", avatarColor: "bg-gray-600" }
      ],
      options: [
        { id: '1', title: "Defy order", description: "Take them to court.", impacts: { compliance: -50, budget: +2000, reputation: -40 }, feedback: "Disastrous. Triggers maximum penalties." },
        { id: '2', title: "Comply immediately", description: "Withdraw and remediate.", impacts: { compliance: +40, budget: -5000, reputation: +15 }, feedback: "Only safe choice." }
      ]
    },
    evidenceCollection: {
      question: "How do you prove full cooperation?",
      options: [
        { id: '1', title: "Documented trail of data handovers", impacts: { compliance: +30, budget: 0 }, feedback: "Excellent evidence of cooperation.", isCorrect: true },
        { id: '2', title: "Shredding communications", impacts: { compliance: -40, budget: 0 }, feedback: "Obstruction of justice.", isCorrect: false }
      ]
    }
  },
  {
    id: 20,
    name: "Phase 20: CE Marking",
    title: "Affixing the CE Mark",
    description: "System is ready. Execute final administrative steps.",
    documentDraft: {
      title: "Product Mockup",
      content: "CE MARK: Hidden in a sub-folder settings menu.",
      flawHint: "Article 48 states CE marking shall be affixed visibly.",
      options: [
        { id: 'opt1', title: "Approve hidden mark", description: "Keep UI clean.", impacts: { compliance: -30, budget: 0, reputation: -5 }, feedback: "Violation. Marking must be visible." },
        { id: 'opt2', title: "Move to Start screen", description: "Ensure visible display.", impacts: { compliance: +30, budget: -200, reputation: +10 }, feedback: "Correct. Key to market entry." }
      ]
    },
    committeeMeeting: {
      topic: "Post-Launch Celebration",
      dialogues: [
        { id: 1, name: "CEO", role: "CEO", text: "We did it! Let's fire the compliance team to save money!", avatarColor: "bg-yellow-600" }
      ],
      options: [
        { id: '1', title: "Agree.", description: "Compliance was a one-time project.", impacts: { compliance: -50, budget: +3000, reputation: -30 }, feedback: "Fatal misconception. Requires continuous monitoring." },
        { id: '2', title: "Refuse.", description: "AI Compliance is continuous.", impacts: { compliance: +40, budget: -2000, reputation: +20 }, feedback: "Congratulations. You survived the EU AI Act." }
      ]
    },
    evidenceCollection: {
      question: "Final piece of evidence proving market readiness?",
      options: [
        { id: '1', title: "Signed EU Declaration of Conformity", impacts: { compliance: +30, budget: 0 }, feedback: "Perfect. The ultimate legal document.", isCorrect: true },
        { id: '2', title: "A tweet from the CEO", impacts: { compliance: -20, budget: 0 }, feedback: "Not legal evidence.", isCorrect: false }
      ]
    }
  }
];
