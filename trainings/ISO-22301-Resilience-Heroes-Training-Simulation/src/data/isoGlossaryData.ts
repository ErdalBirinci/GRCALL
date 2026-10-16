export interface IsoGlossaryItem {
  id: string;
  term: string;
  category: 'Clause' | 'Definition' | 'Metric' | 'Role';
  isoRef?: string;
  summary: string;
  detailedExplanation: string;
  SimTip: string;
  exampleScenario: string;
}

export const ISO_GLOSSARY: IsoGlossaryItem[] = [
  // CLAUSES
  {
    id: 'clause-4',
    term: 'Clause 4: Context of the Organization',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 4',
    summary: 'Establishes the internal and external context, interested parties, and boundaries (scope) of the BCMS.',
    detailedExplanation: `Clause 4 is the foundation of your Business Continuity Management System (BCMS). It mandates that an organization must:
• 4.1 Understand the organization and its context (legal, cultural, competitive, operational environment).
• 4.2 Understand the needs and expectations of interested parties (customers, regulators, suppliers, employees).
• 4.3 Determine the scope of the BCMS (physical sites, products, services, suppliers included or excluded).
• 4.4 Establish, implement, maintain, and continually improve the BCMS.`,
    SimTip: 'Captain Continuity says: "You can\'t build a superhero shield if you don\'t know what you are protecting!"',
    exampleScenario: 'GlobalTech Solutions identifies that its cloud payment gateway is in scope, while its employee recreational lounge is out of scope.'
  },
  {
    id: 'clause-5',
    term: 'Clause 5: Leadership',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 5',
    summary: 'Demands top management commitment, establishing the BC Policy, and assigning organizational roles.',
    detailedExplanation: `Clause 5 ensures top management is actively involved rather than delegating responsibility away:
• 5.1 Leadership & Commitment: Top management must allocate budget, approve strategy, and align BCMS with business goals.
• 5.2 Business Continuity Policy: Must be documented, communicated, and reviewed periodically.
• 5.3 Roles, Responsibilities & Authorities: Assigning BC Coordinators, Incident Commanders, and Crisis Teams.`,
    SimTip: 'Auditor Alice warning: "If the CEO doesn\'t sign the BC Policy, you fail the audit on Day 1!"',
    exampleScenario: 'CEO Victor Sterling signs the BC Policy and establishes a dedicated Incident Command budget.'
  },
  {
    id: 'clause-6',
    term: 'Clause 6: Planning',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 6',
    summary: 'Focuses on addressing risks & opportunities, and setting measurable business continuity objectives.',
    detailedExplanation: `Planning ensures proactive risk mitigation before disasters occur:
• 6.1 Actions to address risks and opportunities: Identify what could go wrong with the BCMS itself and operational threats.
• 6.2 Business continuity objectives & planning to achieve them: Must be measurable, consistent with policy, monitored, and updated.`,
    SimTip: 'Captain Continuity says: "Hoping nothing bad happens is NOT a business continuity plan!"',
    exampleScenario: 'GlobalTech sets an objective to ensure 99.9% uptime of core customer portals with RTO < 2 hours.'
  },
  {
    id: 'clause-7',
    term: 'Clause 7: Support',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 7',
    summary: 'Covers resources, employee competence, awareness, internal/external communication, and document control.',
    detailedExplanation: `Support provides the fuel for the BCMS engine:
• 7.1 Resources: Budget, staffing, infrastructure, alternate workspaces.
• 7.2 Competence: Ensuring staff have training and experience to fulfill BC roles.
• 7.3 Awareness: All employees must know their role during a disaster and the BC policy.
• 7.4 Communication: Internal (staff notifications) and external (media, regulators, customers).
• 7.5 Documented Information: Control of BC plans, BIA reports, and audit logs.`,
    SimTip: 'Alex Mercer notes: "An emergency plan is useless if staff don\'t know where to find it during a blackout!"',
    exampleScenario: 'GlobalTech conducts bi-annual staff awareness workshops and maintains emergency call trees.'
  },
  {
    id: 'clause-8',
    term: 'Clause 8: Operation',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 8',
    summary: 'The operational heart: BIA, Risk Assessment, BC Strategies, Plans, and Exercising/Testing.',
    detailedExplanation: `Operation is where ISO 22301 comes alive on the ground:
• 8.1 Operational Planning & Control.
• 8.2 Business Impact Analysis (BIA) & Risk Assessment (RA): Identify critical activities, MTPD, RTO, RPO, and key dependencies.
• 8.3 Business Continuity Strategies & Solutions: Define how to continue or recover activities (e.g. redundant servers, hot sites, cross-trained staff).
• 8.4 Business Continuity Plans (BCP) & Incident Response Procedures: Step-by-step emergency instructions.
• 8.5 Exercise Program (Testing): Desk checks, simulations, full-scale drills to validate plans.`,
    SimTip: 'Disaster Dan laughs: "I love untested BCPs — they fall apart at the first sign of trouble!"',
    exampleScenario: 'GlobalTech conducts a simulated ransomware attack exercise to test its backup restoration within RPO limits.'
  },
  {
    id: 'clause-9',
    term: 'Clause 9: Performance Evaluation',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 9',
    summary: 'Measuring BCMS effectiveness via metrics, internal audits, and top management reviews.',
    detailedExplanation: `Performance evaluation measures if the BCMS actually works:
• 9.1 Monitoring, Measurement, Analysis & Evaluation: Track KPIs like exercise pass rates and recovery times.
• 9.2 Internal Audit: Independent review of the BCMS against ISO 22301 requirements and internal rules.
• 9.3 Management Review: Top management formally reviews audit results, exercise outcomes, and resources.`,
    SimTip: 'Auditor Alice check: "No internal audit report = Major Non-Conformity!"',
    exampleScenario: 'Auditor Alice verifies that internal audits were conducted by impartial staff before stage 2 certification.'
  },
  {
    id: 'clause-10',
    term: 'Clause 10: Improvement',
    category: 'Clause',
    isoRef: 'ISO 22301:2019 Clause 10',
    summary: 'Handling nonconformities, taking corrective actions, and driving continual BCMS enhancement.',
    detailedExplanation: `Clause 10 closes the PDCA (Plan-Do-Check-Act) loop:
• 10.1 Nonconformity & Corrective Action: Root cause analysis when things go wrong or audit findings occur.
• 10.2 Continual Improvement: Enhancing the BCMS suitability, adequacy, and effectiveness over time.`,
    SimTip: 'Captain Continuity motto: "A mistake is an opportunity to make your shield indestructible!"',
    exampleScenario: 'After a minor exercise delay, GlobalTech automates failover scripts as a corrective action.'
  },

  // METRICS & CONCEPTS
  {
    id: 'metric-mtpd',
    term: 'MTPD (Maximum Tolerable Period of Disruption)',
    category: 'Metric',
    summary: 'The timeframe after which an organization’s viability is fatally threatened if a process remains down.',
    detailedExplanation: 'MTPD (also called MAO - Maximum Acceptable Outage) is set by business stakeholders during the BIA. If outage time exceeds MTPD, the company faces catastrophic financial, legal, or regulatory failure.',
    SimTip: 'MTPD is the cliff drop! RTO must ALWAYS be shorter than MTPD!',
    exampleScenario: 'For a bank’s main transaction engine, MTPD might be 4 hours. If down longer, regulators revoke the banking license.'
  },
  {
    id: 'metric-rto',
    term: 'RTO (Recovery Time Objective)',
    category: 'Metric',
    summary: 'Target time set for resuming a disrupted activity or system after an incident occurs.',
    detailedExplanation: 'RTO is the target recovery speed (e.g., 2 hours). It must be strictly less than MTPD to provide a safety margin before catastrophic damage occurs.',
    SimTip: 'RTO = How fast your team must get back online before Disaster Dan wins!',
    exampleScenario: 'Setting an RTO of 1 hour for customer billing servers so services resume well within the 6-hour MTPD.'
  },
  {
    id: 'metric-rpo',
    term: 'RPO (Recovery Point Objective)',
    category: 'Metric',
    summary: 'Maximum acceptable amount of data loss measured in time prior to the disruption.',
    detailedExplanation: 'RPO defines how far back you can afford to lose data. An RPO of 15 minutes means backups must be taken at least every 15 minutes, so no more than 15 minutes of transactional data is lost.',
    SimTip: 'RPO = How much data you are willing to watch vanish into thin air!',
    exampleScenario: 'E-commerce database RPO = 5 minutes (continuous replication). Standard monthly archived files RPO = 24 hours.'
  },
  {
    id: 'metric-mbco',
    term: 'MBCO (Minimum Business Continuity Objective)',
    category: 'Metric',
    summary: 'The minimum level of services or output acceptable to achieve business goals during disruption.',
    detailedExplanation: 'During a crisis, you don’t need 100% capacity right away. MBCO defines the acceptable degraded state (e.g., operating at 40% capacity to handle urgent customer orders while secondary systems are restored).',
    SimTip: 'MBCO is survival mode! Prioritize vital functions first, luxury features later.',
    exampleScenario: 'A hospital operating emergency ER care at 100% while deferring non-urgent cosmetic surgeries during a power shortage.'
  },

  // DEFINITIONS
  {
    id: 'def-bia',
    term: 'BIA (Business Impact Analysis)',
    category: 'Definition',
    isoRef: 'Clause 8.2.2',
    summary: 'Process of analyzing activities and the effect that a business disruption might have upon them.',
    detailedExplanation: 'BIA quantifies financial, operational, legal, and reputational impacts over time. It establishes priorities, MTPD, RTO, RPO, and required resources for recovery.',
    SimTip: 'The BIA is your roadmap: It tells you which fires to put out first!',
    exampleScenario: 'Surveying all department heads to determine that payroll can wait 3 days, but online checkout cannot wait 30 minutes.'
  },
  {
    id: 'def-bcp',
    term: 'BCP (Business Continuity Plan)',
    category: 'Definition',
    isoRef: 'Clause 8.4',
    summary: 'Documented procedures that guide an organization to respond, recover, resume, and restore to pre-defined levels.',
    detailedExplanation: 'BCPs are actionable playbooks containing response steps, contact lists, alternate site locations, recovery procedures, and communication trees.',
    SimTip: 'Keep BCPs simple, clear, and available offline! Nobody reads 300-page manuals during an earthquake.',
    exampleScenario: 'A 4-page laminated emergency response quick-guide for the IT Crisis Team.'
  }
];
