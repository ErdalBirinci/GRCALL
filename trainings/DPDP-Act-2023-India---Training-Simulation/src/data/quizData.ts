import { ExamQuestion } from '../types';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    scenario: 'A cloud analytics company in Singapore processes customer telemetry data collected online from users residing in Bengaluru, Karnataka.',
    question: 'Does the DPDP Act 2023 apply to this Singapore company under Section 3(b)?',
    options: [
      { id: 'a', text: 'Yes, because data processing outside India is covered if it relates to offering goods/services to Data Principals in India.' },
      { id: 'b', text: 'No, because the processing entity has no physical office registered in India.' },
      { id: 'c', text: 'No, because foreign cloud companies are totally exempt from Indian cyber laws.' },
      { id: 'd', text: 'Only if the company voluntarily registers with the Ministry of Corporate Affairs.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 3(b) gives DPDP Act 2023 extraterritorial applicability for processing outside India connected with offering goods/services to Data Principals in India.',
    actSection: 'Section 3(b)'
  },
  {
    id: 2,
    scenario: 'An e-commerce mobile app displays a registration form with pre-ticked checkboxes agreeing to data sharing for third-party marketing.',
    question: 'Is this consent valid under Section 6(1) of DPDP Act 2023?',
    options: [
      { id: 'a', text: 'Yes, pre-ticked checkboxes are considered implied consent under Indian law.' },
      { id: 'b', text: 'No, consent must be free, specific, informed, unconditional, and unambiguous with clear affirmative action.' },
      { id: 'c', text: 'Yes, provided the privacy policy is accessible in the app footer.' },
      { id: 'd', text: 'Only if the user is above 21 years of age.' }
    ],
    correctOptionId: 'b',
    explanation: 'Section 6(1) mandates clear affirmative action (opt-in). Pre-ticked checkboxes, dark patterns, and bundled consent are explicitly invalid.',
    actSection: 'Section 6(1)'
  },
  {
    id: 3,
    scenario: 'A fintech app user in Tamil Nadu wants to read the privacy notice in Tamil instead of English.',
    question: 'What obligation does Section 5(3) place on the Data Fiduciary regarding language options?',
    options: [
      { id: 'a', text: 'The Fiduciary can charge an additional fee for non-English notices.' },
      { id: 'b', text: 'The Fiduciary MUST give the Data Principal the option to view the notice in English or any 22 Eighth Schedule languages.' },
      { id: 'c', text: 'Notice is required strictly in English and Hindi only.' },
      { id: 'd', text: 'Language options are optional and left to the developer discretion.' }
    ],
    correctOptionId: 'b',
    explanation: 'Section 5(3) mandates that the Data Principal must be given the option to access the notice in English or any of the 22 languages specified in the Eighth Schedule to the Constitution.',
    actSection: 'Section 5(3)'
  },
  {
    id: 4,
    scenario: 'A hospital processes patient blood group and emergency contact details during a multi-vehicle highway crash without obtaining fresh consent.',
    question: 'Is this processing lawful under Section 7 of DPDP Act 2023?',
    options: [
      { id: 'a', text: 'Yes, Section 7(d) permits processing for medical emergencies or threats to life/health as a Certain Legitimate Use.' },
      { id: 'b', text: 'No, processing without prior written consent is punishable by 5 years imprisonment.' },
      { id: 'c', text: 'Only if approved by a Judicial Magistrate within 24 hours.' },
      { id: 'd', text: 'No, hospitals must always wait for written consent from next of kin.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 7(d) permits processing personal data without consent for medical emergencies involving threat to life or immediate health of the Data Principal or another individual.',
    actSection: 'Section 7(d)'
  },
  {
    id: 5,
    scenario: 'An online gaming startup designs an app targeting 12-year-old children in India and serves behavioral targeted ads based on gameplay.',
    question: 'Which statutory provision is violated and what is the maximum penalty cap under Schedule 1?',
    options: [
      { id: 'a', text: 'Section 9 is violated; Fine up to ₹200 Crore under Schedule 1 Item 3.' },
      { id: 'b', text: 'Section 4 is violated; Fine up to ₹10,000.' },
      { id: 'c', text: 'Section 15 is violated; Fine up to ₹50 Crore.' },
      { id: 'd', text: 'No violation if the app is free to play.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 9 prohibits behavioral tracking and targeted advertising directed at children (<18 years). Schedule 1 Item 3 specifies a penalty up to ₹200 Crore for Section 9 breaches.',
    actSection: 'Section 9 & Schedule 1(3)'
  },
  {
    id: 6,
    scenario: 'A data subject "Ananya" wants to update her changed home address and correct her phone number held by her bank.',
    question: 'Which statutory right under DPDP Act 2023 empowers Ananya to demand this update?',
    options: [
      { id: 'a', text: 'Right to Correction, Completion, Updating and Erasure under Section 12.' },
      { id: 'b', text: 'Right to Nominate under Section 14.' },
      { id: 'c', text: 'Right to Grievance Redressal under Section 13.' },
      { id: 'd', text: 'Right to Compensation under IT Act Section 43A.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 12 grants the Data Principal the statutory right to correction, completion, updating, and erasure of personal data.',
    actSection: 'Section 12'
  },
  {
    id: 7,
    scenario: 'A disgruntled individual submits 100 false, fabricated data breach complaints against a rival business using stolen identities.',
    question: 'What duty is breached under Section 15 and what maximum fine can DPBI impose on the complainant?',
    options: [
      { id: 'a', text: 'Breach of Section 15 duties (no false/frivolous complaints or impersonation); Penalty up to ₹10,000.' },
      { id: 'b', text: 'Breach of Section 8; Penalty up to ₹250 Crore.' },
      { id: 'c', text: 'Breach of Section 10; Penalty up to ₹150 Crore.' },
      { id: 'd', text: 'No fine can be imposed on individuals under DPDP Act.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 15 establishes duties of Data Principals not to impersonate, suppress info, or register false/frivolous complaints. Schedule 1 Item 5 sets a fine up to ₹10,000.',
    actSection: 'Section 15 & Schedule 1(5)'
  },
  {
    id: 8,
    scenario: 'A major payment aggregator leaves a cloud database bucket open, exposing 1 Million credit card transactions. They fail to institute basic encryption.',
    question: 'What is the MAXIMUM statutory penalty cap under Schedule 1 Item 1 for failing to take reasonable security safeguards?',
    options: [
      { id: 'a', text: 'Up to ₹250 Crore.' },
      { id: 'b', text: 'Up to ₹200 Crore.' },
      { id: 'c', text: 'Up to ₹100 Crore.' },
      { id: 'd', text: 'Up to ₹50 Crore.' }
    ],
    correctOptionId: 'a',
    explanation: 'Schedule 1 Item 1 prescribes the highest statutory penalty in the DPDP Act 2023: Up to ₹250 Crore for failure to take reasonable security safeguards under Section 8(5).',
    actSection: 'Section 8(5) & Schedule 1(1)'
  },
  {
    id: 9,
    scenario: 'Following a personal data breach, a Data Fiduciary notifies the Data Protection Board of India (DPBI) but intentionally hides the breach from affected users.',
    question: 'Does this comply with Section 8(6) of the Act?',
    options: [
      { id: 'a', text: 'No, Section 8(6) MANDATES notifying BOTH the Board AND each affected Data Principal.' },
      { id: 'b', text: 'Yes, notifying DPBI is sufficient under Indian law.' },
      { id: 'c', text: 'Yes, provided the breach affects fewer than 1 Million users.' },
      { id: 'd', text: 'Only if approved by CERT-In.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 8(6) explicitly requires the Data Fiduciary to intimate the personal data breach to BOTH the Data Protection Board AND each affected Data Principal.',
    actSection: 'Section 8(6)'
  },
  {
    id: 10,
    scenario: 'The Central Government notifies a large social media platform with 100 Million Indian users as a "Significant Data Fiduciary" (SDF).',
    question: 'Where MUST the designated Data Protection Officer (DPO) of this SDF be based under Section 10(2)(a)?',
    options: [
      { id: 'a', text: 'The DPO MUST be based in India.' },
      { id: 'b', text: 'The DPO can be located anywhere globally as long as they respond to emails.' },
      { id: 'c', text: 'The DPO must be located in the Silicon Valley headquarters.' },
      { id: 'd', text: 'SDFs do not require a DPO under Indian law.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 10(2)(a) mandates that a Significant Data Fiduciary must appoint a Data Protection Officer who is BASED IN INDIA.',
    actSection: 'Section 10(2)(a)'
  },
  {
    id: 11,
    scenario: 'An Indian cloud startup transfers customer data to a server in France for AI model training.',
    question: 'How does Section 16 govern cross-border data transfers under DPDP Act 2023?',
    options: [
      { id: 'a', text: 'Transfers are permitted unless the Central Government explicitly restricts/blacklists the country/territory.' },
      { id: 'b', text: 'Transfers outside India are totally banned in all circumstances.' },
      { id: 'c', text: 'Prior written permission from DPBI is required for every individual payload.' },
      { id: 'd', text: 'Data can only be sent to SAARC countries.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 16 adopts a negative-list / blacklisting model where transfers are allowed to foreign territories unless restricted by Central Government notification.',
    actSection: 'Section 16'
  },
  {
    id: 12,
    scenario: 'A law enforcement agency accesses digital personal data under a court warrant to investigate a serious criminal offense.',
    question: 'Is this processing exempt from DPDP consent and notice requirements under Section 17?',
    options: [
      { id: 'a', text: 'Yes, Section 17 provides explicit exemptions for court orders, crime prevention, and judicial functions.' },
      { id: 'b', text: 'No, law enforcement must obtain written consent from the suspect first.' },
      { id: 'c', text: 'Only if the suspect is a foreign national.' },
      { id: 'd', text: 'No, police must pay a statutory fee to DPBI before accessing data.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 17 exempts processing necessary for enforcement of legal rights, judicial functions, or investigation/prevention of offenses from general consent/notice provisions.',
    actSection: 'Section 17'
  },
  {
    id: 13,
    scenario: 'During an inquiry into data security lapses, a Data Fiduciary offers a written proposal under Section 33 to modify its security systems and pay an agreed sum.',
    question: 'What is this mechanism called under the DPDP Act 2023?',
    options: [
      { id: 'a', text: 'Voluntary Undertaking under Section 33.' },
      { id: 'b', text: 'Plea Bargaining under CrPC.' },
      { id: 'c', text: 'Compulsory Acquisition.' },
      { id: 'd', text: 'Statutory Immunity Waiver.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 33 empowers the Board to accept a Voluntary Undertaking submitted by any person at any stage of inquiry to resolve compliance issues.',
    actSection: 'Section 33'
  },
  {
    id: 14,
    scenario: 'An aggrieved company wants to appeal an adverse penalty order passed by the Data Protection Board of India (DPBI).',
    question: 'Which appellate body hears appeals against DPBI orders under Section 29?',
    options: [
      { id: 'a', text: 'Telecom Disputes Settlement and Appellate Tribunal (TDSAT).' },
      { id: 'b', text: 'National Company Law Tribunal (NCLT).' },
      { id: 'c', text: 'Supreme Court directly without intermediate appeal.' },
      { id: 'd', text: 'Central Administrative Tribunal (CAT).' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 29 specifies that appeals against DPBI orders go to the Telecom Disputes Settlement and Appellate Tribunal (TDSAT) within 60 days.',
    actSection: 'Section 29'
  },
  {
    id: 15,
    scenario: 'A Data Fiduciary collects user location data for a ride-hailing service. Once the ride completes and accounting is settled, the user withdraws consent.',
    question: 'What is the Data Fiduciary mandated to do with the location data under Section 8(7)?',
    options: [
      { id: 'a', text: 'Erase the personal data unless retention is required by another applicable law.' },
      { id: 'b', text: 'Keep storing the data forever for future marketing.' },
      { id: 'c', text: 'Sell the data to third-party ad networks.' },
      { id: 'd', text: 'Transfer the data to a backup tape without deletion.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 8(7) mandates erasure of personal data upon consent withdrawal or when the specified purpose is no longer being served, unless retention is required under applicable law.',
    actSection: 'Section 8(7)'
  },
  {
    id: 16,
    scenario: 'A company contracts a third-party IT vendor to process payroll data for its employees.',
    question: 'In DPDP Act 2023 terminology, what is the role of the IT vendor under Section 2(i)?',
    options: [
      { id: 'a', text: 'Data Processor (processing data on behalf of the Data Fiduciary under a valid contract).' },
      { id: 'b', text: 'Significant Data Fiduciary.' },
      { id: 'c', text: 'Data Principal.' },
      { id: 'd', text: 'Consent Manager.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 2(i) defines "Data Processor" as any person who processes personal data on behalf of a Data Fiduciary pursuant to a valid contract.',
    actSection: 'Section 2(i)'
  },
  {
    id: 17,
    scenario: 'A company determines how and why customer data is collected, while hiring an agency to process the records.',
    question: 'Which entity is defined as responsible for determining the purpose and means of processing under Section 2(i)?',
    options: [
      { id: 'a', text: 'Data Fiduciary.' },
      { id: 'b', text: 'Data Processor.' },
      { id: 'c', text: 'Consent Manager.' },
      { id: 'd', text: 'Data Principal.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 2(i) defines "Data Fiduciary" as any person who alone or in conjunction with others determines the purpose and means of processing personal data.',
    actSection: 'Section 2(i)'
  },
  {
    id: 18,
    scenario: 'A citizen "Rohan" wants to designate his sister to exercise his data protection rights in the event of his death or physical incapacity.',
    question: 'Which statutory right under Section 14 grants Rohan this power?',
    options: [
      { id: 'a', text: 'Right to Nominate.' },
      { id: 'b', text: 'Right to Erasure.' },
      { id: 'c', text: 'Right to Grievance Redressal.' },
      { id: 'd', text: 'Right to Assignment.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 14 grants the Data Principal the statutory Right to Nominate an individual who shall exercise rights in event of death or incapacity of the Data Principal.',
    actSection: 'Section 14'
  },
  {
    id: 19,
    scenario: 'An interoperable platform registered with DPBI enables users to manage, review, and revoke consent across multiple Data Fiduciaries through a single dashboard.',
    question: 'What is this entity defined as under Section 6(7)?',
    options: [
      { id: 'a', text: 'Consent Manager.' },
      { id: 'b', text: 'Data Processor.' },
      { id: 'c', text: 'Data Auditor.' },
      { id: 'd', text: 'Significant Fiduciary.' }
    ],
    correctOptionId: 'a',
    explanation: 'Section 6(7) & 6(8) define a "Consent Manager" as an entity registered with the Board that acts as a single point of contact to enable a Data Principal to give, manage, review, and withdraw consent.',
    actSection: 'Section 6(7)'
  },
  {
    id: 20,
    scenario: 'The Central Government establishes the Data Protection Board of India (DPBI) to enforce compliance and hear data breach complaints.',
    question: 'What is the nature and operating framework of the Data Protection Board of India (DPBI) established under Chapter V?',
    options: [
      { id: 'a', text: 'An independent body functioning "Digital by Design", with powers of a Civil Court to inquire into breaches and levy penalties.' },
      { id: 'b', text: 'A criminal court that can sentence violators to mandatory 10-year prison terms.' },
      { id: 'c', text: 'A private trade association with no statutory enforcement powers.' },
      { id: 'd', text: 'A division of the Income Tax department.' }
    ],
    correctOptionId: 'a',
    explanation: 'Chapter V establishes DPBI as an independent digital body with civil court powers to hear complaints, inquire into personal data breaches, and levy statutory penalties.',
    actSection: 'Chapter V (Section 27-28)'
  }
];
