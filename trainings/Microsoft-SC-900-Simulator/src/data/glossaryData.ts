import { GlossaryItem } from '../types';

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: 'g-authn-authz',
    term: 'Authentication vs Authorization',
    category: 'Identity (Entra)',
    definition: 'Authentication (AuthN) proves WHO you are (Identity verification via password, MFA, FIDO2). Authorization (AuthZ) determines WHAT you are allowed to access (Permissions, RBAC roles).',
    keyExamDifference: 'AuthN = Who are you? | AuthZ = What can you do?'
  },
  {
    id: 'g-b2b-b2c',
    term: 'Entra B2B vs Entra B2C',
    category: 'Identity (Entra)',
    definition: 'B2B (Business-to-Business) allows external guest users to access internal apps using their own organization credentials. B2C (Business-to-Consumer) provides white-labeled identity management for customer-facing mobile/web apps with social logins.',
    keyExamDifference: 'B2B = Guest workforce collaboration | B2C = Public customer consumer apps'
  },
  {
    id: 'g-sys-user-managed-id',
    term: 'System-Assigned vs User-Assigned Managed Identity',
    category: 'Identity (Entra)',
    definition: 'System-assigned is enabled directly on a single Azure resource instance and deleted when the resource is deleted. User-assigned is created as a standalone Azure resource that can be assigned to multiple Azure resources.',
    keyExamDifference: 'System-assigned = 1-to-1 lifecycle tied | User-assigned = Standalone shared identity'
  },
  {
    id: 'g-retention-policy-label',
    term: 'Retention Policy vs Retention Label',
    category: 'Compliance (Purview/Governance)',
    definition: 'Retention Policies apply broadly at the container level (entire SharePoint site or Exchange tenant). Retention Labels apply at the granular item level (specific Word document or email) and can declare records as immutable.',
    keyExamDifference: 'Policy = Container-wide umbrella | Label = Item-level granular tag'
  },
  {
    id: 'g-ediscovery-std-prem',
    term: 'eDiscovery (Standard) vs eDiscovery (Premium)',
    category: 'Compliance (Purview/Governance)',
    definition: 'Standard eDiscovery provides basic case management, keyword searches, and legal holds. Premium eDiscovery adds custodian management, optical character recognition (OCR), conversation threading, and analytics review sets.',
    keyExamDifference: 'Standard = Search & Hold | Premium = Custodians, OCR, Analytics & Review Sets'
  },
  {
    id: 'g-audit-std-prem',
    term: 'Purview Audit (Standard) vs Audit (Premium)',
    category: 'Compliance (Purview/Governance)',
    definition: 'Audit Standard stores audit records for 180 days. Audit Premium stores audit records for 1 year (up to 10 years) and logs high-value forensic telemetry events like MailItemsAccessed.',
    keyExamDifference: 'Standard = 180 days retention | Premium = 1-10 years retention + MailItemsAccessed'
  },
  {
    id: 'g-sec-comp-score',
    term: 'Secure Score vs Compliance Score',
    category: 'Security (Defender/Sentinel)',
    definition: 'Secure Score (in Defender for Cloud / M365 Security) measures security posture and technical threat resistance. Compliance Score (in Purview Compliance Manager) measures regulatory compliance posture against standards like ISO/GDPR/NIST.',
    keyExamDifference: 'Secure Score = Security threat hardening | Compliance Score = Regulatory compliance progress'
  },
  {
    id: 'g-siem-soar',
    term: 'SIEM vs SOAR (Microsoft Sentinel)',
    category: 'Security (Defender/Sentinel)',
    definition: 'SIEM (Security Information & Event Management) aggregates and analyzes log data. SOAR (Security Orchestration, Automation, & Response) automates incident triage and remediation workflows using Playbooks.',
    keyExamDifference: 'SIEM = Aggregate & analyze logs | SOAR = Automate response playbooks'
  },
  {
    id: 'g-iaas-paas-saas',
    term: 'IaaS vs PaaS vs SaaS',
    category: 'Concepts',
    definition: 'IaaS (Infrastructure as a Service - VMs/Virtual Networks) gives highest control. PaaS (Platform as a Service - App Service/SQL DB) manages OS/runtime. SaaS (Software as a Service - Microsoft 365) provides ready-to-use application software.',
    keyExamDifference: 'IaaS = Customer patches OS | PaaS = Customer manages app code | SaaS = Customer manages data & users'
  },
  {
    id: 'g-azure-policy-locks',
    term: 'Azure Policy vs Resource Locks',
    category: 'Compliance (Purview/Governance)',
    definition: 'Azure Policy evaluates resource configurations for compliance against corporate rules (e.g., allowed regions/SKUs). Resource Locks prevent accidental deletion (CanNotDelete) or changes (ReadOnly) on specific Azure resources.',
    keyExamDifference: 'Policy = Evaluates & enforces standards | Locks = Prevents accidental deletion/edits'
  }
];
