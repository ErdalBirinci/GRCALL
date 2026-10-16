import { ClauseInfo } from '../types';

export const CLAUSES_DATA: ClauseInfo[] = [
  {
    clauseNumber: 'Clause 4',
    title: 'Context of the Organization',
    description: 'Establishes the foundation of the Service Management System (SMS). Defines internal and external factors, legal & regulatory context, interested parties, and the explicit scope of services covered.',
    mandatoryDocuments: [
      'Documented Scope of the SMS (Clause 4.3)',
      'List of Internal and External Interested Parties and Requirements (Clause 4.2)',
      'Context Assessment & Environmental Analysis (Clause 4.1)',
    ],
    keyRequirements: [
      'Determine external and internal issues relevant to the organization’s purpose.',
      'Identify interested parties (customers, regulators, users, suppliers) and their requirements.',
      'Define boundaries and applicability to establish the official SMS scope.',
      'Ensure services provided internally or by third parties are accounted for in the SMS scope.',
    ],
    practicalExamples: [
      'TechCorp defines its SMS Scope as "Cloud Infrastructure & SaaS Helpdesk Support for Global Enterprise Clients".',
      'Excluding unmanaged legacy on-premise hardware from the SMS scope while explicitly documenting the boundary.',
    ],
    auditTips: [
      'Auditors will check if the SMS Scope statement is published, approved by management, and available as documented information.',
      'Watch out for scope vagueness: Scope must list specific service offerings or locations clearly.',
    ],
  },
  {
    clauseNumber: 'Clause 5',
    title: 'Leadership & Policy',
    description: 'Requires Top Management to demonstrate active commitment, establish the Service Management Policy, align SMS with strategic business objectives, and assign clear roles and authorities.',
    mandatoryDocuments: [
      'Service Management Policy (Clause 5.2)',
      'Organizational Roles, Responsibilities, and Authorities Matrix (RACI) (Clause 5.3)',
      'Top Management Minutes on SMS Direction (Clause 5.1)',
    ],
    keyRequirements: [
      'Top Management must ensure SMS policy and objectives are established and compatible with strategic direction.',
      'Provide necessary human, technical, and financial resources for the SMS.',
      'Promote continual improvement and service-oriented culture across the organization.',
      'Assign an authority responsible for overall SMS implementation and performance reporting.',
    ],
    practicalExamples: [
      'The CEO signs the annual Service Management Policy and reviews quarterly SLA health reports.',
      'Appointing Nova as the Lead Service Management Authority with direct escalation power to the C-suite.',
    ],
    auditTips: [
      'Auditors interview Top Management directly! They will ask how SMS policies support business goals.',
      'Lack of resource allocation (e.g. overloaded service desk staff) is frequently logged as a Leadership non-conformity.',
    ],
  },
  {
    clauseNumber: 'Clause 6',
    title: 'Planning',
    description: 'Pertains to risk management, opportunity exploitation, establishing measurable SMS objectives, and creating formal plans to achieve them and manage system changes.',
    mandatoryDocuments: [
      'Risk & Opportunity Assessment Record (Clause 6.1)',
      'Service Management Objectives & Action Plan (Clause 6.2)',
      'SMS Improvement & Change Plan (Clause 6.3)',
    ],
    keyRequirements: [
      'Identify risks and opportunities related to service performance, demand, and scope changes.',
      'Establish SMART objectives (Specific, Measurable, Achievable, Relevant, Time-bound) at relevant functions.',
      'Define who is responsible, required resources, timelines, and evaluation metrics for objectives.',
      'Plan changes to the SMS in a controlled manner preserving system integrity.',
    ],
    practicalExamples: [
      'Targeting "Reduce Mean Time to Restore Service (MTTR) for P1 incidents by 20% in Q3".',
      'Maintaining an active Risk Register evaluating cloud vendor downtime risk and mitigation steps.',
    ],
    auditTips: [
      'Objectives must be measurable! "Improve customer happiness" is NOT acceptable unless tied to a metric (e.g., CSAT ≥ 92%).',
    ],
  },
  {
    clauseNumber: 'Clause 7',
    title: 'Support of the SMS',
    description: 'Covers resources, human competence, staff awareness, communication mechanisms, documented information management, and knowledge management.',
    mandatoryDocuments: [
      'Competency & Training Records (Clause 7.2)',
      'Communication Plan & Matrix (Clause 7.4)',
      'Procedure for Control of Documented Information (Clause 7.5)',
      'Service Knowledge Base / Information Repository (Clause 7.5.4)',
    ],
    keyRequirements: [
      'Determine and provide required human, infrastructure, and financial resources.',
      'Ensure personnel carrying out SMS activities are competent based on education, training, or experience.',
      'Staff must be aware of SMS policy, objectives, and how they contribute to service effectiveness.',
      'Control documented information: creation, updating, versioning, access, protection, and retention.',
      'Maintain knowledge required to deliver and manage services effectively.',
    ],
    practicalExamples: [
      'Maintaining ITIL 4 / ISO 20000 certifications register for tier-2 helpdesk engineers.',
      'Publishing a controlled Document Lifecycle Matrix specifying document owners, review dates, and approval steps.',
    ],
    auditTips: [
      'Auditors spot-check staff awareness by asking junior service desk agents: "Where do you find the Incident Escalation Policy?"',
    ],
  },
  {
    clauseNumber: 'Clause 8.1 - 8.3',
    title: 'Operation: Portfolio & Relationships',
    description: 'Covers Operational Planning, Service Portfolio, Service Catalogue Management, Asset & Configuration Management, Business Relationships, Service Level Management, and Supplier Management.',
    mandatoryDocuments: [
      'Service Catalogue (Clause 8.2.2)',
      'Configuration Management Database (CMDB) & Baseline (Clause 8.2.4)',
      'Service Level Agreements (SLAs) with Clients (Clause 8.3.2)',
      'Contracts / Underpinning Agreements (UCs) with Suppliers (Clause 8.3.3)',
    ],
    keyRequirements: [
      'Maintain an accurate, accessible Service Catalogue describing all live and pipeline services.',
      'Uniquely identify Configuration Items (CIs), record CI attributes, baseline configurations, and dependencies.',
      'Review SLAs annually with customers and monitor performance against agreed targets.',
      'Manage internal suppliers (OLAs) and external vendors (UCs) with contractual performance alignment.',
    ],
    practicalExamples: [
      'Recording server hardware CIs, software licenses, and database links in a central CMDB.',
      'Executing a quarterly Supplier Performance Review with cloud hosting vendors against 99.9% uptime UCs.',
    ],
    auditTips: [
      'Mismatch between Vendor Contracts (UCs) and Customer SLAs (e.g., vendor SLA is 99% but customer SLA promises 99.9%) is a major audit trap!',
    ],
  },
  {
    clauseNumber: 'Clause 8.4 - 8.5',
    title: 'Operation: Supply, Design & Transition',
    description: 'Covers Budgeting & Accounting for Services, Demand & Capacity Management, Change Management, Service Design & Transition, and Release & Deployment Management.',
    mandatoryDocuments: [
      'Service Budget & Cost Allocation Model (Clause 8.4.1)',
      'Capacity & Demand Management Plan (Clause 8.4.3)',
      'Change Management Policy & Emergency Change Procedure (Clause 8.5.1)',
      'Service Design Package (SDP) (Clause 8.5.2)',
      'Release & Deployment Plan & Acceptance Criteria (Clause 8.5.3)',
    ],
    keyRequirements: [
      'Forecast service demand and manage resources/capacity to meet present and future performance targets.',
      'Establish a formal Change Advisory Board (CAB) and risk-assess all proposed service/infrastructure changes.',
      'Design new or modified services specifying technical, operational, and SLA requirements before transition.',
      'Test releases in a non-production staging environment against documented deployment criteria.',
    ],
    practicalExamples: [
      'Simulating Black Friday web traffic spikes to scale server capacity in accordance with the Demand Plan.',
      'Requiring peer review and automated rollback plan before approving production deployment of v2.4 API.',
    ],
    auditTips: [
      'Emergency Changes must be retroactively documented and audited. Bypassing change approvals without audit trail = instant Major Non-Conformity!',
    ],
  },
  {
    clauseNumber: 'Clause 8.6 - 8.7',
    title: 'Operation: Resolution & Assurance',
    description: 'Focuses on Incident Management, Service Request Management, Problem Management, Availability Management, Service Continuity, and Information Security Management.',
    mandatoryDocuments: [
      'Incident Management & Escalation Procedure (Clause 8.6.1)',
      'Problem Management & Root Cause Analysis (RCA) Records (Clause 8.6.3)',
      'Service Continuity & Disaster Recovery Plan (DRP) (Clause 8.7.2)',
      'Information Security Controls & Breach Log (Clause 8.7.3)',
    ],
    keyRequirements: [
      'Restore normal service operation as quickly as possible following incidents, adhering to SLA priority targets.',
      'Identify root causes of recurring incidents (Problems), log Known Errors, and implement permanent workarounds/fixes.',
      'Develop, test, and maintain Service Continuity Plans (DRP) at planned intervals (e.g., annual DR drill).',
      'Implement information security controls to safeguard confidentiality, integrity, and availability of client data.',
    ],
    practicalExamples: [
      'Classifying a database outage as Major Incident (P1), convening war room, restoring from snapshot within 45 min target.',
      'Investigating 5 repeat network timeouts to identify a failing switch module via Root Cause Analysis (RCA).',
    ],
    auditTips: [
      'An untested Disaster Recovery Plan is treated as non-existent! Evidence of annual testing and test evaluation is mandatory.',
    ],
  },
  {
    clauseNumber: 'Clause 9 & 10',
    title: 'Evaluation & Continual Improvement',
    description: 'Requires systematic monitoring, customer satisfaction measurement, internal audits, management reviews, non-conformity remediation, and proactive continual improvement (PDCA).',
    mandatoryDocuments: [
      'SMS Performance & Customer Satisfaction Measurement Reports (Clause 9.1)',
      'Internal Audit Program, Schedule, and Audit Reports (Clause 9.2)',
      'Management Review Minutes and Decision Log (Clause 9.3)',
      'Corrective Action Register & Continual Improvement Register (CIR) (Clause 10.1 & 10.2)',
    ],
    keyRequirements: [
      'Conduct planned internal audits at least annually covering all ISO 20000-1 requirements.',
      'Top Management must review SMS performance, customer feedback, audit results, and risk updates at planned intervals.',
      'Investigate non-conformities, eliminate root causes, and evaluate corrective action effectiveness.',
      'Maintain a Continual Improvement Register (CIR) to evaluate, prioritize, and execute improvement initiatives.',
    ],
    practicalExamples: [
      'Logging an internal audit finding regarding missing asset tags, initiating a 30-day corrective action plan.',
      'Reviewing CSAT survey trends during biannual Management Review meeting and allocating budget for AI Helpdesk chatbot.',
    ],
    auditTips: [
      'If you have zero items in your Continual Improvement Register, auditors will challenge whether your SMS is truly operating!',
    ],
  },
];
