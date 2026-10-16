import {
  ShieldAlert,
  Building2,
  FileCheck,
  AlertTriangle,
  Gavel,
  ShieldCheck,
  Server,
  Lock,
  Network,
  BookOpen,
  Users,
  Zap,
  Key,
  Database,
  Activity
} from 'lucide-react';

export interface ModuleData {
  id: string;
  title: string;
  icon: any;
  description: string;
  content: string;
  badge?: {
    name: string;
    color: string;
    bg: string;
    iconStyle: string;
  };
  steps: SimulationStep[];
}

export interface SimulationStep {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'quiz' | 'checklist' | 'decision';
  options?: QuizOption[];
  items?: string[];
  decisionNodes?: DecisionNode[];
  hint?: string;
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ResourceItem {
  type: 'pdf' | 'template' | 'link';
  title: string;
  url: string;
}

export interface ResourceModule {
  module: string;
  items: ResourceItem[];
}

export const nis2Resources: ResourceModule[] = [
  {
    module: "1. Understanding NIS2",
    items: [
      { type: 'link', title: 'Official NIS2 Directive Text', url: 'https://www.enisa.europa.eu' }
    ]
  },
  {
    module: "2. Governance",
    items: [
      { type: 'template', title: 'Board Briefing Template for Cybersecurity', url: '#' }
    ]
  }
];

export interface DecisionNode {
  question: string;
  yesNext: string;
  noNext: string;
  result?: string;
}

export const nis2Modules: ModuleData[] = [
  {
    id: "scope",
    title: "1. SCOPE & APPLICABILITY",
    icon: Building2,
    description: "Determine if your organization falls under NIS2 by mapping your sector and analyzing the size-cap rule.",
    content: "The first step in any NIS2 compliance journey is scoping. NIS2 significantly expands the original directive by capturing new sectors and utilizing a 'size-cap' rule. This phase will guide you through sector identification and size thresholds.",
    badge: { name: "Scope Specialist", color: "text-blue-400", bg: "bg-blue-900/20 border-blue-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]" },
    steps: [
      {
        id: "step-1-1",
        title: "Sector Identification",
        description: "Review the 'High Criticality' sectors to determine immediate applicability. Entities in these sectors face stricter oversight and expectations.",
        type: "info",
        items: [
          "Energy: Electricity grids, oil pipelines, district heating, and hydrogen production.",
          "Transport: Air, rail, water, and road transport network operators.",
          "Financial Market: Credit institutions and trading venues.",
          "Health: Hospitals, research labs, pharma manufacturing, and medical device providers.",
          "Digital Infrastructure: Cloud computing providers, data centers, IXPs, and DNS service providers.",
          "Public Administration: Central and regional public administration entities."
        ]
      },
      {
        id: "step-1-2",
        title: "Other Critical Sectors",
        description: "In addition to High Criticality, NIS2 introduces 'Other Critical' sectors that are newly regulated.",
        type: "info",
        items: [
          "Postal and courier services.",
          "Waste management.",
          "Manufacture, production, and distribution of chemicals.",
          "Food production, processing, and distribution.",
          "Manufacturing of medical devices, computer/electronic products, machinery, and motor vehicles.",
          "Digital providers like search engines and online marketplaces."
        ]
      },
      {
        id: "step-1-3",
        title: "The Size-Cap Rule",
        description: "The general rule captures medium and large enterprises. Small and micro-enterprises are generally excluded unless they meet specific criteria.",
        type: "decision",
        decisionNodes: [
           {
              question: "Does your entity have more than 50 employees OR an annual turnover and/or balance sheet total exceeding €10 Million?",
              yesNext: "yes-size",
              noNext: "no-size"
           }
        ]
      },
      {
        id: "step-1-4",
        title: "Scope Scenario Simulation",
        description: "Let's test your understanding of the applicability rules.",
        type: "quiz",
        hint: "Remember to consider both sector classification AND company size. Food companies are heavily scrutinized under 'Other Critical'.",
        options: [
          { text: "A food processing plant with 40 employees and €8M turnover is automatically classified as an Essential Entity.", isCorrect: false, explanation: "Incorrect. The size-cap rule usually excludes micro and small enterprises unless specifically deemed critical by a member state." },
          { text: "A medium-sized data center provider (150 employees) is classified as an Essential Entity.", isCorrect: true, explanation: "Correct! Digital Infrastructure is a High Criticality sector, and they meet the size threshold." },
          { text: "Only government agencies are regulated under NIS2.", isCorrect: false, explanation: "Incorrect. It applies equally to both private and public sectors." }
        ]
      }
    ]
  },
  {
    id: "governance",
    title: "2. GOVERNANCE & ACCOUNTABILITY",
    icon: Gavel,
    description: "Understand the strict accountability placed on C-level executives and boards.",
    content: "Cybersecurity is no longer just an IT problem. Under NIS2, the management body must approve the cybersecurity risk-management measures, oversee their implementation, and can be held personally liable for breaches.",
    badge: { name: "Board Whisperer", color: "text-purple-400", bg: "bg-purple-900/20 border-purple-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" },
    steps: [
      {
        id: "step-2-1",
        title: "Board Responsibilities",
        description: "Core legal obligations for management under Article 20:",
        type: "checklist",
        items: [
          "Formal approval of the cybersecurity risk-management framework.",
          "Active supervision of implementation progress and effectiveness.",
          "Mandatory cybersecurity training for all board members and executives.",
          "Establishment of reporting lines between the CISO and the board."
        ]
      },
      {
         id: "step-2-2",
         title: "Management Liability Scenario",
         description: "A severe breach occurs. Investigations show the board ignored multiple requests from the CISO to increase the security budget. What happens?",
         type: "quiz",
         hint: "Liability cannot be fully delegated. The board must take active ownership.",
         options: [
           { text: "Management members can be held personally liable and temporarily suspended from managerial duties.", isCorrect: true, explanation: "Correct. For Essential entities, national authorities can suspend managers and hold them financially liable." },
           { text: "Only the CISO faces legal consequences.", isCorrect: false, explanation: "Incorrect. The board is legally responsible for cybersecurity governance." }
         ]
      }
    ]
  },
  {
    id: "risk-management",
    title: "3. RISK MANAGEMENT PRACTICES",
    icon: Activity,
    description: "Adopt an all-hazards approach to protect network and information systems.",
    content: "Article 21 mandates that entities take technical, operational, and organizational measures to manage risks. This requires a comprehensive risk management framework.",
    badge: { name: "Risk Architect", color: "text-emerald-400", bg: "bg-emerald-900/20 border-emerald-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" },
    steps: [
      {
        id: "step-3-1",
        title: "The All-Hazards Approach",
        description: "Ensure your risk methodology covers both digital and physical vectors:",
        type: "info",
        items: [
          "Information system security policies and regular risk assessments.",
          "Business continuity, such as backup management and disaster recovery.",
          "Physical and environmental security controls.",
          "Human resources security, access control policies, and asset management."
        ]
      },
      {
        id: "step-3-2",
        title: "Evaluating Effectiveness",
        description: "Policies to continually assess your security posture.",
        type: "checklist",
        items: [
          "Conducting regular vulnerability scans.",
          "Performing annual or bi-annual penetration tests.",
          "Auditing security logs daily.",
          "Reviewing and updating the risk register every quarter."
        ]
      }
    ]
  },
  {
    id: "incident-reporting",
    title: "4. INCIDENT REPORTING PROTOCOLS",
    icon: Zap,
    description: "Strict, phased timelines for reporting significant incidents.",
    content: "NIS2 introduces incredibly tight and phased deadlines for incident reporting to national CSIRTs. A 'significant incident' triggers immediate legal communication workflows.",
    badge: { name: "First Responder", color: "text-orange-400", bg: "bg-orange-900/20 border-orange-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(251,146,60,0.8)]" },
    steps: [
      {
        id: "step-4-1",
        title: "The 24/72 Hour Rule",
        description: "Memorize the strict reporting deadlines:",
        type: "info",
        items: [
          "Early Warning (24 hours): Is it malicious? Does it impact other states? Actionable intel only.",
          "Incident Notification (72 hours): Full initial assessment, impact sizing, and Indicators of Compromise (IoCs).",
          "Intermediate Reports: Provided to the CSIRT upon request during the handling phase.",
          "Final Report (1 Month): Detailed root cause analysis, mitigation applied, and lessons learned."
        ]
      },
      {
         id: "step-4-2",
         title: "Weekend Reporting Scenario",
         description: "A ransomware gang encrypts your main servers on a Saturday at 2:00 AM. When is the Early Warning due?",
         type: "quiz",
         hint: "Cyber attacks do not respect business hours, and neither does the regulation.",
         options: [
           { text: "Monday at 9:00 AM.", isCorrect: false, explanation: "Incorrect. The deadline is absolute, business hours do not apply." },
           { text: "Sunday at 2:00 AM.", isCorrect: true, explanation: "Correct. You have 24 calendar hours to issue the Early Warning to the CSIRT." },
           { text: "Within 72 hours.", isCorrect: false, explanation: "Incorrect. 72 hours is for the detailed Incident Notification, but the Early Warning is within 24 hours." }
         ]
      }
    ]
  },
  {
    id: "supply-chain",
    title: "5. SUPPLY CHAIN SECURITY",
    icon: Network,
    description: "Securing your vendors and analyzing third-party risks.",
    content: "If your vendor gets breached, you get breached. NIS2 places heavy emphasis on the security of the supply chain, requiring entities to scrutinize their direct suppliers and service providers.",
    badge: { name: "Chain Custodian", color: "text-yellow-400", bg: "bg-yellow-900/20 border-yellow-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" },
    steps: [
      {
        id: "step-5-1",
        title: "Third-Party Risk Management (TPRM)",
        description: "Best practices for supplier relationships under NIS2:",
        type: "checklist",
        items: [
          "Incorporate security requirements into all vendor contracts.",
          "Assess the baseline security of potential suppliers before signing.",
          "Continuously monitor vendor security postures.",
          "Audit open-source components and managed IT/Security providers."
        ]
      },
      {
         id: "step-5-2",
         title: "Supplier Incident Responsibilities",
         description: "Your cloud provider suffers an outage impacting your core service delivery.",
         type: "quiz",
         hint: "You cannot outsource accountability.",
         options: [
           { text: "It is the cloud provider's sole responsibility to report the incident to authorities.", isCorrect: false, explanation: "Incorrect. If your services are impacted, YOU must report it." },
           { text: "You must report the incident to the CSIRT and potentially your customers, even if the root cause was the provider.", isCorrect: true, explanation: "Correct. As the Essential/Important entity, the compliance reporting obligation remains yours." }
         ]
      }
    ]
  },
  {
     id: "bcp",
     title: "6. BUSINESS CONTINUITY",
     icon: Database,
     description: "Maintaining operations during and after a major cyber incident.",
     content: "Business Continuity Management (BCM) and crisis management are mandatory. Entities must prove they can weather a destructive attack (like ransomware) without total operational collapse.",
     badge: { name: "Resilience Master", color: "text-sky-400", bg: "bg-sky-900/20 border-sky-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]" },
     steps: [
       {
         id: "step-6-1",
         title: "Core Resilience Capabilities",
         description: "Ensure your resilience framework includes these elements:",
         type: "checklist",
         items: [
           "Regularly tested Disaster Recovery Plan (DRP).",
           "Immutable, offline backups that cannot be encrypted or deleted by network intruders.",
           "Alternative off-site facilities or cloud failovers for core operations.",
           "Defined Maximum Tolerable Downtime (MTD) and Recovery Time Objectives (RTO)."
         ]
       }
     ]
  },
  {
    id: "cyber-hygiene",
    title: "7. CYBER HYGIENE & ASSET MGT",
    icon: ShieldCheck,
    description: "Asset discovery and foundational security practices.",
    content: "NIS2 mandates basic cyber hygiene practices. Advanced defenses fail if you do not know what assets you have or if default passwords remain on critical infrastructure.",
    badge: { name: "Hygiene Hero", color: "text-lime-400", bg: "bg-lime-900/20 border-lime-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(163,230,53,0.8)]" },
    steps: [
      {
        id: "step-7-1",
        title: "Asset Management & Baseline Hygiene",
        description: "Verify your foundational practices:",
        type: "checklist",
        items: [
          "Maintain a live, comprehensive inventory of all hardware and software assets.",
          "Automated patch management for critical vulnerabilities.",
          "Disable all unused ports, services, and default accounts.",
          "Enforce complex passwords or password-less authentication company-wide."
        ]
      }
    ]
  },
  {
     id: "cryptography",
     title: "8. ENCRYPTION & DATA SECURITY",
     icon: Lock,
     description: "Mandatory use of cryptography and end-to-end encryption.",
     content: "NIS2 explicitly requires the appropriate use of cryptography to protect data confidentiality, integrity, and authenticity, pushing organizations towards modern encryption standards.",
     badge: { name: "Crypto King", color: "text-indigo-400", bg: "bg-indigo-900/20 border-indigo-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(129,140,248,0.8)]" },
     steps: [
       {
         id: "step-8-1",
         title: "Implementing Encryption Policies",
         description: "Which of the following aligns with NIS2 cryptography expectations?",
         type: "quiz",
         hint: "Perimeter defense alone is no longer sufficient; assume the network is already hostile.",
         options: [
           { text: "Relying purely on a strong firewall and leaving internal databases unencrypted to save performance.", isCorrect: false, explanation: "Incorrect. Data must be protected independently of the perimeter." },
           { text: "Enforcing TLS 1.3 for data in transit and AES-256 for all PII data at rest.", isCorrect: true, explanation: "Correct! Implementing robust cryptographic standards across all states of data is a core requirement." }
         ]
       }
     ]
  },
  {
    id: "hr-security",
    title: "9. HUMAN RESOURCES & TRAINING",
    icon: Users,
    description: "Securing the human element. Training and background checks.",
    content: "People are often the weakest link. NIS2 requires comprehensive human resources security, including background checks for sensitive roles and continuous awareness training.",
    badge: { name: "People Protector", color: "text-pink-400", bg: "bg-pink-900/20 border-pink-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" },
    steps: [
      {
        id: "step-9-1",
        title: "HR Security Checklist",
        description: "Key HR security controls:",
        type: "checklist",
        items: [
          "Background verification checks for candidates accessing critical systems.",
          "Formalized employee off-boarding and immediate access revocation.",
          "Continuous phishing simulations and awareness campaigns.",
          "Clear disciplinary processes for security policy violations."
        ]
      }
    ]
  },
  {
    id: "access-control",
    title: "10. ACCESS CONTROL & IDENTITY",
    icon: Key,
    description: "Preventing unauthorized access with Zero Trust principles.",
    content: "Identity is the new perimeter. NIS2 emphasizes robust access control policies based on the principle of least privilege, ensuring employees only have access to what they strictly need.",
    badge: { name: "Zero Trust Enforcer", color: "text-red-400", bg: "bg-red-900/20 border-red-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(248,113,113,0.8)]" },
    steps: [
      {
        id: "step-10-1",
        title: "Identity Management",
        description: "Evaluate your IAM posture:",
        type: "checklist",
        items: [
          "Principle of Least Privilege (PoLP) strictly enforced across all systems.",
          "Regular auditing and immediate de-provisioning of dormant accounts.",
          "Role-Based Access Control (RBAC) instead of ad-hoc permissions.",
          "Privileged Access Management (PAM) for all IT administrators."
        ]
      }
    ]
  },
  {
     id: "vulnerability",
     title: "11. VULNERABILITY MANAGEMENT",
     icon: Server,
     description: "Discovering flaws and coordinating disclosures.",
     content: "Entities must proactively identify and patch vulnerabilities. Furthermore, NIS2 establishes national vulnerability databases and encourages policies for Coordinated Vulnerability Disclosure (CVD).",
     badge: { name: "Patch Pioneer", color: "text-teal-400", bg: "bg-teal-900/20 border-teal-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(45,212,191,0.8)]" },
     steps: [
       {
         id: "step-11-1",
         title: "Coordinated Disclosure Process",
         description: "A security researcher claims to have found an exploit in your digital service.",
         type: "quiz",
         hint: "Regulators encourage collaboration with the broader security community.",
         options: [
           { text: "Threaten the researcher with legal action.", isCorrect: false, explanation: "Incorrect. This discourages reporting and hurts your security." },
           { text: "Use your Coordinated Vulnerability Disclosure (CVD) process to intake, verify, and resolve the flaw, thanking the researcher.", isCorrect: true, explanation: "Correct! Working with ethical hackers is strongly encouraged under NIS2." }
         ]
       }
     ]
  },
  {
    id: "pentesting",
    title: "12. PENETRATION TESTING",
    icon: AlertTriangle,
    description: "Actively attempting to breach your own defenses.",
    content: "Passive security is not enough. You must actively test the effectiveness of your risk-management measures through regular penetration testing and red-teaming exercises.",
    badge: { name: "Red Team Rookie", color: "text-rose-500", bg: "bg-rose-900/20 border-rose-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]" },
    steps: [
      {
        id: "step-12-1",
        title: "Testing Methodology",
        description: "Ensure your testing covers these areas:",
        type: "info",
        items: [
          "External Network Penetration Testing (Black Box).",
          "Internal Network Testing (Assume Breach scenario).",
          "Web and Mobile Application Penetration Testing.",
          "Social Engineering / Physical Penetration Testing (where applicable)."
        ]
      }
    ]
  },
  {
    id: "mfa",
    title: "13. MULTI-FACTOR AUTHENTICATION",
    icon: Lock,
    description: "The mandatory adoption of MFA and continuous authentication.",
    content: "Passwords are fundamentally broken. NIS2 mandates the use of Multi-Factor Authentication (MFA) across the organization, especially for remote access and privileged accounts.",
    badge: { name: "MFA Champion", color: "text-cyan-400", bg: "bg-cyan-900/20 border-cyan-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" },
    steps: [
      {
        id: "step-13-1",
        title: "MFA Implementation Scenario",
        description: "Where is MFA most critically required by regulators?",
        type: "quiz",
        hint: "Consider the highest-risk access corridors.",
        options: [
          { text: "Only on the CEO's personal laptop.", isCorrect: false, explanation: "Incorrect. While important, it must be broader." },
          { text: "On all remote access (VPNs) and for all administrative accounts accessing critical backend systems.", isCorrect: true, explanation: "Correct. Securing the perimeter entryways and the 'keys to the kingdom' is critical." }
        ]
      }
    ]
  },
  {
    id: "enforcement",
    title: "14. ENFORCEMENT & FINES",
    icon: FileCheck,
    description: "The financial and operational penalties for non-compliance.",
    content: "Failing to comply with NIS2 carries severe administrative and financial penalties. Fines are proportionate but dissuasive, significantly impacting the bottom line of non-compliant entities.",
    badge: { name: "Compliance Cop", color: "text-fuchsia-400", bg: "bg-fuchsia-900/20 border-fuchsia-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]" },
    steps: [
      {
        id: "step-14-1",
        title: "Financial Penalties Matrix",
        description: "Review the maximum administrative fines:",
        type: "info",
        items: [
          "Essential Entities: Up to €10 Million or 2% of global annual turnover (whichever is HIGHER).",
          "Important Entities: Up to €7 Million or 1.4% of global annual turnover (whichever is HIGHER)."
        ]
      },
      {
         id: "step-14-2",
         title: "Enforcement Scenario Check",
         description: "An Essential Entity (€5 Billion turnover) covers up a breach and is caught. What's the max fine?",
         type: "quiz",
         hint: "Calculate 2% of the turnover and compare it to the €10M floor.",
         options: [
           { text: "Strictly €10 Million.", isCorrect: false, explanation: "Incorrect. Because 2% of turnover is higher, the fine scales." },
           { text: "Up to €100 Million (2% of €5 Billion).", isCorrect: true, explanation: "Correct. Fines are uncapped and scale with the size of the global business." }
         ]
      }
    ]
  },
  {
    id: "conclusion",
    title: "15. CERTIFICATION & NEXT STEPS",
    icon: ShieldAlert,
    description: "Actionable roadmap steps to reach full NIS2 compliance.",
    content: "You have completed the comprehensive NIS2 module framework. Compliance is an ongoing journey that requires continuous optimization, budget management, and cross-departmental collaboration.",
    badge: { name: "NIS2 Master", color: "text-yellow-500", bg: "bg-yellow-900/20 border-yellow-500/30", iconStyle: "drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]" },
    steps: [
      {
        id: "step-15-1",
        title: "Immediate Action Plan",
        description: "Check off your immediate post-simulation actions:",
        type: "checklist",
        items: [
          "Perform a comprehensive Gap Analysis against all Article 21 requirements.",
          "Present findings and secure the cybersecurity budget from the Board of Directors.",
          "Establish a cross-functional NIS2 steering committee (IT, Legal, HR, Operations).",
          "Draft and deploy the 24-hour incident notification workflows.",
          "Begin auditing critical third-party suppliers."
        ]
      }
    ]
  }
];
