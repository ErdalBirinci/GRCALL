import { GlossaryTerm } from '../types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'fedramp',
    term: 'FedRAMP',
    abbreviation: 'FedRAMP',
    category: 'Governance',
    definition: 'Federal Risk and Authorization Management Program. A U.S. government-wide program providing a standardized approach to security assessment, authorization, and continuous monitoring for cloud products and services.',
    comicAnalogy: 'The TSA PreCheck + VIP Pass for Cloud Apps! Do the audit ONCE, and any federal agency can let you in.',
    nistRef: 'OMB Memorandum M-11-11 / Executive Order 14028'
  },
  {
    id: 'ssp',
    term: 'System Security Plan',
    abbreviation: 'SSP',
    category: 'Authorization',
    definition: 'The primary document describing how a Cloud Service Provider (CSP) implements every required security control in NIST SP 800-53 for their cloud offering.',
    comicAnalogy: 'The 800-page Owner’s Blueprint & Security Manual for your Cloud Castle. If it isn’t in the SSP, as far as the government is concerned, it doesn’t exist!',
    nistRef: 'NIST SP 800-18 / NIST SP 800-53'
  },
  {
    id: '3pao',
    term: 'Third Party Assessment Organization',
    abbreviation: '3PAO',
    category: 'Governance',
    definition: 'An independent, accredited auditing firm that evaluates a CSP’s security controls, performs penetration testing, and writes the Security Assessment Report (SAR).',
    comicAnalogy: 'The strict neutral referee with a high-tech magnifying glass who tests every lock on your doors before giving you the thumbs up.',
    nistRef: 'FedRAMP 3PAO Readiness Requirements'
  },
  {
    id: 'ato',
    term: 'Authority to Operate',
    abbreviation: 'ATO',
    category: 'Authorization',
    definition: 'Formal declaration by a Federal Agency Authorizing Official (AO) accepting the risk of operating an information system for agency use.',
    comicAnalogy: 'The Golden Seal of Approval! Allows federal workers to plug your cloud service into their government operations.',
    nistRef: 'NIST SP 800-37 (RMF Step 5)'
  },
  {
    id: 'p-ato',
    term: 'Provisional Authority to Operate',
    abbreviation: 'P-ATO',
    category: 'Authorization',
    definition: 'An initial risk assessment decision provided by the Joint Authorization Board (JAB). Agencies can leverage a P-ATO to grant their own ATO with minimal additional review.',
    comicAnalogy: 'The Ultimate Express Pass! Granted by the Supreme Council of CISOs (JAB) so any agency can onboard you instantly.',
    nistRef: 'FedRAMP JAB Authorization Process'
  },
  {
    id: 'jab',
    term: 'Joint Authorization Board',
    abbreviation: 'JAB',
    category: 'Governance',
    definition: 'The primary governance body for FedRAMP, comprised of the CISOs from DoD, DHS, and GSA.',
    comicAnalogy: 'The Triumvirate of Government Cyber Chiefs (DoD, DHS, GSA). The hardest judges to impress in Cloud City!',
    nistRef: 'FedRAMP Governance Charter'
  },
  {
    id: 'pmo',
    term: 'FedRAMP Program Management Office',
    abbreviation: 'PMO',
    category: 'Governance',
    definition: 'Housed within GSA, the PMO manages day-to-day operations, guidance, market registration, and framework updates for FedRAMP.',
    comicAnalogy: 'Mission Control! They set the rules, publish template guidance, and host the official FedRAMP Marketplace.',
    nistRef: 'GSA FedRAMP Office'
  },
  {
    id: 'poam',
    term: 'Plan of Action and Milestones',
    abbreviation: 'POA&M',
    category: 'Operations',
    definition: 'A tracking tool for identified security weaknesses and vulnerabilities, listing corrective action steps, resources, and strict remediation deadlines.',
    comicAnalogy: 'The Cyber Emergency To-Do List with ticking timers! High vulnerabilities must be fixed in 30 days or Commander Vance gets MAD!',
    nistRef: 'NIST SP 800-37 / FedRAMP ConMon Guide'
  },
  {
    id: 'conmon',
    term: 'Continuous Monitoring',
    abbreviation: 'ConMon',
    category: 'Operations',
    definition: 'Ongoing post-authorization security management including monthly scan reports, POA&M updates, inventory changes, and annual 3PAO assessments.',
    comicAnalogy: 'The 24/7/365 Security Watchtower! Winning FedRAMP isn’t a one-time trophy—it’s an eternal marathon of vigilance.',
    nistRef: 'NIST SP 800-137 / FedRAMP ConMon Strategy'
  },
  {
    id: 'boundary',
    term: 'Authorization Boundary',
    abbreviation: 'Boundary',
    category: 'Technical',
    definition: 'The explicit scope of all components, interconnects, data flows, and internal/external dependencies that handle or process federal data.',
    comicAnalogy: 'The Vibranium Shield around your Cloud Kingdom! Anything inside must meet FedRAMP rules. Anything crossing it needs encrypted tunnels.',
    nistRef: 'FedRAMP Boundary Guidance'
  },
  {
    id: 'fips140',
    term: 'FIPS 140-2 / FIPS 140-3',
    abbreviation: 'FIPS 140',
    category: 'Technical',
    definition: 'Federal Information Processing Standard specifying cryptographic security requirements for hardware and software modules protecting federal data.',
    comicAnalogy: 'Military-Grade Encryption Standard! Standard AES-256 isn’t enough unless the cryptographic module itself is NIST FIPS certified.',
    nistRef: 'FIPS PUB 140-3 / NIST CMVP'
  },
  {
    id: 'fips199',
    term: 'FIPS 199 Categorization',
    abbreviation: 'FIPS 199',
    category: 'Controls',
    definition: 'Standard for categorizing federal information systems into Low, Moderate, or High impact baselines based on Confidentiality, Integrity, and Availability.',
    comicAnalogy: 'The Threat Level Meter! Determines whether your system needs 150, 325, or 420+ security shields.',
    nistRef: 'FIPS PUB 199 / NIST SP 800-60'
  },
  {
    id: 'rar',
    term: 'Readiness Assessment Report',
    abbreviation: 'RAR',
    category: 'Authorization',
    definition: 'Report completed by a 3PAO attesting to a CSP’s readiness for the authorization process, leading to "FedRAMP Ready" status on the Marketplace.',
    comicAnalogy: 'The Superhero Tryout Evaluation! Proves to government buyers you aren’t just pitching vaporware.',
    nistRef: 'FedRAMP Readiness Guide'
  },
  {
    id: 'sar',
    term: 'Security Assessment Report',
    abbreviation: 'SAR',
    category: 'Authorization',
    definition: 'Report produced by the 3PAO documenting all test findings, vulnerability scan results, penetration test outcomes, and risk recommendations.',
    comicAnalogy: 'The Final Audit Report Card! Reveals every open vulnerability and security victory found during testing.',
    nistRef: 'NIST SP 800-53A'
  },
  {
    id: 'sap',
    term: 'Security Assessment Plan',
    abbreviation: 'SAP',
    category: 'Authorization',
    definition: 'Document created by the 3PAO outlining the exact testing scope, schedule, tools, and methodologies for testing a CSP system.',
    comicAnalogy: 'The Battle Plan before the audit storm! Outlines exactly how Dr. Cyber will attempt to break into your system.',
    nistRef: 'NIST SP 800-53A'
  },
  {
    id: 'crm',
    term: 'Customer Responsibility Matrix',
    abbreviation: 'CRM / CIS',
    category: 'Controls',
    definition: 'Document detailing which security controls are fully provided by the CSP, which are shared, and which are the sole responsibility of the consuming federal agency.',
    comicAnalogy: 'The Chore Chart between Cloud Provider & Federal Agency! E.g., CSP handles physical datacenter security, Agency handles user password policies.',
    nistRef: 'FedRAMP Control Implementation Guide'
  },
  {
    id: 'lis-saas',
    term: 'LiS-SaaS (FedRAMP Tailored)',
    abbreviation: 'LiS-SaaS',
    category: 'Authorization',
    definition: 'Low-Impact Software-as-a-Service baseline designed for low-risk applications (e.g., event planning, survey tools) containing no PII.',
    comicAnalogy: 'The Streamlined Fast-Track for simple cloud tools that don’t handle classified secrets or PII.',
    nistRef: 'FedRAMP Tailored Policy'
  },
  {
    id: 'scr',
    term: 'Significant Change Request',
    abbreviation: 'SCR',
    category: 'Operations',
    definition: 'Formal submission to the AO / PMO before making major architectural, infrastructure, or cryptographic changes to an authorized system.',
    comicAnalogy: 'The Construction Permit before expanding your Cloud Fortress! You must notify auditors BEFORE altering major architecture.',
    nistRef: 'FedRAMP SCR Guidance'
  },
  {
    id: 'scrm',
    term: 'Supply Chain Risk Management',
    abbreviation: 'SCRM (SR Family)',
    category: 'Controls',
    definition: 'NIST SP 800-53 Rev 5 control family requiring CSPs to manage cybersecurity risks across third-party software, vendors, and hardware supply chains.',
    comicAnalogy: 'Inspecting every brick, bolt, and open-source library in your supply chain before building!',
    nistRef: 'NIST SP 800-161 / NIST SP 800-53 Rev 5 SR'
  },
  {
    id: 'tick',
    term: 'TIC / Trusted Internet Connection',
    abbreviation: 'TIC 3.0',
    category: 'Technical',
    definition: 'Federal initiative establishing guidance for securing agency network connections to cloud environments and external endpoints.',
    comicAnalogy: 'The Border Checkpoint for Federal Data Traffic passing between government networks and the public cloud.',
    nistRef: 'CISA TIC 3.0 Guidance'
  }
];
