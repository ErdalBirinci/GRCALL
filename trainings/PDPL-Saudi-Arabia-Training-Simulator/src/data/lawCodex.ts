import { LawArticle } from '../types';

export const PDPL_LAW_ARTICLES: LawArticle[] = [
  {
    number: 1,
    title: 'Definitions & Fundamental Terminology',
    category: 'General Principles',
    summary: 'Defines Personal Data, Sensitive Data, Processing, Controller, Processor, Data Subject, Disclosure, and SDAIA.',
    fullTextSummary: 'Personal Data is any data that identifies an individual directly or indirectly. Sensitive Data includes health, genetic, biometric, criminal, ethnic, religious, or financial data. Controller determines purpose and means of processing; Processor acts on instructions.',
    practicalKeyTakeaway: 'Always distinguish between standard personal data and sensitive personal data because sensitive data requires heightened safeguards and explicit consent.'
  },
  {
    number: 2,
    title: 'Scope of Application (Territorial & Material)',
    category: 'General Principles',
    summary: 'Applies to processing of Personal Data of individuals residing in KSA by any means, inside or outside Saudi Arabia.',
    fullTextSummary: 'Covers public and private controllers inside KSA, as well as foreign controllers processing personal data of individuals residing inside the Kingdom.',
    practicalKeyTakeaway: 'If an offshore app target-markets to residents in Riyadh or Jeddah, Saudi PDPL applies regardless of where servers are located.'
  },
  {
    number: 3,
    title: 'Exemptions for Personal & Domestic Use',
    category: 'General Principles',
    summary: 'Processing personal data solely for personal, family, or household activities is exempt from PDPL.',
    fullTextSummary: 'Applies to purely non-commercial personal usage. Does not exempt businesses, sole proprietorships, or commercial platforms.',
    practicalKeyTakeaway: 'An individual saving contacts on their personal phone is exempt, but a freelancer maintaining a customer email database is subject to PDPL.'
  },
  {
    number: 4,
    title: 'Data Subject Fundamental Rights',
    category: 'Data Rights',
    summary: 'Establishes rights to Information, Access, Rectification, Destruction/Erasure, and Complaint filing.',
    fullTextSummary: 'Data subjects have the right to know how their data is processed, obtain a free copy in legible format, correct inaccurate data, request erasure when purpose expires, and lodge complaints with SDAIA.',
    practicalKeyTakeaway: 'Controllers must provide easy-to-use channels for individuals to exercise these rights within 30 days without charging fees.'
  },
  {
    number: 5,
    title: 'Legal Bases for Processing Personal Data',
    category: 'General Principles',
    summary: 'Data processing is prohibited without a valid legal basis under PDPL.',
    fullTextSummary: 'Lawful bases include: 1) Explicit Consent, 2) Statutory Duty, 3) Contractual Performance, 4) Vital Interests, 5) Legitimate Interests of Controller (subject to SDAIA balancing test and excluding sensitive data).',
    practicalKeyTakeaway: 'Do not rely solely on consent if you have a legal obligation or contract; select the appropriate lawful basis at outset.'
  },
  {
    number: 6,
    title: 'Conditions & Requirements for Valid Consent',
    category: 'General Principles',
    summary: 'Consent must be freely given, explicit, informed, and easily revocable at any time.',
    fullTextSummary: 'Consent cannot be forced, bundled into unrelated T&Cs, or implied by silence/pre-ticked boxes. Consent can be withdrawn as easily as given.',
    practicalKeyTakeaway: 'Never use pre-checked checkboxes for consent. Users must actively opt-in.'
  },
  {
    number: 7,
    title: 'Exceptions to Consent Obligation',
    category: 'General Principles',
    summary: 'Detailed exceptions where processing or disclosure does not require prior data subject consent.',
    fullTextSummary: 'Includes processing required by Saudi law, public security/judicial demands, public interest, or protecting vital health of the individual.',
    practicalKeyTakeaway: 'If law enforcement provides a formal judicial warrant under KSA law, consent is not required prior to disclosure.'
  },
  {
    number: 8,
    title: 'Purpose Limitation & Data Minimization',
    category: 'Controller Duties',
    summary: 'Data must be collected for specified, explicit, and legitimate purposes and limited to necessary scope.',
    fullTextSummary: 'Controllers cannot collect secondary data "just in case". Processing beyond the initial specified purpose requires a new legal basis.',
    practicalKeyTakeaway: 'A food delivery app asking for access to camera photos or credit bureau files violates data minimization.'
  },
  {
    number: 9,
    title: 'Privacy Policy & Transparency Notice',
    category: 'Controller Duties',
    summary: 'Mandates a clear, accessible Privacy Policy before or at the time of collecting data.',
    fullTextSummary: 'Privacy notice must state: purpose of processing, categories collected, storage period, recipient entities, data subject rights, and contact details of Controller/DPO.',
    practicalKeyTakeaway: 'Your privacy policy must be available in Arabic and English, written in plain language.'
  },
  {
    number: 10,
    title: 'Data Accuracy & Quality Assurance',
    category: 'Controller Duties',
    summary: 'Controllers must ensure data is accurate, complete, updated, and relevant.',
    fullTextSummary: 'Inaccurate data must be corrected or erased immediately upon discovery or data subject request.',
    practicalKeyTakeaway: 'Implement validation checks on data input forms to avoid storing corrupted or outdated user records.'
  },
  {
    number: 11,
    title: 'Direct Marketing & Commercial Communications',
    category: 'General Principles',
    summary: 'Direct marketing requires explicit prior opt-in consent and an easy opt-out mechanism.',
    fullTextSummary: 'Sending promotional messages, emails, or calls without explicit prior consent or failing to honor opt-out requests is strictly unlawful.',
    practicalKeyTakeaway: 'Every marketing SMS must include a free opt-out keyword or link (e.g., "Reply STOP to unsubscribe").'
  },
  {
    number: 12,
    title: 'Data Protection Impact Assessment (DPIA)',
    category: 'Controller Duties',
    summary: 'Mandatory risk assessment before launching high-risk data processing activities.',
    fullTextSummary: 'Required when processing sensitive data at scale, systematic monitoring/profiling, or using emerging technology (AI/biometrics).',
    practicalKeyTakeaway: 'Run a DPIA before launching biometric facial recognition or automated AI risk profiling.'
  },
  {
    number: 13,
    title: 'Data Security & Encryption Requirements',
    category: 'Security & Breach',
    summary: 'Controllers and processors must implement technical and organizational security measures.',
    fullTextSummary: 'Requires encryption in transit and at rest, access controls, pseudonymization, regular security testing, and firewall defenses.',
    practicalKeyTakeaway: 'Unencrypted sensitive database storage violates Article 13 and incurs heavy administrative sanctions.'
  },
  {
    number: 14,
    title: '72-Hour Data Breach Notification to SDAIA',
    category: 'Security & Breach',
    summary: 'Controllers must notify SDAIA within 72 hours of becoming aware of a data breach.',
    fullTextSummary: 'Notification must detail breach nature, affected records count, potential consequences, and immediate mitigation steps taken.',
    practicalKeyTakeaway: 'The 72-hour clock begins upon initial detection, not after full internal investigation finishes.'
  },
  {
    number: 15,
    title: 'Data Breach Notification to Data Subjects',
    category: 'Security & Breach',
    summary: 'When a breach poses high risk or serious harm to individuals, controller must inform them without delay.',
    fullTextSummary: 'Must explain breach nature in plain Arabic/English, provide guidance on protective steps, and supply DPO contact details.',
    practicalKeyTakeaway: 'If financial credentials or passwords leak, affected users must be notified immediately to reset credentials.'
  },
  {
    number: 16,
    title: 'Appointment of Data Protection Officer (DPO)',
    category: 'Controller Duties',
    summary: 'Specific organizations must appoint a qualified DPO to oversee compliance.',
    fullTextSummary: 'Mandatory for public bodies, organizations whose core activities involve systematic monitoring, or large-scale sensitive data processing.',
    practicalKeyTakeaway: 'The DPO must have independence, direct reporting access to top executive management, and no conflict of interest.'
  },
  {
    number: 17,
    title: 'Record of Processing Activities (RoPA)',
    category: 'Controller Duties',
    summary: 'Controllers must maintain a comprehensive, up-to-date register of all data processing.',
    fullTextSummary: 'RoPA includes purpose, data categories, recipient list, retention timelines, security controls, and cross-border transfers.',
    practicalKeyTakeaway: 'SDAIA auditors can inspect RoPA logs at any time during an unannounced compliance audit.'
  },
  {
    number: 18,
    title: 'Processor Obligations & DPA Agreements',
    category: 'Controller Duties',
    summary: 'Processors must operate under a binding written Data Processing Agreement (DPA).',
    fullTextSummary: 'Processors cannot process data outside controller instructions, engage sub-processors without approval, or bypass security.',
    practicalKeyTakeaway: 'Always execute a DPA containing audit clauses before sharing database access with SaaS vendors.'
  },
  {
    number: 19,
    title: 'Cross-Border Data Transfers Framework',
    category: 'Cross-Border',
    summary: 'Rules governing transfer or disclosure of personal data outside the Kingdom of Saudi Arabia.',
    fullTextSummary: 'Allowed if destination provides adequate protection level designated by SDAIA, or under Standard Contractual Clauses (SCC), Binding Corporate Rules (BCR), or specific statutory exceptions.',
    practicalKeyTakeaway: 'Cross-border transfers to non-adequate countries require SCCs or approved BCRs plus a Transfer Impact Assessment.'
  },
  {
    number: 20,
    title: 'Health & Medical Data Special Safeguards',
    category: 'General Principles',
    summary: 'Health data processing requires strict confidentiality and compliance with MoH / CCHI regulations.',
    fullTextSummary: 'Only authorized medical personnel and entities may process health data, restricted solely to healthcare provision or public health threats.',
    practicalKeyTakeaway: 'Selling patient diagnostic records to pharmaceutical marketers is strictly illegal under PDPL & Health Regulations.'
  },
  {
    number: 21,
    title: 'Credit & Financial Data Conditions',
    category: 'General Principles',
    summary: 'Processing credit data requires compliance with SAMA (Saudi Central Bank) guidelines and PDPL rules.',
    fullTextSummary: 'Requires verified consent, high accuracy, strict dispute resolution mechanisms, and limited retention periods.',
    practicalKeyTakeaway: 'Inaccurate credit reporting must be rectified immediately to avoid financial harm to consumers.'
  },
  {
    number: 22,
    title: 'Biometric & Genetic Data Controls',
    category: 'General Principles',
    summary: 'Genetic and biometric data processing requires heightened technical controls and explicit consent.',
    fullTextSummary: 'Biometric data (facial scan, fingerprint) cannot be used as primary authentication unless necessary and secured with irreversible hashing/encryption.',
    practicalKeyTakeaway: 'Employee attendance finger scans must be stored as encrypted hashes, not raw biometric images.'
  },
  {
    number: 35,
    title: 'Penalties for Criminal Violations (Unlawful Disclosure)',
    category: 'Penalties & Enforcement',
    summary: 'Unlawful disclosure or transfer of sensitive data with intent to harm or for personal gain carries jail time.',
    fullTextSummary: 'Up to 2 years imprisonment and/or fines up to SAR 3,000,000 for disclosing/transferring sensitive data illegally.',
    practicalKeyTakeaway: 'An insider leaking medical records for money faces personal criminal prosecution under KSA law.'
  },
  {
    number: 36,
    title: 'Administrative Fines up to 5 Million SAR',
    category: 'Penalties & Enforcement',
    summary: 'SDAIA may impose administrative fines up to 5,000,000 SAR for non-criminal violations.',
    fullTextSummary: 'Fines double for repeat violations within one year. Fines depend on violation severity, affected users count, and controller mitigation efforts.',
    practicalKeyTakeaway: 'Ignoring 72-hour breach notification or failing to conduct DPIAs can trigger multi-million SAR administrative penalties.'
  },
  {
    number: 38,
    title: 'SDAIA Inspection & Enforcement Authority',
    category: 'Penalties & Enforcement',
    summary: 'Grants SDAIA officials authority to inspect premises, audit systems, request documents, and halt non-compliant processing.',
    fullTextSummary: 'SDAIA inspectors can issue binding compliance notices, halt data flows, or mandate system shutdowns during audits.',
    practicalKeyTakeaway: 'Cooperation with SDAIA auditors is mandatory. Obstructing an audit is a distinct compliance violation.'
  }
];
