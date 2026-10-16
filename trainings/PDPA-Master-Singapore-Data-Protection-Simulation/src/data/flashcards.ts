import { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    term: 'Personal Data',
    category: 'Foundations',
    definition: 'Data, whether true or not, about an individual who can be identified from that data, or from that data and other information to which the organization has access.',
    example: 'NRIC number, facial image, personal mobile number, biometric fingerprint, personal email address.',
    pdpaRef: 'PDPA Section 2'
  },
  {
    id: 'fc-2',
    term: 'Business Contact Information (BCI)',
    category: 'Foundations',
    definition: 'An individual\'s name, position name/title, business telephone number, business address, business email or fax number, provided solely for business purposes.',
    example: 'Jane Doe, VP of Sales, jane.doe@company.com, +65 6789 0000. BCI is EXEMPT from PDPA Data Protection Provisions.',
    pdpaRef: 'PDPA Section 2 & First Schedule'
  },
  {
    id: 'fc-3',
    term: 'Data Intermediary (DI)',
    category: 'Foundations',
    definition: 'An organization that processes personal data on behalf of another organization (Data Controller) pursuant to a contract.',
    example: 'A cloud hosting provider storing customer databases or a payroll software vendor processing employee salaries.',
    pdpaRef: 'PDPA Section 2 & Section 4(2)'
  },
  {
    id: 'fc-4',
    term: 'Mandatory Data Breach Notification Threshold',
    category: 'Breach Management',
    definition: 'A data breach MUST be reported to PDPC if it results in (or is likely to result in) SIGNIFICANT HARM to individuals OR affects 500 OR MORE individuals.',
    example: 'A leaked spreadsheet containing 600 customer email addresses and credit card numbers MUST be reported within 3 calendar days (72h).',
    pdpaRef: 'PDPA Section 26B'
  },
  {
    id: 'fc-5',
    term: 'PDPC Notification Window',
    category: 'Breach Management',
    definition: 'Organizations must notify PDPC as soon as practicable, but NO LATER THAN 3 CALENDAR DAYS (72 Hours) after assessing a breach to be notifiable.',
    example: 'Breach confirmed on Friday at 2:00 PM -> PDPC must be notified by Monday 2:00 PM at the absolute latest.',
    pdpaRef: 'PDPA Section 26C'
  },
  {
    id: 'fc-6',
    term: 'DNC Search Validity',
    category: 'DNC Rules',
    definition: 'Results obtained from checking the Do Not Call (DNC) Registry portal are valid for 30 CALENDAR DAYS.',
    example: 'If you checked the DNC registry on March 1, you can message cleared numbers until March 31. On April 1, a fresh check is required.',
    pdpaRef: 'PDPA Section 43'
  },
  {
    id: 'fc-7',
    term: 'NRIC High Fidelity Standard',
    category: 'NRIC Rules',
    definition: 'NRIC numbers can only be collected if required by law OR necessary to establish identity to a high degree of fidelity where safety/security risk is high.',
    example: 'Entering a high-security data center or hospital emergency ward justifies NRIC verification; entering a shopping mall lucky draw does NOT.',
    pdpaRef: 'PDPC NRIC Advisory Guidelines'
  },
  {
    id: 'fc-8',
    term: 'Maximum Corporate Financial Penalty',
    category: 'Enforcement',
    definition: 'For organizations with annual Singapore turnover exceeding S$10M, the maximum financial penalty for PDPA breach is UP TO 10% OF ANNUAL SINGAPORE TURNOVER, or S$1,000,000 (whichever is higher).',
    example: 'A firm with S$50M Singapore turnover faces up to S$5 Million fine for severe data security failures.',
    pdpaRef: 'PDPA Section 48J'
  },
  {
    id: 'fc-9',
    term: 'Anonymization 5-Step Standard',
    category: 'Security & Tech',
    definition: 'Process of removing direct and indirect identifiers so that the data can no longer identify an individual, even when combined with other available datasets.',
    example: 'Replacing exact ages with 10-year ranges and masking postal codes to regional sectors.',
    pdpaRef: 'PDPC Anonymization Guidelines'
  },
  {
    id: 'fc-10',
    term: 'DPO Public Registration',
    category: 'Accountability',
    definition: 'Organizations MUST appoint at least one Data Protection Officer (DPO) and make their business contact details PUBLICLY ACCESSIBLE.',
    example: 'Publishing dpo@liontech.sg on website privacy policy and registering DPO details on Bizfile+ (ACRA).',
    pdpaRef: 'PDPA Section 11(3)'
  }
];
