import { Flashcard } from '../types';

export const FLASHCARDS_DATA: Flashcard[] = [
  {
    id: 'fc-1',
    term: 'Zero Trust Model',
    domain: 'concepts',
    definition: 'A security framework that assumes breach and verifies every request as if it originated from an uncontrolled network.',
    sc900KeyDetail: '3 Principles: 1. Explicitly Verify, 2. Use Least Privilege Access, 3. Assume Breach.',
    exampleScenario: 'Requiring MFA and device compliance check even when an employee is sitting inside the office building.'
  },
  {
    id: 'fc-2',
    term: 'Shared Responsibility Model',
    domain: 'concepts',
    definition: 'A division of cloud security tasks between the cloud service provider (Microsoft) and the customer.',
    sc900KeyDetail: 'Customer ALWAYS owns Data, Devices, and Account Identities across IaaS, PaaS, and SaaS.',
    exampleScenario: 'Microsoft secures the physical datacenter in Azure IaaS, but the customer must patch the Virtual Machine OS.'
  },
  {
    id: 'fc-3',
    term: 'Defense in Depth',
    domain: 'concepts',
    definition: 'A multi-layered defense strategy designed to delay and prevent unauthorized attacks.',
    sc900KeyDetail: '7 Layers: Physical, Identity, Perimeter, Network, Compute, Application, Data.',
    exampleScenario: 'If an attacker bypasses the network firewall, identity MFA blocks them from logging into the app.'
  },
  {
    id: 'fc-4',
    term: 'CIA Triad',
    domain: 'concepts',
    definition: 'The foundational model for security policy development.',
    sc900KeyDetail: 'Confidentiality (Privacy), Integrity (No tampering), Availability (Uptime & Access).',
    exampleScenario: 'Encrypting files protects Confidentiality; digital signatures verify Integrity; load balancers ensure Availability.'
  },
  {
    id: 'fc-5',
    term: 'Microsoft Entra ID',
    domain: 'entra',
    acronym: 'Entra ID',
    definition: 'Microsoft cloud-based identity and access management (IAM) service.',
    sc900KeyDetail: 'Formerly Azure Active Directory (Azure AD). Handles authentication, authorization, and single sign-on.',
    exampleScenario: 'Logging into Microsoft 365, Azure Portal, or Salesforce with one corporate account.'
  },
  {
    id: 'fc-6',
    term: 'Conditional Access',
    domain: 'entra',
    definition: 'The tool used by Microsoft Entra ID to enforce organizational policies based on signals.',
    sc900KeyDetail: 'Evaluates Signals (User, Location, Device, App, Risk) -> Enforces Decision (Block or Grant with MFA).',
    exampleScenario: 'Blocking logins originating from non-compliant personal laptops in high-risk countries.'
  },
  {
    id: 'fc-7',
    term: 'Managed Identities',
    domain: 'entra',
    definition: 'An Entra ID feature that provides Azure services with an automatically managed identity in Entra ID.',
    sc900KeyDetail: 'Eliminates the need for developers to manage credentials/passwords in code. System-assigned vs User-assigned.',
    exampleScenario: 'An Azure App Service connecting securely to an Azure SQL Database without storing passwords in appsettings.json.'
  },
  {
    id: 'fc-8',
    term: 'Entra External ID (B2B vs B2C)',
    domain: 'entra',
    definition: 'Capabilities for managing external guest partners and customer identities.',
    sc900KeyDetail: 'B2B = Business-to-Business (Guest partners sign in with work creds). B2C = Business-to-Consumer (Social/custom IDs).',
    exampleScenario: 'Inviting an external vendor auditor to a Teams channel uses Entra B2B guest access.'
  },
  {
    id: 'fc-9',
    term: 'Privileged Identity Management',
    domain: 'entra',
    acronym: 'PIM',
    definition: 'An Entra ID service that enables you to manage, control, and monitor access to important resources.',
    sc900KeyDetail: 'Provides Just-In-Time (JIT) admin escalation, approval workflows, and time-bound role activations.',
    exampleScenario: 'A user is eligible for Global Admin, but must request approval and justify why they need it for 2 hours.'
  },
  {
    id: 'fc-10',
    term: 'Self-Service Password Reset',
    domain: 'entra',
    acronym: 'SSPR',
    definition: 'An Entra ID feature that allows users to reset their password without IT helpdesk intervention.',
    sc900KeyDetail: 'Includes Password Protection to block commonly used weak passwords and custom banned words.',
    exampleScenario: 'A user forgets their password on Sunday and resets it via mobile phone SMS verification.'
  },
  {
    id: 'fc-11',
    term: 'FIDO2 Security Key',
    domain: 'entra',
    definition: 'An unphishable hardware-based passwordless authentication credential standard.',
    sc900KeyDetail: 'Supported natively by Entra ID for passwordless multi-factor sign-ins via USB or NFC.',
    exampleScenario: 'Tapping a YubiKey security key to log into a workstation without typing a password.'
  },
  {
    id: 'fc-12',
    term: 'Microsoft Defender XDR',
    domain: 'defender',
    acronym: 'XDR',
    definition: 'A unified enterprise defense suite that coordinates detection, prevention, and response across Microsoft services.',
    sc900KeyDetail: 'Unifies Defender for Endpoint, Office 365, Identity, and Cloud Apps in one SecOps portal.',
    exampleScenario: 'Correlating a phishing email in Defender for O365 with malware execution on an endpoint.'
  },
  {
    id: 'fc-13',
    term: 'Defender for Cloud Apps',
    domain: 'defender',
    acronym: 'CASB',
    definition: 'A Cloud Access Security Broker (CASB) that supports multi-cloud security and Shadow IT discovery.',
    sc900KeyDetail: 'Discovers unsanctioned cloud apps, assesses risk, enforces DLP, and protects data across SaaS apps.',
    exampleScenario: 'Detecting that employees are uploading confidential files to an unauthorized personal Dropbox account.'
  },
  {
    id: 'fc-14',
    term: 'Defender for Cloud',
    domain: 'defender',
    definition: 'A tool for cloud security posture management (CSPM) and cloud workload protection (CWPP).',
    sc900KeyDetail: 'Calculates Secure Score and provides security hardening recommendations across Azure, AWS, and GCP.',
    exampleScenario: 'Warning admins that 5 Azure Virtual Machines have unpatched OS vulnerabilities.'
  },
  {
    id: 'fc-15',
    term: 'Microsoft Sentinel',
    domain: 'defender',
    acronym: 'SIEM / SOAR',
    definition: 'A scalable, cloud-native Security Information and Event Management (SIEM) and SOAR solution.',
    sc900KeyDetail: 'Uses Data Connectors, KQL for querying telemetry, and Logic App Playbooks for automated incident response.',
    exampleScenario: 'Ingesting logs from firewalls and Azure, running a query, and triggering an automated incident ticket.'
  },
  {
    id: 'fc-16',
    term: 'Kusto Query Language',
    domain: 'defender',
    acronym: 'KQL',
    definition: 'The query language used to explore and analyze log data in Microsoft Sentinel and Azure Monitor.',
    sc900KeyDetail: 'Read-only query language designed for fast scanning of large datasets.',
    exampleScenario: 'Running `SigninLogs | where ResultType != 0` to search for failed user authentications.'
  },
  {
    id: 'fc-17',
    term: 'Network Security Group',
    domain: 'defender',
    acronym: 'NSG',
    definition: 'Filters network traffic to and from Azure resources in an Azure Virtual Network.',
    sc900KeyDetail: 'Contains security rules configured by 5-tuple: Source, Source Port, Destination, Destination Port, Protocol.',
    exampleScenario: 'Allowing inbound port 443 (HTTPS) while blocking inbound port 3389 (RDP) from the public internet.'
  },
  {
    id: 'fc-18',
    term: 'Azure Firewall',
    domain: 'defender',
    definition: 'A managed, cloud-based network security service that protects Azure Virtual Network resources.',
    sc900KeyDetail: 'Fully stateful firewall-as-a-service with high availability and built-in threat intelligence.',
    exampleScenario: 'Restricting outbound VM traffic to only specified fully qualified domain names (FQDNs).'
  },
  {
    id: 'fc-19',
    term: 'Microsoft Purview',
    domain: 'purview',
    definition: 'A comprehensive family of data governance, risk, and compliance solutions.',
    sc900KeyDetail: 'Houses Compliance Manager, Information Protection, DLP, Insider Risk, eDiscovery, and Audit.',
    exampleScenario: 'Managing data classification, legal holds, and regulatory compliance from a unified portal.'
  },
  {
    id: 'fc-20',
    term: 'Sensitivity Labels',
    domain: 'purview',
    definition: 'Persistent tags applied to files and emails to classify and protect sensitive content.',
    sc900KeyDetail: 'Enforces persistent encryption, visual watermarks/headers, and access restrictions that travel with the file.',
    exampleScenario: 'Labeling a document "Strictly Confidential", which encrypts it so only internal board members can open it.'
  },
  {
    id: 'fc-21',
    term: 'Sensitive Information Types',
    domain: 'purview',
    acronym: 'SIT',
    definition: 'Pattern-based classifiers used to identify sensitive data like credit cards or national identity numbers.',
    sc900KeyDetail: 'Built-in (regex, checksums, keywords) vs Custom SITs (regex patterns or exact data match).',
    exampleScenario: 'Detecting a 16-digit number that passes the Luhn checksum algorithm as a Credit Card Number.'
  },
  {
    id: 'fc-22',
    term: 'Data Loss Prevention',
    domain: 'purview',
    acronym: 'DLP',
    definition: 'A Purview feature that prevents the unauthorized sharing, transfer, or exfiltration of sensitive information.',
    sc900KeyDetail: 'Applies to Exchange, SharePoint, OneDrive, Teams, and Endpoints. Actions include Block, Warn, & Override.',
    exampleScenario: 'Blocking a user from emailing an Excel sheet with SSNs to a non-corporate Gmail address.'
  },
  {
    id: 'fc-23',
    term: 'Compliance Manager & Compliance Score',
    domain: 'purview',
    definition: 'A feature in Purview that tracks regulatory compliance progress and provides a numerical risk score.',
    sc900KeyDetail: 'Score is boosted by completing Customer Improvement Actions across templates (ISO 27001, GDPR, NIST).',
    exampleScenario: 'Checking your Compliance Score to see which high-priority actions will improve GDPR posture.'
  },
  {
    id: 'fc-24',
    term: 'Retention Policies vs Retention Labels',
    domain: 'purview',
    definition: 'Purview solutions for data lifecycle management and records preservation.',
    sc900KeyDetail: 'Retention Policies = Container broad (entire site/mailbox). Retention Labels = Item granular (specific file/email).',
    exampleScenario: 'Setting a Retention Label on tax documents to retain them for 7 years and declare them immutable records.'
  },
  {
    id: 'fc-25',
    term: 'Insider Risk Management',
    domain: 'purview',
    definition: 'A Purview solution that uses machine learning telemetry to identify risky internal user activities.',
    sc900KeyDetail: 'Correlates HR triggers (e.g. resignation date) with digital actions (mass downloads) while preserving privacy.',
    exampleScenario: 'Flagging a departing employee who downloaded 5,000 internal documents two days after submitting resignation.'
  },
  {
    id: 'fc-26',
    term: 'Information Barriers',
    domain: 'purview',
    definition: 'Prevents specific departments or user segments from communicating or collaborating with each other.',
    sc900KeyDetail: 'Designed to avoid conflicts of interest or insider trading in financial or legal sectors.',
    exampleScenario: 'Blocking Teams chat and document sharing between Day Traders and Financial Analysts.'
  },
  {
    id: 'fc-27',
    term: 'eDiscovery (Standard vs Premium)',
    domain: 'purview',
    definition: 'The process of identifying, preserving, collecting, and analyzing electronic information for legal cases.',
    sc900KeyDetail: 'Standard = Legal holds & search/export. Premium = Custodian management, OCR, analytics, and review sets.',
    exampleScenario: 'Placing a Litigation Hold on an executive mailbox so deleted emails cannot be permanently destroyed.'
  },
  {
    id: 'fc-28',
    term: 'Purview Audit (Standard vs Premium)',
    domain: 'purview',
    definition: 'Maintains activity logs across Microsoft 365 services for forensic and compliance investigations.',
    sc900KeyDetail: 'Standard = 180-day retention. Premium = 1 to 10 year retention + MailItemsAccessed high-value events.',
    exampleScenario: 'Using Audit Premium logs to verify if an attacker actually read specific emails during a mailbox breach.'
  },
  {
    id: 'fc-29',
    term: 'Azure Policy',
    domain: 'purview',
    definition: 'An Azure service used to create, assign, and manage policy definitions that enforce compliance rules.',
    sc900KeyDetail: 'Evaluates Azure resources for non-compliance (e.g. blocking deployment of non-approved VM sizes or regions).',
    exampleScenario: 'Restricting all Azure resource deployments to the "East US" region to comply with data residency rules.'
  },
  {
    id: 'fc-30',
    term: 'Resource Locks',
    domain: 'purview',
    definition: 'Prevents accidental or malicious modification or deletion of Azure resources.',
    sc900KeyDetail: 'Two Lock Types: CanNotDelete (Delete) and ReadOnly (ReadOnly). Overrides owner permissions.',
    exampleScenario: 'Placing a CanNotDelete lock on a production Azure SQL Database resource group.'
  },
  {
    id: 'fc-31',
    term: 'Service Trust Portal',
    domain: 'purview',
    definition: 'A public Microsoft portal providing third-party compliance audit reports and trust documentation.',
    sc900KeyDetail: 'Download SOC 1/2/3, ISO 27001, and FedRAMP audit reports for Microsoft Cloud services.',
    exampleScenario: 'Providing your enterprise auditor with Microsoft’s official ISO 27001 certification report.'
  },
  {
    id: 'fc-32',
    term: 'Microsoft Priva',
    domain: 'purview',
    definition: 'A Purview privacy management solution that automates privacy risk mitigation and subject rights requests.',
    sc900KeyDetail: 'Helps handle Subject Rights Requests (SRRs) under regulations like GDPR.',
    exampleScenario: 'Automatically searching for a former customer’s personal data across Microsoft 365 to fulfill a GDPR deletion request.'
  }
];
