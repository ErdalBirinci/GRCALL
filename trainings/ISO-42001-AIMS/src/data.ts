import { Scene } from './types';

export const scenes: Scene[] = [
  {
    id: 'intro_1',
    type: 'chapter_intro',
    title: 'Welcome to FutureTech Corp',
    description: "You are Alex, the newly appointed AI Compliance Officer. Your mission: Implement ISO/IEC 42001 before the Chaos Algorithm takes over!",
  },
  {
    id: 'story_1',
    type: 'story',
    panels: [
      { id: 'p1', character: 'Narrator', text: "FutureTech Corp is building a revolutionary new AI system that will change the world." },
      { id: 'p2', character: 'CEO', text: "Alex! We need to launch this AI next week! But the board is worried about risks... They mentioned some new standard.", emotion: 'shocked' },
      { id: 'p3', character: 'Alex', text: "Don't worry, boss. I'll implement an Artificial Intelligence Management System (AIMS) based on ISO/IEC 42001. It will prove we are responsible.", emotion: 'determined' },
      { id: 'p4', character: 'ISO-Bot', text: "BEEP BOOP! I am ISO-Bot. I will guide you through the standard. Let's start with the Context of the Organization!", emotion: 'happy' }
    ]
  },
  // CHAPTER 1: CONTEXT
  {
    id: 'ch1_intro',
    type: 'chapter_intro',
    title: 'Chapter 1: The Context',
    description: "Clause 4: Understanding the organization and its context.",
  },
  {
    id: 'ch1_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 4: Context of the Organization',
      evidenceId: 'ev_context',
      evidenceName: 'Context Report',
      content: [
        "4.1: The organization shall determine external and internal issues that are relevant to its purpose and that affect its ability to achieve the intended outcomes of its AI management system.",
        "Considerations include: applicable legal requirements (like the EU AI Act), intended purpose of the AI system, cultural values, and contractual obligations.",
        "4.2: Understanding the needs and expectations of interested parties. You must determine who the interested parties are and what their relevant requirements are (e.g., users, regulators, partners).",
        "4.3: Determining the scope. Establish the boundaries and applicability of the AI management system.",
        "4.4: AI Management System. Establish, implement, maintain, and continually improve the system."
      ]
    }
  },
  {
    id: 'ch1_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'Alex', text: "So, before we build anything, we need to know who cares about this AI and what rules apply to us. We need to define our scope.", emotion: 'thinking' },
      { id: 'p2', character: 'ISO-Bot', text: "Exactly! We must identify the 'interested parties' and internal/external issues.", emotion: 'happy' },
      { id: 'p3', character: 'Legal', text: "Alex, don't forget the new privacy laws! That's a massive external issue.", emotion: 'normal' },
      { id: 'p4', character: 'Chaos', text: "BWAHAHA! Rules are for slowpokes! Just deploy to production!", emotion: 'angry' }
    ]
  },
  {
    id: 'ch1_challenge',
    type: 'challenge',
    challenge: {
      question: "According to Clause 4, which of the following is an internal issue you should consider when determining the context of your organization?",
      choices: [
        { id: 'c1', text: "New international AI regulations", isCorrect: false, feedback: "Incorrect. Regulations are an external issue." },
        { id: 'c2', text: "The organization's culture, values, and governance structure", isCorrect: true, feedback: "Correct! These are internal issues that shape how the AI system will be managed." },
        { id: 'c3', text: "Competitors launching similar AI products", isCorrect: false, feedback: "Incorrect. Competitors are part of the external landscape." },
        { id: 'c4', text: "Global hardware supply chain shortages", isCorrect: false, feedback: "Incorrect. This is an external issue." }
      ]
    }
  },
  // CHAPTER 2: LEADERSHIP
  {
    id: 'ch2_intro',
    type: 'chapter_intro',
    title: 'Chapter 2: Leadership & Policy',
    description: "Clause 5: Top management commitment and establishing an AI policy.",
  },
  {
    id: 'ch2_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 5: Leadership',
      evidenceId: 'ev_policy',
      evidenceName: 'AI Policy',
      content: [
        "5.1: Top management must demonstrate leadership and commitment by ensuring the AI policy and objectives are established and compatible with the strategic direction.",
        "Top management must ensure AIMS requirements are integrated into business processes and provide necessary resources.",
        "5.2: The AI Policy must be appropriate to the purpose of the organization, provide a framework for objectives, and include a commitment to meet applicable requirements and continually improve.",
        "The policy must be available as documented information and communicated within the organization.",
        "5.3: Roles, responsibilities, and authorities must be assigned and communicated to ensure the AIMS conforms to the standard."
      ]
    }
  },
  {
    id: 'ch2_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'CEO', text: "I don't have time to sign policies, Alex! Just make the AI work! It's an engineering problem.", emotion: 'angry' },
      { id: 'p2', character: 'ISO-Bot', text: "Alert! Lack of top management commitment detected. Clause 5 violation imminent!", emotion: 'shocked' },
      { id: 'p3', character: 'Alex', text: "Boss, without an AI Policy and your leadership, we have no direction. The standard requires YOU to take accountability and provide resources.", emotion: 'determined' },
      { id: 'p4', character: 'CEO', text: "Alright, fine. I will sign the AI Policy and allocate the budget. Let's do this properly.", emotion: 'normal' }
    ]
  },
  {
    id: 'ch2_challenge',
    type: 'challenge',
    challenge: {
      question: "What is a mandatory requirement for the AI Policy according to Clause 5.2?",
      choices: [
        { id: 'c1', text: "It must guarantee that the AI will never make a mistake.", isCorrect: false, feedback: "Incorrect. Perfection is not a requirement, but continuous improvement is." },
        { id: 'c2', text: "It must include a commitment to continual improvement of the AI management system.", isCorrect: true, feedback: "Correct! Top management must commit to continually improving the AIMS." },
        { id: 'c3', text: "It must be kept secret and only shared with the Board of Directors.", isCorrect: false, feedback: "Incorrect. It must be communicated within the organization and available to interested parties." },
        { id: 'c4', text: "It must list every single algorithm used by the organization.", isCorrect: false, feedback: "Incorrect. The policy is a high-level directional document, not a technical manual." }
      ]
    }
  },
  // CHAPTER 3: PLANNING & RISK
  {
    id: 'ch3_intro',
    type: 'chapter_intro',
    title: 'Chapter 3: Planning & Risk',
    description: "Clause 6: Actions to address risks and opportunities, AI risk assessment, and System Impact Assessment.",
  },
  {
    id: 'ch3_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 6: Planning',
      evidenceId: 'ev_risk',
      evidenceName: 'Risk Assessment',
      content: [
        "6.1.2: AI Risk Assessment. The organization shall define and establish an AI risk assessment process that is aligned with the AI policy and produces consistent, valid results.",
        "You must assess the potential consequences, likelihood, and determine levels of risk.",
        "6.1.3: AI Risk Treatment. Select options, determine controls (using Annex A), and produce a Statement of Applicability (SoA).",
        "6.1.4: AI System Impact Assessment. Assess the potential consequences for individuals, groups, and societies. Consider specific technical and societal contexts.",
        "6.2: Establish measurable AI objectives and plan how to achieve them."
      ]
    }
  },
  {
    id: 'ch3_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'Chaos', text: "Who cares about societal impact? Our AI will optimize ad clicks by 400%! If it manipulates elections, that's just high engagement!", emotion: 'happy' },
      { id: 'p2', character: 'Alex', text: "Stop! Clause 6.1.4 requires an AI System Impact Assessment. We must evaluate potential consequences on individuals and society.", emotion: 'shocked' },
      { id: 'p3', character: 'ISO-Bot', text: "Correct. We must also evaluate the realistic likelihood of technical risks, and create a Risk Treatment Plan using Annex A controls.", emotion: 'normal' },
      { id: 'p4', character: 'DevLead', text: "So we need a formal process to map risks to controls? I'll prepare the Statement of Applicability (SoA).", emotion: 'thinking' }
    ]
  },
  {
    id: 'ch3_risk',
    type: 'risk_assessment',
    riskAssessment: {
      description: "During the risk assessment, the team discovers that the AI model requires access to highly sensitive health records to function, but there is a risk of data exposure if the system is breached.",
      options: [
        { id: 'r1', text: "Annex A.9.4: Intended use of the AI system - Ensure users know it's for health.", isCorrect: false, feedback: "Incorrect. While true, it does not mitigate the core security/privacy risk of the data." },
        { id: 'r2', text: "Annex A.7.2: Data for development - Implement data management processes, considering privacy and security implications.", isCorrect: true, feedback: "Correct! Annex A.7 focuses heavily on Data for AI systems, including managing sensitive data securely." },
        { id: 'r3', text: "Annex A.3.3: Reporting of concerns - Set up a whistleblowing hotline.", isCorrect: false, feedback: "Incorrect. A hotline is good, but it's a reactive measure, not a proactive control for data security." },
        { id: 'r4', text: "Annex A.2.2: AI Policy - Write a rule saying 'don't leak data'.", isCorrect: false, feedback: "Incorrect. The policy is too high-level. You need specific data management processes." }
      ]
    }
  },
  // CHAPTER 4: SUPPORT
  {
    id: 'ch4_intro',
    type: 'chapter_intro',
    title: 'Chapter 4: Support & Data',
    description: "Clause 7: Resources, Competence, Awareness, Communication, and Documented Information.",
  },
  {
    id: 'ch4_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 7: Support',
      evidenceId: 'ev_resources',
      evidenceName: 'Resource Log',
      content: [
        "7.1: Resources. Provide resources needed for the AIMS. (Annex A.4 requires documenting data, tooling, system, and human resources).",
        "7.2: Competence. Ensure persons doing work that affects AI performance are competent based on education, training, or experience.",
        "7.3: Awareness. Persons must be aware of the AI policy, their contribution, and implications of not conforming.",
        "7.4: Communication. Determine what, when, with whom, and how to communicate.",
        "7.5: Documented Information. Control and maintain required documentation, ensuring it is available, suitable, and adequately protected."
      ]
    }
  },
  {
    id: 'ch4_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'CEO', text: "I hired a teenager from a gaming forum to manage our production database. It was very cheap!", emotion: 'happy' },
      { id: 'p2', character: 'ISO-Bot', text: "Warning! Clause 7.2 Competence violation detected. Personnel affecting AI performance must be competent.", emotion: 'shocked' },
      { id: 'p3', character: 'Alex', text: "Also, Clause 7.5 requires us to properly control our Documented Information. We can't just leave architecture docs in a public Google Doc.", emotion: 'thinking' },
      { id: 'p4', character: 'Legal', text: "Exactly. If we are audited, we must prove our documents are protected from loss of confidentiality and integrity.", emotion: 'normal' }
    ]
  },
  {
    id: 'ch4_challenge',
    type: 'challenge',
    challenge: {
      question: "Under Clause 7.5 (Documented Information), what must an organization ensure regarding its documentation?",
      choices: [
        { id: 'c1', text: "It is stored entirely on physical paper in a locked vault.", isCorrect: false, feedback: "Incorrect. It can be in any format or media, as long as it is controlled." },
        { id: 'c2', text: "It is available and suitable for use where/when needed, and adequately protected.", isCorrect: true, feedback: "Correct! Documents must be accessible to those who need them but protected from unauthorized changes or loss of confidentiality." },
        { id: 'c3', text: "It is rewritten completely every month.", isCorrect: false, feedback: "Incorrect. Updates are only needed when changes occur or during planned reviews." },
        { id: 'c4', text: "It is published publicly on the internet for complete transparency.", isCorrect: false, feedback: "Incorrect. While some info might be public, confidential documents must be protected." }
      ]
    }
  },
  // CHAPTER 5: OPERATION & ANNEX A CONTROLS
  {
    id: 'ch5_intro',
    type: 'chapter_intro',
    title: 'Chapter 5: Operation & Controls',
    description: "Clause 8: Operational planning and control. Deep dive into Annex A AI System Life Cycle.",
  },
  {
    id: 'ch5_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 8 & Annex A',
      evidenceId: 'ev_ops',
      evidenceName: 'Operational Plan',
      content: [
        "8.1: Operational planning and control. Establish criteria for processes and implement control in accordance with the criteria.",
        "Ensure externally provided processes, products, or services (third-party suppliers) are controlled.",
        "Annex A.6.2: AI system life cycle. You must define criteria and requirements for each stage (Requirements -> Design -> Verification & Validation -> Deployment -> Operation/Monitoring).",
        "Annex A.7: Data for AI systems. Focus on data quality, provenance, and preparation.",
        "Annex A.8: Information for interested parties. Provide necessary information to users and capabilities for them to report adverse impacts."
      ]
    }
  },
  {
    id: 'ch5_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'DevLead', text: "The model is trained. I'm pushing it directly to the live server now. No time for testing!", emotion: 'happy' },
      { id: 'p2', character: 'ISO-Bot', text: "Halt! Annex A.6.2.4 requires defining and documenting verification and validation measures before deployment.", emotion: 'angry' },
      { id: 'p3', character: 'Alex', text: "We also need to implement Clause 8.1: controlling planned changes. We can't just deploy without a review.", emotion: 'shocked' },
      { id: 'p4', character: 'Chaos', text: "Bah! Verification is for cowards! Let the users test it in production!", emotion: 'angry' }
    ]
  },
  {
    id: 'ch5_risk',
    type: 'risk_assessment',
    riskAssessment: {
      description: "Users are complaining that the AI is making decisions based on outdated information, and they have no idea how to report the issue to the company.",
      options: [
        { id: 'r1', text: "Annex A.4.3: Data resources - Buy more servers.", isCorrect: false, feedback: "Incorrect. Hardware won't fix the lack of reporting mechanisms or outdated data." },
        { id: 'r2', text: "Annex A.8.3: External reporting - Provide capabilities for interested parties to report adverse impacts.", isCorrect: true, feedback: "Correct! You must establish channels for users to report issues and impacts." },
        { id: 'r3', text: "Annex A.3.2: AI roles and responsibilities - Fire the customer service team.", isCorrect: false, feedback: "Incorrect. Punitive action doesn't establish the required systemic control." },
        { id: 'r4', text: "Annex A.10.4: Customers - Ignore them, they signed the Terms of Service.", isCorrect: false, feedback: "Incorrect. The standard requires responsible engagement and consideration of customer needs." }
      ]
    }
  },
  // CHAPTER 6: PERFORMANCE EVALUATION
  {
    id: 'ch6_intro',
    type: 'chapter_intro',
    title: 'Chapter 6: Performance Evaluation',
    description: "Clause 9: Monitoring, measurement, analysis, evaluation, internal audit, and management review.",
  },
  {
    id: 'ch6_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 9: Performance Eval',
      evidenceId: 'ev_audit',
      evidenceName: 'Audit Report',
      content: [
        "9.1: Monitoring and Measurement. Determine what needs to be monitored, the methods, when to perform it, and when to evaluate the results.",
        "Evaluate the performance and effectiveness of the AI management system.",
        "9.2: Internal Audit. Conduct internal audits at planned intervals to verify the AIMS conforms to requirements and is effectively implemented.",
        "9.3: Management Review. Top management must review the AIMS at planned intervals to ensure continuing suitability, adequacy, and effectiveness. Inputs include audit results, nonconformities, and changes in context."
      ]
    }
  },
  {
    id: 'ch6_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'Chaos', text: "The AI is live! My work is done. Let it run wild forever! No looking back!", emotion: 'happy' },
      { id: 'p2', character: 'ISO-Bot', text: "Negative. AI systems can experience data drift and model degradation. Continuous monitoring is required by Clause 9.1.", emotion: 'determined' },
      { id: 'p3', character: 'Auditor', text: "Hello! I am the internal auditor. I'm here to conduct the planned audit as per Clause 9.2. Show me your records.", emotion: 'normal' },
      { id: 'p4', character: 'CEO', text: "Wait, I have to review the audit results too? Clause 9.3 Management Review? Okay, bring the data to the boardroom.", emotion: 'thinking' }
    ]
  },
  {
    id: 'ch6_challenge',
    type: 'challenge',
    challenge: {
      question: "Who is responsible for reviewing the AI management system at planned intervals to ensure its continuing suitability and effectiveness (Clause 9.3)?",
      choices: [
        { id: 'c1', text: "The Lead Developer", isCorrect: false, feedback: "Incorrect. While they provide data, the ultimate responsibility for review lies higher." },
        { id: 'c2', text: "External Regulators", isCorrect: false, feedback: "Incorrect. While regulators may audit, the Management Review is an internal requirement." },
        { id: 'c3', text: "Top Management", isCorrect: true, feedback: "Correct! Top management must conduct the Management Review." },
        { id: 'c4', text: "The AI System itself (Automated Review)", isCorrect: false, feedback: "Incorrect. Human accountability at the executive level is required." }
      ]
    }
  },
  // CHAPTER 7: IMPROVEMENT
  {
    id: 'ch7_intro',
    type: 'chapter_intro',
    title: 'Chapter 7: Improvement',
    description: "Clause 10: Continual improvement, nonconformity, and corrective action.",
  },
  {
    id: 'ch7_dossier',
    type: 'dossier',
    dossier: {
      title: 'ISO 42001 - Clause 10: Improvement',
      evidenceId: 'ev_improvement',
      evidenceName: 'Action Plan',
      content: [
        "10.1: Continual Improvement. Continually improve the suitability, adequacy, and effectiveness of the AI management system.",
        "10.2: Nonconformity and Corrective Action. When a nonconformity occurs, you must react to it (control and correct it, deal with consequences).",
        "Evaluate the need for action to eliminate the causes so it does not recur (review the nonconformity, determine causes).",
        "Implement any action needed, review its effectiveness, and make changes to the AIMS if necessary."
      ]
    }
  },
  {
    id: 'ch7_story',
    type: 'story',
    panels: [
      { id: 'p1', character: 'Alex', text: "Alert! Our monitoring detected that the AI is showing a slight bias against certain user demographics. It's a nonconformity!", emotion: 'shocked' },
      { id: 'p2', character: 'Chaos', text: "So what? Just restart the server. Delete the logs! That fixes everything!", emotion: 'happy' },
      { id: 'p3', character: 'ISO-Bot', text: "Incorrect! Under Clause 10.2, we must take corrective action to eliminate the root cause so it does not recur.", emotion: 'determined' },
      { id: 'p4', character: 'DevLead', text: "Right. I will update our training data, retrain the model, and implement automated fairness checks in the pipeline.", emotion: 'determined' }
    ]
  },
  {
    id: 'ch7_risk',
    type: 'risk_assessment',
    riskAssessment: {
      description: "A nonconformity occurred because an untrained employee bypassed the safety checks. You need to implement an action so this doesn't recur.",
      options: [
        { id: 'r1', text: "Clause 10.2: Corrective Action - Determine the cause (lack of access control/training) and implement changes to the AIMS to prevent recurrence.", isCorrect: true, feedback: "Correct! Finding the root cause and fixing the system is the core of Corrective Action." },
        { id: 'r2', text: "Clause 5.1: Leadership - Have the CEO yell at the employee.", isCorrect: false, feedback: "Incorrect. Punitive measures without systemic fixes do not satisfy corrective action requirements." },
        { id: 'r3', text: "Annex A.2.2: AI Policy - Rewrite the policy to say 'don't do that again'.", isCorrect: false, feedback: "Incorrect. A policy change might be part of it, but it's not the actual operational corrective action." },
        { id: 'r4', text: "Clause 9.2: Internal Audit - Schedule an audit for next year.", isCorrect: false, feedback: "Incorrect. You must react to the nonconformity now, not wait for an audit." }
      ]
    }
  },
  // CONCLUSION
  {
    id: 'conclusion',
    type: 'conclusion',
    title: 'Simulation Complete!',
    description: "Incredible work, Auditor! You have successfully implemented the ISO 42001 AIMS, secured the AI system, and defeated the Chaos Algorithm! The Board is pleased.",
  }
];
