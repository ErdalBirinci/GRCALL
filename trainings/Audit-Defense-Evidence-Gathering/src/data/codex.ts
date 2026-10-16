export interface CodexEntry {
  id: string;
  framework: 'ISO 27001:2022' | 'SOC 2' | 'TISAX';
  controlNumber: string;
  title: string;
  description: string;
  evidenceExamples: string[];
  commonDeficiencies: string[];
  auditorLookout: string;
}

export const CODEX_ENTRIES: CodexEntry[] = [
  // ISO 27001:2022 Controls
  {
    id: 'iso-a5.15',
    framework: 'ISO 27001:2022',
    controlNumber: 'Control A.5.15',
    title: 'Access Control',
    description: 'Rules to grant, modify, and revoke access based on business and security requirements. Must follow the principle of least privilege.',
    evidenceExamples: [
      'Formal Access Control Policy',
      'Role-Based Access Control (RBAC) matrix in Okta / AWS IAM',
      'Manager access request signoffs and approval tickets'
    ],
    commonDeficiencies: [
      'Unsigned access request tickets',
      'Shared or generic root/admin accounts',
      'Inconsistent privilege levels between departments'
    ],
    auditorLookout: 'Auditors look for unapproved privileges granted directly outside ticketing systems or standard RBAC groups.'
  },
  {
    id: 'iso-a5.18',
    framework: 'ISO 27001:2022',
    controlNumber: 'Control A.5.18',
    title: 'Access Rights Review',
    description: 'Owners of information assets shall regularly review users access rights to production systems, code repositories, and sensitive databases.',
    evidenceExamples: [
      'Quarterly user entitlement review logs with system exports',
      'Manager confirmation emails or signoff timestamps',
      'Ticket logs for immediate revocation of terminated employees'
    ],
    commonDeficiencies: [
      'Manual spreadsheets lacking system export timestamps',
      'Terminated employees retaining active SSO or Git access',
      'Reviewers approving their own elevated privileges'
    ],
    auditorLookout: 'Auditors compare HR offboarding timestamps against SSO/IAM deactivation logs to find delayed revoking.'
  },
  {
    id: 'iso-a8.25',
    framework: 'ISO 27001:2022',
    controlNumber: 'Control A.8.25',
    title: 'Secure Development Lifecycle (SDLC)',
    description: 'Rules for secure development shall be established and applied. All code changes must undergo code review, static analysis, and testing prior to deployment.',
    evidenceExamples: [
      'GitHub pull request approval logs with branch protection rules',
      'Automated SAST/DAST CI/CD build output logs',
      'Separation of environments (Dev, Staging, Production)'
    ],
    commonDeficiencies: [
      'Developers pushing directly to main branch without PR approvals',
      'Bypassing CI/CD checks during emergency deployments',
      'Production database sanitized copies used in dev without anonymization'
    ],
    auditorLookout: 'Auditors spot-check git commit timestamps against Jira ticket approval dates to find retrospective ticket generation.'
  },
  {
    id: 'iso-a5.19',
    framework: 'ISO 27001:2022',
    controlNumber: 'Control A.5.19',
    title: 'Information Security in Supplier Relationships',
    description: 'Processes and procedures shall be defined and implemented to manage information security risks associated with third-party vendors and cloud SaaS providers.',
    evidenceExamples: [
      'Annual Third-Party Vendor Security Risk Assessments',
      'Executed Data Processing Agreements (DPA) with Standard Contractual Clauses',
      'Current SOC 2 Type II or ISO 27001 certificates of critical vendors'
    ],
    commonDeficiencies: [
      'Expired vendor SOC 2 reports (> 12 months old) without bridge letters',
      'Lack of signed DPAs for SaaS tools handling customer PII',
      'Shadow IT software adopted without security review'
    ],
    auditorLookout: 'Auditors check if critical vendors with access to production data have been evaluated within the last 365 days.'
  },
  {
    id: 'iso-a5.24',
    framework: 'ISO 27001:2022',
    controlNumber: 'Control A.5.24',
    title: 'Information Security Incident Management Planning',
    description: 'Management shall plan and prepare for information security incident handling by establishing processes, roles, and evidence preservation guidelines.',
    evidenceExamples: [
      'Incident Response Plan with defined severity levels & escalation paths',
      'Chain-of-custody log for forensic images & SIEM log exports',
      'Annual tabletop exercise simulation reports'
    ],
    commonDeficiencies: [
      'Wiping compromised virtual machines before taking forensic snapshots',
      'Inconsistent timestamp synchronization (NTP drift) across server logs',
      'Failure to report breach to regulators within statutory deadlines (e.g. 72h GDPR)'
    ],
    auditorLookout: 'Auditors verify whether incident logs are write-once read-many (WORM) compliant to prevent post-incident evidence tampering.'
  },
  {
    id: 'iso-clause-9.3',
    framework: 'ISO 27001:2022',
    controlNumber: 'Clause 9.3',
    title: 'Management Review',
    description: 'Top management shall review the organization ISMS at planned intervals to ensure its continuing suitability, adequacy, and effectiveness.',
    evidenceExamples: [
      'Formal Management Review Meeting Minutes signed by C-Suite',
      'ISMS KPI Dashboard (e.g., training compliance %, open vulnerability count, risk SLA)',
      'Internal audit findings & Corrective Action Plans (CAPA)'
    ],
    commonDeficiencies: [
      'Meeting minutes missing C-Level attendance evidence',
      'Generic agendas omitting residual risk review or resource adequacy',
      'Unfulfilled action items from previous annual reviews'
    ],
    auditorLookout: 'Auditors check if executive management actively evaluates security metrics rather than rubber-stamping a annual document.'
  },

  // SOC 2 Trust Services Criteria
  {
    id: 'soc2-cc6.1',
    framework: 'SOC 2',
    controlNumber: 'CC6.1 / CC6.2',
    title: 'Logical Access & Privileged Accounts',
    description: 'The entity implements logical access security software, infrastructure, and architectures to prevent unauthorized access to systems and data.',
    evidenceExamples: [
      'Multi-Factor Authentication (MFA) enforcement policies across all SSO apps',
      'Automated deprovisioning scripts tied to HR system offboarding',
      'PAM (Privileged Access Management) session recording logs'
    ],
    commonDeficiencies: [
      'MFA bypass exceptions for legacy admin accounts',
      'Stale API keys with administrator permissions',
      'Lack of periodic review for service accounts'
    ],
    auditorLookout: 'Auditors test whether administrative accounts are protected by mandatory hardware/app-based MFA without SMS fallback.'
  },
  {
    id: 'soc2-cc8.1',
    framework: 'SOC 2',
    controlNumber: 'CC8.1',
    title: 'Change Management & Release Control',
    description: 'The entity authorizes, designs, tests, approves, and implements changes to infrastructure, data, and software to meet objectives.',
    evidenceExamples: [
      'Jira workflow state machine requiring peer reviewer & QA signoffs',
      'Automated pipeline deployment logs showing enforcement of mandatory tests',
      'Emergency change authorization records'
    ],
    commonDeficiencies: [
      'Changes deployed directly to production by single individual without peer review',
      'Missing roll-back plan documentation for major releases',
      'Inadequate separation of duties between code authors and production deployers'
    ],
    auditorLookout: 'Auditors sample production deployment dates and cross-verify with commit logs to ensure separation of duties.'
  },
  {
    id: 'soc2-cc9.2',
    framework: 'SOC 2',
    controlNumber: 'CC9.2',
    title: 'Vendor Risk Management',
    description: 'The entity assesses and manages risks associated with vendors and business partners who have access to customer data or systems.',
    evidenceExamples: [
      'Vendor risk mapping register with impact ratings',
      'Review of vendor SOC 2 Complementary User Entity Controls (CUECs)',
      'Right-to-audit contract clauses'
    ],
    commonDeficiencies: [
      'Failing to verify whether internal company operations implement required vendor CUECs',
      'No documented evaluation of sub-processors',
      'Inability to produce contracts upon auditor request'
    ],
    auditorLookout: 'Auditors check if you have assessed the vendor CUECs (Complementary User Entity Controls) and applied matching internal controls.'
  },

  // TISAX Controls
  {
    id: 'tisax-al3',
    framework: 'TISAX',
    controlNumber: 'TISAX AL3 / VDA ISA 5.0',
    title: 'Prototype Protection & Security Zones',
    description: 'Special protection measures required for automotive prototypes, confidential components, and testing environments (Assessment Level 3 High Protection).',
    evidenceExamples: [
      'Clean Desk & Clean Screen physical enforcement logs',
      'Data loss prevention (DLP) policies preventing prototype CAD exports',
      'Visitor registration & biometric access logs for high-security labs'
    ],
    commonDeficiencies: [
      'Unshielded windows facing public areas in prototype development zones',
      'Unauthorized photography or mobile device usage in testing areas',
      'Sharing prototype telemetry with unvetted subcontractors'
    ],
    auditorLookout: 'Auditors check for strict physical and digital isolation of automotive partner prototype specifications.'
  }
];
