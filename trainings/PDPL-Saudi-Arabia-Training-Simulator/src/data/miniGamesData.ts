export interface ClassificationItem {
  id: string;
  label: string;
  description: string;
  category: 'sensitive' | 'standard' | 'anonymized';
  explanation: string;
  pdplArticle: string;
}

export const CLASSIFICATION_ITEMS: ClassificationItem[] = [
  {
    id: 'c1',
    label: 'National Identification / Iqama Number (NIN)',
    description: 'Unique official state-issued identification credential for citizens and residents.',
    category: 'sensitive',
    explanation: 'National IDs and Iqama numbers are classified as Sensitive Data under PDPL Article 1 & Executive Regulations.',
    pdplArticle: 'PDPL Article 1'
  },
  {
    id: 'c2',
    label: 'First Name & Public Office Phone Number',
    description: 'Basic business contact details listed in an office directory.',
    category: 'standard',
    explanation: 'Work contact details are general Personal Data requiring standard processing safeguards.',
    pdplArticle: 'PDPL Article 1'
  },
  {
    id: 'c3',
    label: 'Biometric Iris Scan & Fingerprint Hash',
    description: 'Biological identity verification credentials used for access control.',
    category: 'sensitive',
    explanation: 'Biometric and genetic data are explicitly classified as Sensitive Personal Data requiring explicit consent.',
    pdplArticle: 'PDPL Article 1 & 22'
  },
  {
    id: 'c4',
    label: 'Aggregated Country-Level Web Visit Statistics',
    description: 'Stats showing "25,000 visitors from Saudi Arabia visited page X in March" with zero device IDs.',
    category: 'anonymized',
    explanation: 'Truly aggregated, un-linkable statistical data is Anonymized and falls outside PDPL scope.',
    pdplArticle: 'PDPL Article 1'
  },
  {
    id: 'c5',
    label: 'Patient Hospital Diagnosis & Prescription Records',
    description: 'Medical history, lab results, and pharmaceutical prescriptions.',
    category: 'sensitive',
    explanation: 'Health and medical data are Sensitive Personal Data under Article 1 & 20 requiring strict purpose limitation.',
    pdplArticle: 'PDPL Article 20'
  },
  {
    id: 'c6',
    label: 'Home Delivery Address in Jeddah',
    description: 'Residential physical address provided for package drop-off.',
    category: 'standard',
    explanation: 'Physical address identifies a person directly or indirectly, making it standard Personal Data.',
    pdplArticle: 'PDPL Article 1'
  },
  {
    id: 'c7',
    label: 'Credit Score & Salary Range Records',
    description: 'Financial credit bureau rating and monthly income disclosures.',
    category: 'sensitive',
    explanation: 'Financial and credit records are classified as Sensitive Personal Data under Article 1 & 21.',
    pdplArticle: 'PDPL Article 21'
  },
  {
    id: 'c8',
    label: 'Randomly Hash-Salted Data Logs with Zero Key Linkability',
    description: 'Irreversibly anonymized database rows where key mapping has been permanently destroyed.',
    category: 'anonymized',
    explanation: 'Irreversible anonymization removes individual re-identification capability completely.',
    pdplArticle: 'PDPL Article 1'
  }
];

export interface DSRTicket {
  id: string;
  customerName: string;
  avatar: string;
  ticketType: 'Access & Copy' | 'Erasure Request' | 'Correction' | 'Consent Withdrawal';
  requestBody: string;
  contextInfo: string;
  correctAction: 'FULFILL' | 'REJECT_WITH_REASON' | 'PARTIAL_FULFILL';
  correctExplanation: string;
  pdplArticleRef: string;
}

export const DSR_TICKETS: DSRTicket[] = [
  {
    id: 'dsr_1',
    customerName: 'Ahmad Al-Mansoor',
    avatar: '👨‍💼',
    ticketType: 'Access & Copy',
    requestBody: 'I want a complete digital copy of all personal data, order histories, and customer support chats stored by Falcon Global.',
    contextInfo: 'Ahmad has been a registered customer for 2 years with active account in good standing.',
    correctAction: 'FULFILL',
    correctExplanation: 'Ahmad has an explicit right under Article 4 to receive a free, legible copy of his personal data within 30 calendar days.',
    pdplArticleRef: 'PDPL Article 4'
  },
  {
    id: 'dsr_2',
    customerName: 'Fatima Al-Sayed',
    avatar: '👩',
    ticketType: 'Erasure Request',
    requestBody: 'Delete my account and purge ALL database records immediately, including my past tax invoices and payment receipts!',
    contextInfo: 'Fatima bought electronics last month. Tax laws (ZATCA) mandate retaining financial tax invoices for 5 years.',
    correctAction: 'PARTIAL_FULFILL',
    correctExplanation: 'Fulfill erasure for marketing profile data, but inform Fatima that financial tax invoices MUST be retained under KSA ZATCA law obligations.',
    pdplArticleRef: 'PDPL Article 4 & ZATCA Tax Laws'
  },
  {
    id: 'dsr_3',
    customerName: 'Khaled Al-Najjar',
    avatar: '🧔‍♂️',
    ticketType: 'Correction',
    requestBody: 'My phone number in my profile is incorrect (050-1234567). Please update it to my current active line (055-9876543).',
    contextInfo: 'User provided identity verification via OTP to prove ownership of new mobile line.',
    correctAction: 'FULFILL',
    correctExplanation: 'Under Article 4, Data Subjects have an absolute right to rectify and update inaccurate personal data promptly.',
    pdplArticleRef: 'PDPL Article 4 & 10'
  },
  {
    id: 'dsr_4',
    customerName: 'Sultan Al-Otaibi',
    avatar: '👨‍💻',
    ticketType: 'Consent Withdrawal',
    requestBody: 'Unsubscribe me from all promotional promotional SMS and marketing emails immediately!',
    contextInfo: 'Sultan clicked the opt-out link in a marketing email.',
    correctAction: 'FULFILL',
    correctExplanation: 'Under Article 6 & Article 11, consent withdrawal for direct marketing must be executed immediately free of charge.',
    pdplArticleRef: 'PDPL Article 6 & 11'
  }
];
