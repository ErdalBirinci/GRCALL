import { Question } from '../types';

export const FINAL_EXAM_QUESTIONS: Question[] = [
  {
    id: 'ex_1',
    question: 'ISO/IEC 27701 is designed as an extension to which existing ISO standards?',
    clauseRef: 'ISO 27701 Clause 1 Scope',
    difficulty: 'easy',
    options: [
      { id: 'ex_1_a', text: 'ISO 9001 and ISO 14001', isCorrect: false, clauseRef: 'Clause 1', explanation: 'ISO 9001 is Quality and ISO 14001 is Environmental Management.' },
      { id: 'ex_1_b', text: 'ISO/IEC 27001 and ISO/IEC 27002', isCorrect: true, clauseRef: 'Clause 1', explanation: 'Correct! ISO 27701 explicitly extends ISO/IEC 27001 ISMS requirements and ISO/IEC 27002 controls.' },
      { id: 'ex_1_c', text: 'ISO 31000 and ISO 22301', isCorrect: false, clauseRef: 'Clause 1', explanation: 'Incorrect.' },
      { id: 'ex_1_d', text: 'ISO 20000-1 and ISO 22301', isCorrect: false, clauseRef: 'Clause 1', explanation: 'Incorrect.' }
    ]
  },
  {
    id: 'ex_2',
    question: 'In ISO/IEC 27701 terminology, which entity determines the purposes and means of processing Personally Identifiable Information (PII)?',
    clauseRef: 'Clause 3.1 Terms',
    difficulty: 'easy',
    options: [
      { id: 'ex_2_a', text: 'PII Processor', isCorrect: false, clauseRef: 'Clause 3.3', explanation: 'Processors act on instructions from Controllers.' },
      { id: 'ex_2_b', text: 'PII Controller', isCorrect: true, clauseRef: 'Clause 3.1', explanation: 'Correct! The PII Controller determines the purposes and means of processing.' },
      { id: 'ex_2_c', text: 'PII Principal', isCorrect: false, clauseRef: 'Clause 3.2', explanation: 'PII Principal is the natural person whose data is processed.' },
      { id: 'ex_2_d', text: 'Sub-processor', isCorrect: false, clauseRef: 'Clause 3.4', explanation: 'Sub-processors act under instructions from the primary Processor.' }
    ]
  },
  {
    id: 'ex_3',
    question: 'Which annex of ISO/IEC 27701 contains PIMS-specific control objectives and controls for PII CONTROLLERS?',
    clauseRef: 'ISO 27701 Annex A',
    difficulty: 'medium',
    options: [
      { id: 'ex_3_a', text: 'Annex A', isCorrect: true, clauseRef: 'Annex A', explanation: 'Correct! Annex A provides controls for PII Controllers (Clause 7).' },
      { id: 'ex_3_b', text: 'Annex B', isCorrect: false, clauseRef: 'Annex B', explanation: 'Annex B provides controls for PII Processors (Clause 8).' },
      { id: 'ex_3_c', text: 'Annex C', isCorrect: false, clauseRef: 'Annex C', explanation: 'Annex C provides mapping to ISO/IEC 29100.' },
      { id: 'ex_3_d', text: 'Annex D', isCorrect: false, clauseRef: 'Annex D', explanation: 'Annex D provides mapping to GDPR.' }
    ]
  },
  {
    id: 'ex_4',
    question: 'Which annex of ISO/IEC 27701 contains PIMS-specific control objectives and controls for PII PROCESSORS?',
    clauseRef: 'ISO 27701 Annex B',
    difficulty: 'medium',
    options: [
      { id: 'ex_4_a', text: 'Annex A', isCorrect: false, clauseRef: 'Annex A', explanation: 'Annex A applies to Controllers.' },
      { id: 'ex_4_b', text: 'Annex B', isCorrect: true, clauseRef: 'Annex B', explanation: 'Correct! Annex B provides controls for PII Processors (Clause 8).' },
      { id: 'ex_4_c', text: 'Annex C', isCorrect: false, clauseRef: 'Annex C', explanation: 'Annex C maps to ISO 29100.' },
      { id: 'ex_4_d', text: 'Annex E', isCorrect: false, clauseRef: 'Annex E', explanation: 'Annex E maps to ISO 27018 / 29151.' }
    ]
  },
  {
    id: 'ex_5',
    question: 'Under ISO 27701 Clause 5.2.1, when determining the context of the organization, what MUST be explicitly documented regarding its PIMS role?',
    clauseRef: 'Clause 5.2.1',
    difficulty: 'medium',
    options: [
      { id: 'ex_5_a', text: 'Whether the company uses cloud or on-premise servers', isCorrect: false, clauseRef: 'Clause 5.2.1', explanation: 'Infrastructure choice is technical.' },
      { id: 'ex_5_b', text: 'Whether the organization acts as a PII Controller, a PII Processor, or both', isCorrect: true, clauseRef: 'Clause 5.2.1', explanation: 'Correct! Defining PII Controller vs. Processor role dictates applicable controls.' },
      { id: 'ex_5_c', text: 'The list of software programming languages used', isCorrect: false, clauseRef: 'Clause 5.2.1', explanation: 'Irrelevant to PIMS context.' },
      { id: 'ex_5_d', text: 'The salary brackets of executive staff', isCorrect: false, clauseRef: 'Clause 5.2.1', explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 'ex_6',
    question: 'How does a PIMS Privacy Risk Assessment under Clause 5.4 extend a standard ISO 27001 ISMS risk assessment?',
    clauseRef: 'Clause 5.4.1',
    difficulty: 'medium',
    options: [
      { id: 'ex_6_a', text: 'It removes the need to assess threats to confidentiality.', isCorrect: false, clauseRef: 'Clause 5.4', explanation: 'Confidentiality remains essential.' },
      { id: 'ex_6_b', text: 'It requires evaluating risks to the rights and freedoms of PII Principals resulting from PII processing.', isCorrect: true, clauseRef: 'Clause 5.4.1', explanation: 'Correct! PIMS risk management specifically incorporates consequences and harm to PII Principals.' },
      { id: 'ex_6_c', text: 'It only calculates monetary fines from regulators.', isCorrect: false, clauseRef: 'Clause 5.4', explanation: 'Regulator fines are organizational; PIMS focuses on individual harm.' },
      { id: 'ex_6_d', text: 'It requires daily paper sign-offs by all employees.', isCorrect: false, clauseRef: 'Clause 5.4', explanation: 'Incorrect.' }
    ]
  },
  {
    id: 'ex_7',
    question: 'Under Clause 6.5 guidance (ISO 27002 Control 8 - Asset Management), what key artifact must an organization build and maintain?',
    clauseRef: 'Clause 6.5.1',
    difficulty: 'medium',
    options: [
      { id: 'ex_7_a', text: 'An Inventory of PII detailing categories, locations, permissions, and data flows', isCorrect: true, clauseRef: 'Clause 6.5.1', explanation: 'Correct! Inventory of PII is fundamental for managing privacy assets.' },
      { id: 'ex_7_b', text: 'A list of corporate credit cards issued to executives', isCorrect: false, clauseRef: 'Clause 6.5', explanation: 'Irrelevant.' },
      { id: 'ex_7_c', text: 'A backup copy of all public marketing brochures', isCorrect: false, clauseRef: 'Clause 6.5', explanation: 'Public marketing brochures do not contain PII.' },
      { id: 'ex_7_d', text: 'An organizational chart of competitor firms', isCorrect: false, clauseRef: 'Clause 6.5', explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 'ex_8',
    question: 'Under Clause 6.11.2 (ISO 27002 Control 14.3.1 - Protection of test data), what is the mandatory requirement regarding live production PII in non-production test environments?',
    clauseRef: 'Clause 6.11.2',
    difficulty: 'hard',
    options: [
      { id: 'ex_8_a', text: 'Live production PII can be used freely in testing if developers work from home.', isCorrect: false, clauseRef: 'Clause 6.11.2', explanation: 'Violates test data protection guidance.' },
      { id: 'ex_8_b', text: 'Live production PII shall NOT be used for testing without explicit risk treatment and authorization; PII must be anonymized or synthetic data used.', isCorrect: true, clauseRef: 'Clause 6.11.2', explanation: 'Correct! Using unmasked production PII in testing exposes critical privacy risk.' },
      { id: 'ex_8_c', text: 'Testing with PII is allowed as long as tests run on Fridays.', isCorrect: false, clauseRef: 'Clause 6.11.2', explanation: 'Nonsensical.' },
      { id: 'ex_8_d', text: 'All test environments must be hosted in public dark web forums.', isCorrect: false, clauseRef: 'Clause 6.11.2', explanation: 'Nonsensical.' }
    ]
  },
  {
    id: 'ex_9',
    question: 'Clause 7.2.2 requires Controllers obtaining consent from PII Principals to ensure consent is:',
    clauseRef: 'Clause 7.2.2',
    difficulty: 'medium',
    options: [
      { id: 'ex_9_a', text: 'Obtained via pre-ticked checkboxes automatically.', isCorrect: false, clauseRef: 'Clause 7.2.2', explanation: 'Pre-ticked boxes do NOT constitute valid consent.' },
      { id: 'ex_9_b', text: 'Freely given, specific, informed, unambiguous, and easily withdrawable.', isCorrect: true, clauseRef: 'Clause 7.2.2', explanation: 'Correct! Consent must be affirmative, informed, and withdrawable.' },
      { id: 'ex_9_c', text: 'Irrevocable once signed by the user.', isCorrect: false, clauseRef: 'Clause 7.2.2', explanation: 'Consent MUST be withdrawable at any time.' },
      { id: 'ex_9_d', text: 'Hidden inside a 100-page terms of service agreement.', isCorrect: false, clauseRef: 'Clause 7.2.2', explanation: 'Consent must be unbundled and distinguishable.' }
    ]
  },
  {
    id: 'ex_10',
    question: 'Under Clause 7.3.5 (Erasure), when a PII Principal validly requests deletion of their personal data, what must the PII Controller do regarding third-party processors?',
    clauseRef: 'Clause 7.3.5',
    difficulty: 'hard',
    options: [
      { id: 'ex_10_a', text: 'Notify all third-party PII Processors holding that data to erase the PII from their systems as well.', isCorrect: true, clauseRef: 'Clause 7.3.5', explanation: 'Correct! Erasure obligations cascade down to processors.' },
      { id: 'ex_10_b', text: 'Ignore processors; erasure only applies to the primary web server.', isCorrect: false, clauseRef: 'Clause 7.3.5', explanation: 'Processors must also be instructed to erase.' },
      { id: 'ex_10_c', text: 'Ask the PII Principal to contact each processor individually.', isCorrect: false, clauseRef: 'Clause 7.3.5', explanation: 'The Controller holds the responsibility.' },
      { id: 'ex_10_d', text: 'Charge the user a $50 administrative fee before executing erasure.', isCorrect: false, clauseRef: 'Clause 7.3.5', explanation: 'DSARs must generally be fulfilled free of charge.' }
    ]
  },
  {
    id: 'ex_11',
    question: 'Clause 7.4.1 defines the principle of Data Minimization. What does this require PII Controllers to do?',
    clauseRef: 'Clause 7.4.1',
    difficulty: 'easy',
    options: [
      { id: 'ex_11_a', text: 'Collect as much user data as possible to build future machine learning models.', isCorrect: false, clauseRef: 'Clause 7.4.1', explanation: 'Excessive collection violates data minimization.' },
      { id: 'ex_11_b', text: 'Limit PII collection strictly to the minimum necessary for the defined processing purpose.', isCorrect: true, clauseRef: 'Clause 7.4.1', explanation: 'Correct! Collect strictly what is necessary.' },
      { id: 'ex_11_c', text: 'Compress database tables into smaller ZIP files.', isCorrect: false, clauseRef: 'Clause 7.4.1', explanation: 'File compression is not data minimization.' },
      { id: 'ex_11_d', text: 'Delete all customer data every 24 hours automatically.', isCorrect: false, clauseRef: 'Clause 7.4.1', explanation: 'Data minimization means limiting collection, not daily wiping.' }
    ]
  },
  {
    id: 'ex_12',
    question: 'Under Clause 7.5.1, what must an organization do before transferring PII across international borders to a recipient jurisdiction?',
    clauseRef: 'Clause 7.5.1',
    difficulty: 'hard',
    options: [
      { id: 'ex_12_a', text: 'Ensure lawful cross-border transfer safeguards (e.g. Standard Contractual Clauses, adequacy decisions, BCRs) are established.', isCorrect: true, clauseRef: 'Clause 7.5.1', explanation: 'Correct! International transfers require valid legal mechanisms.' },
      { id: 'ex_12_b', text: 'Send an unencrypted zip file via public email.', isCorrect: false, clauseRef: 'Clause 7.5.1', explanation: 'Insecure and unlawful.' },
      { id: 'ex_12_c', text: 'Cross-border transfers are completely forbidden under ISO 27701.', isCorrect: false, clauseRef: 'Clause 7.5.1', explanation: 'Transfers are permitted if lawful safeguards are met.' },
      { id: 'ex_12_d', text: 'Obtain verbal permission from local police.', isCorrect: false, clauseRef: 'Clause 7.5.1', explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 'ex_13',
    question: 'Under Clause 8.2.1 (Annex B.1), what is the fundamental processing rule for a PII PROCESSOR?',
    clauseRef: 'Clause 8.2.1',
    difficulty: 'easy',
    options: [
      { id: 'ex_13_a', text: 'Process PII strictly in accordance with the documented instructions of the PII Controller.', isCorrect: true, clauseRef: 'Clause 8.2.1', explanation: 'Correct! Processors must process PII strictly on Controller instructions.' },
      { id: 'ex_13_b', text: 'Monetize PII data by selling it to third-party ad networks.', isCorrect: false, clauseRef: 'Clause 8.2.1', explanation: 'Violates processor mandates.' },
      { id: 'ex_13_c', text: 'Determine new processing purposes independently.', isCorrect: false, clauseRef: 'Clause 8.2.1', explanation: 'Only Controllers determine purposes.' },
      { id: 'ex_13_d', text: 'Store unencrypted PII on public USB flash drives.', isCorrect: false, clauseRef: 'Clause 8.2.1', explanation: 'Severe security failure.' }
    ]
  },
  {
    id: 'ex_14',
    question: 'Under Clause 8.4.2 (Annex B.3), what must a PII Processor do before engaging a new sub-processor or making changes to existing sub-processors?',
    clauseRef: 'Clause 8.4.2',
    difficulty: 'medium',
    options: [
      { id: 'ex_14_a', text: 'Engage sub-processors silently and update website footers after 1 year.', isCorrect: false, clauseRef: 'Clause 8.4.2', explanation: 'Non-compliant.' },
      { id: 'ex_14_b', text: 'Inform the PII Controller in advance, giving the Controller an opportunity to object.', isCorrect: true, clauseRef: 'Clause 8.4.2', explanation: 'Correct! Prior notice and opportunity to object are mandatory.' },
      { id: 'ex_14_c', text: 'No notification is needed if the sub-processor is located in the same city.', isCorrect: false, clauseRef: 'Clause 8.4.2', explanation: 'Location does not exempt sub-processor notice rules.' },
      { id: 'ex_14_d', text: 'Sub-processors are forbidden under ISO 27701.', isCorrect: false, clauseRef: 'Clause 8.4.2', explanation: 'Sub-processors are permitted with proper controls.' }
    ]
  },
  {
    id: 'ex_15',
    question: 'Under Clause 8.5.2 (Annex B.4), when a PII Processor becomes aware of a security incident involving PII, what is its notification obligation?',
    clauseRef: 'Clause 8.5.2',
    difficulty: 'medium',
    options: [
      { id: 'ex_15_a', text: 'Notify the PII Controller without undue delay, providing available incident details.', isCorrect: true, clauseRef: 'Clause 8.5.2', explanation: 'Correct! Immediate notification enables the Controller to fulfill regulatory reporting duties.' },
      { id: 'ex_15_b', text: 'Wait 30 days to investigate thoroughly before contacting the Controller.', isCorrect: false, clauseRef: 'Clause 8.5.2', explanation: 'Delayed notification breaches Clause 8.5.2.' },
      { id: 'ex_15_c', text: 'Notify individual consumers directly without telling the Controller.', isCorrect: false, clauseRef: 'Clause 8.5.2', explanation: 'The Processor reports to the Controller, who manages consumer notification.' },
      { id: 'ex_15_d', text: 'Only notify the Controller if more than 1,000,000 records were leaked.', isCorrect: false, clauseRef: 'Clause 8.5.2', explanation: 'Notification applies to any confirmed breach regardless of scale.' }
    ]
  },
  {
    id: 'ex_16',
    question: 'What is the key difference between Anonymization and Pseudonymization under ISO/IEC 27701?',
    clauseRef: 'Clause 3 Terms',
    difficulty: 'hard',
    options: [
      { id: 'ex_16_a', text: 'Anonymization is reversible; Pseudonymization is irreversible.', isCorrect: false, clauseRef: 'Clause 3', explanation: 'Reversed! Anonymization is irreversible.' },
      { id: 'ex_16_b', text: 'Anonymization is IRREVERSIBLE (data is no longer PII); Pseudonymization is REVERSIBLE using separate key information (remains PII in scope).', isCorrect: true, clauseRef: 'Clause 3', explanation: 'Correct! Pseudonymized data remains within ISO 27701 PIMS scope.' },
      { id: 'ex_16_c', text: 'Both mean exact same thing.', isCorrect: false, clauseRef: 'Clause 3', explanation: 'Incorrect.' },
      { id: 'ex_16_d', text: 'Pseudonymization applies only to paper files.', isCorrect: false, clauseRef: 'Clause 3', explanation: 'Incorrect.' }
    ]
  },
  {
    id: 'ex_17',
    question: 'Which role-play term describes a natural person whose personal data is being collected and processed?',
    clauseRef: 'Clause 3.2',
    difficulty: 'easy',
    options: [
      { id: 'ex_17_a', text: 'PII Principal', isCorrect: true, clauseRef: 'Clause 3.2', explanation: 'Correct! PII Principal is the individual human subject.' },
      { id: 'ex_17_b', text: 'PII Controller', isCorrect: false, clauseRef: 'Clause 3.1', explanation: 'Controller is the entity determining purpose.' },
      { id: 'ex_17_c', text: 'PII Agent', isCorrect: false, clauseRef: 'Clause 3', explanation: 'Not a standard ISO 27701 term.' },
      { id: 'ex_17_d', text: 'PII Auditor', isCorrect: false, clauseRef: 'Clause 3', explanation: 'Not a standard term.' }
    ]
  },
  {
    id: 'ex_18',
    question: 'What is a Data Protection Impact Assessment (DPIA / PIA) as referenced in ISO 27701 Clause 5.4 & 7.2.3?',
    clauseRef: 'Clause 5.4 & 7.2.3',
    difficulty: 'medium',
    options: [
      { id: 'ex_18_a', text: 'A process to evaluate potential impact and risks to the rights and freedoms of PII Principals before initiating high-risk processing.', isCorrect: true, clauseRef: 'Clause 7.2.3', explanation: 'Correct! DPIA assesses privacy risks prior to processing.' },
      { id: 'ex_18_b', text: 'A financial tax audit conducted by national revenue authorities.', isCorrect: false, clauseRef: 'Clause 7.2.3', explanation: 'Irrelevant.' },
      { id: 'ex_18_c', text: 'A daily hardware benchmark test.', isCorrect: false, clauseRef: 'Clause 7.2.3', explanation: 'Irrelevant.' },
      { id: 'ex_18_d', text: 'A software code compiler check.', isCorrect: false, clauseRef: 'Clause 7.2.3', explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 'ex_19',
    question: 'Under ISO 27701 Clause 7.4.5, what must an organization define regarding the storage duration of PII?',
    clauseRef: 'Clause 7.4.5',
    difficulty: 'medium',
    options: [
      { id: 'ex_19_a', text: 'A documented Retention Schedule specifying retention limits and deletion/anonymization rules.', isCorrect: true, clauseRef: 'Clause 7.4.5', explanation: 'Correct! Clear retention limits and disposal schedules are mandatory.' },
      { id: 'ex_19_b', text: 'A pledge to keep data forever in case needed for historical research.', isCorrect: false, clauseRef: 'Clause 7.4.5', explanation: 'Indefinite storage without legal basis violates PIMS principles.' },
      { id: 'ex_19_c', text: 'No retention rules are needed if storage space is cheap.', isCorrect: false, clauseRef: 'Clause 7.4.5', explanation: 'Violates storage limitation.' },
      { id: 'ex_19_d', text: 'Retention rules only apply to credit card numbers.', isCorrect: false, clauseRef: 'Clause 7.4.5', explanation: 'Applies to all categories of PII.' }
    ]
  },
  {
    id: 'ex_20',
    question: 'Under Clause 6.4.1, what requirement must be included in pre-employment screening for staff accessing PII?',
    clauseRef: 'Clause 6.4.1',
    difficulty: 'medium',
    options: [
      { id: 'ex_20_a', text: 'Background verification checks proportional to the sensitivity of PII handled.', isCorrect: true, clauseRef: 'Clause 6.4.1', explanation: 'Correct! Background screening proportional to PII risk.' },
      { id: 'ex_20_a_alt', text: 'Mandatory typing speed test of 100 WPM.', isCorrect: false, clauseRef: 'Clause 6.4.1', explanation: 'Irrelevant.' },
      { id: 'ex_20_b', text: 'Psychic personality evaluations.', isCorrect: false, clauseRef: 'Clause 6.4.1', explanation: 'Nonsensical.' },
      { id: 'ex_20_c', text: 'No screening is required for permanent staff.', isCorrect: false, clauseRef: 'Clause 6.4.1', explanation: 'Screening applies to all personnel in scope.' }
    ]
  }
];
