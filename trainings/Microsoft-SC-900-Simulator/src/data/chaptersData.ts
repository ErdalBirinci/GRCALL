import { Chapter } from '../types';

export const CHAPTERS_DATA: Chapter[] = [
  {
    id: 1,
    slug: 'zero-trust-and-security-concepts',
    title: 'Chapter 1: The Zero Trust Awakening',
    subtitle: 'Security, Compliance, and Identity Fundamentals (10-15%)',
    sc900Domain: 'concepts',
    domainPercentage: '10-15%',
    estimatedMinutes: 8,
    summary: 'Join Commander Apex and Agent Nova as they halt a breach at Contoso Corp by implementing the core principles of Zero Trust, Shared Responsibility, and Defense in Depth.',
    panels: [
      {
        id: 'c1-p1',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'ShieldAlert',
        dialogue: 'Agent Nova! Contoso’s legacy perimeter network was just bypassed by Vector’s syndicate! Their old mindset of "Trust everything inside the corporate firewall" is failing!',
        sfxTag: 'ALERT!',
        sfxColor: 'red',
        visualPromptDescription: 'Commander Apex pointing at glowing holographic breach screens showing red firewall alarms.',
        examTip: 'The legacy perimeter model ("castle-and-moat") assumes everything inside the network is safe. SC-900 tests that Zero Trust assumes breach and never trusts by default.'
      },
      {
        id: 'c1-p2',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Zap',
        dialogue: 'Understood, Commander! We need to activate the Zero Trust Philosophy immediately! The three pillars: 1. Explicitly Verify, 2. Use Least Privilege Access, and 3. Assume Breach!',
        sfxTag: 'SHIELD UP!',
        sfxColor: 'blue',
        visualPromptDescription: 'Agent Nova projecting blue energy shields representing the 3 Zero Trust Guiding Principles.',
        examTip: 'Memorize the 3 Zero Trust Principles: 1) Explicitly Verify (always authenticate & authorize), 2) Least Privilege (Just-In-Time/Just-Enough-Access), 3) Assume Breach (minimize blast radius, encrypt everything).'
      },
      {
        id: 'c1-p3',
        character: 'byte',
        speakerName: 'Byte (AI Droid)',
        avatarIcon: 'Bot',
        dialogue: 'BEEP! Important distinction detected! In Cloud Computing, security is a Shared Responsibility Model! In IaaS, PaaS, and SaaS, who owns what?',
        sfxTag: 'KNOWLEDGE BOMB!',
        sfxColor: 'purple',
        visualPromptDescription: 'Byte rendering a glowing 4-column matrix comparing On-Prem, IaaS, PaaS, and SaaS responsibilities.',
        examTip: 'In ALL cloud models (IaaS, PaaS, SaaS), the CUSTOMER ALWAYS retains responsibility for Information/Data, Devices/Endpoints, and Accounts/Identities! Physical data centers are ALWAYS Microsoft responsibility.'
      },
      {
        id: 'c1-p4',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'ShieldCheck',
        dialogue: 'Look at Defense in Depth! It’s like concentric ring shields. Physical -> Identity -> Perimeter -> Network -> Compute -> Application -> Data at the center!',
        sfxTag: 'DEFENSE IN DEPTH!',
        sfxColor: 'green',
        visualPromptDescription: 'A glowing cyber shield composed of 7 concentric rings protecting a database orb in the center.',
        examTip: 'Defense in Depth relies on multiple layers of protection so if one layer fails, subsequent layers prevent a complete compromise.'
      },
      {
        id: 'c1-p5',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Lock',
        dialogue: 'And never forget the CIA Triad (Confidentiality, Integrity, Availability) plus Microsoft’s 6 Privacy Principles: Control, Transparency, Security, Strong Legal Protection, No Content-based Targeting, and Customer Benefit!',
        sfxTag: 'DATA PRIVACY!',
        sfxColor: 'blue',
        visualPromptDescription: 'Agent Nova stamping a compliance seal on customer privacy dossiers.',
        examTip: 'Confidentiality = Data secret from unauthorized users. Integrity = Data protected from unauthorized modification. Availability = Data accessible when needed by authorized users.'
      }
    ],
    decisionNode: {
      id: 'd1',
      title: 'Contoso Cloud Migration Decision',
      scenarioText: 'Contoso Corp is moving an legacy app to Azure IaaS (Virtual Machines). The infrastructure admin claims Microsoft handles OS security patches on IaaS VMs. Is the admin correct?',
      options: [
        {
          id: 'opt1',
          text: 'Yes, Microsoft manages the OS patches for IaaS Virtual Machines automatically.',
          isCorrect: false,
          explanation: 'Incorrect! In IaaS (Infrastructure as a Service), the customer is responsible for configuring, updating, and patching the Operating System and middleware. Microsoft only manages the physical hardware, virtualization layer, and datacenter.',
          xpReward: 0
        },
        {
          id: 'opt2',
          text: 'No, in IaaS, the customer is responsible for Operating System patching and security updates.',
          isCorrect: true,
          explanation: 'BINGO! In IaaS, Microsoft manages physical infrastructure & hypervisor, but the customer controls and patches the OS, applications, data, and network config.',
          xpReward: 100
        },
        {
          id: 'opt3',
          text: 'Neither, Microsoft and customer split OS patching 50/50 randomly.',
          isCorrect: false,
          explanation: 'Incorrect. Responsibilities are strictly divided by cloud architecture tier (IaaS vs PaaS vs SaaS).',
          xpReward: 0
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q1-1',
        question: 'Which Zero Trust principle dictates that access should be limited to only the resources necessary for a user to perform their immediate role (JIT/JEA)?',
        options: ['Assume Breach', 'Use Least Privilege Access', 'Explicitly Verify', 'Perimeter Isolation'],
        correctIndex: 1,
        explanation: 'Least Privilege Access restricts user permissions using Just-In-Time (JIT) and Just-Enough-Access (JEA) risk-based adaptive policies and data protection.',
        sc900Domain: 'concepts'
      },
      {
        id: 'q1-2',
        question: 'Under the Shared Responsibility Model, which responsibility is ALWAYS retained by the customer across On-Premises, IaaS, PaaS, and SaaS?',
        options: ['Physical Datacenter Security', 'Hypervisor Host Patching', 'Data & Information Assets', 'Network Router Hardware Maintenance'],
        correctIndex: 2,
        explanation: 'Regardless of cloud deployment model (IaaS, PaaS, SaaS), the customer ALWAYS maintains 100% ownership and responsibility over Data/Information, Devices (Endpoints), and Accounts (Identities).',
        sc900Domain: 'concepts'
      },
      {
        id: 'q1-3',
        question: 'What layer of Defense in Depth focuses on safeguarding access to cloud resources via authentications, Multi-Factor Authentication (MFA), and Single Sign-On (SSO)?',
        options: ['Physical Security Layer', 'Identity & Access Layer', 'Network Layer', 'Compute Layer'],
        correctIndex: 1,
        explanation: 'The Identity & Access layer controls access to infrastructure and applications, serving as the modern security perimeter in Zero Trust.',
        sc900Domain: 'concepts'
      }
    ],
    keyTakeaways: [
      'Zero Trust 3 Pillars: Explicitly Verify, Least Privilege, Assume Breach.',
      'Shared Responsibility: Customer always owns Data, Devices, and Identities in IaaS, PaaS, & SaaS.',
      'Defense in Depth uses multiple defense layers (Physical, Identity, Perimeter, Network, Compute, App, Data).',
      'CIA Triad = Confidentiality (Privacy), Integrity (No tampering), Availability (Uptime).'
    ]
  },
  {
    id: 2,
    slug: 'microsoft-entra-id-and-identity-ops',
    title: 'Chapter 2: Identity Ops - Guarding Entra',
    subtitle: 'Capabilities of Microsoft Entra ID (25-30%)',
    sc900Domain: 'entra',
    domainPercentage: '25-30%',
    estimatedMinutes: 10,
    summary: 'Master Microsoft Entra ID authentication, passwordless options, Conditional Access policies, Entra ID Protection, and Identity Governance (PIM & Access Reviews).',
    panels: [
      {
        id: 'c2-p1',
        character: 'cipher',
        speakerName: 'Vector the Infiltrator',
        avatarIcon: 'Skull',
        dialogue: 'Heh! I stole a stolen password from a phishing list! Time to log into Contoso Corp’s Finance Portal!',
        sfxTag: 'ATTACK INCOMING!',
        sfxColor: 'red',
        visualPromptDescription: 'Hooded hacker Vector entering compromised password into terminal window.',
        examTip: 'Passwords alone are vulnerable to brute-force, spray attacks, and phishing. Microsoft Entra ID enforces Multi-Factor Authentication (MFA) and Passwordless sign-ins.'
      },
      {
        id: 'c2-p2',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Zap',
        dialogue: 'ACCESS DENIED! Conditional Access evaluated your request signals! Signal 1: Unknown IP address in foreign country. Signal 2: High User Risk level! Decision: BLOCK ACCESS!',
        sfxTag: 'CONDITIONAL ACCESS ENGAGED!',
        sfxColor: 'green',
        visualPromptDescription: 'Agent Nova lowering a massive glowing Conditional Access shield filtering user, location, device, and risk signals.',
        examTip: 'Conditional Access uses SIGNALS (User/Group, Location, Device, Application, Real-time risk) to make DECISIONS (Block, Grant, or Require MFA/Compliant Device).'
      },
      {
        id: 'c2-p3',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'ShieldAlert',
        dialogue: 'Agent Nova, explain identity types in Entra ID! What about automated services and applications?',
        sfxTag: 'IDENTITY ARCHITECTURE!',
        sfxColor: 'blue',
        visualPromptDescription: 'Commander Apex inspecting Entra ID object tree: Work accounts, Guest B2B, Service Principals, and Managed Identities.',
        examTip: 'Managed Identities eliminate secret management for devs! System-assigned (tied to 1 Azure resource lifecycle) vs User-assigned (standalone resource assignable to multiple resources).'
      },
      {
        id: 'c2-p4',
        character: 'byte',
        speakerName: 'Byte (AI Droid)',
        avatarIcon: 'Bot',
        dialogue: 'BEEP! Don’t confuse Microsoft Entra External ID options! B2B (Business-to-Business) allows external guest workers to sign in with their own company creds! B2C allows customer apps to use social IDs (Google/Facebook)!',
        sfxTag: 'B2B VS B2C!',
        sfxColor: 'purple',
        visualPromptDescription: 'Byte showing B2B guest invitation vs B2C social sign-in interface.',
        examTip: 'Entra B2B = Guest user collaboration using partner organization credentials. Entra B2C = Customer-facing applications with social identity provider integration.'
      },
      {
        id: 'c2-p5',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'KeyRound',
        dialogue: 'And to prevent standing administrator privileges, we use Microsoft Entra Privileged Identity Management (PIM)! It provides Just-In-Time (JIT) admin activation, time-bound approvals, and mandatory justifications!',
        sfxTag: 'PIM ACTIVATED!',
        sfxColor: 'green',
        visualPromptDescription: 'Agent Nova approving temporary 2-hour Global Administrator escalation ticket.',
        examTip: 'PIM (Privileged Identity Management) provides Just-In-Time elevated access, time-bound role assignment, activation approval workflows, and access reviews.'
      }
    ],
    decisionNode: {
      id: 'd2',
      title: 'Conditional Access Policy Formulation',
      scenarioText: 'Contoso wants to ensure that all Payroll Department employees working remotely are required to use Multi-Factor Authentication (MFA) and a Hybrid Entra Joined compliant device. How should this be configured in Conditional Access?',
      options: [
        {
          id: 'opt2-1',
          text: 'Set Assignment Users = Payroll Group; Location = Any Location; Grant = Require MFA AND Require Device to be marked as compliant.',
          isCorrect: true,
          explanation: 'CORRECT! Conditional Access matches target group (Payroll), evaluates condition (Location), and enforces Grant controls (MFA + Compliant Device).',
          xpReward: 100
        },
        {
          id: 'opt2-2',
          text: 'Turn off MFA and trust all IP addresses from remote employees.',
          isCorrect: false,
          explanation: 'Violates Zero Trust principles! Always verify explicitly.',
          xpReward: 0
        },
        {
          id: 'opt2-3',
          text: 'Use Azure Policy to block user accounts automatically.',
          isCorrect: false,
          explanation: 'Azure Policy governs resource compliance, not identity sign-in authentication conditions. Conditional Access governs identity access.',
          xpReward: 0
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q2-1',
        question: 'Which Microsoft Entra ID feature detects automated sign-in risks (e.g. impossible travel, leaked credentials) and enforces automated remediation policies?',
        options: ['Microsoft Entra ID Protection', 'Microsoft Entra Connect', 'Microsoft Entra Domain Services', 'Azure Policy'],
        correctIndex: 0,
        explanation: 'Entra ID Protection uses AI/ML to detect user risk and sign-in risk events, triggering automated password resets or MFA enforcement.',
        sc900Domain: 'entra'
      },
      {
        id: 'q2-2',
        question: 'What identity governance tool allows organizations to manage, control, and monitor access to important resources using Just-In-Time (JIT) role elevation?',
        options: ['Self-Service Password Reset (SSPR)', 'Privileged Identity Management (PIM)', 'Entra B2C', 'Access Reviews'],
        correctIndex: 1,
        explanation: 'PIM (Privileged Identity Management) grants temporary administrative role access with approval workflows and auditing.',
        sc900Domain: 'entra'
      },
      {
        id: 'q2-3',
        question: 'What passwordless authentication method stores credentials on a physical USB token or NFC card compliant with FIDO2 standards?',
        options: ['SMS Passcode', 'FIDO2 Security Key', 'Email OTP', 'Password hash sync'],
        correctIndex: 1,
        explanation: 'FIDO2 security keys are phishing-resistant hardware credentials supported natively by Microsoft Entra ID.',
        sc900Domain: 'entra'
      }
    ],
    keyTakeaways: [
      'Entra ID core functions: Authentication (who you are) & Authorization (what you can do).',
      'Conditional Access evaluates Signals (User, Location, Device, App, Risk) -> Controls (Block or Grant with MFA).',
      'Managed Identities (System-assigned vs User-assigned) manage secrets automatically for Azure services.',
      'Entra PIM provides Just-In-Time (JIT) privileged access elevation to mitigate standing admin risk.'
    ]
  },
  {
    id: 3,
    slug: 'defender-xdr-sentinel-and-cloud-security',
    title: 'Chapter 3: Defending the Cloud - Defender & Sentinel',
    subtitle: 'Capabilities of Microsoft Security Solutions (25-30%)',
    sc900Domain: 'defender',
    domainPercentage: '25-30%',
    estimatedMinutes: 10,
    summary: 'Battle Cyber Threats with Microsoft Defender XDR (Endpoint, Office 365, Identity, Cloud Apps), Microsoft Defender for Cloud, Sentinel SIEM/SOAR, and Network Security.',
    panels: [
      {
        id: 'c3-p1',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'ShieldAlert',
        dialogue: 'Multi-stage ransomware attack in progress! Cyber syndicate Vector deployed malicious emails, compromised endpoint laptops, and mutated lateral movements!',
        sfxTag: 'RED ALERT!',
        sfxColor: 'red',
        visualPromptDescription: 'Security Operations Center (SOC) radar map lighting up red across endpoints, emails, and cloud apps.',
        examTip: 'Microsoft Defender XDR provides cross-domain threat protection across Endpoints, Email/Office 365, Identities, and Cloud Apps in a unified SecOps portal.'
      },
      {
        id: 'c3-p2',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Target',
        dialogue: 'Engaging Defender XDR suite! Defender for Endpoint isolated the infected PC. Defender for Office 365 detonated malicious links with Safe Links and Safe Attachments! Defender for Cloud Apps blocked unauthorized SaaS file downloads!',
        sfxTag: 'XDR LOCKDOWN!',
        sfxColor: 'green',
        visualPromptDescription: 'Agent Nova deploying 4 interconnected Defender defense shields shutting down attacker malware payload.',
        examTip: 'Defender for Cloud Apps acts as a Cloud Access Security Broker (CASB) to discover Shadow IT, secure cloud apps, and control sensitive data flow.'
      },
      {
        id: 'c3-p3',
        character: 'byte',
        speakerName: 'Byte (AI Droid)',
        avatarIcon: 'Bot',
        dialogue: 'BEEP! What about Cloud Security Posture Management (CSPM)? Microsoft Defender for Cloud scans multi-cloud workloads (Azure, AWS, GCP) and generates a Secure Score!',
        sfxTag: 'SECURE SCORE UP!',
        sfxColor: 'blue',
        visualPromptDescription: 'Byte displaying Defender for Cloud dashboard showing Secure Score metric rising from 45% to 92%.',
        examTip: 'Defender for Cloud provides CSPM (Cloud Security Posture Management) to assess configuration compliance via Secure Score, and CWPP (Cloud Workload Protection Platform) for server/container threats.'
      },
      {
        id: 'c3-p4',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'Eye',
        dialogue: 'Now launch our Cloud-Native SIEM and SOAR platform: Microsoft Sentinel! Collect logs from all sources, analyze with KQL (Kusto Query Language), and trigger automated SOAR Playbooks!',
        sfxTag: 'SENTINEL SIEM/SOAR!',
        sfxColor: 'purple',
        visualPromptDescription: 'Commander Apex operating Microsoft Sentinel hologram console connecting Data Connectors -> Incident Graph -> Logic App Playbook.',
        examTip: 'Microsoft Sentinel is a SIEM (Security Information and Event Management) and SOAR (Security Orchestration, Automation, and Response) solution. Uses KQL for querying logs.'
      },
      {
        id: 'c3-p5',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'ShieldCheck',
        dialogue: 'Network Security active! Azure DDoS Protection defends against flood attacks, Azure Firewall filters layer 3-7 traffic, and Network Security Groups (NSGs) control subnet rules!',
        sfxTag: 'NETWORK DEPLOYED!',
        sfxColor: 'green',
        visualPromptDescription: 'Agent Nova placing Azure Firewall and Network Security Group boundary gates in front of cloud virtual networks.',
        examTip: 'NSGs filter network traffic to and from Azure resources in Azure Virtual Networks using 5-tuple rules (Source, Source Port, Destination, Destination Port, Protocol).'
      }
    ],
    decisionNode: {
      id: 'd3',
      title: 'SOC Incident Containment Strategy',
      scenarioText: 'A user clicked a phishing link in Outlook. Defender for Office 365 identified a malicious URL. The Security Analyst wants to automatically trigger a script to isolate the user’s workstation and notify the SOC team on Teams. What tool orchestrates this automated response?',
      options: [
        {
          id: 'opt3-1',
          text: 'Microsoft Sentinel SOAR Playbooks (built on Azure Logic Apps).',
          isCorrect: true,
          explanation: 'EXCELLENT! Sentinel SOAR Playbooks automate threat response workflows using Azure Logic Apps triggers when incidents occur.',
          xpReward: 100
        },
        {
          id: 'opt3-2',
          text: 'Azure Resource Locks.',
          isCorrect: false,
          explanation: 'Resource Locks prevent accidental deletion or modification of Azure resources (CanNotDelete, ReadOnly), not security incident SOAR automation.',
          xpReward: 0
        },
        {
          id: 'opt3-3',
          text: 'Service Trust Portal.',
          isCorrect: false,
          explanation: 'Service Trust Portal hosts Microsoft compliance reports and independent SOC audit documentations.',
          xpReward: 0
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q3-1',
        question: 'Which component of Microsoft Defender XDR acts as a Cloud Access Security Broker (CASB) to detect Shadow IT applications and enforce SaaS security policies?',
        options: ['Microsoft Defender for Endpoint', 'Microsoft Defender for Cloud Apps', 'Microsoft Defender for Identity', 'Microsoft Defender for Office 365'],
        correctIndex: 1,
        explanation: 'Defender for Cloud Apps is Microsoft’s CASB solution, providing visibility into cloud app usage, Shadow IT discovery, and data loss prevention across SaaS.',
        sc900Domain: 'defender'
      },
      {
        id: 'q3-2',
        question: 'What query language is used by Microsoft Sentinel to search, filter, and analyze security log telemetry across cloud resources?',
        options: ['SQL (Structured Query Language)', 'KQL (Kusto Query Language)', 'GraphQL', 'PowerShell'],
        correctIndex: 1,
        explanation: 'KQL (Kusto Query Language) is used in Microsoft Sentinel and Azure Monitor Log Analytics to query vast amounts of telemetry fast.',
        sc900Domain: 'defender'
      },
      {
        id: 'q3-3',
        question: 'What security metric in Microsoft Defender for Cloud measures an organization’s security posture and provides recommendations to reduce risk?',
        options: ['Compliance Score', 'Secure Score', 'Risk Indicator', 'Security Benchmark'],
        correctIndex: 1,
        explanation: 'Secure Score in Defender for Cloud quantifies security posture; implementing recommendations increases your score and hardens cloud workloads.',
        sc900Domain: 'defender'
      }
    ],
    keyTakeaways: [
      'Defender XDR integrates Endpoint, Email/O365, Identity, & Cloud Apps (CASB).',
      'Defender for Cloud provides CSPM (Secure Score) and CWPP across Azure/AWS/GCP.',
      'Microsoft Sentinel = Cloud SIEM (Log aggregation & KQL) + SOAR (Automated Playbooks).',
      'Azure Firewall (stateful firewall service) vs NSG (subnet/NIC network traffic rules).'
    ]
  },
  {
    id: 4,
    slug: 'microsoft-purview-information-protection',
    title: 'Chapter 4: Purview Protocols - Data Protection & SITs',
    subtitle: 'Capabilities of Microsoft Compliance Solutions (25-30%)',
    sc900Domain: 'purview',
    domainPercentage: '25-30%',
    estimatedMinutes: 10,
    summary: 'Discover Microsoft Purview Information Protection, Sensitive Information Types (SITs), Sensitivity Labels, and Compliance Manager Score calculation.',
    panels: [
      {
        id: 'c4-p1',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'FolderLock',
        dialogue: 'Now entering Microsoft Purview! Contoso Corp manages millions of confidential files containing credit cards, national IDs, and medical records! We must classify and protect this data wherever it travels!',
        sfxTag: 'PURVIEW ENGAGED!',
        sfxColor: 'purple',
        visualPromptDescription: 'Commander Apex in Microsoft Purview Portal scanning data streams across OneDrive, SharePoint, and Teams.',
        examTip: 'Microsoft Purview provides comprehensive compliance, data governance, data protection, and risk management solutions across hybrid cloud data.'
      },
      {
        id: 'c4-p2',
        character: 'byte',
        speakerName: 'Byte (AI Droid)',
        avatarIcon: 'Bot',
        dialogue: 'BEEP! Understanding Sensitive Information Types (SITs)! Built-in SITs use regex patterns and checksums to detect Credit Card Numbers, Social Security Numbers, and Passports! You can also create Custom SITs with regex or keyword dictionaries!',
        sfxTag: 'SIT DETECTED!',
        sfxColor: 'blue',
        visualPromptDescription: 'Byte scanning document text highlighting credit card regex pattern and confidence level.',
        examTip: 'Sensitive Information Types (SITs) are pattern-based classifiers (e.g., regex, checksums, keywords) used by DLP and Sensitivity Labels to identify sensitive data.'
      },
      {
        id: 'c4-p3',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Tag',
        dialogue: 'Behold Sensitivity Labels! When applied to files or emails, Sensitivity Labels can: 1. Encrypt content, 2. Add visual markings (watermarks, headers/footers), 3. Apply protection to containers (Teams/Sites)! Labels stay with the document wherever it goes!',
        sfxTag: 'LABEL STAMPED!',
        sfxColor: 'green',
        visualPromptDescription: 'Agent Nova stamping a "CONFIDENTIAL - RESTRICTED" sensitivity label onto an encrypted PDF document.',
        examTip: 'Sensitivity Labels are persistent metadata attached to files/emails. Protection (encryption, visual markings) travels WITH the file even when emailed outside the org.'
      },
      {
        id: 'c4-p4',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'BarChart3',
        dialogue: 'Look at Microsoft Purview Compliance Manager! It continuously measures your compliance posture against standards like ISO 27001, GDPR, and NIST through a Compliance Score!',
        sfxTag: 'COMPLIANCE SCORE!',
        sfxColor: 'blue',
        visualPromptDescription: 'Compliance Manager gauge meter advancing as improvement actions (MFA, Encryption) are completed.',
        examTip: 'Compliance Manager calculates a Compliance Score based on Microsoft-managed controls and Customer-managed improvement actions across regulatory templates.'
      },
      {
        id: 'c4-p5',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Sparkles',
        dialogue: 'Remember! Microsoft-managed actions give points automatically, but Customer-managed improvement actions boost your Compliance Score when your admins verify and complete them!',
        sfxTag: 'SCORE BOOST!',
        sfxColor: 'green',
        visualPromptDescription: 'Agent Nova completing a customer improvement action unlocking compliance bonus points.',
        examTip: 'Compliance Score breakdown: Customer actions carry point values. Completing high-risk customer actions increases your compliance score percentage.'
      }
    ],
    decisionNode: {
      id: 'd4',
      title: 'Sensitivity Label Deployment Scenario',
      scenarioText: 'Contoso wants to ensure that any Word document containing European Union Passport numbers automatically receives a visual watermark "CONFIDENTIAL" and restricts access to Internal Employees only. What Purview solution implements this requirement?',
      options: [
        {
          id: 'opt4-1',
          text: 'Configure an Auto-labeling Sensitivity Label policy matched to the EU Passport SIT with visual marking and encryption.',
          isCorrect: true,
          explanation: 'BINGO! Auto-labeling policies scan document content for specific SITs (EU Passport) and automatically apply Sensitivity Labels with markings and encryption.',
          xpReward: 100
        },
        {
          id: 'opt4-2',
          text: 'Use Azure DDoS Protection standard tier.',
          isCorrect: false,
          explanation: 'DDoS protection handles network volumetric flood attacks, not document classification and visual watermarking.',
          xpReward: 0
        },
        {
          id: 'opt4-3',
          text: 'Set an Azure Management Group Policy lock.',
          isCorrect: false,
          explanation: 'Management Groups structure Azure subscriptions, not document sensitivity labels.',
          xpReward: 0
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q4-1',
        question: 'Which Microsoft Purview feature allows organizations to classify and protect sensitive documents by applying persistent encryption and watermarks that travel with the file?',
        options: ['Retention Labels', 'Sensitivity Labels', 'Resource Locks', 'Azure Blueprints'],
        correctIndex: 1,
        explanation: 'Sensitivity Labels persist inside document metadata, enforcing encryption, access restrictions, and visual watermarks regardless of file location.',
        sc900Domain: 'purview'
      },
      {
        id: 'q4-2',
        question: 'What Purview component measures an organization’s progress in completing actions that help reduce regulatory compliance risks (e.g. GDPR, NIST)?',
        options: ['Secure Score', 'Compliance Manager (Compliance Score)', 'Insider Risk Score', 'Service Trust Portal'],
        correctIndex: 1,
        explanation: 'Compliance Manager continuously tracks compliance posture and provides a Compliance Score based on completed improvement actions.',
        sc900Domain: 'purview'
      },
      {
        id: 'q4-3',
        question: 'How are built-in Sensitive Information Types (SITs) identified by Microsoft Purview when scanning text?',
        options: ['Using manual filename extensions', 'Pattern matching using regular expressions (regex), keywords, and checksums', 'Scanning file owner names', 'Checking Azure VM sizes'],
        correctIndex: 1,
        explanation: 'Built-in SITs rely on mathematical checksums, pattern recognition (regex), and contextual keyword proximity to identify sensitive data like Credit Cards.',
        sc900Domain: 'purview'
      }
    ],
    keyTakeaways: [
      'Sensitive Information Types (SITs) use regex/checksums for Credit Cards, SSNs, and custom data.',
      'Sensitivity Labels apply persistent encryption, watermarks, and container protections.',
      'Compliance Manager provides Compliance Score based on Microsoft and Customer improvement actions.',
      'Purview Portal unifies Data Loss Prevention, Information Protection, and Data Governance.'
    ]
  },
  {
    id: 5,
    slug: 'dlp-insider-risk-and-data-lifecycle',
    title: 'Chapter 5: DLP, Insider Risk & Data Lifecycle',
    subtitle: 'Capabilities of Microsoft Compliance Solutions (25-30%)',
    sc900Domain: 'purview',
    domainPercentage: '25-30%',
    estimatedMinutes: 10,
    summary: 'Prevent data exfiltration with Data Loss Prevention (DLP) policies, detect insider threats with Insider Risk Management, and control retention vs deletion.',
    panels: [
      {
        id: 'c5-p1',
        character: 'cipher',
        speakerName: 'Disgruntled Insider',
        avatarIcon: 'UserX',
        dialogue: 'I’m leaving Contoso next week! I’ll copy 50,000 customer credit cards onto a personal USB drive and email the source code to my personal Gmail account!',
        sfxTag: 'EXFILTRATION ATTEMPT!',
        sfxColor: 'red',
        visualPromptDescription: 'Disgruntled employee inserting USB stick and opening webmail exfiltration window.',
        examTip: 'Data exfiltration can occur via email, USB drives, cloud uploads, or printing. Microsoft Purview DLP and Insider Risk Management stop internal data loss.'
      },
      {
        id: 'c5-p2',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'ShieldAlert',
        dialogue: 'PURVIEW DLP ENGAGED! Data Loss Prevention rules matched the Credit Card SIT! Action taken: 1. Blocked email attachment to external Gmail, 2. Blocked copy to removable USB drive, 3. Displayed Policy Tip to user with warning!',
        sfxTag: 'DLP BLOCKED!',
        sfxColor: 'green',
        visualPromptDescription: 'DLP pop-up notification appearing on user screen blocking file copy with business justification option.',
        examTip: 'DLP Policies define LOCATIONS (Exchange, SharePoint, OneDrive, Teams, Windows Endpoints) + CONDITIONS (SITs/Labels) + ACTIONS (Block, Warn, Override).'
      },
      {
        id: 'c5-p3',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'Eye',
        dialogue: 'And Microsoft Purview Insider Risk Management leverages machine learning telemetry across HR signals, download spikes, and web activity to identify malicious insider activities while protecting user privacy through pseudonymization!',
        sfxTag: 'INSIDER RISK DETECTED!',
        sfxColor: 'purple',
        visualPromptDescription: 'Insider Risk dashboard correlating HR resignation trigger with mass download timeline.',
        examTip: 'Insider Risk Management uses workplace indicators (HR resignation, bulk downloads, file deletions) to correlate risky user activities while obscuring names for privacy.'
      },
      {
        id: 'c5-p4',
        character: 'byte',
        speakerName: 'Byte (AI Droid)',
        avatarIcon: 'Bot',
        dialogue: 'BEEP! Important distinction on SC-900 Exam: Retention Policies vs Retention Labels! Retention Policies apply to entire containers (all SharePoint sites/mailboxes). Retention Labels apply to individual items (files/emails)!',
        sfxTag: 'RETENTION RULES!',
        sfxColor: 'blue',
        visualPromptDescription: 'Byte comparing container-wide policy umbrella vs item-level label tag on individual files.',
        examTip: 'Retention Policies = Container level (broad). Retention Labels = Item level (granular, can trigger disposition review, declare records as immutable).'
      },
      {
        id: 'c5-p5',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Scale',
        dialogue: 'Also remember Information Barriers! In financial firms, Information Barriers prevent conflicts of interest by blocking communication between Investment Bankers and Stock Analysts in Microsoft Teams!',
        sfxTag: 'BARRIER ERECTED!',
        sfxColor: 'green',
        visualPromptDescription: 'A virtual firewall barrier separating two corporate teams in Microsoft Teams chat window.',
        examTip: 'Information Barriers in Purview prevent internal groups/departments from communicating with each other to avoid conflicts of interest or insider trading.'
      }
    ],
    decisionNode: {
      id: 'd5',
      title: 'Financial Data Leak Prevention Configuration',
      scenarioText: 'Contoso wants to prevent employees from sending financial spreadsheets containing Sensitive Information Types outside the company via Microsoft Teams chat or Exchange email. What should be created?',
      options: [
        {
          id: 'opt5-1',
          text: 'A Data Loss Prevention (DLP) policy scoped to Exchange email and Teams chat locations with a rule blocking external sharing.',
          isCorrect: true,
          explanation: 'CORRECT! DLP policies protect sensitive content across location workloads including Exchange, SharePoint, OneDrive, Teams, and Endpoints.',
          xpReward: 100
        },
        {
          id: 'opt5-2',
          text: 'An Azure Key Vault secret key.',
          isCorrect: false,
          explanation: 'Azure Key Vault manages application secrets, passwords, and cryptographic keys, not email DLP rules.',
          xpReward: 0
        },
        {
          id: 'opt5-3',
          text: 'An Azure DDoS Network Rule.',
          isCorrect: false,
          explanation: 'DDoS protects against high-volume network layer attacks, not data loss prevention across Teams.',
          xpReward: 0
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q5-1',
        question: 'Which Microsoft Purview solution analyzes workplace signals (e.g., HR resignation dates combined with unusual file downloads) to detect potential internal threat activities?',
        options: ['Communication Compliance', 'Insider Risk Management', 'Privileged Identity Management', 'Defender for Endpoint'],
        correctIndex: 1,
        explanation: 'Insider Risk Management correlates HR data and system activities to identify risky user behaviors before exfiltration occurs.',
        sc900Domain: 'purview'
      },
      {
        id: 'q5-2',
        question: 'What is the key functional difference between a Purview Retention Policy and a Purview Retention Label?',
        options: ['Retention Policies apply to individual files; Retention Labels apply to whole subscriptions', 'Retention Policies apply to entire containers (mailboxes/sites); Retention Labels apply to individual documents/emails', 'Retention Labels are managed by Azure Firewall', 'Retention Policies can only delete data after 1 day'],
        correctIndex: 1,
        explanation: 'Retention Policies govern broad locations/containers, while Retention Labels are applied directly to specific files or emails.',
        sc900Domain: 'purview'
      },
      {
        id: 'q5-3',
        question: 'What Purview capability prevents specific departments within an organization (e.g. Day Traders and Equity Research Analysts) from communicating via Teams chat or email to prevent conflicts of interest?',
        options: ['Information Barriers', 'Sensitivity Watermarks', 'Conditional Access', 'eDiscovery Premium'],
        correctIndex: 0,
        explanation: 'Information Barriers restrict communication and collaboration between specified internal user segments.',
        sc900Domain: 'purview'
      }
    ],
    keyTakeaways: [
      'DLP Policies scan locations (Exchange, Teams, Endpoints) to Block/Warn on sensitive data sharing.',
      'Insider Risk Management correlates HR indicators & digital activity with privacy pseudonymization.',
      'Retention Policies (container broad) vs Retention Labels (item granular & record declaration).',
      'Information Barriers prevent conflict-of-interest communications in Teams and SharePoint.'
    ]
  },
  {
    id: 6,
    slug: 'ediscovery-audit-azure-governance-service-trust',
    title: 'Chapter 6: Governance, eDiscovery & Trust',
    subtitle: 'Capabilities of Microsoft Compliance Solutions (25-30%)',
    sc900Domain: 'purview',
    domainPercentage: '25-30%',
    estimatedMinutes: 10,
    summary: 'Master eDiscovery, Audit Standard vs Premium, Azure Resource Governance (Azure Policy & Locks), Service Trust Portal, and Microsoft Priva.',
    panels: [
      {
        id: 'c6-p1',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'Gavel',
        dialogue: 'Legal Emergency! Contoso Corp received a litigation subpoena! We must preserve all emails and documents related to "Project Alpha" without allowing deletion!',
        sfxTag: 'LITIGATION HOLD!',
        sfxColor: 'red',
        visualPromptDescription: 'Legal gavel striking a hologram tablet placing legal hold locks on custodian mailboxes.',
        examTip: 'Microsoft Purview eDiscovery enables legal teams to search, preserve (Legal Hold), export, and analyze content for litigation and regulatory inquiries.'
      },
      {
        id: 'c6-p2',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'Search',
        dialogue: 'Deploying Purview eDiscovery! Standard eDiscovery handles basic search and hold. eDiscovery (Premium) adds custodian management, deep optical character recognition (OCR), conversation threading, and review sets!',
        sfxTag: 'EDISCOVERY PREMIUM!',
        sfxColor: 'blue',
        visualPromptDescription: 'Agent Nova reviewing structured eDiscovery review set with custodian hierarchy tree.',
        examTip: 'Know eDiscovery tiers: Content Search (simple search) -> eDiscovery Standard (holds & exports) -> eDiscovery Premium (custodians, review sets, advanced analytics).'
      },
      {
        id: 'c6-p3',
        character: 'byte',
        speakerName: 'Byte (AI Droid)',
        avatarIcon: 'Bot',
        dialogue: 'BEEP! What about Microsoft Purview Audit? Audit (Standard) retains logs for 180 days. Audit (Premium) retains audit logs for 1 year (expandable to 10 years) and records high-value events like MailItemsAccessed and Send!',
        sfxTag: 'AUDIT LOGGING!',
        sfxColor: 'purple',
        visualPromptDescription: 'Byte comparing Audit Standard 180-day retention vs Audit Premium 1-10 year log archive vault.',
        examTip: 'Audit (Premium) provides extended log retention and crucial forensic events (e.g. MailItemsAccessed, SearchQueryPerformed).'
      },
      {
        id: 'c6-p4',
        character: 'apex',
        speakerName: 'Commander Apex',
        avatarIcon: 'Layers',
        dialogue: 'Now examine Azure Resource Governance! Azure Policy enforces compliance rules (e.g. "Only allow East US region VMs"). Resource Locks prevent accidental deletion (CanNotDelete) or modifications (ReadOnly)!',
        sfxTag: 'AZURE POLICY!',
        sfxColor: 'green',
        visualPromptDescription: 'Commander Apex establishing Azure Policy guardrails and setting a red CanNotDelete lock on a production SQL database.',
        examTip: 'Azure Policy enforces organizational standards and evaluates compliance at scale. Resource Locks (CanNotDelete & ReadOnly) protect critical Azure resources regardless of user permissions.'
      },
      {
        id: 'c6-p5',
        character: 'nova',
        speakerName: 'Agent Nova',
        avatarIcon: 'FileCheck',
        dialogue: 'Finally, where do customers verify Microsoft’s independent security audits and compliance certifications? The Microsoft Service Trust Portal! And Microsoft Priva automates Subject Rights Requests under GDPR!',
        sfxTag: 'SERVICE TRUST PORTAL!',
        sfxColor: 'blue',
        visualPromptDescription: 'Agent Nova downloading SOC 1/2/3 independent auditor reports from Service Trust Portal.',
        examTip: 'Service Trust Portal hosts independent audit reports (SOC, ISO 27001, FedRAMP), compliance guides, and trust documents for Microsoft Cloud services.'
      }
    ],
    decisionNode: {
      id: 'd6',
      title: 'Production Database Deletion Prevention',
      scenarioText: 'A cloud administrator wants to prevent accidental deletion of a mission-critical Production Azure SQL Database by ANY user, including Subscription Owners. What Azure resource feature should be applied directly to the database?',
      options: [
        {
          id: 'opt6-1',
          text: 'Apply a CanNotDelete (Delete) Resource Lock to the SQL Database resource.',
          isCorrect: true,
          explanation: 'PERFECT! CanNotDelete resource locks prevent authorized users from deleting the resource until the lock is explicitly removed.',
          xpReward: 100
        },
        {
          id: 'opt6-2',
          text: 'Create a Sensitivity Label with watermarks.',
          isCorrect: false,
          explanation: 'Sensitivity labels classify and encrypt files/documents, they do not prevent deletion of Azure infrastructure resources.',
          xpReward: 0
        },
        {
          id: 'opt6-3',
          text: 'Turn on Self-Service Password Reset.',
          isCorrect: false,
          explanation: 'SSPR allows users to reset their identity passwords, unrelated to Azure database resource deletion locks.',
          xpReward: 0
        }
      ]
    },
    quizQuestions: [
      {
        id: 'q6-1',
        question: 'Where can an enterprise customer download Microsoft’s independent SOC 1, SOC 2, ISO 27001, and FedRAMP third-party audit reports?',
        options: ['Microsoft Defender for Cloud', 'Microsoft Service Trust Portal', 'Azure Key Vault', 'Microsoft Entra Admin Center'],
        correctIndex: 1,
        explanation: 'The Service Trust Portal provides public access to Microsoft security audit reports, compliance guides, and risk assessments.',
        sc900Domain: 'purview'
      },
      {
        id: 'q6-2',
        question: 'Which Azure management feature evaluates resources for non-compliance against rules such as allowed VM locations or mandatory tags?',
        options: ['Azure Policy', 'Resource Locks', 'Azure Blueprints', 'Azure Cost Management'],
        correctIndex: 0,
        explanation: 'Azure Policy scans and enforces rules over Azure resources, auditing non-compliant configurations or denying invalid resource deployments.',
        sc900Domain: 'purview'
      },
      {
        id: 'q6-3',
        question: 'What eDiscovery solution tier in Microsoft Purview provides custodian management, automated legal hold notifications, and review set analytics?',
        options: ['Content Search', 'eDiscovery (Standard)', 'eDiscovery (Premium)', 'Purview Data Map'],
        correctIndex: 2,
        explanation: 'eDiscovery (Premium) provides advanced end-to-end legal workflow capabilities including custodian communications, OCR, and analytics.',
        sc900Domain: 'purview'
      }
    ],
    keyTakeaways: [
      'eDiscovery: Content Search -> Standard (Legal Holds) -> Premium (Custodians & Analytics).',
      'Audit: Standard (180 days) vs Premium (1-10 years & MailItemsAccessed forensic events).',
      'Azure Policy enforces compliance rules; Resource Locks (CanNotDelete / ReadOnly) protect resources.',
      'Service Trust Portal provides third-party audit reports (SOC, ISO, FedRAMP) and trust resources.'
    ]
  }
];
