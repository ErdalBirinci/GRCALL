export interface LegalTermDefinition {
  term: string;
  aliases?: string[];
  definition: string;
  articleRef: string;
  category: string;
}

export const LEGAL_GLOSSARY: LegalTermDefinition[] = [
  {
    term: 'SDAIA',
    aliases: ['Saudi Data and AI Authority'],
    definition: 'The primary regulatory authority enforcing Saudi Arabia\'s Personal Data Protection Law (PDPL) and issuing executive regulations.',
    articleRef: 'Article 1 & Royal Decree M/19',
    category: 'Regulator',
  },
  {
    term: 'Data Controller',
    aliases: ['Controller', 'Controllers'],
    definition: 'Any public or private entity that determines the purposes, scope, and means of processing personal data.',
    articleRef: 'Article 1',
    category: 'Corporate Role',
  },
  {
    term: 'Data Processor',
    aliases: ['Processor', 'Processors'],
    definition: 'Any entity processing personal data for and on behalf of a Data Controller under written instruction.',
    articleRef: 'Article 1',
    category: 'Corporate Role',
  },
  {
    term: 'Data Subject',
    aliases: ['Data Subjects'],
    definition: 'The natural living individual to whom the personal data directly or indirectly relates.',
    articleRef: 'Article 1',
    category: 'Individual Role',
  },
  {
    term: 'DPIA',
    aliases: ['Data Protection Impact Assessment', 'Risk Assessment'],
    definition: 'Mandatory risk evaluation conducted prior to launching high-risk processing, sensitive data usage, or AI profiling.',
    articleRef: 'Article 12',
    category: 'Compliance Safeguard',
  },
  {
    term: 'RoPA',
    aliases: ['Record of Processing Activities', 'Processing Register'],
    definition: 'Centralized statutory record detailing data categories, legal bases, storage periods, and security measures.',
    articleRef: 'Article 31',
    category: 'Compliance Safeguard',
  },
  {
    term: 'Personal Data',
    aliases: ['Personal Information'],
    definition: 'Any data, regardless of source or form, that directly or indirectly identifies an individual (e.g., name, ID, location).',
    articleRef: 'Article 1',
    category: 'Data Category',
  },
  {
    term: 'Sensitive Data',
    aliases: ['Sensitive Personal Data', 'Biometric Data', 'Health Records'],
    definition: 'High-risk data categories including health, genetic, biometric, financial, criminal, or ethnic records requiring heightened safeguards.',
    articleRef: 'Article 1',
    category: 'Data Category',
  },
  {
    term: 'Cross-Border Transfer',
    aliases: ['Cross-Border Transfers', 'Data Export', 'Offshore Transfer'],
    definition: 'Transferring personal data outside KSA territory, requiring SDAIA adequacy approval or standard contractual clauses.',
    articleRef: 'Article 29',
    category: 'Data Operation',
  },
  {
    term: 'Consent',
    aliases: ['Explicit Consent'],
    definition: 'Freely given, explicit, informed, and easily revocable agreement from a Data Subject authorizing processing.',
    articleRef: 'Article 6',
    category: 'Lawful Basis',
  },
  {
    term: 'DSR',
    aliases: ['Data Subject Rights', 'Access Request', 'Erasure Request'],
    definition: 'Statutory rights granting individuals free access, rectification, destruction, or portability of their personal data within 30 days.',
    articleRef: 'Article 4',
    category: 'Individual Right',
  },
  {
    term: 'Breach Notification',
    aliases: ['72-Hour Clock', 'Leak Notification'],
    definition: 'Mandatory duty to report data leaks or unauthorized breaches to SDAIA within 72 hours of discovery.',
    articleRef: 'Article 14 & 15',
    category: 'Crisis Protocol',
  },
  {
    term: 'Anonymization',
    aliases: ['Anonymized', 'Anonymizing'],
    definition: 'Irreversible technical process rendering personal data permanently non-identifiable so it falls outside PDPL scope.',
    articleRef: 'Article 1',
    category: 'Technical Safeguard',
  },
  {
    term: 'Pseudonymization',
    aliases: ['Pseudonymized', 'Tokenization'],
    definition: 'Replacing identifiers with key-linked tokens, keeping data within PDPL scope but reducing exposure risks.',
    articleRef: 'Article 13',
    category: 'Technical Safeguard',
  },
];
