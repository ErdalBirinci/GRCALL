import { ActSection, PenaltyScheduleItem } from '../types';

export const ACT_SECTIONS: ActSection[] = [
  {
    sectionNumber: 'Section 1 & 3',
    title: 'Short Title, Extent & Application',
    chapterName: 'Chapter I: Preliminary',
    simplifiedExplanation: 'Applies to processing of digital personal data within India, and processing outside India if offering goods/services to Data Principals in India.',
    legalTextHighlight: 'This Act applies to digital personal data processed in India (collected digitally or digitized subsequently) and processing outside India if connected to offering goods or services to Data Principals within India.',
    keyObligations: [
      'Applies to digital personal data only (non-digital physical paper data not digitized is outside scope).',
      'Extraterritorial application for global companies serving Indian users.'
    ],
    tags: ['Scope', 'Territory', 'Applicability', 'Digital']
  },
  {
    sectionNumber: 'Section 2',
    title: 'Definitions & Key Terminology',
    chapterName: 'Chapter I: Preliminary',
    simplifiedExplanation: 'Defines Data Principal (individual), Data Fiduciary (determines purpose & means), Data Processor (processes on behalf), and Data Breach.',
    legalTextHighlight: '"Data Principal" means the individual to whom personal data relates... "Data Fiduciary" means any person who alone or in conjunction with others determines the purpose and means of processing personal data.',
    keyObligations: [
      'Data Principal includes parent/legal guardian for children, or guardian for persons with disabilities.',
      'Data Fiduciary bears primary responsibility under the Act.',
      'Data Processor acts strictly under a valid contract with the Fiduciary.'
    ],
    tags: ['Definitions', 'Fiduciary', 'Principal', 'Processor', 'Breach']
  },
  {
    sectionNumber: 'Section 4',
    title: 'Grounds for Processing Personal Data',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Personal data can ONLY be processed for a lawful purpose with consent OR for certain legitimate uses.',
    legalTextHighlight: 'A person may process the personal data of a Data Principal only in accordance with the provisions of this Act and for a lawful purpose—(a) with consent; or (b) for certain legitimate uses.',
    keyObligations: [
      'No processing without clear consent unless explicitly covered under Section 7 Legitimate Uses.',
      'Lawful purpose means any purpose which is not expressly forbidden by law.'
    ],
    tags: ['Grounds', 'Lawful Purpose', 'Consent', 'Legitimate Use']
  },
  {
    sectionNumber: 'Section 5',
    title: 'Notice Requirements',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Notice must accompany or precede every consent request, specifying details in clear, plain language in English or any 22 Schedule languages.',
    legalTextHighlight: 'Every request for consent shall be preceded or accompanied by a notice giving details of the personal data to be processed, the purpose, how rights can be exercised, and contact of the Grievance Officer.',
    keyObligations: [
      'Must state what data is collected and specific purpose.',
      'Must explain how to exercise rights (access, erasure, correction).',
      'Must provide Grievance Officer details and DPBI complaint process.',
      'Must offer choice in English or any of the 22 languages specified in Eighth Schedule to Constitution of India.'
    ],
    tags: ['Notice', 'Transparency', '22 Languages', 'Grievance Details']
  },
  {
    sectionNumber: 'Section 6',
    title: 'Consent Conditions',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Consent must be free, specific, informed, unconditional, and unambiguous with clear affirmative action.',
    legalTextHighlight: 'Consent given by the Data Principal shall be free, specific, informed, unconditional and unambiguous with a clear affirmative action... Any part of consent giving forced or vague permissions shall be invalid.',
    keyObligations: [
      'No bundled consent, forced pre-ticked checkboxes, or dark patterns.',
      'Data Principal has the right to withdraw consent at any time as easily as giving it.',
      'Consequences of withdrawal fall on the Principal for services dependent on that data.'
    ],
    tags: ['Consent', 'Free', 'Withdrawal', 'Clear Affirmative Action']
  },
  {
    sectionNumber: 'Section 7',
    title: 'Certain Legitimate Uses',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Data can be processed without explicit fresh consent for voluntary disclosures, State subsidies/benefits, medical emergencies, disasters, and employment.',
    legalTextHighlight: 'A Data Fiduciary may process personal data for legitimate uses including voluntary provision by Data Principal for specified purpose, State obligations, medical emergencies, and employment purposes.',
    keyObligations: [
      'Voluntary provision: Data Principal voluntarily gives data without opting out.',
      'State function: Fulfilling statutory obligations or subsidies.',
      'Medical & Safety emergency: Threat to life or epidemic/disaster response.',
      'Employment: Prevention of corporate espionage, compliance, or intellectual property protection.'
    ],
    tags: ['Legitimate Uses', 'Voluntary', 'Medical Emergency', 'Employment']
  },
  {
    sectionNumber: 'Section 8',
    title: 'General Obligations of Data Fiduciary',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Ensure data accuracy, institute reasonable security safeguards, notify DPBI & users in case of breach, and erase data when purpose ends.',
    legalTextHighlight: 'Data Fiduciary shall implement appropriate technical and organizational measures... protect personal data by taking reasonable security safeguards to prevent personal data breach... and notify Board and affected Principals of breach.',
    keyObligations: [
      'Ensure accuracy/completeness if data is used for decision-making or shared with third parties.',
      'Implement reasonable technical safeguards (encryption, access controls).',
      'MANDATORY: Report personal data breaches to DPBI and each affected Data Principal.',
      'Erasing personal data once consent is withdrawn or purpose is no longer served.',
      'Publish contact info of Grievance Redressal Officer.'
    ],
    maxPenalty: 'Up to ₹250 Crore for failure of security safeguards; Up to ₹200 Crore for breach notification failure.',
    tags: ['Obligations', 'Security Safeguards', 'Breach Notification', 'Erasure', 'Accuracy']
  },
  {
    sectionNumber: 'Section 9',
    title: 'Processing of Personal Data of Children',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Verifiable parental consent required for minors (<18 yrs). No behavioral tracking, targeted ads, or processing detrimental to child wellbeing.',
    legalTextHighlight: 'A Data Fiduciary shall, before processing any personal data of a child or a person with disability, obtain verifiable consent of the parent or lawful guardian... and shall not undertake tracking or targeted advertising.',
    keyObligations: [
      'Obtain verifiable parental consent prior to processing.',
      'STRICT BAN on behavioral tracking, profiling, or targeted advertising directed at children.',
      'STRICT BAN on any processing likely to cause detrimental effect on child\'s wellbeing.',
      'Exemptions may apply to specified educational/healthcare classes of fiduciaries as notified by Central Govt.'
    ],
    maxPenalty: 'Up to ₹200 Crore for failure to observe Section 9 obligations.',
    tags: ['Children', 'Minors', 'Parental Consent', 'Targeted Ads Ban', 'Profiling']
  },
  {
    sectionNumber: 'Section 10',
    title: 'Additional Obligations of Significant Data Fiduciary (SDF)',
    chapterName: 'Chapter II: Obligations of Data Fiduciary',
    simplifiedExplanation: 'Government designates SDFs based on risk/volume. SDFs must appoint an India-resident DPO, independent auditor, and conduct periodic DPIA.',
    legalTextHighlight: 'The Central Government may notify any Data Fiduciary as Significant Data Fiduciary... such SDF shall appoint a Data Protection Officer based in India, an Independent Data Auditor, and conduct Data Protection Impact Assessment.',
    keyObligations: [
      'Appoint a Data Protection Officer (DPO) residing in India who reports to Board of Directors.',
      'Appoint an Independent Data Auditor to audit compliance.',
      'Conduct periodic Data Protection Impact Assessment (DPIA) & periodic audits.',
      'SDF designation criteria: Volume & sensitivity of data, risk to national sovereignty, electoral democracy, public order.'
    ],
    maxPenalty: 'Up to ₹150 Crore for SDF non-compliance.',
    tags: ['SDF', 'DPO', 'DPIA', 'Independent Auditor', 'High Risk']
  },
  {
    sectionNumber: 'Section 11 - 14',
    title: 'Rights of Data Principal',
    chapterName: 'Chapter III: Rights and Duties of Data Principal',
    simplifiedExplanation: 'Data Principal has Right to Access Information, Right to Correction & Erasure, Right to Grievance Redressal, and Right to Nominate.',
    legalTextHighlight: 'The Data Principal shall have the right to obtain a summary of personal data processed, identities of third parties shared, right to correction/erasure, and right to nominate an individual in event of death/incapacity.',
    keyObligations: [
      'Right to summary of data & processing activities.',
      'Right to update, correct, complete, and erase personal data.',
      'Right to readily accessible grievance redressal mechanism provided by Fiduciary.',
      'Right to nominate another individual to exercise rights upon death or incapacity.'
    ],
    tags: ['Rights', 'Access', 'Correction', 'Erasure', 'Nomination']
  },
  {
    sectionNumber: 'Section 15',
    title: 'Duties of Data Principal',
    chapterName: 'Chapter III: Rights and Duties of Data Principal',
    simplifiedExplanation: 'Principals must comply with provisions, not furnish false details or make frivolous/false complaints.',
    legalTextHighlight: 'A Data Principal shall comply with the provisions of applicable laws... shall not register false or frivolous complaints with a Data Fiduciary or the Board, nor furnish false particulars or impersonate.',
    keyObligations: [
      'Do not impersonate another person when providing personal data.',
      'Do not suppress material information when giving data.',
      'Do not register false, malicious, or frivolous complaints.',
      'Penalty up to ₹10,000 for violation of duties!'
    ],
    maxPenalty: 'Up to ₹10,000 for failure to perform duties.',
    tags: ['Duties', 'No False Complaints', 'No Impersonation', 'Fine ₹10000']
  },
  {
    sectionNumber: 'Section 16',
    title: 'Transfer of Personal Data Outside India',
    chapterName: 'Chapter IV: Special Provisions',
    simplifiedExplanation: 'Cross-border data transfers allowed EXCEPT to countries or territories blacklisted/restricted by the Central Government.',
    legalTextHighlight: 'The Central Government may, by notification, restrict the transfer of personal data by a Data Fiduciary for processing to such country or territory outside India as may be specified.',
    keyObligations: [
      'Adopts a negative-list / blacklisting approach.',
      'If another sectoral regulation (e.g. RBI localization rules for payment data) mandates stricter local storage, that stricter law still applies.'
    ],
    tags: ['Cross-Border', 'Data Transfer', 'Blacklist', 'Global Operations']
  },
  {
    sectionNumber: 'Section 17',
    title: 'Exemptions',
    chapterName: 'Chapter IV: Special Provisions',
    simplifiedExplanation: 'Exemptions apply for crime investigation, legal claims, judicial functions, research/statistics, debt recovery, and State security/sovereignty.',
    legalTextHighlight: 'Provisions of this Act shall not apply where processing is necessary for enforcement of legal right, judicial functions, crime prevention, or by notified State instrumentalities in interest of security of State.',
    keyObligations: [
      'Court orders / enforcement of legal rights exempt from consent/notice rules.',
      'Notified state agencies exempt in interest of sovereignty, security of India, and public order.',
      'Research, archiving, or statistical purposes exempt if data is not used to take specific decisions regarding individuals.'
    ],
    tags: ['Exemptions', 'State Security', 'Court Orders', 'Research']
  },
  {
    sectionNumber: 'Section 27 - 33',
    title: 'Data Protection Board & Dispute Resolution',
    chapterName: 'Chapter V & VI: Board, Powers & Appeals',
    simplifiedExplanation: 'Establishes DPBI as an independent digital body with civil court powers. Can inquire into breaches, issue directions, accept Voluntary Undertakings, and levy penalties.',
    legalTextHighlight: 'The Central Government shall establish the Data Protection Board of India... Board functions digitally by design, inquires into data breaches, hears complaints, and may accept Voluntary Undertakings under Section 33.',
    keyObligations: [
      'DPBI functions digitally, accepting e-filings, virtual hearings.',
      'Appeals against Board orders go to Telecom Disputes Settlement and Appellate Tribunal (TDSAT) within 60 days.',
      'Section 33 allows Data Fiduciaries to give Voluntary Undertaking to modify compliance and pay agreed sums in lieu of prolonged inquiry.'
    ],
    tags: ['DPBI', 'Board', 'TDSAT', 'Voluntary Undertaking', 'Appeals']
  },
  {
    sectionNumber: 'Section 33',
    title: 'Voluntary Undertaking',
    chapterName: 'Chapter VI: Inquiries & Penalties',
    simplifiedExplanation: 'A Fiduciary can submit a written voluntary undertaking to correct lapses, stop processing, or compensate, halting formal penal proceedings.',
    legalTextHighlight: 'The Board may accept a voluntary undertaking submitted by any person at any stage of inquiry... such undertaking may include commitment to take or refrain from action, and pay specified sum.',
    keyObligations: [
      'Allows proactive remediation without full adversarial trial.',
      'If undertaking is breached, treated as non-compliance leading to full statutory penalties.'
    ],
    tags: ['Voluntary Undertaking', 'Settlement', 'Remediation', 'Section 33']
  }
];

export const PENALTY_SCHEDULE: PenaltyScheduleItem[] = [
  {
    offence: 'Failure to take reasonable security safeguards to prevent personal data breach',
    sectionRef: 'Section 8(5)',
    maxFine: 'Up to ₹250 Crore',
    maxFineAmountNumericCrores: 250,
    description: 'Levied when a Data Fiduciary fails to implement adequate technical/organizational safeguards resulting in a security incident or data leak.'
  },
  {
    offence: 'Failure to notify the Board and affected Data Principals of a personal data breach',
    sectionRef: 'Section 8(6)',
    maxFine: 'Up to ₹200 Crore',
    maxFineAmountNumericCrores: 200,
    description: 'Levied for suppressing data breach incidents or delaying mandatory notifications to DPBI and users.'
  },
  {
    offence: 'Non-compliance in relation to processing of personal data of children',
    sectionRef: 'Section 9',
    maxFine: 'Up to ₹200 Crore',
    maxFineAmountNumericCrores: 200,
    description: 'Levied for failure to obtain verifiable parental consent, tracking or behavioral ads directed at minors.'
  },
  {
    offence: 'Non-compliance with additional obligations of Significant Data Fiduciary',
    sectionRef: 'Section 10',
    maxFine: 'Up to ₹150 Crore',
    maxFineAmountNumericCrores: 150,
    description: 'Levied on designated SDFs failing to appoint DPO in India, independent auditor, or conduct periodic DPIA.'
  },
  {
    offence: 'Breach of duties by Data Principal',
    sectionRef: 'Section 15',
    maxFine: 'Up to ₹10,000',
    maxFineAmountNumericCrores: 0.0001,
    description: 'Levied on individuals who register false/frivolous complaints or furnish false particulars/impersonate.'
  },
  {
    offence: 'General Non-compliance with any other provision of Act or rules',
    sectionRef: 'Section 33 / Schedule 1(6)',
    maxFine: 'Up to ₹50 Crore',
    maxFineAmountNumericCrores: 50,
    description: 'Default penalty for statutory non-compliance not explicitly listed in other specific penalty heads.'
  }
];
