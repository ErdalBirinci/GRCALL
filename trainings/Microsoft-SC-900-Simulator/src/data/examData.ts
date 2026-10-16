import { PracticeQuestion } from '../types';

export const PRACTICE_EXAM_QUESTIONS: PracticeQuestion[] = [
  // ==========================================
  // DOMAIN 1: CONCEPTS & FOUNDATIONS (1-30)
  // ==========================================
  {
    id: 1,
    question: 'An organization is migrating its workloads to Azure Virtual Machines (IaaS). According to the Shared Responsibility Model, which component remains the responsibility of the CUSTOMER to manage and patch?',
    type: 'single',
    options: [
      'Physical datacenter power and network infrastructure',
      'Virtual Machine Operating System updates and security patches',
      'Hypervisor host software maintenance',
      'Physical server hardware replacement'
    ],
    correctAnswer: 1,
    explanation: 'In Infrastructure as a Service (IaaS), the cloud provider (Microsoft) manages physical hardware, datacenters, and hypervisors. The customer is responsible for managing the OS, middleware, runtime, applications, and network configuration.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 2,
    question: 'Which principle of the Zero Trust architecture dictates that every access request must be fully authenticated, authorized, and encrypted before access is granted?',
    type: 'single',
    options: [
      'Assume Breach',
      'Use Least Privilege Access',
      'Explicitly Verify',
      'Perimeter Isolation'
    ],
    correctAnswer: 2,
    explanation: 'Explicitly Verify requires that access requests always authenticate and authorize based on all available data points (identity, location, device health, service, workload, data payload, and anomaly detection).',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 3,
    question: 'What is the primary objective of the "Assume Breach" principle in Zero Trust security?',
    type: 'single',
    options: [
      'To trust all internal network traffic behind the corporate firewall',
      'To minimize the blast radius of an attack and segment access by network, user, devices, and application awareness',
      'To automatically disable all user accounts at the end of each workday',
      'To replace passwords with physical key cards only'
    ],
    correctAnswer: 1,
    explanation: 'Assume Breach limits the scope of damages by segmenting access, verifying end-to-end encryption, using analytics to gain visibility, and driving threat detection to minimize the blast radius if an adversary penetrates the environment.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 4,
    question: 'Match the CIA Triad concept: Ensuring that data is accessible when required by authorized business applications and users.',
    type: 'single',
    options: [
      'Confidentiality',
      'Integrity',
      'Availability',
      'Non-repudiation'
    ],
    correctAnswer: 2,
    explanation: 'Availability ensures that systems, applications, and data are accessible and usable by authorized users whenever needed (e.g. redundancy, disaster recovery, load balancing).',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 5,
    question: 'Which Microsoft Privacy Principle ensures that Microsoft will never use customer emails, documents, or personal data to target advertisements to users?',
    type: 'single',
    options: [
      'Transparency',
      'No Content-Based Targeting',
      'Strong Legal Protections',
      'Customer Control'
    ],
    correctAnswer: 1,
    explanation: 'Under Microsoft’s Privacy Principles, Microsoft explicitly states: "No content-based targeting. We will not use your email, chat, files, or other private content to target ads to you."',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 6,
    question: 'In the Defense in Depth security model, what layer focuses on safeguarding access to infrastructure via Multi-Factor Authentication (MFA) and Single Sign-On (SSO)?',
    type: 'single',
    options: [
      'Physical Security Layer',
      'Identity & Access Layer',
      'Perimeter Layer',
      'Compute Layer'
    ],
    correctAnswer: 1,
    explanation: 'The Identity & Access layer is considered the modern perimeter in cloud environments. It secures access to systems and data using authentication protocols, MFA, SSO, and Conditional Access.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 7,
    question: 'Under the Shared Responsibility Model, which cloud service type places the MAXIMUM responsibility on Microsoft?',
    type: 'single',
    options: [
      'IaaS (Infrastructure as a Service)',
      'PaaS (Platform as a Service)',
      'SaaS (Software as a Service)',
      'On-Premises Private Cloud'
    ],
    correctAnswer: 2,
    explanation: 'In SaaS (e.g. Microsoft 365, Dynamics 365), Microsoft manages physical infrastructure, OS, network, databases, and application code. The customer is only responsible for data, devices, and identity management.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 8,
    question: 'What is the primary difference between Data at Rest and Data in Transit?',
    type: 'single',
    options: [
      'Data at rest is stored in persistent storage like blob or SQL, whereas data in transit actively travels across networks',
      'Data in transit cannot be encrypted',
      'Data at rest only applies to virtual machines',
      'Data in transit is managed exclusively by the customer in SaaS'
    ],
    correctAnswer: 0,
    explanation: 'Data at rest refers to static data stored on physical disks or cloud storage databases. Data in transit refers to data actively moving between endpoints across public or private network channels.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 9,
    question: 'Which encryption approach ensures that data stored on disk is unreadable without the corresponding decryption key, even if physical storage drives are stolen?',
    type: 'single',
    options: [
      'Encryption in Transit (TLS/SSL)',
      'Encryption at Rest (e.g., BitLocker, Azure Storage Service Encryption)',
      'Network Address Translation (NAT)',
      'Domain Name Resolution (DNSSEC)'
    ],
    correctAnswer: 1,
    explanation: 'Encryption at rest safeguards data stored on physical media like hard drives or blob storage using cryptographic standards such as AES-256.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 10,
    question: 'What does the Zero Trust principle "Use Least Privileged Access" specify?',
    type: 'single',
    options: [
      'Users should be granted permanent global administrative privileges for convenience',
      'Users should only be granted the minimum permissions necessary to perform their jobs, for the minimum duration required',
      'All employees should share a single service account',
      'All external partners should automatically receive tenant owner permissions'
    ],
    correctAnswer: 1,
    explanation: 'Least Privilege Access minimizes exposure by restricting user access with Just-In-Time (JIT) and Just-Enough-Access (JEA), risk-based adaptive policies, and data protection.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 11,
    question: 'Which element of the CIA Triad is violated if an unauthorized intruder alters rows inside a production corporate financial database?',
    type: 'single',
    options: [
      'Confidentiality',
      'Integrity',
      'Availability',
      'Scalability'
    ],
    correctAnswer: 1,
    explanation: 'Integrity ensures data is accurate, complete, and protected against unauthorized modification, tampering, or deletion.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 12,
    question: 'In a Platform as a Service (PaaS) deployment (such as Azure App Service), who is responsible for configuring and patching the operating system hosting the app?',
    type: 'single',
    options: [
      'The Customer',
      'Microsoft (Cloud Provider)',
      'Third-party Internet Service Providers',
      'The End User'
    ],
    correctAnswer: 1,
    explanation: 'In PaaS, Microsoft abstracts and manages the underlying OS, runtime, and hardware maintenance, leaving application development and data governance to the customer.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 13,
    question: 'What is the primary role of a Cloud Security Posture Management (CSPM) solution?',
    type: 'single',
    options: [
      'To automatically issue payroll statements',
      'To continuously assess, track, and improve cloud security compliance and detect misconfigurations across multi-cloud environments',
      'To provide gigabit internet connection speeds to branch offices',
      'To replace physical network switches in corporate datacenters'
    ],
    correctAnswer: 1,
    explanation: 'CSPM continuously evaluates cloud resources against security baselines, identifies misconfigurations, and provides actionable recommendations to improve posture.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 14,
    question: 'Which term describes a cryptographic process where data is rendered unreadable in memory while actively being processed by CPU units?',
    type: 'single',
    options: [
      'Confidential Computing (Data in Use Encryption)',
      'Data in Transit Encryption',
      'Data at Rest Disk Encryption',
      'Public Key Infrastructure (PKI)'
    ],
    correctAnswer: 0,
    explanation: 'Confidential Computing protects data in use by running computations inside hardware-isolated Enclaves (Trusted Execution Environments).',
    sc900Domain: 'concepts',
    difficulty: 'Exam-Ready'
  },
  {
    id: 15,
    question: 'Which statement accurately describes Microsoft’s commitment to data residency?',
    type: 'single',
    options: [
      'Microsoft transfers all customer data to a single central datacenter regardless of region',
      'Microsoft provides customer choices regarding geographic locations where customer data at rest will be stored',
      'Microsoft never stores customer data in local cloud regions',
      'Customers are prohibited from choosing cloud storage regions'
    ],
    correctAnswer: 1,
    explanation: 'Microsoft enables organizations to meet strict compliance and regulatory obligations by selecting preferred regional datacenters for customer data storage at rest.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 16,
    question: 'Which of the following is a key requirement of the General Data Protection Regulation (GDPR)?',
    type: 'single',
    options: [
      'Mandatory public disclosure of all employee passwords',
      'Giving EU citizens control over their personal data and providing rights such as data access and erasure',
      'Requiring all companies to use Windows 11',
      'Forbidding encryption on public websites'
    ],
    correctAnswer: 1,
    explanation: 'GDPR grants individuals rights over personal data processing, requiring organizations to handle personal data transparently, securely, and respectfully.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 17,
    question: 'In the Defense-in-Depth model, what is the innermost layer protecting the crown jewels of an organization?',
    type: 'single',
    options: [
      'Perimeter Layer',
      'Data Layer',
      'Network Layer',
      'Physical Layer'
    ],
    correctAnswer: 1,
    explanation: 'The Data layer sits at the core of Defense-in-Depth, ensuring sensitive information is encrypted, classified, and protected regardless of underlying systems.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 18,
    question: 'How does Multi-Factor Authentication (MFA) bolster security beyond traditional passwords?',
    type: 'single',
    options: [
      'By speeding up internet download rates',
      'By requiring two or more distinct verification factors (something you know, have, or are) before granting access',
      'By automatically installing anti-virus software on personal phones',
      'By shortening the user password length requirement'
    ],
    correctAnswer: 1,
    explanation: 'MFA blocks over 99.2% of account compromise attacks by demanding multiple credentials from separate categories (e.g. password + authenticator push notification).',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 19,
    question: 'Under the Shared Responsibility Model, who is ALWAYS responsible for data classification and user access governance across all cloud models (IaaS, PaaS, SaaS, On-Prem)?',
    type: 'single',
    options: [
      'Microsoft',
      'The Customer',
      'Third-party cloud auditors',
      'Internet Service Providers'
    ],
    correctAnswer: 1,
    explanation: 'Regardless of whether you deploy IaaS, PaaS, or SaaS, Information and Data, Devices (Mobile & PCs), and Account Governance ALWAYS remain the customer’s responsibility.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 20,
    question: 'What is the primary function of a Security Information and Event Management (SIEM) system?',
    type: 'single',
    options: [
      'To aggregate, correlate, and analyze log data from across the enterprise to detect threats',
      'To host static marketing landing pages',
      'To manage printer queues in local offices',
      'To issue credit card payments automatically'
    ],
    correctAnswer: 0,
    explanation: 'SIEM tools collect event logs and security telemetry from diverse sources, providing centralized visibility, threat correlation, and alert generation.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 21,
    question: 'What is SOAR in security operations?',
    type: 'single',
    options: [
      'System Operator Asset Recovery',
      'Security Orchestration, Automation, and Response',
      'Single Online Access Router',
      'Software Optimization and Reporting'
    ],
    correctAnswer: 1,
    explanation: 'SOAR empowers security teams to automate incident response workflows (playbooks), reducing mean time to respond (MTTR) to security incidents.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 22,
    question: 'What does "Non-repudiation" guarantee in digital transactions?',
    type: 'single',
    options: [
      'That messages can be read by anyone on the internet',
      'That a sender cannot deny having sent a message or performed an action',
      'That server hardware never fails',
      'That databases run without backups'
    ],
    correctAnswer: 1,
    explanation: 'Non-repudiation uses digital signatures and cryptographic logs to prove the origin and integrity of data so the sender cannot refute sending it.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 23,
    question: 'Which aspect of Zero Trust focuses on securing endpoints like laptops, mobile devices, IoT, and servers before granting network connectivity?',
    type: 'single',
    options: [
      'Verify Explicitly across Devices',
      'Disable device encryption',
      'Allow unmanaged devices complete corporate access',
      'Bypass security policies for remote workers'
    ],
    correctAnswer: 0,
    explanation: 'Zero Trust requires checking device health, compliance posture, and patch levels before authorizing network access to corporate assets.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 24,
    question: 'What is the purpose of Threat Intelligence in modern cybersecurity?',
    type: 'single',
    options: [
      'To predict future stock prices',
      'To provide actionable insights on attacker tactics, techniques, procedures (TTPs), and indicators of compromise (IoCs)',
      'To generate random employee usernames',
      'To speed up database index rebuilds'
    ],
    correctAnswer: 1,
    explanation: 'Threat Intelligence feeds analyze global security data to alert security teams to emerging attacker behaviors, malicious IP addresses, and vulnerability exploits.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 25,
    question: 'Which layer of Defense in Depth includes Web Application Firewalls (WAF) and Distributed Denial of Service (DDoS) protection?',
    type: 'single',
    options: [
      'Perimeter Layer',
      'Data Layer',
      'Physical Security Layer',
      'User Account Layer'
    ],
    correctAnswer: 0,
    explanation: 'The Perimeter layer defends network edges against network-level attacks like volumetric DDoS floods and web app exploit attempts.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 26,
    question: 'What is the concept of "Blast Radius" reduction in security?',
    type: 'single',
    options: [
      'Installing surge protectors on office power strips',
      'Limiting the scope of damage an attacker can inflict if a breach or account compromise occurs',
      'Increasing network bandwidth between offices',
      'Using high-density battery backups in datacenters'
    ],
    correctAnswer: 1,
    explanation: 'Reducing blast radius involves network micro-segmentation, least privilege access, and just-in-time access so an attacker cannot move laterally.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 27,
    question: 'Which regulatory standard governs security controls for organizations handling payment card numbers and credit card transactions?',
    type: 'single',
    options: [
      'PCI-DSS (Payment Card Industry Data Security Standard)',
      'HIPAA',
      'FERPA',
      'FedRAMP'
    ],
    correctAnswer: 0,
    explanation: 'PCI-DSS sets requirements for organizations that store, process, or transmit cardholder payment data.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 28,
    question: 'What is the definition of "Federation" in identity management?',
    type: 'single',
    options: [
      'Linking identity providers across organizational boundaries to allow seamless Single Sign-On (SSO)',
      'Combining physical servers into a single rack',
      'Encrypting hard drives with BitLocker',
      'Deleting duplicate user accounts'
    ],
    correctAnswer: 0,
    explanation: 'Federation creates a trust relationship between separate identity providers (e.g. Entra ID and Active Directory Domain Services) enabling Single Sign-On.',
    sc900Domain: 'concepts',
    difficulty: 'Intermediate'
  },
  {
    id: 29,
    question: 'In Zero Trust, why is network segmentation critical?',
    type: 'single',
    options: [
      'It allows all employees to view internal HR records',
      'It prevents uninhibited lateral movement by attackers across corporate networks',
      'It replaces the need for software licenses',
      'It automatically upgrades virtual machines'
    ],
    correctAnswer: 1,
    explanation: 'Network micro-segmentation places controls around specific workloads, restricting lateral movement if one host becomes compromised.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },
  {
    id: 30,
    question: 'What is the core promise of Microsoft’s Trust Center?',
    type: 'single',
    options: [
      'Providing free computer repair services',
      'Delivering comprehensive transparency on security, privacy, compliance, and regulatory audit reports for Microsoft Cloud services',
      'Selling retail software packages',
      'Hosting public gaming tournaments'
    ],
    correctAnswer: 1,
    explanation: 'Microsoft Trust Center provides detailed information on security practices, privacy policies, compliance certifications, and legal standards.',
    sc900Domain: 'concepts',
    difficulty: 'Fundamentals'
  },

  // ==========================================
  // DOMAIN 2: MICROSOFT ENTRA ID & IDENTITY (31-60)
  // ==========================================
  {
    id: 31,
    question: 'An enterprise wants to enforce a policy where employees attempting to access sensitive corporate financial apps from untrusted external IP addresses MUST perform MFA and use a compliant company-managed device. What Entra ID feature provides this capability?',
    type: 'single',
    options: [
      'Self-Service Password Reset (SSPR)',
      'Conditional Access Policies',
      'Entra ID Domain Services',
      'Microsoft Entra Connect Sync'
    ],
    correctAnswer: 1,
    explanation: 'Conditional Access is the Zero Trust policy engine in Entra ID that evaluates signals (user, location, device health, risk) and enforces access controls (allow, block, require MFA, require compliant device).',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 32,
    question: 'What is the key difference between Authentication and Authorization?',
    type: 'single',
    options: [
      'Authentication determines permissions; Authorization verifies identity',
      'Authentication verifies WHO a user is; Authorization determines WHAT resources they can access',
      'Authentication applies only to databases; Authorization applies only to firewalls',
      'There is no difference between authentication and authorization'
    ],
    correctAnswer: 1,
    explanation: 'Authentication proves identity (e.g., verifying a password or fingerprint). Authorization determines permission levels (e.g., whether the authenticated user can read or write a document).',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 33,
    question: 'Which Microsoft Entra ID edition is REQUIRED if an enterprise needs advanced capabilities like PIM (Privileged Identity Management) and risk-based Identity Protection?',
    type: 'single',
    options: [
      'Microsoft Entra ID Free',
      'Microsoft Entra ID P1',
      'Microsoft Entra ID P2',
      'Microsoft Entra ID Governance Add-on only'
    ],
    correctAnswer: 2,
    explanation: 'Entra ID P2 includes all P1 features plus risk-based Conditional Access (Identity Protection) and Privileged Identity Management (PIM) for just-in-time role elevation.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 34,
    question: 'What feature in Microsoft Entra Privileged Identity Management (PIM) helps reduce the risk of compromised administrative credentials?',
    type: 'single',
    options: [
      'Giving administrators permanent 24/7 global admin privileges',
      'Just-In-Time (JIT) activation with mandatory justification and time-bound approval workflows',
      'Disabling Multi-Factor Authentication for administrative accounts',
      'Storing passwords in unencrypted plain text files'
    ],
    correctAnswer: 1,
    explanation: 'PIM provides Just-In-Time role activation, requiring justification, approvals, and MFA before temporarily granting elevated administrative privileges.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 35,
    question: 'An organization wants to allow partner vendors from an external company to access an internal SharePoint site using their existing corporate credentials. Which Entra ID feature should be used?',
    type: 'single',
    options: [
      'Microsoft Entra B2B Collaboration (External Identities)',
      'Microsoft Entra B2C (Business to Consumer)',
      'Self-Service Password Reset',
      'Domain Services OU Delegation'
    ],
    correctAnswer: 0,
    explanation: 'Entra B2B allows external guest users from partner organizations to sign in with their native corporate credentials while governed by your tenant security policies.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 36,
    question: 'Which Microsoft Entra feature provides users the ability to reset forgotten passwords without contacting the IT Helpdesk?',
    type: 'single',
    options: [
      'Privileged Identity Management (PIM)',
      'Self-Service Password Reset (SSPR)',
      'Access Reviews',
      'Conditional Access'
    ],
    correctAnswer: 1,
    explanation: 'SSPR allows users to securely reset their own passwords using registered authentication methods (mobile app, SMS, email), reducing helpdesk overhead.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 37,
    question: 'Which of the following is considered a passwordless authentication method supported by Microsoft Entra ID?',
    type: 'single',
    options: [
      'SMS text message code',
      'Windows Hello for Business and FIDO2 Security Keys',
      'Mother’s maiden name challenge question',
      'Static 4-digit PIN stored in a browser'
    ],
    correctAnswer: 1,
    explanation: 'Windows Hello for Business, FIDO2 security keys, and Microsoft Authenticator app passkeys provide phishing-resistant passwordless authentication.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 38,
    question: 'What is the purpose of Microsoft Entra ID Protection?',
    type: 'single',
    options: [
      'To automatically detect identity risks, such as leaked credentials or impossible travel anomalies, and automate remediation',
      'To back up SQL databases to tape drives',
      'To scan physical office badges at building entrances',
      'To manage DNS zone records'
    ],
    correctAnswer: 0,
    explanation: 'Entra ID Protection uses AI to detect risk signals (anonymous IP, leaked credentials, impossible travel) and trigger automated responses like forcing password reset.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 39,
    question: 'Which component connects an on-premises Active Directory Domain Services (AD DS) environment with Microsoft Entra ID to sync accounts and passwords?',
    type: 'single',
    options: [
      'Microsoft Entra Connect Sync / Cloud Sync',
      'Azure Key Vault',
      'Microsoft Defender for Endpoint',
      'Azure Firewall'
    ],
    correctAnswer: 0,
    explanation: 'Entra Connect (and Cloud Sync) synchronizes hybrid identities from on-premises Active Directory to Microsoft Entra ID.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 40,
    question: 'What is the primary purpose of Microsoft Entra Access Reviews?',
    type: 'single',
    options: [
      'To periodically review group memberships, application access, and role assignments to ensure access is revoked when no longer needed',
      'To test internal network Wi-Fi speeds',
      'To calculate virtual machine electricity usage',
      'To assign IP addresses to printers'
    ],
    correctAnswer: 0,
    explanation: 'Access Reviews enable periodic audits of user access (e.g. guest users or high-privilege roles), ensuring obsolete access is automatically revoked.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 41,
    question: 'What type of identity in Microsoft Entra ID allows an Azure application or VM to securely authenticate to Azure resources without storing credentials in code?',
    type: 'single',
    options: [
      'Managed Identity (System-assigned or User-assigned)',
      'Guest User Account',
      'Global Administrator Account',
      'Shared Service Account with static password'
    ],
    correctAnswer: 0,
    explanation: 'Managed Identities eliminate hardcoded credentials in source code by providing applications an automatically managed identity in Microsoft Entra ID.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 42,
    question: 'In Microsoft Entra ID, what is Single Sign-On (SSO)?',
    type: 'single',
    options: [
      'Requiring a user to log in separately for every application they open',
      'Allowing a user to log in once with a single set of credentials to access multiple applications and cloud services',
      'Disabling passwords across the entire company',
      'A feature that allows only one user to log into Azure at a time'
    ],
    correctAnswer: 1,
    explanation: 'SSO improves user productivity and security by allowing authenticated users to access cloud and on-prem applications without re-entering credentials.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 43,
    question: 'Which feature in Microsoft Entra B2C enables consumer-facing applications to allow users to sign up using social accounts like Google, Facebook, or Apple?',
    type: 'single',
    options: [
      'Social Identity Provider Federation in Entra B2C',
      'Privileged Identity Management',
      'Azure Bastion',
      'Microsoft Purview Information Protection'
    ],
    correctAnswer: 0,
    explanation: 'Microsoft Entra B2C allows customer-facing web and mobile applications to customize sign-up/sign-in flows with social identity providers.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 44,
    question: 'What is Azure Role-Based Access Control (RBAC)?',
    type: 'single',
    options: [
      'A mechanism to assign fine-grained management permissions on Azure resources based on predefined or custom roles',
      'A physical lock placed on cloud server racks',
      'A network protocol for sending encrypted emails',
      'A feature for managing user passwords in Excel'
    ],
    correctAnswer: 0,
    explanation: 'Azure RBAC controls access to Azure management resources (control plane) using Built-in roles like Owner, Contributor, and Reader.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 45,
    question: 'Which Entra ID role grants full control over all tenant settings, user accounts, groups, and licenses?',
    type: 'single',
    options: [
      'User Administrator',
      'Global Administrator',
      'Security Reader',
      'Helpdesk Administrator'
    ],
    correctAnswer: 1,
    explanation: 'Global Administrator has full administrative access to all features in Microsoft Entra ID.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 46,
    question: 'What is the purpose of Microsoft Entra ID Protection "User Risk"?',
    type: 'single',
    options: [
      'Calculating the financial salary of employees',
      'Evaluating the likelihood that a user’s primary credentials have been compromised (e.g. leaked on the dark web)',
      'Checking if a user’s laptop screen resolution is too low',
      'Monitoring how many emails a user sends per day'
    ],
    correctAnswer: 1,
    explanation: 'User Risk reflects the probability that a account identity itself is compromised, triggering high-risk automated policies like mandatory password change.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 47,
    question: 'Which Entra feature allows organizations to manage application access for legacy on-premises web apps without opening incoming firewall ports?',
    type: 'single',
    options: [
      'Microsoft Entra Application Proxy',
      'Azure ExpressRoute',
      'Azure Key Vault',
      'Microsoft Defender for Identity'
    ],
    correctAnswer: 0,
    explanation: 'Entra Application Proxy publishes on-prem web apps externally using outbound connector agents, bringing Entra ID MFA and SSO to legacy applications.',
    sc900Domain: 'entra',
    difficulty: 'Exam-Ready'
  },
  {
    id: 48,
    question: 'In Conditional Access, what are "Signals"?',
    type: 'single',
    options: [
      'Input conditions evaluated by the policy engine, such as User/Group, IP Location, Device Health, and Real-Time Threat Risk',
      'Radio waves emitted by server hardware',
      'Sound alerts generated when a virus is detected',
      'Physical light flashes in datacenters'
    ],
    correctAnswer: 0,
    explanation: 'Signals represent contextual data points (User, Location, Device, Application, Risk) fed into Conditional Access before enforcement decisions are made.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 49,
    question: 'What is the purpose of Microsoft Entra Verified ID?',
    type: 'single',
    options: [
      'A decentralized identity solution based on open standards allowing users to hold and present verifiable credentials',
      'A tool for printing physical plastic employee ID badges',
      'A feature for scanning driver licenses via webcam',
      'A method for verifying domain ownership in DNS'
    ],
    correctAnswer: 0,
    explanation: 'Entra Verified ID provides decentralized, self-sovereign identity standards for issuing and verifying credentials securely.',
    sc900Domain: 'entra',
    difficulty: 'Exam-Ready'
  },
  {
    id: 50,
    question: 'Which authentication protocol is natively supported by Microsoft Entra ID for cloud single sign-on?',
    type: 'single',
    options: [
      'SAML 2.0, OpenID Connect, and OAuth 2.0',
      'NTLM v1 only',
      'Kerberos v4 only',
      'Telnet'
    ],
    correctAnswer: 0,
    explanation: 'Microsoft Entra ID uses modern web authentication standards including SAML 2.0, OpenID Connect, and OAuth 2.0.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 51,
    question: 'What is the function of Microsoft Entra Identity Governance?',
    type: 'single',
    options: [
      'Ensuring right people have right access to right resources at right times via entitlement management and access reviews',
      'Writing Python scripts for data science',
      'Running Windows updates on desktop PCs',
      'Configuring virtual network subnets'
    ],
    correctAnswer: 0,
    explanation: 'Identity Governance balances security and productivity by automating lifecycle management, entitlement management, and access reviews.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 52,
    question: 'Which authentication factor represents "Something You Are"?',
    type: 'single',
    options: [
      'Fingerprint scan or facial recognition biometrics',
      'A complex 16-character password',
      'A physical hardware security token',
      'A one-time passcode sent via SMS'
    ],
    correctAnswer: 0,
    explanation: 'Biometric verification (fingerprint, facial recognition, iris scan) represents "Something You Are".',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 53,
    question: 'What happens when a user activates an eligible role in Privileged Identity Management (PIM)?',
    type: 'single',
    options: [
      'They receive permanent access forever',
      'They receive temporary elevated permissions for a set time window, after which access expires automatically',
      'Their user account is permanently deleted',
      'All other users are logged out of Azure'
    ],
    correctAnswer: 1,
    explanation: 'PIM temporary role activation grants permissions for a configured duration (e.g., 2 hours), after which access automatically revokes.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 54,
    question: 'What is an Entra ID Service Principal?',
    type: 'single',
    options: [
      'A identity object created for an application to access specific Azure resources',
      'The CEO of an enterprise company',
      'A domain controller running in a local server room',
      'A high-speed router'
    ],
    correctAnswer: 0,
    explanation: 'A Service Principal is an application identity in Entra ID used to authenticate and authorize apps to Azure resources.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 55,
    question: 'Which feature in Entra ID enforces mandatory MFA for all users by default in new subscriptions without needing complex rules?',
    type: 'single',
    options: [
      'Security Defaults',
      'Custom B2C Flow',
      'Application Proxy',
      'Privileged Identity Management'
    ],
    correctAnswer: 0,
    explanation: 'Security Defaults provides pre-configured security settings (like requiring MFA for admins and all users) for tenants without Entra ID P1/P2 licenses.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 56,
    question: 'What is the purpose of Entra ID Dynamic Groups?',
    type: 'single',
    options: [
      'Automatically adding or removing members from groups based on user attribute rules (e.g. department = "Sales")',
      'Grouping users based on how fast they type',
      'Creating random user groups every morning',
      'Deleting group memberships when users take vacation'
    ],
    correctAnswer: 0,
    explanation: 'Dynamic Groups use attribute-based rules (such as department, job title, or location) to automatically manage membership.',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 57,
    question: 'Which factor represents "Something You Have"?',
    type: 'single',
    options: [
      'A registered smartphone or FIDO2 hardware key',
      'A secret password',
      'A PIN code',
      'Retina scan'
    ],
    correctAnswer: 0,
    explanation: 'Physical items owned by the user (authenticator phone, hardware key card) represent "Something You Have".',
    sc900Domain: 'entra',
    difficulty: 'Fundamentals'
  },
  {
    id: 58,
    question: 'What is the primary benefit of FIDO2 Security Keys?',
    type: 'single',
    options: [
      'Phishing-resistant, un-replayable hardware-based passwordless authentication',
      'Eliminating the need for internet access',
      'Increasing storage space on USB drives',
      'Speeding up computer startup time'
    ],
    correctAnswer: 0,
    explanation: 'FIDO2 keys use public/private key cryptography bound to domain origins, making them immune to phishing attacks.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 59,
    question: 'What is the difference between System-Assigned and User-Assigned Managed Identity?',
    type: 'single',
    options: [
      'System-assigned is tied directly to a single Azure resource lifecycle; User-assigned is a standalone resource that can be shared across multiple Azure resources',
      'System-assigned requires passwords; User-assigned does not',
      'System-assigned only works on-premises',
      'User-assigned identities cannot be assigned RBAC roles'
    ],
    correctAnswer: 0,
    explanation: 'System-assigned identity is created per resource and deleted when the resource is deleted. User-assigned identity exists independently and can be assigned to multiple resources.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },
  {
    id: 60,
    question: 'Which Entra feature gives IT admins visibility into Shadow IT cloud app usage across the enterprise?',
    type: 'single',
    options: [
      'Defender for Cloud Apps (via Cloud Discovery)',
      'Azure Bastion',
      'Self-Service Password Reset',
      'Microsoft Priva'
    ],
    correctAnswer: 0,
    explanation: 'Defender for Cloud Apps analyzes network logs to discover unauthorized cloud services (Shadow IT) used by employees.',
    sc900Domain: 'entra',
    difficulty: 'Intermediate'
  },

  // ==========================================
  // DOMAIN 3: DEFENDER XDR & SENTINEL (61-90)
  // ==========================================
  {
    id: 61,
    question: 'A SOC Analyst needs a cloud-native SIEM (Security Information and Event Management) and SOAR solution that collects threat intelligence, correlates alerts, and automates incident response across multi-cloud environments. Which Microsoft service fulfills this requirement?',
    type: 'single',
    options: [
      'Microsoft Defender for Endpoint',
      'Microsoft Sentinel',
      'Azure Firewall',
      'Microsoft Defender for Identity'
    ],
    correctAnswer: 1,
    explanation: 'Microsoft Sentinel is a scalable, cloud-native SIEM and SOAR solution providing intelligent security analytics and threat intelligence across the enterprise.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 62,
    question: 'Which Microsoft Defender product provides specialized Endpoint Detection and Response (EDR), attack surface reduction, and automated investigation for Windows, macOS, and Linux laptops/servers?',
    type: 'single',
    options: [
      'Microsoft Defender for Office 365',
      'Microsoft Defender for Endpoint',
      'Microsoft Defender for Cloud Apps',
      'Microsoft Defender for Identity'
    ],
    correctAnswer: 1,
    explanation: 'Defender for Endpoint secures client devices (PCs, laptops, mobiles, servers) with EDR capabilities, behavioral analytics, and threat prevention.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 63,
    question: 'Which query language is used inside Microsoft Sentinel and Defender XDR portal to search, filter, and analyze security telemetry logs?',
    type: 'single',
    options: [
      'SQL (Structured Query Language)',
      'KQL (Kusto Query Language)',
      'GraphQL',
      'Bash shell script'
    ],
    correctAnswer: 1,
    explanation: 'Kusto Query Language (KQL) is the expressive read-only query language used to search big data logs in Microsoft Sentinel, Log Analytics, and Defender XDR.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 64,
    question: 'Which Microsoft solution delivers Cloud Security Posture Management (CSPM) and Cloud Workload Protection (CWPP) across Azure, AWS, and GCP virtual machines, containers, and databases?',
    type: 'single',
    options: [
      'Microsoft Defender for Cloud',
      'Azure DDoS Protection',
      'Microsoft Purview Audit',
      'Azure Key Vault'
    ],
    correctAnswer: 0,
    explanation: 'Microsoft Defender for Cloud provides unified CSPM and workload protection (CWPP) across multi-cloud and hybrid environments.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 65,
    question: 'An organization wants to protect employees against phishing emails, malicious links (Safe Links), and infected email attachments (Safe Attachments) in Outlook. Which product provides this protection?',
    type: 'single',
    options: [
      'Microsoft Defender for Endpoint',
      'Microsoft Defender for Office 365',
      'Microsoft Defender for Identity',
      'Azure Network Security Groups'
    ],
    correctAnswer: 1,
    explanation: 'Defender for Office 365 protects email and collaboration tools (Teams, SharePoint, OneDrive) against advanced threats like spear-phishing and business email compromise.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 66,
    question: 'What is the primary function of Microsoft Defender for Identity?',
    type: 'single',
    options: [
      'Monitors on-premises Active Directory Domain Controllers to detect lateral movement, credential theft, and compromised identities',
      'Protects virtual machine disks in Azure blob storage',
      'Scans PDF files for grammar mistakes',
      'Filters incoming website spam comments'
    ],
    correctAnswer: 0,
    explanation: 'Defender for Identity uses on-prem AD signal telemetry to identify advanced threats, compromised identities, and insider lateral movement.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 67,
    question: 'Which Azure security tool provides secure, seamless RDP/SSH connectivity directly to Virtual Machines via web browser without exposing public IP addresses?',
    type: 'single',
    options: [
      'Azure ExpressRoute',
      'Azure Bastion',
      'Azure Load Balancer',
      'Azure NAT Gateway'
    ],
    correctAnswer: 1,
    explanation: 'Azure Bastion provides fully managed secure RDP and SSH access over TLS directly through the Azure portal without exposing public IPs on VMs.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 68,
    question: 'What is Secure Score in Microsoft Defender for Cloud?',
    type: 'single',
    options: [
      'A numerical rating (percentage) measuring an organization’s security posture based on how well security recommendations are implemented',
      'A credit score used for purchasing Azure subscriptions',
      'The speed test result for corporate internet connections',
      'The total count of users logged in today'
    ],
    correctAnswer: 0,
    explanation: 'Secure Score provides a aggregated measurement of cloud security posture. Implementing recommended security controls increases the score percentage.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 69,
    question: 'Which Azure feature allows administrators to filter incoming and outgoing network traffic to Azure Virtual Network subnets and network interfaces based on IP address, port, and protocol?',
    type: 'single',
    options: [
      'Network Security Group (NSG)',
      'Azure Policy',
      'Microsoft Purview',
      'Azure Key Vault'
    ],
    correctAnswer: 0,
    explanation: 'Network Security Groups (NSGs) act as basic packet filtering firewalls operating at Layer 3/4 to allow or deny inbound/outbound traffic.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 70,
    question: 'How does Microsoft Defender XDR differ from standalone security tools?',
    type: 'single',
    options: [
      'It correlates threat signals across endpoints, identities, email, and cloud apps into unified incident stories for holistic response',
      'It only runs on offline physical desktop computers',
      'It replaces the need for internet connectivity',
      'It only manages user passwords'
    ],
    correctAnswer: 0,
    explanation: 'Extended Detection and Response (XDR) integrates threat telemetry across domain silos (endpoint, email, identity, cloud apps) into a single unified portal.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 71,
    question: 'What service safeguards Azure-hosted web applications from common application-layer exploits like SQL injection and Cross-Site Scripting (XSS)?',
    type: 'single',
    options: [
      'Azure Web Application Firewall (WAF)',
      'Azure Route Table',
      'Azure Storage Sync',
      'Microsoft Defender for Endpoint'
    ],
    correctAnswer: 0,
    explanation: 'Web Application Firewall (WAF) inspects inbound HTTP/HTTPS web traffic and protects against OWASP Top 10 vulnerabilities.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 72,
    question: 'What service securely stores, manages, and tightly controls access to application secrets, passwords, API keys, and cryptographic certificates in Azure?',
    type: 'single',
    options: [
      'Azure Blob Storage',
      'Azure Key Vault',
      'Azure Service Bus',
      'Azure Files'
    ],
    correctAnswer: 1,
    explanation: 'Azure Key Vault safely stores secrets, keys, and certificates, backed by Hardware Security Modules (HSMs) with strict RBAC access controls.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 73,
    question: 'Which Azure networking service provides stateful, high-availability, fully managed firewall protection with built-in threat intelligence filtering across entire Virtual Networks?',
    type: 'single',
    options: [
      'Azure Firewall',
      'Network Security Group (NSG)',
      'Application Security Group (ASG)',
      'Azure DNS'
    ],
    correctAnswer: 0,
    explanation: 'Azure Firewall is a cloud-native stateful Firewall-as-a-Service that provides application and network-level traffic filtering and threat intelligence feeds.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 74,
    question: 'What threat attack vector does Azure DDoS Protection defend against?',
    type: 'single',
    options: [
      'Distributed Denial of Service attacks aimed at exhausting application and network bandwidth',
      'Stolen user passwords',
      'Physical theft of server hard drives',
      'Email phishing attachments'
    ],
    correctAnswer: 0,
    explanation: 'Azure DDoS Protection monitors network traffic and automatically mitigates massive volumetric network flood attacks targeting public IP addresses.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 75,
    question: 'In Microsoft Sentinel, what is an "Analytics Rule"?',
    type: 'single',
    options: [
      'A query rule that runs periodically against ingested logs to trigger security alerts and create incidents when suspicious patterns occur',
      'A feature for translating English text to Spanish',
      'A method for measuring server fan speeds',
      'A rule that automatically upgrades Microsoft Office'
    ],
    correctAnswer: 0,
    explanation: 'Analytics Rules use KQL to evaluate log streams in Sentinel, generating actionable alerts and triggering automated SOAR response playbooks.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 76,
    question: 'What is a Sentinel "Playbook"?',
    type: 'single',
    options: [
      'An automated set of response actions built on Azure Logic Apps triggered by Sentinel alerts to remediate threats',
      'A physical training manual printed for new hires',
      'A collection of video games available in Azure',
      'A backup script for Windows 10'
    ],
    correctAnswer: 0,
    explanation: 'Sentinel Playbooks automate incident response workflows (e.g. automatically isolating a compromised VM or revoking a leaked user token).',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 77,
    question: 'Which Microsoft Defender product assesses cloud security configurations against standards like CIS, NIST, and ISO 27001?',
    type: 'single',
    options: [
      'Defender for Cloud (Regulatory Compliance Dashboard)',
      'Defender for Endpoint',
      'Defender for Office 365',
      'Azure Key Vault'
    ],
    correctAnswer: 0,
    explanation: 'The Regulatory Compliance Dashboard in Defender for Cloud maps cloud resource state directly against industry frameworks (NIST, CIS, PCI-DSS).',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 78,
    question: 'What type of cloud attack does Microsoft Defender for Storage protect against?',
    type: 'single',
    options: [
      'Malicious file uploads, suspicious data exfiltration, and unauthorized access attempts targeting Azure Blob Storage',
      'Physical damage to USB drives',
      'Printer ink exhaustion',
      'Expired domain name registrations'
    ],
    correctAnswer: 0,
    explanation: 'Defender for Storage detects anomalous access patterns, malware uploads, and data exposure risks across Azure Blob Storage containers.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 79,
    question: 'What is Microsoft Copilot for Security?',
    type: 'single',
    options: [
      'A generative AI assistant that empowers defenders to investigate incidents, summarize alerts, and write KQL queries at natural language speed',
      'A physical robotic security guard for datacenters',
      'An automated flight simulator program',
      'A tool for automatically writing commercial advertisements'
    ],
    correctAnswer: 0,
    explanation: 'Copilot for Security combines OpenAI LLMs with global threat intelligence to help analysts analyze incidents and hunt threats rapidly.',
    sc900Domain: 'defender',
    difficulty: 'Exam-Ready'
  },
  {
    id: 80,
    question: 'How do Application Security Groups (ASGs) simplify network security management in Azure?',
    type: 'single',
    options: [
      'By allowing security rules to be configured using application tags (e.g. "WebServers") instead of explicit individual IP addresses',
      'By compressing backup files',
      'By speeding up SQL query execution',
      'By assigning DNS names to virtual networks'
    ],
    correctAnswer: 0,
    explanation: 'ASGs group virtual machines logically so NSG security rules can reference functional tags rather than managing dynamic individual IPs.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 81,
    question: 'Which Microsoft Defender solution specifically protects SQL databases, Azure Cosmos DB, and open-source databases in the cloud?',
    type: 'single',
    options: [
      'Microsoft Defender for Databases (part of Defender for Cloud)',
      'Defender for Endpoint',
      'Defender for Office 365',
      'Azure Policy'
    ],
    correctAnswer: 0,
    explanation: 'Defender for Databases provides real-time threat detection for SQL injection attempts, suspicious queries, and database vulnerabilities.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 82,
    question: 'What is the function of "Data Connectors" in Microsoft Sentinel?',
    type: 'single',
    options: [
      'Out-of-the-box integrations that ingest security telemetry logs from Microsoft services, AWS, firewalls, and third-party clouds',
      'Physical fiber optic network cables',
      'Database connection strings stored in App Settings',
      'Connectors used for charging laptop batteries'
    ],
    correctAnswer: 0,
    explanation: 'Data Connectors simplify streaming telemetry logs into Sentinel from diverse cloud, network, appliance, and identity sources.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 83,
    question: 'What feature in Microsoft Defender for Endpoint allows automated remediation without human intervention?',
    type: 'single',
    options: [
      'Automated Investigation and Response (AIR)',
      'Manual Helpdesk Ticket dispatch',
      'Windows Update reboot scheduler',
      'Azure ExpressRoute'
    ],
    correctAnswer: 0,
    explanation: 'AIR automatically investigates alerts, inspects root causes, and executes corrective actions (like quarantining files or stopping processes).',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 84,
    question: 'What is Just-In-Time (JIT) VM Access in Microsoft Defender for Cloud?',
    type: 'single',
    options: [
      'Locking down management ports (like RDP 3389 / SSH 22) on VMs by default and opening them only when requested for approved brief windows',
      'Automatically powering off VMs every night at midnight',
      'Buying virtual machine hardware on auction websites',
      'Deleting VM storage disks after 24 hours'
    ],
    correctAnswer: 0,
    explanation: 'JIT VM Access reduces exposure to brute-force attacks by keeping management ports blocked until an authorized user requests temporary access.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 85,
    question: 'Which tool allows security teams to run proactive threat hunting queries across endpoints and emails in Defender XDR?',
    type: 'single',
    options: [
      'Advanced Hunting (using KQL)',
      'Windows Task Manager',
      'Azure Cost Management',
      'Microsoft Word Mail Merge'
    ],
    correctAnswer: 0,
    explanation: 'Advanced Hunting is a KQL-based query tool that lets analysts hunt for known indicators and unmasked malicious activities across 30 days of raw data.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 86,
    question: 'Which service provides threat protection for container workloads running in Azure Kubernetes Service (AKS)?',
    type: 'single',
    options: [
      'Microsoft Defender for Containers',
      'Azure DNS Private Zones',
      'Microsoft Defender for Office 365',
      'Azure Key Vault'
    ],
    correctAnswer: 0,
    explanation: 'Defender for Containers monitors Kubernetes clusters, offers vulnerability scanning for container images, and provides runtime threat protection.',
    sc900Domain: 'defender',
    difficulty: 'Fundamentals'
  },
  {
    id: 87,
    question: 'What is the purpose of Microsoft Security Copilot prompt books?',
    type: 'single',
    options: [
      'Pre-built series of steps and natural language workflows that guide security analysts through common incident response tasks',
      'Physical paper notebooks for taking meeting notes',
      'Scripts for formatting Excel spreadsheets',
      'Templates for sending promotional marketing emails'
    ],
    correctAnswer: 0,
    explanation: 'Promptbooks combine multiple AI prompts into structured workflows (e.g. reverse-engineering malware or generating executive incident reports).',
    sc900Domain: 'defender',
    difficulty: 'Exam-Ready'
  },
  {
    id: 88,
    question: 'Which Azure security component provides centralized management of firewall rules across all virtual networks and subscriptions?',
    type: 'single',
    options: [
      'Azure Firewall Manager',
      'Azure Blob Storage',
      'Azure ExpressRoute',
      'Microsoft Purview'
    ],
    correctAnswer: 0,
    explanation: 'Azure Firewall Manager provides centralized security policy and route management for cloud-based security perimeters across hubs and VNETs.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 89,
    question: 'How does Defender for Cloud Apps protect sensitive data shared in cloud services like OneDrive or Box?',
    type: 'single',
    options: [
      'By inspecting file content, enforcing DLP policies, and revoking external public share links automatically',
      'By turning off the corporate internet router',
      'By deleting all files uploaded to the cloud',
      'By forcing users to print documents on paper'
    ],
    correctAnswer: 0,
    explanation: 'Defender for Cloud Apps connects via API to SaaS applications to enforce compliance rules, inspect content, and remediate unauthorized data sharing.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },
  {
    id: 90,
    question: 'Which Microsoft service provides centralized threat detection and security analytics for hybrid on-premises servers via Azure Arc?',
    type: 'single',
    options: [
      'Microsoft Defender for Cloud (via Azure Arc)',
      'Azure ExpressRoute',
      'Azure Key Vault',
      'Microsoft Priva'
    ],
    correctAnswer: 0,
    explanation: 'Azure Arc extends Microsoft Defender for Cloud security assessment and threat detection to non-Azure physical and virtual servers on-prem or in AWS/GCP.',
    sc900Domain: 'defender',
    difficulty: 'Intermediate'
  },

  // ==========================================
  // DOMAIN 4: COMPLIANCE & GOVERNANCE (91-120)
  // ==========================================
  {
    id: 91,
    question: 'An enterprise needs to classify sensitive customer data (such as credit card numbers) across emails and documents, applying a visual header and enforcing encryption automatically. Which Microsoft Purview feature provides this?',
    type: 'single',
    options: [
      'Microsoft Purview Sensitivity Labels',
      'Azure Resource Locks',
      'Microsoft Defender for Endpoint',
      'Azure Blueprint'
    ],
    correctAnswer: 0,
    explanation: 'Sensitivity Labels in Microsoft Purview classify and protect sensitive content (via headers, footers, watermarks, and encryption) across M365 apps and data sources.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 92,
    question: 'Which Microsoft Purview solution prevents users from accidentally or maliciously sharing sensitive information (e.g. Social Security Numbers) outside the company via email, Teams, or web upload?',
    type: 'single',
    options: [
      'Data Loss Prevention (DLP)',
      'Microsoft Entra Connect Sync',
      'Azure Key Vault',
      'Microsoft Sentinel'
    ],
    correctAnswer: 0,
    explanation: 'Purview Data Loss Prevention (DLP) monitors and blocks unauthorized sharing or transfer of sensitive data across endpoints, apps, email, and web locations.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 93,
    question: 'An Azure Administrator needs to prevent any user, including Subscription Owners, from accidentally deleting a production virtual network resource. What feature should be applied?',
    type: 'single',
    options: [
      'Azure Policy',
      'CanNotDelete (Delete) Resource Lock',
      'Conditional Access Policy',
      'Sensitivity Label'
    ],
    correctAnswer: 1,
    explanation: 'Resource Locks (CanNotDelete) prevent authorized users from deleting critical Azure resources until the lock is explicitly removed.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 94,
    question: 'Which service helps organizations manage privacy risks and automate Subject Rights Requests (SRRs) under privacy regulations like GDPR?',
    type: 'single',
    options: [
      'Microsoft Priva',
      'Microsoft Defender for Endpoint',
      'Azure Key Vault',
      'Microsoft Entra ID Protection'
    ],
    correctAnswer: 0,
    explanation: 'Microsoft Priva includes Privacy Risk Management and Subject Rights Requests, helping organizations automate personal data discovery and GDPR SRR workflows.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 95,
    question: 'What is the purpose of Azure Policy?',
    type: 'single',
    options: [
      'To enforce organizational standards and assess compliance at scale across Azure resources',
      'To generate passwords for end users',
      'To host domain names for public websites',
      'To scan incoming emails for spam'
    ],
    correctAnswer: 0,
    explanation: 'Azure Policy compares resource properties against business rules to audit or prevent non-compliant deployments (e.g., enforcing allowed Azure regions or required resource tags).',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 96,
    question: 'In Microsoft Purview Compliance Manager, how is the Compliance Score calculated?',
    type: 'single',
    options: [
      'Based exclusively on the number of virtual machines running in Azure',
      'Based on points awarded for completing customer improvement actions and Microsoft-managed actions across regulatory control templates',
      'By counting the total number of users in Entra ID',
      'By measuring internet bandwidth usage'
    ],
    correctAnswer: 1,
    explanation: 'Compliance Score is calculated based on risk weights assigned to controls. Completing customer improvement actions increases your overall compliance score.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 97,
    question: 'Which Microsoft Purview solution leverages machine learning signals to identify suspicious internal user activities, such as data hoarding prior to resignation or intellectual property theft?',
    type: 'single',
    options: [
      'Microsoft Purview Insider Risk Management',
      'Microsoft Defender for Endpoint',
      'Azure Policy',
      'Azure Bastion'
    ],
    correctAnswer: 0,
    explanation: 'Insider Risk Management uses privacy-first telemetry (file downloads, USB copies, resignations) to detect and manage risky internal activities.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 98,
    question: 'What portal provides access to Microsoft regulatory audit reports, SOC compliance attestations, and ISO certification documents?',
    type: 'single',
    options: [
      'Service Trust Portal (STP)',
      'Azure DevTest Labs',
      'Microsoft Entra Admin Center',
      'Azure Marketplace'
    ],
    correctAnswer: 0,
    explanation: 'The Service Trust Portal hosts independent audit reports, ISO/IEC certifications, SOC reports, and compliance documentation for Microsoft cloud services.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 99,
    question: 'What is the function of Microsoft Purview eDiscovery (Premium)?',
    type: 'single',
    options: [
      'Preserving, collecting, reviewing, and analyzing content (emails, documents, Teams chats) involved in legal investigations or litigations',
      'Scanning local network Wi-Fi signals',
      'Formatting hard drives before recycling',
      'Installing printer driver software'
    ],
    correctAnswer: 0,
    explanation: 'eDiscovery enables legal and compliance teams to place holds on custodians, search unstructured M365 data, and export evidence for litigation.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 100,
    question: 'Which Purview tool allows organizations to track how long data must be retained for legal compliance and when it must be permanently deleted?',
    type: 'single',
    options: [
      'Microsoft Purview Data Lifecycle Management (Retention Policies & Retention Labels)',
      'Azure Resource Manager templates',
      'Microsoft Defender for Identity',
      'Azure ExpressRoute'
    ],
    correctAnswer: 0,
    explanation: 'Data Lifecycle Management uses retention policies and labels to ensure business records are kept for mandated durations and safely destroyed afterwards.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 101,
    question: 'What is the purpose of Microsoft Purview Audit (Premium)?',
    type: 'single',
    options: [
      'Providing high-value audit log events (such as MailItemsAccessed) and longer log retention windows for security forensic investigations',
      'Auditing user typing speeds during employment interviews',
      'Calculating monthly internet bills',
      'Scanning desktop monitors for bad pixels'
    ],
    correctAnswer: 0,
    explanation: 'Audit (Premium) provides crucial forensic logging events (like email access) and retention up to 1 year (or 10 years) for deep security investigations.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 102,
    question: 'How do Management Groups assist governance in Azure resource hierarchy?',
    type: 'single',
    options: [
      'By organizing multiple Azure Subscriptions into a logical structure to apply Azure Policy, RBAC, and governance at scale',
      'By combining employee credit cards into a single group',
      'By hosting virtual machines in local server rooms',
      'By speeding up database backup restores'
    ],
    correctAnswer: 0,
    explanation: 'Management Groups sit above subscriptions in the hierarchy (Root -> Management Group -> Subscription -> Resource Group -> Resource) for unified governance policy inheritance.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 103,
    question: 'What is the purpose of Microsoft Purview Communication Compliance?',
    type: 'single',
    options: [
      'Detecting inappropriate messages, harassment, adult content, or regulatory violations in internal chat and email channels',
      'Improving microphone audio quality in Microsoft Teams',
      'Sending mass marketing SMS messages to customers',
      'Translating foreign language web pages automatically'
    ],
    correctAnswer: 0,
    explanation: 'Communication Compliance minimizes communication risks by helping organizations detect, capture, and act on inappropriate messages containing sensitive or toxic content.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 104,
    question: 'Which type of Azure Resource Lock allows users to READ and MODIFY resources, but strictly blocks DELETION?',
    type: 'single',
    options: [
      'CanNotDelete (Delete) Lock',
      'ReadOnly Lock',
      'Conditional Lock',
      'Security Lock'
    ],
    correctAnswer: 0,
    explanation: 'CanNotDelete means authorized users can read and modify a resource, but cannot delete it until the lock is removed. ReadOnly prevents both modifications and deletions.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 105,
    question: 'What does Microsoft Purview Data Map provide for enterprise data management?',
    type: 'single',
    options: [
      'An automated data discovery and classification engine that scans data assets across multi-cloud and hybrid storage to construct an interactive catalog',
      'A physical GPS map showing datacenter locations',
      'A visual floor plan of corporate headquarters',
      'A chart of employee organizational reporting'
    ],
    correctAnswer: 0,
    explanation: 'Purview Data Map automatically discovers, scans, and catalogs data assets across cloud and on-prem databases, creating a unified data lineage catalog.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 106,
    question: 'What is an Azure Policy "Initiative" (also known as a Policy Set definition)?',
    type: 'single',
    options: [
      'A collection of individual Azure Policy definitions grouped together towards a single overarching goal or compliance framework',
      'A financial grant given to cloud startups',
      'A training seminar for new software engineers',
      'A python script for deleting temporary files'
    ],
    correctAnswer: 0,
    explanation: 'An Initiative definition groups multiple policy definitions (e.g., all policies required for ISO 27001 compliance) so they can be assigned as a single unit.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 107,
    question: 'Which Purview tool assists with Information Barriers to prevent conflicts of interest (e.g. stopping investment traders from communicating with research analysts)?',
    type: 'single',
    options: [
      'Microsoft Purview Information Barriers',
      'Azure Key Vault',
      'Microsoft Defender for Endpoint',
      'Azure Bastion'
    ],
    correctAnswer: 0,
    explanation: 'Information Barriers prevent specific groups of internal users from communicating or sharing files with each other to satisfy regulatory compliance.',
    sc900Domain: 'purview',
    difficulty: 'Exam-Ready'
  },
  {
    id: 108,
    question: 'What feature in Microsoft Purview Data Loss Prevention (DLP) allows administrators to warn or block users when copying sensitive files to a USB removable drive?',
    type: 'single',
    options: [
      'Endpoint DLP',
      'Azure Route Table',
      'Microsoft Entra Connect',
      'Azure Bastion'
    ],
    correctAnswer: 0,
    explanation: 'Endpoint DLP extends DLP monitoring directly to Windows 10/11 and macOS endpoints, controlling actions like printing, USB copying, or uploading to unapproved browsers.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 109,
    question: 'Which tool provides enterprise landing zone templates containing policy definitions, RBAC assignments, and Resource Manager templates for repeatable environment deployments?',
    type: 'single',
    options: [
      'Azure Blueprints / Azure Landing Zones',
      'Windows Command Prompt',
      'Microsoft Word',
      'Azure Speedtest'
    ],
    correctAnswer: 0,
    explanation: 'Azure Landing Zones and Blueprints enable architects to define repeatable sets of Azure resources, policies, and RBAC controls for enterprise cloud environments.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 110,
    question: 'What happens when a ReadOnly Resource Lock is applied to an Azure Storage Account?',
    type: 'single',
    options: [
      'Authorized users can read data, but cannot create, update, or delete blob containers or storage keys',
      'The storage account is immediately deleted',
      'All users lose access to Azure',
      'The data is automatically transferred to AWS'
    ],
    correctAnswer: 0,
    explanation: 'A ReadOnly lock prevents any write or update operations (including key rotation or configuration edits) as well as deletion.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 111,
    question: 'What is the purpose of Microsoft Compliance Manager "Customer Actions"?',
    type: 'single',
    options: [
      'Actionable recommendations that your organization must implement to meet regulatory compliance requirements and raise your score',
      'Actions executed automatically by Microsoft server hardware',
      'Customer service tickets filed by end users',
      'Promotional discounts provided on Azure bills'
    ],
    correctAnswer: 0,
    explanation: 'Customer Actions are specific technical or operational improvement steps assigned to your organization in Compliance Manager to address regulatory controls.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 112,
    question: 'Which tool allows organizations to evaluate GDPR, HIPAA, and ISO 27001 readiness using pre-built assessment templates?',
    type: 'single',
    options: [
      'Microsoft Purview Compliance Manager Templates',
      'Azure Cost Analysis',
      'Windows Notepad',
      'Microsoft Entra Connect'
    ],
    correctAnswer: 0,
    explanation: 'Compliance Manager provides pre-packaged regulatory templates mapping Microsoft Cloud controls and customer actions to standards like GDPR, HIPAA, and ISO.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 113,
    question: 'How do Sensitivity Labels protect files outside of Microsoft 365 apps (e.g. when downloaded to a external USB drive)?',
    type: 'single',
    options: [
      'The encryption and usage rights protection are embedded directly into the file metadata, remaining active wherever the file travels',
      'The file automatically deletes itself if moved away from corporate Wi-Fi',
      'Sensitivity labels only work when connected to the office printer',
      'The file converts into an unreadable MP3 audio file'
    ],
    correctAnswer: 0,
    explanation: 'Purview Sensitivity Labels persist cryptographic protection and permissions inside document metadata, securing content across endpoints and cloud locations.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 114,
    question: 'What is the primary function of Microsoft Priva Privacy Risk Management?',
    type: 'single',
    options: [
      'Automating personal data risk detection, such as identifying overexposed personal data or data minimization violations in M365',
      'Managing physical building door locks',
      'Calculating credit card transaction fees',
      'Speeding up internet browsing speeds'
    ],
    correctAnswer: 0,
    explanation: 'Priva Privacy Risk Management helps organizations discover personal data overexposure, detect data transfers across boundaries, and empower users to remediate risks.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 115,
    question: 'What is the role of Tags in Azure resource governance?',
    type: 'single',
    options: [
      'Name-value pairs applied to Azure resources to logically organize assets for billing, management, and cost tracking (e.g. Environment = Production)',
      'Security locks that stop users from signing in',
      'Cryptographic keys used to encrypt hard drives',
      'Domain names assigned to public websites'
    ],
    correctAnswer: 0,
    explanation: 'Azure Tags add metadata (Key:Value pairs) to resources for organizing management, tracking cost centers, and enforcing compliance via Azure Policy.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 116,
    question: 'In Azure Policy, what effect does "Deny" produce?',
    type: 'single',
    options: [
      'It prevents non-compliant resource deployment requests from completing, returning an error to the user',
      'It allows the resource deployment but logs an warning in audit logs',
      'It automatically fixes the non-compliant setting',
      'It deletes the subscription'
    ],
    correctAnswer: 0,
    explanation: 'The Deny effect blocks the Resource Manager deployment request if the resource properties violate the policy definition.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 117,
    question: 'What is the purpose of Microsoft Purview Records Management?',
    type: 'single',
    options: [
      'Managing high-value corporate regulatory records with retention schedules, file plan metadata, and disposition reviews',
      'Recording audio phone calls automatically',
      'Creating music playlists for office speakers',
      'Backing up database log files'
    ],
    correctAnswer: 0,
    explanation: 'Records Management categorizes legal and financial records, declaring immutability and orchestrating formal disposition review workflows when retention periods expire.',
    sc900Domain: 'purview',
    difficulty: 'Intermediate'
  },
  {
    id: 118,
    question: 'Which tool provides detailed documentation on how Microsoft Cloud services meet legal, regulatory, and privacy requirements for federal governments (e.g., FedRAMP)?',
    type: 'single',
    options: [
      'Service Trust Portal (FedRAMP Blueprints & Audit Reports)',
      'Azure DevTest Labs',
      'Microsoft Azure Speed Test',
      'Windows Calculator'
    ],
    correctAnswer: 0,
    explanation: 'Service Trust Portal contains government compliance documentation, SOC reports, and FedRAMP compliance packages.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 119,
    question: 'What is the difference between Azure RBAC and Azure Policy?',
    type: 'single',
    options: [
      'Azure RBAC controls WHO can perform actions on resources; Azure Policy controls WHAT properties resources can have',
      'Azure RBAC applies only to virtual machines; Azure Policy applies only to passwords',
      'Azure RBAC is managed by Microsoft; Azure Policy is managed by internet service providers',
      'There is no functional difference'
    ],
    correctAnswer: 0,
    explanation: 'RBAC manages user/principal access privileges (who has owner/contributor rights). Azure Policy manages resource configurations and rules regardless of who deploys them.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  },
  {
    id: 120,
    question: 'What is the primary goal of the Microsoft Cloud Adoption Framework (CAF) for Azure?',
    type: 'single',
    options: [
      'Providing comprehensive technical, business, and security guidance to help organizations create and implement cloud strategies',
      'Selling retail computer hardware',
      'Teaching basic computer typing skills',
      'Hosting public gaming tournaments'
    ],
    correctAnswer: 0,
    explanation: 'The Cloud Adoption Framework (CAF) provides best practices, documentation, and tools for business, security, and technology alignment during cloud migration.',
    sc900Domain: 'purview',
    difficulty: 'Fundamentals'
  }
];
