import { GlossaryItem } from '../types';

export const GLOSSARY_DATA: GlossaryItem[] = [
  {
    term: 'PIMS (Privacy Information Management System)',
    isoRef: 'ISO 27701 Clause 3.6',
    definition: 'An extension to an ISMS that addresses privacy protection for the processing of PII.',
    simpleExplanation: 'The overarching system of policies, controls, risk assessments, and procedures that protects personal privacy within an organization.',
    comicMetaphor: 'The superhero shield that upgrades a standard security armor into a privacy-defending power suit!',
    category: 'general'
  },
  {
    term: 'PII (Personally Identifiable Information)',
    isoRef: 'ISO 27701 Clause 3.2 / ISO 29100',
    definition: 'Any information that can be used to identify a specific individual or is linked to them.',
    simpleExplanation: 'Data like names, emails, IP addresses, location data, biometric scans, or medical records that belong to a real person.',
    comicMetaphor: 'The unique DNA sequence or digital thumbprint of a citizen in Metro City.',
    category: 'general'
  },
  {
    term: 'PII Principal (Data Subject)',
    isoRef: 'ISO 27701 Clause 3.2',
    definition: 'The natural person to whom the PII relates.',
    simpleExplanation: 'The individual human being whose personal information is being collected or stored.',
    comicMetaphor: 'The innocent citizen whom Captain Privacy and DPO Diana are protecting from evil data breaches!',
    category: 'general'
  },
  {
    term: 'PII Controller',
    isoRef: 'ISO 27701 Clause 3.1',
    definition: 'Privacy stakeholder that determines the purposes and means of processing PII.',
    simpleExplanation: 'The organization or company that decides WHY and HOW personal data is gathered.',
    comicMetaphor: 'The Commander of the Privacy Mission who orders the data collection and sets the goal.',
    category: 'clause7'
  },
  {
    term: 'PII Processor',
    isoRef: 'ISO 27701 Clause 3.3',
    definition: 'Privacy stakeholder that processes PII on behalf of and in accordance with instructions of a Controller.',
    simpleExplanation: 'A vendor or service provider (like a cloud host or SaaS tool) that handles data strictly on orders from the Controller.',
    comicMetaphor: 'The trusted tech ally or robot assistant carrying out the Commander’s orders without altering the mission.',
    category: 'clause8'
  },
  {
    term: 'DPIA (Data Protection Impact Assessment)',
    isoRef: 'ISO 27701 Clause 5.4 & 7.2.3',
    definition: 'An evaluation mechanism to identify and mitigate privacy risks before starting high-risk PII processing.',
    simpleExplanation: 'A mandatory danger check performed before launching new software or AI features that handle personal data.',
    comicMetaphor: 'The pre-flight scan that detects hidden kryptonite traps before launching a new superhero rocket!',
    category: 'clause5'
  },
  {
    term: 'Data Minimization',
    isoRef: 'ISO 27701 Clause 7.4.1',
    definition: 'Limiting the collection of PII to what is directly necessary for specified processing purposes.',
    simpleExplanation: 'Only collecting the absolute minimum data required to get the job done—no extra collecting "just in case".',
    comicMetaphor: 'Packing light for a superhero mission: taking only the gadget you need, not the entire Batcave!',
    category: 'clause7'
  },
  {
    term: 'Pseudonymization',
    isoRef: 'ISO 27701 Clause 3 Terms',
    definition: 'Processing PII so it cannot be attributed to a specific person without separate securely kept key information.',
    simpleExplanation: 'Replacing real names with secret code IDs, while keeping the key stored safely elsewhere.',
    comicMetaphor: 'Giving every superhero a secret code alias (Agent 007) so villains cannot discover their true home address!',
    category: 'clause6'
  },
  {
    term: 'Anonymization',
    isoRef: 'ISO 27701 Clause 3 Terms',
    definition: 'Irreversibly modifying PII so that the individual can no longer be identified by any means.',
    simpleExplanation: 'Scrambling data permanently so it can never be traced back to a human being. Removes data from PIMS scope.',
    comicMetaphor: 'Dissolving the secret identity in a sci-fi ray beam so it becomes pure neutral energy!',
    category: 'clause6'
  },
  {
    term: 'Statement of Applicability (SoA)',
    isoRef: 'ISO 27001 / ISO 27701 Clause 5.4.2',
    definition: 'A key document listing selected control objectives and controls, with justifications for inclusions and exclusions.',
    simpleExplanation: 'The master checklist showing which ISO 27701 controls apply to your company and why.',
    comicMetaphor: 'The official Superhero Charter detailing every shield and gadget equipped on your armor.',
    category: 'clause5'
  },
  {
    term: 'DSAR (Data Subject Access Request)',
    isoRef: 'ISO 27701 Clause 7.3.2',
    definition: 'A formal request from a PII Principal exercising their rights to access, copy, modify, or erase their PII.',
    simpleExplanation: 'A user’s legal right to ask "Show me what data you have on me" or "Delete my profile immediately".',
    comicMetaphor: 'A citizen demanding to inspect the superhero agency vault to see their personal file!',
    category: 'clause7'
  },
  {
    term: 'Sub-Processor',
    isoRef: 'ISO 27701 Clause 8.4 (Annex B.3)',
    definition: 'A third-party vendor hired by a PII Processor to assist in processing PII for a Controller.',
    simpleExplanation: 'A secondary contractor hired by your vendor to help run the cloud service.',
    comicMetaphor: 'A sidekick hired by your robot assistant to help clean up the database labs.',
    category: 'clause8'
  },
  {
    term: 'Non-Conformity (NC)',
    isoRef: 'ISO 27701 Clause 5.8 / ISO 19011',
    definition: 'Non-fulfillment of a requirement defined in ISO/IEC 27701 or internal PIMS documentation.',
    simpleExplanation: 'A failure or gap found during an audit where a rule was broken or neglected.',
    comicMetaphor: 'A crack found in the defense shield during an inspection drill!',
    category: 'clause5'
  },
  {
    term: 'Corrective Action Request (CAR)',
    isoRef: 'ISO 27701 Clause 5.8',
    definition: 'Action taken to eliminate the root cause of a non-conformity and prevent reoccurrence.',
    simpleExplanation: 'Fixing a bug or rule breach permanently at the root cause, so it can never happen again.',
    comicMetaphor: 'Sealing the defense shield leak with permanent titanium alloy reinforcement!',
    category: 'clause5'
  }
];
