export interface AuditProTip {
  title: string;
  clauseRef: string;
  category: 'ISO 27017' | 'ISO 27018' | 'Auditor Insight';
  content: string;
  auditorAnecdote: string;
  keyTakeaway: string;
  commonAuditPitfall: string;
}

export const PRO_TIPS_BY_CODE: Record<string, AuditProTip> = {
  'CLD.6.3.1': {
    title: 'Shared Responsibility & Guest OS Security',
    clauseRef: 'ISO/IEC 27017 CLD.6.3.1',
    category: 'ISO 27017',
    content:
      'In IaaS deployments, cloud customers often mistakenly assume the cloud provider patches virtual machines. Lead Auditors look for written Matrix Agreements specifying exact operational boundaries.',
    auditorAnecdote:
      '“During an enterprise financial audit, the client suffered a breach due to an unpatched Linux kernel on an EC2 instance. They blamed AWS, but ISO 27017 CLD.6.3.1 clearly assigned OS patch management to the customer. They failed the audit.”',
    keyTakeaway: 'Always document and verify the RACI (Responsible, Accountable, Consulted, Informed) matrix for each cloud service model.',
    commonAuditPitfall: 'Assuming the CSP handles OS vulnerability scans without verifying the SLA contract.',
  },
  'CLD.8.1.5': {
    title: 'Cloud Asset Erasure & Sanitization',
    clauseRef: 'ISO/IEC 27017 CLD.8.1.5',
    category: 'ISO 27017',
    content:
      'When multi-tenant cloud storage drives are returned or decommissioned, standard format commands are insufficient. ISO 27017 requires verified cryptographic key erasure or physical shredding certificates.',
    auditorAnecdote:
      '“An e-commerce company deleted their customer DB instance before migration, but retained the KMS encryption key in plaintext backup. Auditors flagged this as a non-conformity under CLD.8.1.5 because key destruction was not proven.”',
    keyTakeaway: 'Cryptographic erasure (destroying the data encryption key) is the standard method for instant sanitization in multi-tenant storage.',
    commonAuditPitfall: 'Relying on software deletion without demanding a formal Certificate of Destruction from the CSP.',
  },
  'CLD.9.5.1': {
    title: 'Hypervisor Hardening & Segregation',
    clauseRef: 'ISO/IEC 27017 CLD.9.5.1',
    category: 'ISO 27017',
    content:
      'Virtual Machine isolation is the core defense against tenant-to-tenant attacks. Auditors verify that CSPs use hardware-assisted virtualization microcode patches (e.g. Spectre/Meltdown mitigation).',
    auditorAnecdote:
      '“In a cloud audit, the CSP could not produce Third-Party SOC 2 Type II or ISO 27017 attestation reports proving hypervisor memory isolation testing. The lead auditor issued a major non-conformity.”',
    keyTakeaway: 'Require CSPs to supply independent annual penetration test summaries of their hypervisor virtualization layer.',
    commonAuditPitfall: 'Accepting marketing claims of isolation without reviewing independent SOC 2 / ISO 27017 third-party audit reports.',
  },
  'CLD.12.1.5': {
    title: 'Cloud Admin Control Plane Protection',
    clauseRef: 'ISO/IEC 27017 CLD.12.1.5',
    category: 'ISO 27017',
    content:
      'Administrative access to cloud management consoles (AWS Console, Azure Portal, GCP Cloud Console) represents high-privilege risk. Mandatory FIDO2/Hardware MFA and SSH bastion logging are strictly audited.',
    auditorAnecdote:
      '“An administrator used SMS-based 2FA for root AWS account access. SIM-swapping allowed hackers to wipe production S3 buckets. ISO 27017 auditors strictly require phishing-resistant MFA tokens for cloud root accounts.”',
    keyTakeaway: 'Enforce hardware MFA tokens and zero-standing-privilege RBAC for all cloud infrastructure control plane accounts.',
    commonAuditPitfall: 'Allowing root or global admin accounts without hardware security keys or IP-restricted conditional access.',
  },
  'CLD.13.1.4': {
    title: 'Virtual Network Hardening & Subnet Isolation',
    clauseRef: 'ISO/IEC 27017 CLD.13.1.4',
    category: 'ISO 27017',
    content:
      'Virtual networks must be micro-segmented using Security Groups, Network ACLs, and isolated private subnets. Database servers must never have public IPv4 addresses assigned.',
    auditorAnecdote:
      '“A healthcare startup placed their Postgres DB in a public VPC subnet with 0.0.0.0/0 port 5432 open for convenience. Auditors caught this within 5 minutes using Nmap scans during the Stage 2 ISO audit.”',
    keyTakeaway: 'Keep data tier subnets completely private; route external traffic strictly through application load balancers and web application firewalls.',
    commonAuditPitfall: 'Leaving wide-open Security Group rules (0.0.0.0/0) on internal backend ports.',
  },
  'A.1.1': {
    title: 'Consent & Customer Data Processing Instructions',
    clauseRef: 'ISO/IEC 27018 Annex A.1.1',
    category: 'ISO 27018',
    content:
      'A PII processor (CSP) must process customer personal data strictly in accordance with written customer instructions, typically documented in a Data Processing Agreement (DPA).',
    auditorAnecdote:
      '“A SaaS provider used customer uploaded CRM records to train an AI model without explicit opt-in consent. Under ISO 27018 A.1.1, auditors cited them for unauthorized processing outside customer instructions.”',
    keyTakeaway: 'Ensure DPAs explicitly prohibit using customer PII for secondary purposes like model training or internal telemetry.',
    commonAuditPitfall: 'Mixing customer production PII into dev/test environments without anonymization or customer consent.',
  },
  'A.2.1': {
    title: 'Prohibition of PII Usage for Marketing',
    clauseRef: 'ISO/IEC 27018 Annex A.2.1',
    category: 'ISO 27018',
    content:
      'CSPs are strictly forbidden from analyzing or profiling customer personal data for advertising or marketing target creation without explicit written consent.',
    auditorAnecdote:
      '“A free cloud storage vendor scanned user photos to serve targeted ads. When applying for ISO 27018 certification, they failed automatically due to violating Annex A.2.1.”',
    keyTakeaway: 'Maintain strict technical barriers separating customer tenant databases from commercial ad engines or marketing analytics.',
    commonAuditPitfall: 'Assuming privacy policy disclaimers override ISO 27018 mandatory marketing restrictions.',
  },
  'A.3.1': {
    title: 'Data Encryption at Rest & in Transit',
    clauseRef: 'ISO/IEC 27018 Annex A.3.1',
    category: 'ISO 27018',
    content:
      'All PII transmitted over public networks or stored on cloud media must be encrypted using strong cryptographic algorithms (e.g., TLS 1.3, AES-256-GCM).',
    auditorAnecdote:
      '“An auditor inspected TLS cipher suites on a customer portal and found TLS 1.0 enabled with weak 3DES ciphers. The ISO 27018 certificate was withheld until modern ciphers were enforced.”',
    keyTakeaway: 'Automate KMS key rotation and enforce TLS 1.3 minimum versions across all API endpoints and cloud storage buckets.',
    commonAuditPitfall: 'Leaving internal microservice-to-microservice traffic unencrypted on virtual networks.',
  },
  'A.4.2': {
    title: 'Sub-Processor Disclosure & Vendor Risk',
    clauseRef: 'ISO/IEC 27018 Annex A.4.2',
    category: 'ISO 27018',
    content:
      'CSPs must publicly disclose all third-party sub-processors (e.g. analytics, billing, hosting vendors) handling customer PII and notify customers prior to any vendor changes.',
    auditorAnecdote:
      '“A cloud platform added a new log monitoring vendor without updating their public sub-processor registry. During an ISO 27018 surveillance audit, this resulted in a minor non-conformity.”',
    keyTakeaway: 'Maintain an automated sub-processor notification portal for cloud customers with a 30-day advance objection period.',
    commonAuditPitfall: 'Onboarding new SaaS sub-processors without reviewing their SOC 2 / ISO 27018 compliance posture.',
  },
  'A.5.1': {
    title: 'Data Subject Breach Notification Promptness',
    clauseRef: 'ISO/IEC 27018 Annex A.5.1',
    category: 'ISO 27018',
    content:
      'In the event of a security incident affecting customer PII, the CSP must notify the cloud customer without undue delay and provide breach forensic logs.',
    auditorAnecdote:
      '“A CSP took 14 days to inform a customer of an unauthorized database snapshot export. ISO 27018 requires notification without delay; auditors flagged the incident response team for SLA failure.”',
    keyTakeaway: 'Establish automated incident notification pipelines capable of alerting customers within 24–72 hours of incident confirmation.',
    commonAuditPitfall: 'Delaying incident notification while attempting internal resolution without customer visibility.',
  },
};

export const DEFAULT_AUDIT_PRO_TIP: AuditProTip = {
  title: 'Cloud Security Audit Best Practice',
  clauseRef: 'ISO/IEC 27017 & 27018 Guidance',
  category: 'Auditor Insight',
  content:
    'ISO/IEC 27017 extends ISO 27001 for cloud services, while ISO/IEC 27018 specifically safeguards PII in public cloud environments. Auditors inspect both technical controls and contractual RACI matrices.',
  auditorAnecdote:
    '“Lead Auditors look for objective evidence: log files, KMS policies, automated terraform scripts, and third-party audit reports — not just verbal promises or policy documents.”',
  keyTakeaway: 'Document everything in code and automated policy enforcement to pass Stage 2 audits seamlessly.',
  commonAuditPitfall: 'Relying on manual compliance checklists instead of continuous infrastructure-as-code monitoring.',
};
