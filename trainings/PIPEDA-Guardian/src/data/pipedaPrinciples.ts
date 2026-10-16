import { PipedaPrincipleInfo } from '../types';

export const PIPEDA_PRINCIPLES: PipedaPrincipleInfo[] = [
  {
    number: 1,
    id: 'accountability',
    name: 'Accountability',
    summary: 'An organization is responsible for personal information under its control and must designate an individual(s) accountable for compliance.',
    fullDetails: 'Under Principle 4.1, organizations must appoint a designated Privacy Officer (or team) responsible for PIPEDA oversight. Accountability also extends to personal information transferred to third parties for processing (e.g. cloud hosting, payroll, vendors). Organizations must use contractual or other means to provide a comparable level of protection while the information is being processed.',
    keyRequirements: [
      'Designate a Chief Privacy Officer (CPO) or designated compliance lead.',
      'Implement policies and practices to give effect to the 10 principles.',
      'Establish procedures for receiving and responding to privacy inquiries and complaints.',
      'Ensure third-party vendors sign legally binding data protection agreements (DPAs).'
    ],
    commonMistakes: [
      'Assuming third-party vendors are solely responsible if a breach occurs at their cloud facility.',
      'Failing to publish the contact details of the designated Privacy Officer.'
    ],
    opcExample: 'OPC Case Finding #2018-004: An online retailer was held accountable for customer credit card data leaked by an outsourced marketing platform because the retailer failed to conduct due diligence and require contractual safeguards.',
    badgeIcon: '🛡️'
  },
  {
    number: 2,
    id: 'identifying_purposes',
    name: 'Identifying Purposes',
    summary: 'The purposes for which personal information is collected must be identified at or before the time the information is collected.',
    fullDetails: 'Principle 4.2 dictates that organizations must explicitly state why personal information is needed before or at the moment of collection. If a new purpose arises later, consent must be re-obtained before using the data for that new purpose.',
    keyRequirements: [
      'Document all collection purposes clearly in plain language.',
      'Specify purposes to the individual orally, in writing, or digitally prior to collection.',
      'Re-obtain express consent before using existing data for a brand-new commercial purpose.'
    ],
    commonMistakes: [
      'Using vague phrases like "for general promotional purposes or operational improvements".',
      'Bundling unrelated collection purposes into a single required checkbox.'
    ],
    opcExample: 'OPC Finding: A telecommunications company collected SIN numbers for identity verification when selling prepaid phones, even though SIN is legally restricted to tax/credit reporting purposes.',
    badgeIcon: '🎯'
  },
  {
    number: 3,
    id: 'consent',
    name: 'Consent',
    summary: 'The knowledge and consent of the individual are required for the collection, use, or disclosure of personal information, except where inappropriate.',
    fullDetails: 'Principle 4.3 is the bedrock of PIPEDA. Consent must be meaningful—meaning individuals must understand what they are consenting to. Express consent (explicit opt-in) is required for sensitive data (health, financial, biometric, children’s data) or when uses fall outside reasonable expectations. Implied consent is acceptable only when information is non-sensitive and within reasonable expectation.',
    keyRequirements: [
      'Express consent required for sensitive personal information.',
      'Provide clear, unbundled opt-in/opt-out mechanisms.',
      'Allow individuals to withdraw consent at any time, subject to legal/contractual restrictions.'
    ],
    commonMistakes: [
      'Using pre-checked consent boxes for sensitive health or financial data.',
      'Requiring consent for secondary marketing as a condition for supplying a basic product or service.'
    ],
    opcExample: 'OPC Joint Investigation into Tim Hortons App: The app continuously tracked user location every few minutes, even when closed. The OPC ruled that implied consent was invalid because the extent of tracking exceeded reasonable expectations.',
    badgeIcon: '✍️'
  },
  {
    number: 4,
    id: 'limiting_collection',
    name: 'Limiting Collection',
    summary: 'Collection of personal information must be limited to that which is necessary for the purposes identified by the organization.',
    fullDetails: 'Principle 4.4 prevents data hoarding ("collecting just in case"). Information must be collected by fair and lawful means, without misleading or deceiving individuals about the reasons for collection.',
    keyRequirements: [
      'Collect only the minimal data points necessary to fulfill the identified purpose.',
      'Do not deceive or mislead individuals during data capture.',
      'Audit signup forms regularly to strip out non-essential mandatory fields.'
    ],
    commonMistakes: [
      'Making date of birth or driver’s license mandatory for simple e-commerce checkouts.',
      'Scraping public social media profiles without lawful authority.'
    ],
    opcExample: 'OPC Case Finding: A car rental agency required customers to provide their social insurance number (SIN) to rent a vehicle. The OPC ruled this violated Principle 4.4 as SIN was unnecessary for vehicle rental contracts.',
    badgeIcon: '🔍'
  },
  {
    number: 5,
    id: 'limiting_use_disclosure_retention',
    name: 'Limiting Use, Disclosure & Retention',
    summary: 'Personal information shall not be used or disclosed for purposes other than those for which it was collected, except with consent or as required by law.',
    fullDetails: 'Principle 4.5 specifies that data cannot be repurposed, sold, or shared without fresh consent unless specific statutory exemptions apply (e.g. subpoena, law enforcement warrant). Furthermore, information should be retained only as long as necessary to fulfill the original purpose, then securely destroyed or anonymized.',
    keyRequirements: [
      'Maintain retention schedules for all customer and employee files.',
      'Securely destroy, erase, or anonymize personal data when retention period expires.',
      'Never disclose personal information to external marketers without explicit consent.'
    ],
    commonMistakes: [
      'Indefinite retention of inactive user accounts "just in case they return".',
      'Sharing customer email lists with affiliate business partners without opt-in.'
    ],
    opcExample: 'OPC Finding: An e-learning platform kept student credit card info and passwords for 7 years after account cancellation. Following a breach, OPC found the retention period violated Principle 4.5.',
    badgeIcon: '⏳'
  },
  {
    number: 6,
    id: 'accuracy',
    name: 'Accuracy',
    summary: 'Personal information must be as accurate, complete, and up-to-date as is necessary for the purposes for which it is to be used.',
    fullDetails: 'Principle 4.6 ensures that personal information used to make decisions about an individual (e.g. credit approvals, employment evaluations, insurance claims) is accurate and complete to prevent unfair harm.',
    keyRequirements: [
      'Update records when notified of changes by the individual.',
      'Ensure high accuracy standards for data used in credit scoring or background checks.',
      'Minimize the use of outdated assumptions or unverified third-party data.'
    ],
    commonMistakes: [
      'Failing to update corrected address or credit history prior to transmitting reports to third parties.'
    ],
    opcExample: 'OPC Investigation: A credit reporting agency failed to update a discharge of bankruptcy notice, causing a consumer to be wrongfully denied a mortgage loan.',
    badgeIcon: '🎯'
  },
  {
    number: 7,
    id: 'safeguards',
    name: 'Safeguards',
    summary: 'Personal information must be protected by security safeguards appropriate to the sensitivity of the information.',
    fullDetails: 'Principle 4.7 requires physical (locked cabinets), organizational (employee access limits, training), and technological (encryption, multi-factor authentication) safeguards to protect data against loss, theft, unauthorized access, or modification.',
    keyRequirements: [
      'Encrypt sensitive data at rest and in transit.',
      'Role-based access controls (RBAC) so staff access only needed records.',
      'Conduct regular vulnerability assessments and employee security awareness training.'
    ],
    commonMistakes: [
      'Storing passwords in plain text or using weak hashing algorithms.',
      'Leaving unencrypted backup drives in unlocked employee vehicles.'
    ],
    opcExample: 'OPC Investigation into Desjardins Data Theft: A malicious employee exfiltrated personal info of 9.7 million members over 26 months. OPC found systemic gaps in access controls and monitoring safeguards.',
    badgeIcon: '🔒'
  },
  {
    number: 8,
    id: 'openness',
    name: 'Openness',
    summary: 'Organizations must make specific information about their personal information management policies readily available to individuals.',
    fullDetails: 'Principle 4.8 mandates that privacy policies must be clear, understandable, and easily accessible without requiring special effort or technical jargon.',
    keyRequirements: [
      'Publish a comprehensive Privacy Policy in clear, non-legalese language.',
      'Include Privacy Officer contact details, access request procedures, and complaint steps.',
      'Disclose what types of personal data are collected and shared with third parties.'
    ],
    commonMistakes: [
      'Hiding privacy policies behind 50-page terms of service agreements.',
      'Providing outdated contact information for privacy inquiries.'
    ],
    opcExample: 'OPC Report: An app provider was penalized for requiring users to write a physical letter to a PO Box in another province just to read the full data collection notice.',
    badgeIcon: '📖'
  },
  {
    number: 9,
    id: 'individual_access',
    name: 'Individual Access',
    summary: 'Upon request, an individual shall be informed of the existence, use, and disclosure of their personal information and given access to it.',
    fullDetails: 'Principle 4.9 gives individuals the right to challenge the accuracy and completeness of their data and have it amended. Organizations MUST respond to access requests within 30 calendar days at minimal or no cost.',
    keyRequirements: [
      'Respond to Subject Access Requests (SAR) within 30 days.',
      'Provide records in an understandable format at minimal/nominal fee.',
      'Apply statutory redactions (e.g., solicitor-client privilege, third-party personal info).'
    ],
    commonMistakes: [
      'Charging excessive processing fees to discourage access requests.',
      'Ignoring requests or missing the 30-day statutory window without valid extension grounds.'
    ],
    opcExample: 'OPC Case Finding: A bank delayed responding to a former customer’s access request by 90 days without applying for a legal extension under Section 9, violating Principle 4.9.',
    badgeIcon: '📂'
  },
  {
    number: 10,
    id: 'challenging_compliance',
    name: 'Challenging Compliance',
    summary: 'An individual shall be able to address a challenge concerning compliance with the above principles to the designated individual(s) accountable.',
    fullDetails: 'Principle 4.10 requires organizations to establish simple, accessible complaint handling procedures. Individuals must also be informed of their right to escalate complaints to the Office of the Privacy Commissioner of Canada (OPC).',
    keyRequirements: [
      'Establish clear internal grievance procedures for privacy complaints.',
      'Investigate all received complaints thoroughly.',
      'Inform complainants of their right to file a formal complaint with the OPC.'
    ],
    commonMistakes: [
      'Dismissing consumer privacy complaints without formal logging or review.',
      'Failing to mention the OPC escalation pathway in final complaint response letters.'
    ],
    opcExample: 'OPC Finding: A telecommunications firm ignored customer complaints about unauthorized credit checks. The OPC ordered the firm to revamp its internal grievance mechanisms and train customer service reps.',
    badgeIcon: '⚖️'
  }
];
