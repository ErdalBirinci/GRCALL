export interface CheatSheetSection {
  id: string;
  domain: string;
  title: string;
  color: string;
  keyPoints: {
    concept: string;
    description: string;
    examTrap: string; // Common exam distractor/trap
  }[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
}

export const SC900_CHEAT_SHEET: CheatSheetSection[] = [
  {
    id: 'concepts',
    domain: 'Domain 1: Security & Compliance Concepts (10-15%)',
    title: 'Zero Trust, Shared Responsibility & Defense in Depth',
    color: 'bg-cyan-300',
    keyPoints: [
      {
        concept: 'Zero Trust Guiding Principles',
        description: '1) Verify Explicitly (always authenticate/authorize based on available data points). 2) Use Least Privileged Access (Just-In-Time/Just-Enough-Access, Risk-based). 3) Assume Breach (minimize blast radius, encrypt end-to-end).',
        examTrap: 'Exam distractor: Zero Trust assumes internal networks are safe. FALSE! Zero Trust assumes breach on ALL networks.'
      },
      {
        concept: 'Shared Responsibility Model',
        description: 'SaaS: Customer manages Data, Devices, Accounts. Microsoft manages App, OS, Hardware. PaaS: Customer manages Data, Devices, Accounts, Apps. IaaS: Customer manages Data, OS, Apps, VM config.',
        examTrap: 'In ALL cloud service models (IaaS, PaaS, SaaS), the CUSTOMER ALWAYS retains responsibility for Data, Accounts, and Endpoint Devices.'
      },
      {
        concept: 'Defense in Depth Layers',
        description: '7 Layers: Physical -> Identity & Access -> Perimeter -> Network -> Compute -> Application -> Data.',
        examTrap: 'Identity is the NEW primary security perimeter in the cloud, replacing the physical network perimeter.'
      },
      {
        concept: 'CIA Triad',
        description: 'Confidentiality (encryption/permissions), Integrity (hashing/signatures), Availability (redundancy/DDoS protection).',
        examTrap: 'Encrypting data at rest and in transit enforces Confidentiality. Digital signatures enforce Integrity.'
      }
    ],
    comparisonTable: {
      headers: ['Cloud Model', 'Customer Manages', 'Microsoft Manages', 'Example'],
      rows: [
        ['SaaS', 'Data, Devices, Identities', 'App Code, OS, Hardware, Network', 'Microsoft 365, Teams'],
        ['PaaS', 'Data, Devices, Identities, App Code', 'OS, Runtime, Hardware, Network', 'Azure App Service, SQL DB'],
        ['IaaS', 'Data, Devices, Identities, OS, Apps, Config', 'Physical Hardware, Datacenter Security', 'Azure Virtual Machines, VNets']
      ]
    }
  },
  {
    id: 'entra',
    domain: 'Domain 2: Microsoft Entra ID Solutions (25-30%)',
    title: 'Identity Types, Conditional Access, PIM & Governance',
    color: 'bg-emerald-300',
    keyPoints: [
      {
        concept: 'Microsoft Entra ID vs Active Directory Domain Services (AD DS)',
        description: 'Entra ID uses REST APIs and modern web auth protocols (OAuth 2.0, OpenID Connect, SAML). AD DS uses Kerberos, NTLM, and LDAP.',
        examTrap: 'Entra ID is NOT a cloud replacement for AD DS; it does NOT support Group Policy Objects (GPOs) or Kerberos natively.'
      },
      {
        concept: 'Conditional Access',
        description: 'if-then decision engine: Signals (Users, Location, Device, App, Real-time Risk) -> Decision (Allow, Require MFA, Block).',
        examTrap: 'Conditional Access is evaluated BEFORE access is granted. Requires Entra ID P1 or P2 license.'
      },
      {
        concept: 'Privileged Identity Management (PIM)',
        description: 'Provides Just-In-Time (JIT) role activation, time-bound access, approval workflows, and access reviews for admin roles.',
        examTrap: 'PIM prevents permanent admin privileges ("standing access"). Requires Entra ID P2 license.'
      },
      {
        concept: 'Authentication vs Authorization',
        description: 'Authentication (AuthN): Proves WHO you are (Password, MFA, FIDO2). Authorization (AuthZ): Determines WHAT you can access (RBAC, Scopes).',
        examTrap: 'MFA is Authentication (AuthN). RBAC roles like "Contributor" or "Reader" are Authorization (AuthZ).'
      }
    ],
    comparisonTable: {
      headers: ['Entra Edition', 'Key Features', 'MFA Capability', 'PIM / Risk Auth'],
      rows: [
        ['Entra ID Free', 'User/Group Mgmt, SSO for 10 apps', 'Security Defaults (basic MFA)', 'No PIM or Risk Auth'],
        ['Entra ID P1', 'Conditional Access, Dynamic Groups, Passwordless', 'Custom MFA & Conditional MFA', 'No PIM / No Risk Auth'],
        ['Entra ID P2', 'All P1 features + Risk-Based Conditional Access', 'Risk-based MFA triggers', 'PIM & Identity Protection Included']
      ]
    }
  },
  {
    id: 'defender',
    domain: 'Domain 3: Microsoft Security Solutions (25-30%)',
    title: 'Microsoft Defender XDR, Defender for Cloud & Microsoft Sentinel',
    color: 'bg-red-300',
    keyPoints: [
      {
        concept: 'Microsoft Defender XDR (formerly 365 Defender)',
        description: 'Cross-domain security suite protecting Endpoints (MDE), Office 365 (MDO), Identity (MDI), and Cloud Apps (MDA). Provides unified incident correlation.',
        examTrap: 'Defender XDR focuses on Microsoft 365 user/endpoint environments.'
      },
      {
        concept: 'Microsoft Defender for Cloud',
        description: 'Cloud Security Posture Management (CSPM) + Cloud Workload Protection (CWPP). Secures Azure, AWS, GCP virtual machines, SQL, containers, and serverless.',
        examTrap: 'Secure Score in Defender for Cloud measures security posture and provides actionable recommendations to reduce risk.'
      },
      {
        concept: 'Microsoft Sentinel',
        description: 'Cloud-native SIEM (Security Information & Event Management) + SOAR (Security Orchestration, Automation & Response). Uses KQL (Kusto Query Language).',
        examTrap: 'Sentinel collects data across ALL enterprise sources (multicloud, on-prem, 3rd party firewalls). AI + Automation = SOAR.'
      },
      {
        concept: 'Network Security Groups (NSGs) vs Azure Firewall',
        description: 'NSG: Layer 4 packet filter (IP, Port, Protocol) for subnets/NICs. Azure Firewall: Layer 7 cloud-native stateful firewall with threat intelligence and FQDN filtering.',
        examTrap: 'NSGs do NOT do stateful inspection or URL filtering; Azure Firewall handles L7 application-level traffic rules.'
      }
    ],
    comparisonTable: {
      headers: ['Tool Name', 'Primary Tool Category', 'Core Focus Area', 'Key Language / Tech'],
      rows: [
        ['Defender XDR', 'XDR (Extended Detection)', 'Endpoints, Email, Identity, SaaS Apps', 'Unified Incident Queue'],
        ['Defender for Cloud', 'CSPM + CWPP', 'Multicloud VMs, SQL, Kubernetes posture', 'Secure Score'],
        ['Microsoft Sentinel', 'SIEM + SOAR', 'Enterprise-wide log aggregation & automation', 'KQL (Kusto Query Language)']
      ]
    }
  },
  {
    id: 'purview',
    domain: 'Domain 4: Microsoft Compliance & Governance (25-30%)',
    title: 'Microsoft Purview, Priva, Audit & Resource Governance',
    color: 'bg-purple-300',
    keyPoints: [
      {
        concept: 'Sensitivity Labels vs Retention Labels',
        description: 'Sensitivity Labels: Classify & protect data (encryption, watermarks, access restriction). Retention Labels: Manage lifecycle (keep or delete after X years).',
        examTrap: 'Sensitivity labels encrypt and classify. Retention labels retain or delete. They serve completely different purposes!'
      },
      {
        concept: 'Data Loss Prevention (DLP)',
        description: 'Prevents unintentional sharing of sensitive info (credit cards, SSNs, passports) across Teams, Exchange, SharePoint, OneDrive, and Windows endpoints.',
        examTrap: 'DLP blocks sharing based on sensitive information types (SITs) or sensitivity labels.'
      },
      {
        concept: 'Insider Risk Management',
        description: 'Detects malicious or inadvertent internal activities (e.g. data theft before resignation, IP leakage) while preserving privacy with anonymization.',
        examTrap: 'Insider Risk Management uses machine learning signals to identify suspicious user behavior inside the organization.'
      },
      {
        concept: 'Azure Policy vs RBAC vs Blueprints',
        description: 'Azure Policy: Enforces resource rules/compliance (e.g., "VMs must be in East US"). RBAC: Controls WHO can perform actions on resources. Blueprints: Packages Policy + RBAC + ARM Templates.',
        examTrap: 'Policy restricts resource configuration (WHAT can be built). RBAC restricts user access (WHO can build it).'
      }
    ],
    comparisonTable: {
      headers: ['Governance Tool', 'Primary Function', 'Key Difference', 'Example Use Case'],
      rows: [
        ['Azure Policy', 'Resource Rule Enforcement', 'Applies to ARM resources (Azure)', 'Deny non-compliant VM sizes'],
        ['Purview Sensitivity', 'Data Classification & Protection', 'Applies to files & emails', 'Encrypt emails containing SSNs'],
        ['Purview eDiscovery', 'Legal Hold & Search', 'Finds evidence for litigations', 'Hold Exchange mailboxes for court case'],
        ['Compliance Manager', 'Compliance Risk Score', 'Measures posture vs ISO/GDPR', 'Actionable improvement actions']
      ]
    }
  }
];
