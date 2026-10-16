export interface GlossaryTerm {
  term: string;
  aliases: string[];
  title: string;
  category: 'ISO 27017' | 'ISO 27018' | 'Cloud Architecture' | 'Governance';
  clauseRef?: string;
  definition: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'hypervisor',
    aliases: ['hypervisors', 'Hypervisor', 'Hypervisors'],
    title: 'Hypervisor (Virtual Machine Monitor)',
    category: 'ISO 27017',
    clauseRef: 'CLD.9.5.1',
    definition:
      'Firmware or software layer creating & isolating Virtual Machines (VMs). ISO 27017 mandates hypervisor hardening to prevent cross-tenant hardware side-channel leaks.',
  },
  {
    term: 'pii',
    aliases: ['PII', 'personally identifiable information', 'Personally Identifiable Information'],
    title: 'PII (Personally Identifiable Information)',
    category: 'ISO 27018',
    clauseRef: 'ISO 27018 Overview',
    definition:
      'Any data directly or indirectly identifying a natural person (e.g. email, SSN, IP, medical records). Protected under ISO/IEC 27018 in public clouds.',
  },
  {
    term: 'shared responsibility',
    aliases: ['Shared Responsibility', 'Shared Responsibility Matrix', 'shared responsibility matrix'],
    title: 'Shared Responsibility Model',
    category: 'ISO 27017',
    clauseRef: 'CLD.6.3.1',
    definition:
      'Framework partitioning security duties between Cloud Service Customer (CSC) and Provider (CSP) across IaaS, PaaS, and SaaS layers.',
  },
  {
    term: 'iaas',
    aliases: ['IaaS', 'Infrastructure as a Service'],
    title: 'IaaS (Infrastructure as a Service)',
    category: 'Cloud Architecture',
    clauseRef: 'CLD.6.3.1',
    definition:
      'Cloud model providing virtual compute & storage. Customer manages OS, firewalls, and apps; CSP manages physical datacenters & hypervisors.',
  },
  {
    term: 'paas',
    aliases: ['PaaS', 'Platform as a Service'],
    title: 'PaaS (Platform as a Service)',
    category: 'Cloud Architecture',
    clauseRef: 'CLD.6.3.1',
    definition:
      'Cloud model providing managed databases and application runtimes. CSP manages host OS & middleware; customer manages application code & data.',
  },
  {
    term: 'saas',
    aliases: ['SaaS', 'Software as a Service'],
    title: 'SaaS (Software as a Service)',
    category: 'Cloud Architecture',
    clauseRef: 'CLD.6.3.1',
    definition:
      'Complete cloud software application managed entirely by CSP. Customer remains responsible for user access identity and endpoint security.',
  },
  {
    term: 'csp',
    aliases: ['CSP', 'Cloud Service Provider'],
    title: 'CSP (Cloud Service Provider)',
    category: 'Governance',
    clauseRef: 'ISO 27017/27018',
    definition:
      'Party operating the cloud infrastructure. Acts as PII processor under ISO 27018 and implements cloud control baselines under ISO 27017.',
  },
  {
    term: 'csc',
    aliases: ['CSC', 'Cloud Service Customer'],
    title: 'CSC (Cloud Service Customer)',
    category: 'Governance',
    clauseRef: 'ISO 27017/27018',
    definition:
      'Organization consuming cloud services. Acts as PII controller under ISO 27018 and retains final accountability for tenant data compliance.',
  },
  {
    term: 'mfa',
    aliases: ['MFA', 'Multi-Factor Authentication', 'multi-factor authentication'],
    title: 'Multi-Factor Authentication (MFA)',
    category: 'ISO 27017',
    clauseRef: 'CLD.12.1.5',
    definition:
      'Security control requiring two or more independent factors (password + hardware token/biometrics). Mandatory for cloud admin control planes.',
  },
  {
    term: 'sanitization',
    aliases: ['Sanitization', 'sanitizing', 'sanitized', 'cryptographic erasure', 'Cryptographic Erasure'],
    title: 'Data Sanitization & Removal',
    category: 'ISO 27017',
    clauseRef: 'CLD.8.1.5',
    definition:
      'Verified zero-overwriting or cryptographic key destruction of multi-tenant cloud storage assets prior to hardware reallocation.',
  },
  {
    term: 'sub-processor',
    aliases: ['sub-processors', 'Sub-Processor', 'sub-processor', 'subprocessor', 'Sub-processors'],
    title: 'Sub-Processor',
    category: 'ISO 27018',
    clauseRef: 'Annex A.4.2',
    definition:
      'Third-party vendor hired by CSP to handle customer PII. Requires advance customer disclosure and equivalent legal privacy commitments.',
  },
  {
    term: 'dpa',
    aliases: ['DPA', 'Data Processing Agreement'],
    title: 'Data Processing Agreement (DPA)',
    category: 'ISO 27018',
    clauseRef: 'Annex A.1.1',
    definition:
      'Binding legal contract mandating that the CSP processes customer personal data strictly per written instructions from the customer.',
  },
  {
    term: 'virtual machine',
    aliases: ['Virtual Machine', 'Virtual Machines', 'virtual machines', 'VM', 'VMs'],
    title: 'Virtual Machine (VM)',
    category: 'Cloud Architecture',
    clauseRef: 'CLD.9.5.1',
    definition:
      'Software emulation of a physical computer system running on top of a hypervisor in cloud infrastructure.',
  },
  {
    term: 'multi-tenant',
    aliases: ['Multi-Tenant', 'multi-tenancy', 'Multi-Tenancy', 'multi-tenant'],
    title: 'Multi-Tenancy Isolation',
    category: 'ISO 27017',
    clauseRef: 'CLD.9.5.1',
    definition:
      'Architecture where multiple cloud customers share physical hardware. ISO 27017 mandates strict logical isolation between tenant environments.',
  },
  {
    term: 'pii controller',
    aliases: ['PII Controller', 'PII controller', 'Data Controller'],
    title: 'PII Controller (Customer)',
    category: 'ISO 27018',
    clauseRef: 'ISO 27018 Scope',
    definition:
      'The entity (CSC) determining the purposes and means of processing PII. Retains legal ownership and privacy obligations to data subjects.',
  },
  {
    term: 'pii processor',
    aliases: ['PII Processor', 'PII processor', 'Data Processor'],
    title: 'PII Processor (Cloud Provider)',
    category: 'ISO 27018',
    clauseRef: 'ISO 27018 Scope',
    definition:
      'The entity (CSP) processing PII on behalf of the controller. Bound strictly to controller instructions under ISO 27018.',
  },
  {
    term: 'encryption',
    aliases: ['Encryption', 'cryptographic controls', 'Cryptographic Controls'],
    title: 'Cryptographic Encryption',
    category: 'ISO 27017',
    clauseRef: 'CLD.10.1.1',
    definition:
      'Protection of cloud data at rest and in transit using strong key algorithms to render intercept data unreadable to unauthorized parties.',
  }
];
