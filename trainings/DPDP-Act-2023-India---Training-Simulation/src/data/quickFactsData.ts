export interface QuickFact {
  id: string;
  section: string;
  title: string;
  fact: string;
  category: 'Penalties' | 'Rights' | 'Obligations' | 'Children' | 'DPBI Board' | 'Cross-Border';
  statutoryDetail: string;
  iconType: 'shield' | 'alert' | 'user' | 'scale' | 'globe' | 'award';
}

export const QUICK_FACTS: QuickFact[] = [
  {
    id: 'qf-1',
    section: 'Section 27(1)(a) & Schedule',
    title: 'Max Penalty ₹250 Crores',
    fact: 'Failure to take reasonable security safeguards to prevent personal data breaches carries a maximum monetary penalty of up to ₹250 Crores per instance.',
    category: 'Penalties',
    statutoryDetail: 'Applied to Data Fiduciaries failing to secure personal data against unauthorized access, loss, or leakage.',
    iconType: 'alert',
  },
  {
    id: 'qf-2',
    section: 'Section 8(6)',
    title: 'Mandatory Breach Notification',
    fact: 'In case of a personal data breach, every Data Fiduciary MUST notify both the Data Protection Board of India (DPBI) and every affected Data Principal.',
    category: 'Obligations',
    statutoryDetail: 'Failure to notify carries an independent financial penalty of up to ₹200 Crores under Section 27(1)(b).',
    iconType: 'shield',
  },
  {
    id: 'qf-3',
    section: 'Section 9(1) & 9(3)',
    title: 'Children\'s Data Safeguards',
    fact: 'Data Fiduciaries must obtain verifiable parental consent before processing personal data of children (under 18) and are strictly barred from tracking or targeted advertising.',
    category: 'Children',
    statutoryDetail: 'Breaching children data rules triggers penalties up to ₹200 Crores under Section 27(1)(c).',
    iconType: 'user',
  },
  {
    id: 'qf-4',
    section: 'Section 6(1) & Notice',
    title: 'Clear Itemized Consent Notice',
    fact: 'Every consent request must be accompanied or preceded by a clear notice in plain language describing the personal data collected and the specific purpose.',
    category: 'Obligations',
    statutoryDetail: 'Data Principals have the statutory right to access the notice in English or any of the 22 languages specified in the 8th Schedule of the Constitution.',
    iconType: 'shield',
  },
  {
    id: 'qf-5',
    section: 'Section 6(7)',
    title: 'Consent Managers Architecture',
    fact: 'Data Principals can manage, give, modify, or withdraw consent through registered Consent Managers registered with the Data Protection Board.',
    category: 'Rights',
    statutoryDetail: 'Consent Managers function as an interoperable, accessible single-window digital platform for user privacy choices.',
    iconType: 'user',
  },
  {
    id: 'qf-6',
    section: 'Section 13',
    title: 'Right to Seek Grievance Redressal',
    fact: 'A Data Principal has the right to readily accessible grievance redressal provided by the Data Fiduciary before filing a complaint with the DPBI.',
    category: 'Rights',
    statutoryDetail: 'Data Fiduciaries must respond to grievances within specified time limits set by central rules.',
    iconType: 'scale',
  },
  {
    id: 'qf-7',
    section: 'Section 14',
    title: 'Right to Nominate',
    fact: 'Data Principals have the statutory right to nominate another individual to exercise their data rights in the event of death or incapacity.',
    category: 'Rights',
    statutoryDetail: 'Ensures continuity of digital rights and estate management for personal data.',
    iconType: 'user',
  },
  {
    id: 'qf-8',
    section: 'Section 15',
    title: 'Duties of Data Principals',
    fact: 'Data Principals must comply with provisions, avoid impersonation, and not register false or frivolous complaints or provide fake documents.',
    category: 'Obligations',
    statutoryDetail: 'Filing false or frivolous grievances carries a statutory penalty of up to ₹10,000 under Section 27(1)(f).',
    iconType: 'scale',
  },
  {
    id: 'qf-9',
    section: 'Section 10',
    title: 'Significant Data Fiduciaries (SDF)',
    fact: 'SDFs (designated based on volume and risk) must appoint a resident Data Protection Officer (DPO), conduct independent data protection audits, and perform Periodic DPIAs.',
    category: 'Obligations',
    statutoryDetail: 'Non-compliance with additional SDF obligations carries fines up to ₹150 Crores.',
    iconType: 'shield',
  },
  {
    id: 'qf-10',
    section: 'Section 16',
    title: 'Cross-Border Data Transfer',
    fact: 'Personal data can be transferred outside India to any country except those explicitly restricted or blacklisted by the Central Government.',
    category: 'Cross-Border',
    statutoryDetail: 'Adopts a "Blacklisting" approach, allowing global data flows unless specific security concerns exist.',
    iconType: 'globe',
  },
  {
    id: 'qf-11',
    section: 'Section 18 & Chapter V',
    title: 'DPBI Operating Framework',
    fact: 'The Data Protection Board of India functions strictly "Digital by Design"—accepting complaints, holding hearings, and issuing binding orders online.',
    category: 'DPBI Board',
    statutoryDetail: 'Holds powers equivalent to a Civil Court under the Code of Civil Procedure.',
    iconType: 'scale',
  },
  {
    id: 'qf-12',
    section: 'Section 29',
    title: 'Appeals to Telecom Disputes Settlement (TDSAT)',
    fact: 'Any party aggrieved by an order or penalty imposed by the Data Protection Board can appeal directly to TDSAT within 60 days.',
    category: 'DPBI Board',
    statutoryDetail: 'Further appeals against TDSAT judgments can be filed with the Supreme Court of India.',
    iconType: 'award',
  },
  {
    id: 'qf-13',
    section: 'Section 7',
    title: 'Legitimate Uses Exception',
    fact: 'Personal data can be processed without explicit consent for specified legitimate uses such as medical emergencies, employment processing, and state security functions.',
    category: 'Obligations',
    statutoryDetail: 'Strictly defined statutory bounds prevent misuse of legitimate use provisions.',
    iconType: 'shield',
  },
  {
    id: 'qf-14',
    section: 'Section 12',
    title: 'Right to Erasure & Correction',
    fact: 'Data Principals can request correction, completion, updating, or total erasure of their personal data unless retention is required by law.',
    category: 'Rights',
    statutoryDetail: 'Fiduciaries must purge data once the specified purpose is satisfied and consent is withdrawn.',
    iconType: 'user',
  },
  {
    id: 'qf-15',
    section: 'Section 8(7)',
    title: 'Data Erasure Mandate',
    fact: 'A Data Fiduciary must erase personal data upon withdrawal of consent by the Data Principal or as soon as the specified processing purpose is no longer served.',
    category: 'Obligations',
    statutoryDetail: 'Retention without a valid statutory or business purpose is a direct violation of Section 8(7).',
    iconType: 'alert',
  },
  {
    id: 'qf-16',
    section: 'Section 44',
    title: 'Repeal of IT Act Section 43A',
    fact: 'The DPDP Act 2023 repeals Section 43A of the Information Technology Act 2000, replacing legacy compensation rules with a comprehensive statutory penalty framework.',
    category: 'DPBI Board',
    statutoryDetail: 'Establishes a unified statutory regime for personal data protection across all commercial and governmental entities in India.',
    iconType: 'award',
  }
];

/**
 * Returns `count` random facts from QUICK_FACTS array
 */
export function getRandomFacts(count: number = 3): QuickFact[] {
  const shuffled = [...QUICK_FACTS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
