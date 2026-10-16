import { IsoControl } from '../types';

export const ISO_27018_CONTROLS: IsoControl[] = [
  {
    code: 'A.1.1',
    title: 'Consent and Customer Instructions',
    standard: 'ISO27018',
    clauseCategory: 'Consent & Purpose Specification',
    cspResponsibility: 'Act strictly as a PII Processor. Process personal data ONLY on documented instructions from the cloud customer (PII Controller).',
    cscResponsibility: 'Provide clear, lawful processing instructions, maintain user consent mechanisms, and ensure legal basis for PII uploaded to the cloud.',
    summary: 'Public cloud providers must process PII solely according to customer agreement instructions, never for unauthorized independent purposes.',
    detailedGuidance: `ISO/IEC 27018 Annex A.1 mandates that a public cloud PII processor has no independent right to process customer personal data.
Requirements:
1. **Documented Mandate**: All processing actions (storage, indexing, analysis) must be governed by a clear Data Processing Agreement (DPA).
2. **Customer Instruction Alignment**: If a CSP receives customer PII, it cannot parse or analyze the data for its own feature improvements or product analytics unless explicitly permitted by contract.
3. **Rejection of Unlawful Instructions**: If a customer instruction violates data protection laws, the CSP must inform the customer immediately.`,
    realWorldScenario: 'A cloud document service analyzed user uploaded PDFs to train an internal AI language model without explicit consent in the DPA. This directly violated ISO 27018 A.1.1.',
    keyTakeaway: 'The cloud provider is an agent of the customer. It processes PII ONLY on written customer instructions.',
    tags: ['PII Processor', 'Consent', 'DPA', 'Customer Instructions', 'Privacy'],
  },
  {
    code: 'A.2.1',
    title: 'Prohibition of PII Processing for Advertising & Marketing',
    standard: 'ISO27018',
    clauseCategory: 'Purpose Legitimacy & Specification',
    cspResponsibility: 'Strictly prohibit and technically block the use of customer PII for targeted advertising, profile building, or commercial marketing.',
    cscResponsibility: 'Ensure terms of service clearly reflect to end-users that cloud infrastructure is advertising-free regarding PII.',
    summary: 'Explicitly bans cloud providers from mining customer personal data to deliver targeted ads or build user advertising profiles.',
    detailedGuidance: `ISO 27018 A.2.1 is one of the most famous and vital provisions of the standard.
Provisions:
1. **No Data Mining for Ads**: A public cloud provider MUST NOT use personal data contained in customer files or databases for commercial advertising.
2. **Contractual Prohibition**: This ban must be explicitly stated in the binding cloud service agreement.
3. **No Opt-Out Traps**: The default state must be ZERO processing for advertising; providers cannot bury opt-out clauses in fine print.`,
    realWorldScenario: 'A cloud email provider scanned user inbox contents to display targeted ads on the side banner. Under ISO 27018, this practice is strictly prohibited for enterprise cloud PII processing.',
    keyTakeaway: 'ISO 27018 places an absolute barrier: Cloud PII must NEVER be mined for advertising or marketing profiling!',
    tags: ['Advertising Ban', 'No Data Mining', 'Purpose Specification', 'Marketing Prohibition'],
  },
  {
    code: 'A.3.1',
    title: 'Deletion of Temporary Files and Data Minimization',
    standard: 'ISO27018',
    clauseCategory: 'Data Minimization & Retention',
    cspResponsibility: 'Establish automated mechanisms to erase temporary files, cache buffers, swap files, and memory dumps within documented timeframe limits.',
    cscResponsibility: 'Configure application retention schedules and issue prompt purge commands for obsolete user records.',
    summary: 'Ensures temporary processing artifacts containing PII (caches, temp tables, debug dumps) are securely wiped without retention overhang.',
    detailedGuidance: `Temporary storage structures are frequent targets for data leaks.
Controls:
1. **Automated Temp Erase**: OS temporary directories (/tmp, pagefile.sys), Redis cache instances, and memory buffer dumps must be wiped within specified schedule bounds (e.g. within 24–72 hours of job completion).
2. **Secure Overwriting**: Use zero-filling or cryptographic wiping for temporary swap blocks.
3. **Public Disclosure of Schedules**: Provide customers with documented retention limits for transient processing files.`,
    realWorldScenario: 'A photo resizing microservice saved un-encrypted thumbnail cache files in a temporary cloud storage bucket that was left exposed for 2 years. ISO 27018 A.3.1 compliance would have auto-purged temp files within 24 hours.',
    keyTakeaway: 'Temporary files are PII time-bombs! Wipe caches, swap files, and temp buffers on automated schedules.',
    tags: ['Data Minimization', 'Temporary Files', 'Cache Purging', 'Retention'],
  },
  {
    code: 'A.4.2',
    title: 'Sub-processor Obligations & Law Enforcement Notice',
    standard: 'ISO27018',
    clauseCategory: 'Use, Retention & Disclosure Limitation',
    cspResponsibility: 'Bind all sub-contractors/sub-processors to equivalent PII protection contracts and notify customers BEFORE engaging new sub-processors or disclosing PII to law enforcement (unless legally prohibited).',
    cscResponsibility: 'Monitor sub-processor notices and exercise contractual rights to object to risky sub-contractor additions.',
    summary: 'Governs third-party sub-processors handling customer PII and sets strict protocols for handling law enforcement subpoenas.',
    detailedGuidance: `A.4.2 covers two critical third-party PII exposure vectors:
1. **Sub-Processor Flow-Down**: Any sub-contractor (e.g., third-party analytics vendor, secondary datacenter operator) MUST sign a contract imposing identical ISO 27018 security obligations.
2. **Prior Customer Notice**: CSP must inform the customer prior to adding or replacing a sub-processor, giving the customer opportunity to object.
3. **Law Enforcement Disclosure Notification**: If law enforcement demands customer PII via subpoena, the CSP MUST notify the customer FIRST unless explicitly gagged by law (e.g. National Security Letter). If gagged, the CSP must fight overly broad demands in court.`,
    realWorldScenario: 'A cloud CRM vendor silently outsourced voice transcript processing to an offshore vendor without notifying enterprise customers. Audit failed under ISO 27018 A.4.2.',
    keyTakeaway: 'Sub-processors must be flow-bound to identical ISO 27018 rules, and customers must be notified before law enforcement disclosures.',
    tags: ['Sub-processors', 'Law Enforcement', 'Subpoena', 'Third-Party Contracts'],
  },
  {
    code: 'A.5.1',
    title: 'Transparency, PII Locations, and Breach Notification',
    standard: 'ISO27018',
    clauseCategory: 'Openness, Transparency & Notice',
    cspResponsibility: 'Disclose geographic countries where PII is stored/processed and notify customers without undue delay upon discovering a PII security breach.',
    cscResponsibility: 'Maintain accurate data flow maps, disclose processing countries to end users, and execute incident response runbooks upon breach notice.',
    summary: 'Mandates full visibility into data center geographies and rapid customer notification in the event of a PII breach.',
    detailedGuidance: `Transparency is fundamental to PII processing compliance.
Key rules:
1. **Geographic Transparency**: CSP must publish the exact geographic regions/countries where PII is stored and backed up so customers can verify cross-border legal compliance (e.g., GDPR Chapter V).
2. **Rapid Breach Notification**: CSP must notify affected customers of any confirmed PII security incident without undue delay (typically within 24-72 hours), providing breach details, scope, and mitigation measures.
3. **Independent Audit Reports**: CSP must make independent security audit reports (e.g. SOC 2 Type II, ISO 27001/27018 certificates) available to customers upon request.`,
    realWorldScenario: 'A cloud storage vendor experienced a credential leak affecting 50,000 PII files but waited 4 months to inform customers. This violated ISO 27018 A.5.1 immediate breach notification principles.',
    keyTakeaway: 'Always disclose PII physical locations and notify customers instantly if personal data is compromised!',
    tags: ['Transparency', 'Breach Notification', 'Data Locations', 'Geographic Compliance'],
  },
  {
    code: 'A.6.1',
    title: 'Data Portability, Subject Access, and Deletion Assistance',
    standard: 'ISO27018',
    clauseCategory: 'Data Portability & Data Subject Rights',
    cspResponsibility: 'Provide technical capabilities (APIs, export tools, deletion commands) allowing the customer to fulfill Data Subject Access Requests (DSAR) and Right to be Forgotten.',
    cscResponsibility: 'Handle end-user DSAR requests, trigger automated deletion scripts via CSP APIs, and verify completeness.',
    summary: 'Requires CSPs to empower customers with tools to extract, modify, export, or permanently delete individual PII records.',
    detailedGuidance: `Under privacy regulations (GDPR, CCPA, KVKK), individuals have rights over their data.
CSP requirements under ISO 27018 A.6.1:
1. **Technical Assisting Tools**: The cloud platform must provide self-service portals or REST APIs to search, export (JSON/CSV), or delete specific PII records.
2. **No Unreasonable Barriers**: CSPs cannot charge exorbitant fees or restrict customer access to raw PII extractions.
3. **Hard Deletion Verification**: Upon customer request, PII must be deleted from active databases and marked for overwrite in backup cycles.`,
    realWorldScenario: 'A consumer exercised their "Right to Erasure" (GDPR). The cloud SaaS platform lacked an API to delete single user records, forcing manual database edits. ISO 27018 A.6.1 mandates automated DSAR assistance tools.',
    keyTakeaway: 'CSPs must equip customers with programmatic tools for PII export, amendment, and hard deletion to satisfy DSAR rights.',
    tags: ['DSAR', 'Data Portability', 'Right to Erasure', 'Data Export'],
  },
  {
    code: 'A.7.1',
    title: 'Accountability, Incident Records, and Independent Audits',
    standard: 'ISO27018',
    clauseCategory: 'Accountability & Auditability',
    cspResponsibility: 'Maintain audit logs of all PII processing operations, undergo periodic independent audits by accredited third parties, and share executive summaries with customers.',
    cscResponsibility: 'Review CSP audit reports annually and maintain customer-side internal logging of PII access.',
    summary: 'Requires rigorous record-keeping of PII handling actions and verification through independent accredited auditors.',
    detailedGuidance: `Accountability requires verifiable proof.
Requirements:
1. **Processing Incident Log**: CSP must maintain a formal register of all PII security incidents, root cause analyses, and corrective actions taken.
2. **Third-Party Independent Audit**: An accredited independent auditor must audit the CSP against ISO/IEC 27018 at least annually.
3. **Customer Inspection Rights**: If independent audit reports are insufficient for high-risk processing, the CSP must allow customer audits or supply supplementary compliance artifacts.`,
    realWorldScenario: 'A cloud provider claimed ISO 27018 compliance on its website but refused to provide a third-party audit summary or SOC 2 report to enterprise clients. Auditor Alpha flagged this as non-compliant.',
    keyTakeaway: 'Trust requires verification! ISO 27018 demands independent accredited annual audits and transparent reporting.',
    tags: ['Accountability', 'Audit Reports', 'Third-Party Audits', 'Incident Records'],
  },
  {
    code: 'A.8.1',
    title: 'PII Encryption at Rest and in Transit',
    standard: 'ISO27018',
    clauseCategory: 'Information Security Controls for PII',
    cspResponsibility: 'Implement strong encryption standards (AES-256 for data at rest, TLS 1.3 for data in transit) and secure key management systems (KMS) with Customer Managed Encryption Keys (CMEK) support.',
    cscResponsibility: 'Enable encryption toggles, manage key access policies, rotate keys, and ensure endpoints use TLS 1.3.',
    summary: 'Mandates end-to-end cryptographic protection for PII across network transit, cloud storage blocks, and backup media.',
    detailedGuidance: `Encryption is the primary safeguard rendering compromised PII unreadable.
Controls:
1. **Transit Encryption**: All PII moving across external public networks or inter-datacenter links must be encrypted with TLS 1.3 or IPsec.
2. **At-Rest Encryption**: Databases, object stores, and block volumes must use AES-256 with distinct envelope key hierarchies.
3. **Key Separation**: Encryption keys must be stored in Hardware Security Modules (HSMs) isolated from raw data storage nodes.`,
    realWorldScenario: 'Internal datacenter traffic between application servers and database nodes was sent in plain HTTP. An attacker tapped internal switch mirrors to steal 100k credit card numbers. ISO 27018 A.8.1 mandates transit encryption everywhere.',
    keyTakeaway: 'Encrypt PII everywhere—in transit (TLS 1.3) and at rest (AES-256)—and separate keys from data storage nodes!',
    tags: ['Encryption', 'AES-256', 'TLS 1.3', 'CMEK', 'HSM', 'Data Security'],
  },
];
