import { LexiconArticle } from '../types';

export const LEXICON_ARTICLES: LexiconArticle[] = [
  {
    number: 'Article 5',
    title: 'Prohibited AI Practices (Unacceptable Risk)',
    summary: 'Bans AI systems that deploy subliminal techniques, exploit vulnerabilities of specific vulnerable groups, evaluate social credit, perform biometric categorization to deduce sensitive traits, or use real-time remote biometric identification in public spaces by law enforcement (with strict exceptions).',
    practicalTip: 'Never deploy subliminal psychological manipulation or social scoring systems. Instant EU ban and maximum fines.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 6 & Annex III',
    title: 'High-Risk AI Systems Classification',
    summary: 'AI systems used in critical infrastructure, education, employment (CV screening, promotions), essential public/private services (credit scoring), law enforcement, migration, and justice are classified as High-Risk.',
    practicalTip: 'High-risk systems require rigorous conformity assessments, risk management systems, human oversight, and registration in the EU database.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 9',
    title: 'Risk Management System',
    summary: 'A continuous iterative risk management system must be established, implemented, documented, and maintained throughout the lifecycle of high-risk AI systems to identify known and foreseeable risks.',
    practicalTip: 'Maintain a living risk register evaluating hazards to health, safety, and fundamental rights.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 10',
    title: 'Data & Data Governance',
    summary: 'High-risk AI systems trained on datasets must be subject to data governance and management practices regarding training, validation, and testing datasets, examining possible biases and data gaps.',
    practicalTip: 'Audit datasets for historical bias, proxy variables (e.g. zip codes masking race), and ensure statistical representation.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 12',
    title: 'Record-Keeping & Automatic Logging',
    summary: 'High-risk AI systems must technically enable automatic recording of events (logs) over their lifetime to ensure traceability of system operation.',
    practicalTip: 'Implement immutable audit logs tracking model inputs, outputs, timestamps, and confidence scores.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 14',
    title: 'Human Oversight',
    summary: 'High-risk AI systems must be designed to enable natural persons to oversee their operation, ensuring operators can remain fully aware, interpret outputs correctly, override or stop the system at any time.',
    practicalTip: 'Build "Human-in-the-Loop" (HITL) kill switches and mandatory manual sign-offs for high-impact decisions.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 52 / 50',
    title: 'Transparency Obligations',
    summary: 'Users must be informed they are interacting with an AI (chatbots, deepfakes, emotion recognition, biometric categorization), unless obvious from circumstances.',
    practicalTip: 'Add clear "AI Generated" labels on synthetic content and chatbot conversation interfaces.',
    category: 'EU AI Act'
  },
  {
    number: 'Article 86',
    title: 'Right to Explanation of Individual Decision-Making',
    summary: 'Any affected person subject to a decision made by a high-risk AI system that produces legal effects has the right to obtain clear and meaningful explanations of the role of the AI.',
    practicalTip: 'Provide understandable rationale reports for adverse decisions (e.g. loan denials, job rejections).',
    category: 'EU AI Act'
  },
  {
    number: 'NIST GOVERN',
    title: 'NIST AI RMF: Govern Function',
    summary: 'A culture of AI risk management is cultivated and implemented. Policies, processes, and procedures are established to map, measure, and manage AI risks across organizational teams.',
    practicalTip: 'Assign cross-functional compliance officers and set clear organizational accountability.',
    category: 'NIST AI RMF'
  },
  {
    number: 'NIST MAP',
    title: 'NIST AI RMF: Map Function',
    summary: 'Context is established and risks are identified. Mapping identifies how AI systems function, their intended purpose, societal context, and potential benefits and harms.',
    practicalTip: 'Create comprehensive context diagrams and use-case risk matrices before writing code.',
    category: 'NIST AI RMF'
  },
  {
    number: 'NIST MEASURE',
    title: 'NIST AI RMF: Measure Function',
    summary: 'AI systems are analyzed, assessed, and tracked using quantitative, qualitative, or mixed-methods tools to evaluate trustworthiness characteristics (accuracy, bias, security).',
    practicalTip: 'Conduct regular third-party algorithmic audits and bias testing metrics.',
    category: 'NIST AI RMF'
  },
  {
    number: 'NIST MANAGE',
    title: 'NIST AI RMF: Manage Function',
    summary: 'Risks are prioritized and acted upon based on mapped and measured impacts. Allocation of resources to mitigate identified vulnerabilities.',
    practicalTip: 'Implement mitigation playbooks and incident response protocols for failing models.',
    category: 'NIST AI RMF'
  }
];
