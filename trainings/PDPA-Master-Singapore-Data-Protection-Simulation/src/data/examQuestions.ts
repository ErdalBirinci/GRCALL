import { ExamQuestion } from '../types';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'eq-1',
    category: 'Scope & Definitions',
    difficulty: 'Basic',
    scenarioText: 'Lion City Bank receives an email from a corporate procurement manager at SingTel containing his business name, work job title, work email, and work direct phone number.',
    questionText: 'Under the Singapore PDPA, is this information considered Business Contact Information (BCI), and does it fall under the Data Protection Provisions?',
    options: [
      { id: 'opt-a', text: 'Yes, it is BCI and is EXEMPT from Parts 3 to 6 (Data Protection Provisions) of the PDPA.' },
      { id: 'opt-b', text: 'No, all email addresses and phone numbers are strictly protected and require express opt-in consent.' },
      { id: 'opt-c', text: 'It is BCI, but only if the person lives in Singapore for at least 180 days per year.' },
      { id: 'opt-d', text: 'It is protected personal data because job titles reveal individual seniority.' }
    ],
    correctOptionId: 'opt-a',
    explanation: 'Business Contact Information (BCI) provided solely for business purposes is explicitly excluded from the Data Protection Provisions under Section 2 and First Schedule of the PDPA.',
    pdpaSection: 'PDPA Section 2 & First Schedule'
  },
  {
    id: 'eq-2',
    category: 'NRIC Guidelines',
    difficulty: 'Intermediate',
    scenarioText: 'A neighborhood gym requires all gym members to present their physical NRIC card for gym staff to hold at the front desk while members use the treadmill.',
    questionText: 'Is holding physical NRIC cards as security collateral compliant with PDPC NRIC Guidelines?',
    options: [
      { id: 'opt-a', text: 'Yes, because the gym faces theft risks of gym equipment.' },
      { id: 'opt-b', text: 'No, organizations are strictly prohibited from retaining physical NRIC cards unless required by law.' },
      { id: 'opt-c', text: 'Yes, as long as members sign a liability waiver upon entry.' },
      { id: 'opt-d', text: 'Yes, provided the front desk cabinet has a physical padlock.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'PDPC Advisory Guidelines on NRIC explicitly prohibit organizations from retaining physical NRIC cards. Gyms can issue membership access cards or verify mobile numbers instead.',
    pdpaSection: 'PDPC Advisory Guidelines on NRIC (2019)'
  },
  {
    id: 'eq-3',
    category: '11 Obligations - Consent',
    difficulty: 'Intermediate',
    scenarioText: 'An online clothing store pre-checks a box on its payment checkout page: "[X] Sign me up for weekly promotional newsletters and share my details with credit card partners."',
    questionText: 'Is a pre-ticked checkbox considered valid express consent under Singapore PDPA?',
    options: [
      { id: 'opt-a', text: 'Yes, failure to uncheck the box implies Deemed Consent by Conduct.' },
      { id: 'opt-b', text: 'No, pre-ticked checkboxes or passive silence do NOT constitute valid express consent.' },
      { id: 'opt-c', text: 'Yes, provided the privacy policy is at least 20 pages long.' },
      { id: 'opt-d', text: 'Yes, for transaction amounts below S$100.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'PDPC guidelines state that silence or pre-selected opt-in checkboxes do not constitute valid affirmative consent under Section 14.',
    pdpaSection: 'PDPA Section 14 & PDPC Consent Advisory Guidelines'
  },
  {
    id: 'eq-4',
    category: '11 Obligations - Protection',
    difficulty: 'Advanced',
    scenarioText: 'A healthcare mobile application stores unencrypted patient medical consultation records in a publicly readable cloud storage bucket without password authentication.',
    questionText: 'Which core PDPA obligation has been directly violated by failing to secure cloud storage?',
    options: [
      { id: 'opt-a', text: 'Retention Limitation Obligation (Section 25)' },
      { id: 'opt-b', text: 'Protection Obligation (Section 24)' },
      { id: 'opt-c', text: 'Data Portability Obligation (Section 26F)' },
      { id: 'opt-d', text: 'Accuracy Obligation (Section 23)' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'Section 24 Protection Obligation mandates that organizations make reasonable security arrangements to prevent unauthorized access, disclosure, or risk to personal data.',
    pdpaSection: 'PDPA Section 24'
  },
  {
    id: 'eq-5',
    category: 'Breach Notification',
    difficulty: 'Expert',
    scenarioText: 'On Monday at 09:00 AM, a logistics firm confirms a ransomware breach that compromised NRIC numbers, home addresses, and bank accounts of 1,200 individuals.',
    questionText: 'By when must the firm notify the PDPC, and what is the statutory deadline threshold?',
    options: [
      { id: 'opt-a', text: 'Must notify PDPC within 14 business days.' },
      { id: 'opt-b', text: 'Must notify PDPC as soon as practicable, but no later than 3 calendar days (72 hours) after confirming the breach.' },
      { id: 'opt-c', text: 'No notification is required if the firm pays the ransomware fee.' },
      { id: 'opt-d', text: 'Must notify within 30 days during the annual tax reporting window.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'Under PDPA Section 26C, a data breach affecting 500+ individuals or causing significant harm MUST be reported to PDPC within 3 calendar days of assessment.',
    pdpaSection: 'PDPA Section 26C'
  },
  {
    id: 'eq-6',
    category: 'DNC Registry',
    difficulty: 'Intermediate',
    scenarioText: 'A real estate agency filters its telephone list through the PDPC DNC Registry portal on January 10th. It wants to make telemarketing calls using those exact same results on February 25th (46 days later).',
    questionText: 'Can the real estate agency legally rely on the January 10th DNC search results on February 25th?',
    options: [
      { id: 'opt-a', text: 'Yes, DNC portal checks are valid for 60 calendar days.' },
      { id: 'opt-b', text: 'No, DNC portal search results are strictly valid for only 30 calendar days. A fresh check is required.' },
      { id: 'opt-c', text: 'Yes, provided calls are made between 09:00 AM and 06:00 PM.' },
      { id: 'opt-d', text: 'Yes, real estate is exempt from DNC legislation.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'Under PDPA Section 43, search results obtained from the DNC Registry portal are valid for 30 calendar days from the date of the check.',
    pdpaSection: 'PDPA Section 43'
  },
  {
    id: 'eq-7',
    category: 'Transfer Limitation',
    difficulty: 'Advanced',
    scenarioText: 'A Singapore tech startup wants to transfer customer database backups to a third-party server located in a foreign country with no privacy legislation.',
    questionText: 'What must the startup implement before making the cross-border data transfer under Section 26?',
    options: [
      { id: 'opt-a', text: 'Execute Standard Contractual Clauses (SCCs) ensuring recipient provides comparable protection standard.' },
      { id: 'opt-b', text: 'Obtain verbal approval from a local precinct police officer.' },
      { id: 'opt-c', text: 'No action needed because cloud backups are always exempt.' },
      { id: 'opt-d', text: 'Inform PDPC via postal mail 6 months in advance.' }
    ],
    correctOptionId: 'opt-a',
    explanation: 'Section 26 Transfer Limitation Obligation requires legally enforceable obligations (e.g. SCCs, BCRs) ensuring a standard of protection comparable to PDPA.',
    pdpaSection: 'PDPA Section 26 & Regulations 9 & 10'
  },
  {
    id: 'eq-8',
    category: '11 Obligations - Retention',
    difficulty: 'Intermediate',
    scenarioText: 'An e-commerce merchant retains full credit card details and residential addresses of inactive users who closed their accounts 10 years ago, claiming "we might need it for research someday".',
    questionText: 'Does this violate the Retention Limitation Obligation under PDPA Section 25?',
    options: [
      { id: 'opt-a', text: 'No, organizations can hold personal data indefinitely if original consent was given.' },
      { id: 'opt-b', text: 'Yes, organizations MUST cease retaining personal data as soon as the purpose is no longer served and retention is no longer necessary for legal/business purposes.' },
      { id: 'opt-c', text: 'No, retention limits only apply to physical paper files.' },
      { id: 'opt-d', text: 'Yes, but only if the user submits a notarized letter.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'Section 25 mandates destroying or anonymizing personal data as soon as the original purpose ceases and no legal/business reason exists.',
    pdpaSection: 'PDPA Section 25'
  },
  {
    id: 'eq-9',
    category: 'Access & Correction',
    difficulty: 'Intermediate',
    scenarioText: 'An individual submits a written request under Section 21 requesting access to all personal data held by a retailer, as well as an account of how it was disclosed in the past 12 months.',
    questionText: 'What is the standard statutory timeframe for the organization to respond to this Access Request?',
    options: [
      { id: 'opt-a', text: 'Within 7 calendar days.' },
      { id: 'opt-b', text: 'Within 30 calendar days (or provide written extension notice with reasons).' },
      { id: 'opt-c', text: 'Within 90 business days.' },
      { id: 'opt-d', text: 'Access requests are optional for private businesses.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'PDPA Section 21 and Access Regulations specify a 30 calendar day window to fulfill access requests or notify the requester of the extension.',
    pdpaSection: 'PDPA Section 21'
  },
  {
    id: 'eq-10',
    category: 'Accountability & DPO',
    difficulty: 'Basic',
    scenarioText: 'A newly incorporated Singapore SME has 15 employees. Management decides not to assign any DPO duties because "we are too small for compliance".',
    questionText: 'Is appointing a Data Protection Officer (DPO) mandatory for all organizations regardless of size in Singapore?',
    options: [
      { id: 'opt-a', text: 'Yes, ALL organizations operating in Singapore must designate at least one DPO and make their contact details publicly available.' },
      { id: 'opt-b', text: 'No, DPO appointment only applies to companies with over 500 employees.' },
      { id: 'opt-c', text: 'No, DPOs are only required for government ministries.' },
      { id: 'opt-d', text: 'Yes, but only if the company is listed on the Singapore Exchange (SGX).' }
    ],
    correctOptionId: 'opt-a',
    explanation: 'Under PDPA Section 11(3), every organization MUST designate one or more individuals to be responsible for compliance (DPO) and publish their contact info.',
    pdpaSection: 'PDPA Section 11(3)'
  },
  {
    id: 'eq-11',
    category: 'Enforcement & Penalties',
    difficulty: 'Expert',
    scenarioText: 'A major retail conglomerate with S$80 Million annual Singapore turnover suffers a catastrophic data breach due to gross negligence, leaking 300,000 credit card profiles.',
    questionText: 'What is the maximum financial penalty PDPC can impose under Section 48J for organizations with annual turnover exceeding S$10 Million?',
    options: [
      { id: 'opt-a', text: 'Up to S$100,000 fixed fine.' },
      { id: 'opt-b', text: 'Up to 10% of the organization\'s annual turnover in Singapore, or S$1,000,000, whichever is higher.' },
      { id: 'opt-c', text: 'Up to S$500,000 fine.' },
      { id: 'opt-d', text: 'PDPC cannot issue monetary penalties.' }
    ],
    correctOptionId: 'opt-b',
    explanation: 'PDPA Section 48J establishes a maximum financial penalty cap of up to 10% of annual Singapore turnover (for turnover > S$10M) or S$1 Million.',
    pdpaSection: 'PDPA Section 48J'
  },
  {
    id: 'eq-12',
    category: 'AI & Generative AI',
    difficulty: 'Advanced',
    scenarioText: 'A staff member copies 2,000 unredacted patient medical histories into a free public online generative AI tool to draft medical summaries.',
    questionText: 'Why does this violate the PDPA under PDPC Advisory Guidelines on AI?',
    options: [
      { id: 'opt-a', text: 'Public AI tools store and process prompt inputs on third-party servers, causing unauthorized disclosure and cross-border transfer.' },
      { id: 'opt-b', text: 'Generative AI is completely banned in Singapore.' },
      { id: 'opt-c', text: 'Medical summaries can only be typed in Microsoft Word.' },
      { id: 'opt-d', text: 'It is compliant as long as the AI response is printed out.' }
    ],
    correctOptionId: 'opt-a',
    explanation: 'Pasting unanonymized personal data into public AI services exposes the data to third-party server logging and model retraining without consent or safeguards.',
    pdpaSection: 'PDPC Advisory Guidelines on AI Systems (2024)'
  }
];
