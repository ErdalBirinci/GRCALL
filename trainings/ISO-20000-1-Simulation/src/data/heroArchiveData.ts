import { HeroArchiveItem } from '../types';

export const HERO_ARCHIVE_DATA: HeroArchiveItem[] = [
  {
    id: 'archive_clause_4',
    clauseRef: 'Clause 4',
    title: 'Context & Scope Vault',
    category: 'Governance',
    keyTakeaways: [
      'The Service Management System (SMS) Scope must explicitly define boundaries and applicability.',
      'Internal and external interested parties (clients, suppliers, regulators) must be mapped alongside their statutory requirements.',
      'Exclusions must be justified and published as documented information approved by Top Management.',
    ],
    diagramType: 'flowchart',
    diagramTitle: 'SMS Scope Boundaries & Context Inflow',
    diagramNodes: [
      { id: '1', label: 'Internal/External Factors', subtext: 'Clause 4.1 Market & Regulatory Drivers', type: 'start' },
      { id: '2', label: 'Interested Parties Requirements', subtext: 'Clause 4.2 Clients, Suppliers & Authorities', type: 'process' },
      { id: '3', label: 'SMS Scope Definition Document', subtext: 'Clause 4.3 Boundaries & Exclusions', type: 'decision' },
      { id: '4', label: 'Published SMS Service Portfolio', subtext: 'Certified Cloud & IT Operations', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Feeds Into' },
      { from: '2', to: '3', label: 'Determines Boundaries' },
      { from: '3', to: '4', label: 'Certified Scope' },
    ],
    isoProTips: [
      {
        hero: 'captain_iso',
        tip: 'Ensure your SMS Scope Document is easily accessible to all auditors and clients. Ambiguity in scope boundaries is the #1 trigger for Clause 4 non-conformities!',
        trapToAvoid: 'Never leave third-party sub-contractor boundaries unstated in the scope text.',
      },
      {
        hero: 'dr_chaos',
        tip: 'Chaos thrives when nobody knows who owns legacy servers! Lock down exact scope boundaries before external Stage 1 audits.',
        trapToAvoid: 'Assuming unmanaged legacy systems are automatically excluded without written justification.',
      },
    ],
    quickReferenceFormula: 'SMS Scope = (Internal Services + External Delivery) - (Justified & Documented Exclusions)',
  },
  {
    id: 'archive_clause_5_6',
    clauseRef: 'Clause 5 & 6',
    title: 'Leadership & SMART Planning Engine',
    category: 'Planning',
    keyTakeaways: [
      'Top Management must sign the SMS Policy and directly participate in quarterly Management Reviews.',
      'All SMS Objectives must be SMART (Specific, Measurable, Achievable, Relevant, Time-bound).',
      'Roles & Governance must be documented via a RACI matrix (Responsible, Accountable, Consulted, Informed).',
    ],
    diagramType: 'pdca',
    diagramTitle: 'Leadership & Continual Risk Alignment Loop',
    diagramNodes: [
      { id: '1', label: 'C-Suite Policy Endorsement', subtext: 'Clause 5.2 Strategic Alignment', type: 'start' },
      { id: '2', label: 'Risk & Opportunity Assessment', subtext: 'Clause 6.1 Threat Mitigation', type: 'process' },
      { id: '3', label: 'SMART Objectives Matrix', subtext: 'Clause 6.2 Availability & SLA Targets', type: 'check' },
      { id: '4', label: 'Controlled System Changes', subtext: 'Clause 6.3 Change Planning', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Policy Direction' },
      { from: '2', to: '3', label: 'Risk-Informed Targets' },
      { from: '3', to: '4', label: 'Resource Plan' },
      { from: '4', to: '1', label: 'Quarterly Audit Review' },
    ],
    isoProTips: [
      {
        hero: 'nova',
        tip: 'Tie every SMS Objective to a numeric KPI (e.g. CSAT ≥ 92%, P1 MTTR < 30 mins). Qualitative goals like "do better" will fail audit scrutiny instantly.',
        trapToAvoid: 'Objectives missing target completion dates or assigned accountability owners.',
      },
      {
        hero: 'pixel',
        tip: 'Map out the RACI matrix early so every team member knows their exact authority level during high-priority incidents.',
        trapToAvoid: 'having multiple Accountable roles for the same service process.',
      },
    ],
    quickReferenceFormula: 'SMART Target = KPI Metric + Threshold Value + Responsible Owner + Target Completion Date',
  },
  {
    id: 'archive_clause_7',
    clauseRef: 'Clause 7',
    title: 'Knowledge Vault & Document Control',
    category: 'Support',
    keyTakeaways: [
      'Documented Information must follow a strict lifecycle: Creation -> Review -> Approval -> Versioning -> Archival.',
      'Staff competency must be verified through documented training logs, certifications, and periodic skill audits.',
      'Service Desk agents must demonstrate immediate awareness of current SMS policies and escalation procedures.',
    ],
    diagramType: 'lifecycle',
    diagramTitle: 'Clause 7.5 Controlled Document Lifecycle',
    diagramNodes: [
      { id: '1', label: 'Drafting & Versioning', subtext: 'Unique ID & Authoring Tag', type: 'start' },
      { id: '2', label: 'Peer Review & CAB Signoff', subtext: 'Verification of Technical Accuracy', type: 'process' },
      { id: '3', label: 'Publish to Knowledge Base', subtext: 'Restricted Access & Version Lock', type: 'check' },
      { id: '4', label: 'Scheduled Review / Archive', subtext: 'Annual Expiration Check', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Submit Draft' },
      { from: '2', to: '3', label: 'Approved Release' },
      { from: '3', to: '4', label: 'Periodic Review' },
    ],
    isoProTips: [
      {
        hero: 'captain_iso',
        tip: 'Keep a master Document Control Register. If an employee uses an unapproved local PDF script during an incident, it is a direct Clause 7.5 breach!',
        trapToAvoid: 'Uncontrolled copies circulating on personal workstations or unmanaged Slack channels.',
      },
      {
        hero: 'nova',
        tip: 'Verify onboarding training records for new service desk agents within 30 days of hiring.',
        trapToAvoid: 'Missing evidence for required staff competence certifications.',
      },
    ],
    quickReferenceFormula: 'Document Control = Version Number + Owner Signoff + Access Rights + Retention Schedule',
  },
  {
    id: 'archive_clause_8_1_3',
    clauseRef: 'Clause 8.1 - 8.3',
    title: 'Service Portfolio, CMDB & SLA Lineage',
    category: 'Operations',
    keyTakeaways: [
      'The CMDB must accurately reflect Configuration Items (CIs), baseline versions, and multi-tier dependencies.',
      'Customer SLAs must be strictly backed by Supplier Underpinning Contracts (UCs) and Operational Level Agreements (OLAs).',
      'The Service Catalogue must differentiate between live production services and pipeline offerings.',
    ],
    diagramType: 'hierarchy',
    diagramTitle: 'Clause 8.3 End-to-End SLA Contract Alignment Lineage',
    diagramNodes: [
      { id: '1', label: 'Customer SLA (99.9% Uptime)', subtext: 'Enterprise Client Contract Target', type: 'start' },
      { id: '2', label: 'Internal OLA (Helpdesk 15m Response)', subtext: 'Tier 1 & 2 Operational Agreement', type: 'process' },
      { id: '3', label: 'Supplier UC (99.99% Cloud Infrastructure)', subtext: 'Underpinning Vendor Guarantee', type: 'check' },
      { id: '4', label: 'CMDB CI Mapping', subtext: 'Hardware, Database & API Lineage', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Supported By' },
      { from: '2', to: '3', label: 'Backed By Vendor' },
      { from: '3', to: '4', label: 'Mapped in CMDB' },
    ],
    isoProTips: [
      {
        hero: 'pixel',
        tip: 'Never sign a customer SLA promising 99.99% uptime if your cloud vendor contract (UC) only guarantees 99.0%! That gap will destroy your SLA health.',
        trapToAvoid: 'Mismatched availability thresholds between vendor UCs and customer SLAs.',
      },
      {
        hero: 'dr_chaos',
        tip: 'If your CMDB isn\'t updated after an infrastructure change, troubleshooting an emergency P1 incident will take 10x longer!',
        trapToAvoid: 'Orphan CIs without assigned owners or dependency links in the CMDB.',
      },
    ],
    quickReferenceFormula: 'SLA Safety Margin = Supplier Vendor Uptime UC ≥ Customer Promised SLA + 0.1% Buffer',
  },
  {
    id: 'archive_clause_8_4_5',
    clauseRef: 'Clause 8.4 - 8.5',
    title: 'CAB Change Pipeline & Transition Shield',
    category: 'Operations',
    keyTakeaways: [
      'All production changes must undergo formal risk assessment and Change Advisory Board (CAB) approval.',
      'Emergency Changes require an expedited approval path and mandatory retroactive documentation.',
      'Releases must be tested in non-production staging environments with verified rollback plans prior to release.',
    ],
    diagramType: 'flowchart',
    diagramTitle: 'Controlled Change & Release Transition Pipeline',
    diagramNodes: [
      { id: '1', label: 'Request for Change (RFC)', subtext: 'Risk & Impact Scoring', type: 'start' },
      { id: '2', label: 'CAB Review & Signoff', subtext: 'Schedule & Rollback Verification', type: 'decision' },
      { id: '3', label: 'Staging Environment Test', subtext: 'Acceptance Criteria Passed', type: 'process' },
      { id: '4', label: 'Production Release Deployment', subtext: 'Post-Implementation Review (PIR)', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Submit RFC' },
      { from: '2', to: '3', label: 'Approved Change' },
      { from: '3', to: '4', label: 'Passes Staging' },
    ],
    isoProTips: [
      {
        hero: 'nova',
        tip: 'Every release must include a tested automated rollback script. If deployment fails at 2 AM, you must be able to restore the previous baseline in minutes.',
        trapToAvoid: 'Deploying code changes directly to production on Friday afternoons without CAB signoff.',
      },
      {
        hero: 'captain_iso',
        tip: 'Emergency changes are a favorite target for ISO auditors. Always ensure post-implementation reviews (PIR) are completed within 24 hours.',
        trapToAvoid: 'Failing to log emergency verbal change approvals in the change register.',
      },
    ],
    quickReferenceFormula: 'Approved Release = CAB Approval + Staging Test Pass + Verified Rollback Plan + PIR Record',
  },
  {
    id: 'archive_clause_8_6_7',
    clauseRef: 'Clause 8.6 - 8.7',
    title: 'Incident, Problem & DR Continuity Matrix',
    category: 'Operations',
    keyTakeaways: [
      'Incident Management focuses on rapid service restoration; Problem Management focuses on finding root causes.',
      'Known Errors must be logged in the KEDB with verified workarounds for immediate Service Desk resolution.',
      'Disaster Recovery (DR) plans must be exercised and tested at least annually with documented recovery evaluation.',
    ],
    diagramType: 'matrix',
    diagramTitle: 'Incident vs Problem vs DR Resolution Matrix',
    diagramNodes: [
      { id: '1', label: 'Service Interruption (Incident)', subtext: 'Goal: Fast Workaround / SLA Restoration', type: 'start' },
      { id: '2', label: 'Root Cause Investigation (Problem)', subtext: 'Goal: Identify RCA & Log KEDB', type: 'process' },
      { id: '3', label: 'Permanent Fix RFC', subtext: 'Goal: Prevent Recurrence in Build', type: 'check' },
      { id: '4', label: 'Annual DR Test Drill', subtext: 'Goal: Verify RTO < 1hr & RPO < 15m', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Repeated Incident' },
      { from: '2', to: '3', label: 'RCA Confirmed' },
      { from: '3', to: '4', label: 'System Hardened' },
    ],
    isoProTips: [
      {
        hero: 'pixel',
        tip: 'Publish workarounds directly to the KEDB. When a P1 incident hits, helpdesk agents shouldn\'t waste time reinventing the wheel!',
        trapToAvoid: 'Treating recurring incidents as isolated events without opening a Problem investigation ticket.',
      },
      {
        hero: 'captain_iso',
        tip: 'An untested Disaster Recovery Plan is worthless to auditors. You must hold evidence of actual drill execution logs and recovery timing.',
        trapToAvoid: 'Claiming DR capability without annual simulated failover drill records.',
      },
    ],
    quickReferenceFormula: 'Resolution Velocity = Workaround in KEDB + RCA Root Cause Fix + Tested DR Failover',
  },
  {
    id: 'archive_clause_9_10',
    clauseRef: 'Clause 9 & 10',
    title: 'Evaluation & Continual Improvement Vault',
    category: 'Assurance',
    keyTakeaways: [
      'Internal Audits must cover all ISO 20000-1 requirements at planned intervals with impartial internal auditors.',
      'Management Reviews must be held regularly to evaluate CSAT, audit findings, SLA health, and improvement opportunities.',
      'All non-conformities and opportunities for improvement must be tracked in the Continual Improvement Register (CIR).',
    ],
    diagramType: 'pdca',
    diagramTitle: 'Clause 10 Continual Improvement Loop (PDCA)',
    diagramNodes: [
      { id: '1', label: 'Performance & CSAT Monitoring', subtext: 'Clause 9.1 KPI Ticker', type: 'start' },
      { id: '2', label: 'Internal Audit & NC Discovery', subtext: 'Clause 9.2 Impartial Review', type: 'process' },
      { id: '3', label: 'Management Review Decisions', subtext: 'Clause 9.3 Resource Allocation', type: 'decision' },
      { id: '4', label: 'Continual Improvement Register (CIR)', subtext: 'Clause 10.1 Corrective Actions', type: 'output' },
    ],
    diagramConnections: [
      { from: '1', to: '2', label: 'Performance Data' },
      { from: '2', to: '3', label: 'Audit Findings' },
      { from: '3', to: '4', label: 'Approved Actions' },
      { from: '4', to: '1', label: 'System Hardened' },
    ],
    isoProTips: [
      {
        hero: 'nova',
        tip: 'Keep your Continual Improvement Register (CIR) active and visible. Showing auditors 5 completed improvement items demonstrates a living SMS!',
        trapToAvoid: 'Having an empty CIR or treating corrective actions as one-time reactive bug fixes.',
      },
      {
        hero: 'dr_chaos',
        tip: 'Never perform an internal audit on your own direct work! Auditor impartiality is mandatory under Clause 9.2.',
        trapToAvoid: 'Auditing your own processes without independent peer verification.',
      },
    ],
    quickReferenceFormula: 'Continual Improvement = Audit Findings + Root Cause Analysis + Corrective Action + CIR Verification',
  },
];
