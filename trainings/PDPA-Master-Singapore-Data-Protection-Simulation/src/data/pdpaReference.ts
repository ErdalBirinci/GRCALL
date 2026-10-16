import { PdpaTopic } from '../types';

export const PDPA_TOPICS: PdpaTopic[] = [
  {
    id: 'bci-and-scope',
    title: 'Personal Data & BCI Scope',
    category: 'NRIC & Guidelines',
    shortSummary: 'What is covered by PDPA vs Business Contact Information (BCI).',
    detailedContent: `Personal Data is data, whether true or not, about an individual who can be identified from that data, or from that data and other information to which the organization has or is likely to have access.

Key Exclusions under Singapore Law:
1. Business Contact Information (BCI): Name, position title, business phone, business address, or business email address provided solely for business purposes is NOT covered by the Data Protection Provisions (Part 3 to 6).
2. Personal/Domestic Purposes: Data handled strictly by an individual for personal or domestic activities.
3. Employees acting in course of employment: Employees processing data for their employer are exempt personally, but the employer is held vicariously liable!
4. Public Sector Agencies: Government bodies are governed by the Public Sector (Governance) Act, not the PDPA (though contractors processing data for public agencies must comply with PDPA/contractual terms).`,
    sectionReference: 'PDPA Section 2 & Section 4',
    doAndDonts: [
      { do: 'Treat work email addresses used strictly for business outreach as BCI.', dont: 'Assume BCI allows you to send direct personal consumer spam.' },
      { do: 'Recognize that NRIC, personal mobile numbers, facial biometric data, and medical records are sensitive Personal Data.', dont: 'Collect full NRIC numbers unless required under law or necessary to establish identity to a high degree of fidelity.' }
    ]
  },
  {
    id: 'nric-guidelines',
    title: 'PDPC Advisory Guidelines on NRIC Numbers',
    category: 'NRIC & Guidelines',
    shortSummary: 'Strict rules on collecting, using, disclosing, and retaining NRIC numbers.',
    detailedContent: `Organizations generally MUST NOT collect, use, or disclose NRIC (National Registration Identity Card) numbers or copy the physical NRIC card unless:

1. Required under law: (e.g., Hotel check-in under Hotel Licensing Regulations, Employment records under Employment Act, Financial account opening under MAS Anti-Money Laundering Regulations, Private Security Industry Act).
2. Necessary to establish or verify identity to a HIGH DEGREE OF FIDELITY: Where failure to verify identity could pose significant safety or security risks (e.g., entering data centers, access to prescription drugs, high-value financial transfers).

Alternatives to NRIC:
- Partial NRIC (e.g., SXXXX567A) - masked display.
- Organization-issued User IDs, loyalty card numbers, email, or mobile phone numbers.
- Singpass QR authentication via Myinfo/Singpass API.`,
    sectionReference: 'PDPC Advisory Guidelines on NRIC (Updated 2019)',
    doAndDonts: [
      { do: 'Use alternative identifiers like mobile numbers, email, or partial NRIC (last 3 digits + letter) for lucky draws and visitor management.', dont: 'Retain physical NRIC cards at guard posts in exchange for visitor passes.' }
    ],
    maxPenalty: 'S$1,000,000 or 10% of annual Singapore turnover'
  },
  {
    id: 'ob-consent',
    title: '1. Consent Obligation',
    category: '11 Obligations',
    shortSummary: 'Organizations must obtain consent before collecting, using, or disclosing personal data.',
    detailedContent: `An organization must not collect, use, or disclose personal data about an individual unless the individual has given consent, or is deemed to have given consent under the PDPA.

Types of Consent:
1. Express Consent: Explicit opt-in action (e.g. checking an unselected checkbox, signing a form).
2. Deemed Consent by Conduct: Individual voluntarily provides data for a purpose reasonably clear to them (e.g. giving a business card to enter a contest).
3. Deemed Consent by Contractual Necessity: Required to fulfill a contract between individual and organization.
4. Deemed Consent by Notification: Organization notifies individual of intent, purpose, and reasonable opt-out period, and individual does not opt out within the timeframe.

Withdrawal of Consent: Individuals may withdraw consent at any time upon reasonable notice. Organizations must inform them of the consequences and cease collecting/using/disclosing upon withdrawal.`,
    sectionReference: 'PDPA Part 4, Sections 13 - 17',
    doAndDonts: [
      { do: 'Use pre-unselected checkboxes for marketing consent.', dont: 'Use pre-ticked opt-in boxes or force bundling of unrelated marketing consent as a condition of service.' }
    ]
  },
  {
    id: 'ob-purpose',
    title: '2. Purpose Limitation Obligation',
    category: '11 Obligations',
    shortSummary: 'Data may only be collected, used, or disclosed for purposes that a reasonable person would consider appropriate.',
    detailedContent: `Organizations may collect, use, or disclose personal data ONLY for purposes that a reasonable person would consider appropriate in the circumstances, and which the individual was informed of.

Key Rules:
- An organization cannot require an individual to consent to the collection, use, or disclosure of personal data beyond what is reasonable to provide the product or service.
- If a new purpose arises (e.g., selling customer analytics to 3rd party brokers), fresh consent MUST be obtained before processing!`,
    sectionReference: 'PDPA Section 18',
    doAndDonts: [
      { do: 'Specify exact, clear purposes in your privacy policy at the time of data collection.', dont: 'Use generic catch-all clauses like "We may use your data for any commercial purpose we deem fit."' }
    ]
  },
  {
    id: 'ob-notification',
    title: '3. Notification Obligation',
    category: '11 Obligations',
    shortSummary: 'Inform individuals of the purposes for collecting, using, or disclosing personal data.',
    detailedContent: `An organization must notify the individual of the purpose(s) for which it intends to collect, use, or disclose personal data on or before collecting the data.

Notification must include:
- The specific purpose(s) of processing.
- Contact details of the Data Protection Officer (DPO) or designated representative who can answer questions.
- Any 3rd parties to whom the personal data will be disclosed.`,
    sectionReference: 'PDPA Section 20',
    doAndDonts: [
      { do: 'Provide concise, prominent privacy notices at point of collection (web forms, app signups, paper forms).', dont: 'Bury notification clauses in 50-page fine print terms & conditions.' }
    ]
  },
  {
    id: 'ob-access-correction',
    title: '4. Access & Correction Obligation',
    category: '11 Obligations',
    shortSummary: 'Individuals have the right to request access to and correction of their personal data.',
    detailedContent: `Upon request, an organization MUST:
1. Access: Provide the individual with access to their personal data in the organization's possession or control, and information about how it was used or disclosed within the past 12 months.
2. Correction: Correct any error or omission in the personal data as soon as practicable and send corrected data to other organizations it was disclosed to within 1 year.

Exceptions to Access:
- Unreasonable burden or cost.
- Immediate threat to safety/health of another individual.
- Would reveal personal data about another individual without consent.
- Opinion data kept solely for evaluative purpose.
- Commercial confidential information that could harm business competitiveness.`,
    sectionReference: 'PDPA Sections 21 - 22 & Schedules 5 & 6',
    doAndDonts: [
      { do: 'Respond to Access/Correction requests within 30 calendar days (or notify requester of extension).', dont: 'Charge exorbitant fees to discourage individuals from exercising access rights.' }
    ]
  },
  {
    id: 'ob-accuracy',
    title: '5. Accuracy Obligation',
    category: '11 Obligations',
    shortSummary: 'Ensure personal data is accurate and complete if used to make decisions affecting the individual.',
    detailedContent: `An organization must make a reasonable effort to ensure that personal data collected is accurate and complete, especially if the data is likely to be used to make a decision that affects the individual, or is likely to be disclosed to another organization.`,
    sectionReference: 'PDPA Section 23',
    doAndDonts: [
      { do: 'Validate data inputs (e.g., verifying phone numbers or addresses) prior to financial credit checks or key decisions.', dont: 'Rely on outdated customer records without periodic review.' }
    ]
  },
  {
    id: 'ob-protection',
    title: '6. Protection Obligation',
    category: '11 Obligations',
    shortSummary: 'Make reasonable security arrangements to prevent unauthorized access, collection, use, disclosure, or risk.',
    detailedContent: `An organization MUST safeguard personal data in its possession or under its control by making reasonable security arrangements to prevent unauthorized access, collection, use, disclosure, copying, modification, disposal, or similar risks.

3 Pillars of Safeguards:
1. Administrative: DPO appointment, clear privacy policies, staff training, access control list (ACL).
2. Physical: Locked filing cabinets, clean desk policy, secure server rooms, CCTV monitoring.
3. Technical: Strong encryption (AES-256 in transit & at rest), multi-factor authentication (MFA), patch management, regular vulnerability scans.`,
    sectionReference: 'PDPA Section 24',
    doAndDonts: [
      { do: 'Enforce MFA and end-to-end encryption for all databases storing personal data.', dont: 'Store plain-text passwords or customer databases in public cloud S3 buckets.' },
    ],
    maxPenalty: 'Up to S$1,000,000 or 10% of annual Singapore turnover'
  },
  {
    id: 'ob-retention',
    title: '7. Retention Limitation Obligation',
    category: '11 Obligations',
    shortSummary: 'Cease retaining personal data when the legal or business purpose is no longer served.',
    detailedContent: `An organization must cease to retain its documents containing personal data, or remove the means by which the personal data can be associated with particular individuals (anonymization), as soon as it is reasonable to assume that:
1. The purpose for which that personal data was collected is no longer being served by retention; AND
2. Retention is no longer necessary for legal or business purposes.`,
    sectionReference: 'PDPA Section 25',
    doAndDonts: [
      { do: 'Establish clear Data Retention & Disposal Schedules (e.g. purge job application files after 1 year if unhired).', dont: 'Hoard customer data indefinitely "just in case we need it later".' }
    ]
  },
  {
    id: 'ob-transfer',
    title: '8. Transfer Limitation Obligation',
    category: '11 Obligations',
    shortSummary: 'Do not transfer personal data outside Singapore unless standard of protection is comparable to PDPA.',
    detailedContent: `An organization must NOT transfer any personal data to a country or territory outside Singapore EXCEPT in accordance with requirements prescribed under the PDPA to ensure that the transferred data will be accorded a standard of protection comparable to that under the PDPA.

Transfer Mechanisms:
1. Contractual clauses (Standard Contractual Clauses / SCCs) binding overseas recipient.
2. Binding Corporate Rules (BCRs) for intra-group transfers.
3. APEC Cross-Border Privacy Rules (CBPR) or Privacy Recognition for Processors (PRP) certification.
4. Explicit informed consent of the individual after warning of potential risks.`,
    sectionReference: 'PDPA Section 26 & Regulations 9 & 10',
    doAndDonts: [
      { do: 'Sign Standard Contractual Clauses (SCCs) before exporting data to overseas cloud vendors or offshore teams.', dont: 'Transfer Singapore resident databases to overseas servers without verifying recipient safeguards.' }
    ]
  },
  {
    id: 'ob-accountability',
    title: '9. Accountability Obligation',
    category: '11 Obligations',
    shortSummary: 'Implement data protection policies, appoint a DPO, and make DPO contact public.',
    detailedContent: `Organizations must develop and implement policies and practices necessary to meet PDPA obligations.

Key Requirements:
- Appoint one or more individuals as Data Protection Officer (DPO).
- Publish business contact information of the DPO publicly (e.g. on corporate website, ACRA filings).
- Conduct Data Protection Impact Assessments (DPIA) before launching new projects/technologies.
- Provide regular PDPA staff training.`,
    sectionReference: 'PDPA Sections 11 & 12',
    doAndDonts: [
      { do: 'Publish dpo@yourcompany.com on your website footer and register DPO details with ACRA.', dont: 'Leave the DPO role unassigned or secret.' }
    ]
  },
  {
    id: 'ob-breach-notification',
    title: '10. Data Breach Notification Obligation',
    category: '11 Obligations',
    shortSummary: 'Mandatory reporting of notifiable data breaches to PDPC within 3 calendar days.',
    detailedContent: `An organization MUST assess whether a data breach is NOTIFIABLE.

A data breach is NOTIFIABLE if it:
1. Results in, or is likely to result in, SIGNIFICANT HARM to affected individuals (e.g., leaks of financial data, NRIC, passwords, medical records, biometric data); OR
2. Is of a SIGNIFICANT SCALE (involves 500 or more individuals).

Reporting Timelines:
- Notify PDPC as soon as practicable, but NO LATER THAN 3 CALENDAR DAYS (72 hours) after assessing the breach to be notifiable.
- Notify affected individuals as soon as practicable if significant harm is likely, to allow them to take protective action (e.g. change passwords, block cards).`,
    sectionReference: 'PDPA Part 6A, Sections 26A - 26E',
    doAndDonts: [
      { do: 'Notify PDPC within 72 hours of assessing a notifiable breach.', dont: 'Attempt to cover up a data breach or delay reporting beyond 3 days.' }
    ],
    maxPenalty: 'S$1,000,000 fine + Criminal penalties for deliberate cover-ups'
  },
  {
    id: 'ob-portability',
    title: '11. Data Portability Obligation',
    category: '11 Obligations',
    shortSummary: 'Allow individuals to request transmission of their data to another organization.',
    detailedContent: `Upon request by an individual, an organization must transmit personal data in its possession or under its control to another organization in a commonly used machine-readable format.

Applies to data provided by the individual or generated by their activity in using the service.`,
    sectionReference: 'PDPA Part 6B, Sections 26F - 26K',
    doAndDonts: [
      { do: 'Provide exported data in standard formats like JSON or CSV.', dont: 'Refuse data portability requests to lock in customers.' }
    ]
  },
  {
    id: 'dnc-registry',
    title: 'Do Not Call (DNC) Registry Rules',
    category: 'DNC Rules',
    shortSummary: 'Checking DNC registers before sending telemarketing messages.',
    detailedContent: `The DNC Provisions under Part 9 of the PDPA protect individuals from receiving unsolicited telemarketing messages on Singapore phone numbers (+65).

3 DNC Registers:
1. No Voice Call Register
2. No Text Message Register (SMS, MMS, messaging apps like WhatsApp/Telegram used for telemarketing)
3. No Fax Message Register

Requirements for Telemarketers:
- Submit list of numbers to PDPC DNC Registry to check against the registers. DNC search results are valid for 30 CALENDAR DAYS.
- Identify the sender/organization sending the message clearly.
- Provide valid contact information.
- B2B Telemarketing Exception: Telemarketing messages sent purely to businesses (B2B) are EXEMPT from DNC rules, but personal consumer messages are strictly enforced!`,
    sectionReference: 'PDPA Part 9, Sections 36 - 48',
    doAndDonts: [
      { do: 'Filter customer lists through the PDPC DNC portal every 30 days before marketing campaigns.', dont: 'Send promotional SMS blasts to personal numbers without checking DNC or obtaining express opt-in.' }
    ],
    maxPenalty: 'Up to S$10,000 fine per offense per number for individuals/corporations'
  },
  {
    id: 'ai-guidelines',
    title: 'AI & Automated Decision Making',
    category: 'AI & Tech',
    shortSummary: 'PDPC Advisory Guidelines on the Use of Personal Data in AI Recommendation & Decision Systems.',
    detailedContent: `PDPC issued Advisory Guidelines on the Use of Personal Data in AI Recommendation and Decision Systems.

Key Principles:
1. Transparency & Explanation: Organizations using AI models trained on personal data must inform users of the role of AI in decisions affecting them.
2. Purpose Limitation in Training: Using customer personal data to train generative AI models requires consent, unless statistical/research exceptions or anonymization applies!
3. Synthetic & Anonymized Data: Organizations are strongly encouraged to anonymize datasets before model training to eliminate PDPA liability.`,
    sectionReference: 'PDPC Advisory Guidelines on AI Systems (2024)',
    doAndDonts: [
      { do: 'Anonymize customer datasets before uploading them into AI model training pipelines.', dont: 'Feed unencrypted customer NRICs or bank details into third-party public AI tools.' }
    ]
  }
];
