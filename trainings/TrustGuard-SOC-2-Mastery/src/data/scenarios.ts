export type Choice = {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
};

export type Scenario = {
  dialogue?: { character: string; text: string }[];
  id: number;
  chapterTitle: string;
  character: string;
  narrative: string;
  question: string;
  choices: Choice[];
  principle: string;
  principleSummary: string;
  hint: string;
};

export const scenarios: Scenario[] = [
  {
    id: 1,
    chapterTitle: "Chapter 1: The Control Environment (CC1.1)",
    character: "Audit-Tron",
    narrative: "Welcome, rookie! I am Audit-Tron, your guide to the SOC 2 universe. We start at the foundation: The Control Environment. COSO Principle 1 states that the entity must demonstrate a commitment to integrity and ethical values. It's not just about having a code of conduct; it's about making sure it's alive in the organization.",
    question: "According to the trust services criteria, which of the following is a critical point of focus for demonstrating this commitment?",
    choices: [
      { id: "a", text: "Implementing strong encryption algorithms for all databases.", isCorrect: false, feedback: "Incorrect. While encryption is important for confidentiality (CC6.1), it does not demonstrate a cultural commitment to ethical values." },
      { id: "b", text: "Setting the 'Tone at the Top' and evaluating adherence to standards of conduct across all levels of the entity.", isCorrect: true, feedback: "Spot on! The board and management must demonstrate through directives and actions the importance of integrity, and hold people accountable." },
      { id: "c", text: "Ensuring 99.99% system uptime.", isCorrect: false, feedback: "Incorrect. This relates to the Availability criteria, not the Control Environment." },
      { id: "d", text: "Conducting weekly vulnerability scans.", isCorrect: false, feedback: "Incorrect. Vulnerability scanning is a system operations control (CC7.1), not a foundational ethical control." }
    ],
    principle: "CC1.1 Control Environment",
    principleSummary: "The entity demonstrates a commitment to integrity and ethical values (Tone at the Top).",
    hint: "True compliance starts at the very top, not just with software."
  },
  {
    id: 2,
    chapterTitle: "Chapter 1: The Watchful Eye of the Board (CC1.2)",
    character: "Lex",
    narrative: "Hey there, I'm Lex, the legal eagle. Let's talk about the Board of Directors. They can't just nod and smile. COSO Principle 2 requires the board to demonstrate independence from management and exercise oversight of the development and performance of internal control.",
    question: "What does the criteria specify regarding the Board's composition and operation?",
    choices: [
      { id: "a", text: "The board must consist entirely of internal management to ensure they understand the business.", isCorrect: false, feedback: "Incorrect. The criteria specifically calls for independence from management to maintain objectivity." },
      { id: "b", text: "The board must operate independently from management, apply relevant expertise, and establish oversight responsibilities.", isCorrect: true, feedback: "Correct! The board needs objective members with the right skills to ask probing questions of senior management." },
      { id: "c", text: "The board is only required for publicly traded companies; private startups are exempt from CC1.2.", isCorrect: false, feedback: "Incorrect. All entities undergoing a SOC 2 must address this, though smaller entities may meet it with simplified structures." },
      { id: "d", text: "The board must personally review every firewall rule change.", isCorrect: false, feedback: "Incorrect. The board exercises high-level oversight, not operational execution of change management." }
    ],
    principle: "CC1.2 Board Oversight",
    principleSummary: "The board of directors demonstrates independence from management and exercises oversight of internal control.",
    hint: "Objectivity requires distance from day-to-day management."
  },
  {
    id: 3,
    chapterTitle: "Chapter 2: Risk Assessment - Knowing the Enemy (CC3.1 & CC3.2)",
    character: "Byte",
    narrative: "Byte here, head of IT. We can't protect against what we don't know! Principle 6 and 7 require us to specify objectives clearly and identify risks to those objectives. This means looking at both internal and external factors.",
    question: "When identifying and assessing the criticality of information assets, what specific factors must the risk assessment process include?",
    choices: [
      { id: "a", text: "Only identifying the physical servers located in the primary data center.", isCorrect: false, feedback: "Too narrow. Assets include physical devices, virtual devices, software, data, data flows, and organizational roles." },
      { id: "b", text: "Calculating the exact financial cost of every piece of hardware.", isCorrect: false, feedback: "Financial valuation isn't the primary goal; determining criticality to achieving objectives is." },
      { id: "c", text: "Identifying information assets, assessing their criticality, identifying threats/vulnerabilities, and estimating the significance of the risks.", isCorrect: true, feedback: "Exactly! You must inventory assets, know what's critical, spot vulnerabilities, and analyze the magnitude of potential risks." },
      { id: "d", text: "Assuming all external vendors are 100% secure if they have their own SOC 2.", isCorrect: false, feedback: "Incorrect. The risk assessment must explicitly analyze threats and vulnerabilities arising from vendors and business partners." }
    ],
    principle: "CC3.1 & CC3.2 Risk Assessment",
    principleSummary: "The entity specifies objectives clearly and identifies/assesses risks to those objectives.",
    hint: "A risk assessment must be comprehensive, not just financial or physical."
  },
  {
    id: 4,
    chapterTitle: "Chapter 2: The Fraud Triangle (CC3.3)",
    character: "Audit-Tron",
    narrative: "Fraud. The silent killer of compliance. COSO Principle 8 demands that the entity considers the potential for fraud in assessing risks to the achievement of objectives.",
    question: "Which of the following elements must be considered when assessing fraud risk?",
    choices: [
      { id: "a", text: "Incentives, pressures, opportunities, and attitudes/rationalizations.", isCorrect: true, feedback: "Correct! These are the classic components of the fraud triangle, specifically mentioned in the points of focus for CC3.3." },
      { id: "b", text: "Only external hacking attempts from nation-state actors.", isCorrect: false, feedback: "Incorrect. Fraud often comes from within, such as fraudulent reporting or misappropriation of assets by employees." },
      { id: "c", text: "The probability of natural disasters.", isCorrect: false, feedback: "Incorrect. Natural disasters are environmental threats (A1.2), not fraud." },
      { id: "d", text: "The efficiency of the software development lifecycle.", isCorrect: false, feedback: "Incorrect. This relates to change management (CC8.1), not fraud risk." }
    ],
    principle: "CC3.3 Fraud Risk",
    principleSummary: "The entity considers the potential for fraud (incentives, pressures, opportunities, attitudes).",
    hint: "Consider what drives a person to cross the line."
  },
  {
    id: 5,
    chapterTitle: "Chapter 3: Control Activities - Putting Policies into Action (CC5.1 - CC5.3)",
    character: "Lex",
    narrative: "It's not enough to just talk about security. We need action! CC5.3 states the entity deploys control activities through policies that establish what is expected and in procedures that put policies into action.",
    question: "If a company has a written policy stating 'All employee access must be reviewed quarterly,' but never actually performs the review, how does this affect CC5.3?",
    choices: [
      { id: "a", text: "It is compliant because the policy exists in writing.", isCorrect: false, feedback: "Incorrect. A policy without execution is just paper. Procedures must put policies into action." },
      { id: "b", text: "It is non-compliant because responsible personnel must perform control activities in a timely manner as defined by the policies.", isCorrect: true, feedback: "Nailed it! The points of focus require that control activities are actually performed in a timely manner and that corrective action is taken." },
      { id: "c", text: "It is compliant as long as the auditors don't ask for evidence.", isCorrect: false, feedback: "Come on, rookie. Auditors always ask for evidence (populations and samples) to prove operating effectiveness." },
      { id: "d", text: "It is non-compliant, but only if an actual breach occurs.", isCorrect: false, feedback: "Incorrect. The failure to execute the control is a deficiency in operating effectiveness, regardless of whether a breach happens." }
    ],
    principle: "CC5.1 - CC5.3 Control Activities",
    principleSummary: "Control activities are deployed through policies that establish expectations and procedures that put policies into action.",
    hint: "A policy is just a piece of paper if it's not actually followed."
  },
  {
    id: 6,
    chapterTitle: "Chapter 4: Logical Access - The Digital Gates (CC6.1)",
    character: "Byte",
    narrative: "Welcome to my domain! CC6.1 is the beast. We must implement logical access security software, infrastructure, and architectures to protect information assets. This means managing exactly who gets in.",
    question: "Which of the following is a REQUIRED point of focus for restricting logical access?",
    choices: [
      { id: "a", text: "Implementing biometric retina scanners for all remote employees.", isCorrect: false, feedback: "Incorrect. While strong, specific technologies like retina scanners aren't mandated. Multifactor authentication (MFA) is encouraged based on risk, but the criteria doesn't dictate biometrics." },
      { id: "b", text: "Using Role-Based Access Control (RBAC) to limit privileges and support segregation of incompatible functions.", isCorrect: true, feedback: "Correct! The entity must use access control structures like RBAC to restrict access and enforce segregation of duties." },
      { id: "c", text: "Allowing all developers full production database access to speed up bug fixes.", isCorrect: false, feedback: "Absolutely not! This violates the principle of least privilege and segregation of duties." },
      { id: "d", text: "Changing passwords every 24 hours.", isCorrect: false, feedback: "Incorrect. NIST actually recommends against overly frequent password changes as it leads to bad password habits. The criteria requires managing credentials, not a specific 24-hour rotation." }
    ],
    principle: "CC6.1 Logical Access",
    principleSummary: "Implements logical access security software, infrastructure, and architectures over protected information assets.",
    hint: "Access should be based on what you need to do your job, nothing more."
  },
  {
    id: 7,
    chapterTitle: "Chapter 4: The Employee Lifecycle (CC6.2)",
    character: "Audit-Tron",
    narrative: "People join, people move, people leave. CC6.2 governs the provisioning and de-provisioning of access. Prior to issuing system credentials, we must register and authorize users.",
    question: "When an employee is terminated, what is the critical requirement under CC6.2?",
    choices: [
      { id: "a", text: "Their access must be removed or disabled to prevent the use of credentials when no longer valid.", isCorrect: true, feedback: "Correct! Processes must be in place to prevent the use of credentials when they are no longer valid, such as upon termination." },
      { id: "b", text: "Their accounts should be transferred to their manager so work isn't lost.", isCorrect: false, feedback: "Incorrect. Sharing accounts breaks accountability and traceability. The account should be disabled." },
      { id: "c", text: "Their access must be reviewed during the next annual access review.", isCorrect: false, feedback: "Too slow! Access must be removed promptly upon termination, not months later." },
      { id: "d", text: "Their physical laptop must be destroyed.", isCorrect: false, feedback: "Destruction of physical devices is covered under CC6.4/CC6.5, not the logical access removal in CC6.2." }
    ],
    principle: "CC6.2 Access Lifecycle",
    principleSummary: "Registers and authorizes new users, and removes credentials when access is no longer authorized.",
    hint: "When they walk out the door, their access should too."
  },
  {
    id: 8,
    chapterTitle: "Chapter 4: Physical Security (CC6.4 & CC6.5)",
    character: "Lex",
    narrative: "You can have the best firewalls in the world, but if someone can walk into the server room and steal a hard drive, you've lost. CC6.4 requires restricting physical access to facilities and protected information assets.",
    question: "What must an entity do before disposing of old servers or employee laptops (CC6.5)?",
    choices: [
      { id: "a", text: "Sell them on the secondary market immediately to recoup costs.", isCorrect: false, feedback: "Incorrect. You must ensure no sensitive data remains on the devices." },
      { id: "b", text: "Remove, delete, or otherwise render data and software inaccessible before the asset leaves the control of the entity.", isCorrect: true, feedback: "Spot on! Data must be securely wiped or the physical media destroyed before disposal." },
      { id: "c", text: "Simply delete the user accounts from the operating system.", isCorrect: false, feedback: "Incorrect. Data can easily be recovered from the hard drive if it's not securely wiped." },
      { id: "d", text: "Store them in an unlocked closet indefinitely.", isCorrect: false, feedback: "Incorrect. This violates physical security controls (CC6.4) and doesn't address secure disposal." }
    ],
    principle: "CC6.4 & CC6.5 Physical Security & Disposal",
    principleSummary: "Restricts physical access and ensures data/software on physical assets are unreadable before disposal.",
    hint: "Data doesn't magically disappear when hardware is unplugged."
  },
  {
    id: 9,
    chapterTitle: "Chapter 5: System Operations - Finding Anomalies (CC7.1 & CC7.2)",
    character: "Byte",
    narrative: "We need eyes everywhere! CC7.1 and CC7.2 are about monitoring the system. We have to detect changes to configurations and monitor for anomalies that might be malicious acts.",
    question: "What type of activities does CC7.2 explicitly state the entity must monitor system components for?",
    choices: [
      { id: "a", text: "Only for server CPU and memory usage.", isCorrect: false, feedback: "That's performance monitoring (Availability), but CC7.2 is broader, focusing on security anomalies." },
      { id: "b", text: "Anomalies indicative of malicious acts, natural disasters, and errors affecting the entity's ability to meet its objectives.", isCorrect: true, feedback: "Correct! You must detect intrusions, inappropriate access, and unusual activities that represent security events." },
      { id: "c", text: "Only anomalies that occur during normal business hours.", isCorrect: false, feedback: "Threats don't sleep. Monitoring must be continuous." },
      { id: "d", text: "Monitoring employee internet browsing for productivity.", isCorrect: false, feedback: "While some companies do this, it's not a SOC 2 requirement for security event detection." }
    ],
    principle: "CC7.1 & CC7.2 System Operations Monitoring",
    principleSummary: "Monitors for configuration changes and anomalies indicative of malicious acts or errors.",
    hint: "Threats are not just performance issues; they are actively malicious."
  },
  {
    id: 10,
    chapterTitle: "Chapter 5: Incident Response (CC7.3 & CC7.4)",
    character: "Audit-Tron",
    narrative: "A breach happened! Panic? No! We have an Incident Response Plan. CC7.3 says we evaluate events to see if they are incidents. CC7.4 says we respond by executing a defined incident-response program.",
    question: "What are the core phases of incident response that must be addressed according to CC7.4?",
    choices: [
      { id: "a", text: "Ignore, Deny, Blame, and Hide.", isCorrect: false, feedback: "I hope you are joking." },
      { id: "b", text: "Understand, contain, remediate, and communicate security incidents.", isCorrect: true, feedback: "Exactly. The criteria specifically calls out these phases to restore operations and prevent recurrences." },
      { id: "c", text: "Only notifying law enforcement.", isCorrect: false, feedback: "Notification is part of it, but containment and remediation are critical to stop the bleeding." },
      { id: "d", text: "Restoring from backup without investigating the root cause.", isCorrect: false, feedback: "Incorrect. You must determine the root cause (CC7.5) to prevent the attacker from immediately getting back in." }
    ],
    principle: "CC7.3 & CC7.4 Incident Response",
    principleSummary: "Evaluates security events and executes a defined incident-response program to contain and remediate.",
    hint: "When the alarm sounds, you must contain it before you fix it."
  },
  {
    id: 11,
    chapterTitle: "Chapter 6: Change Management - Moving Fast, Safely (CC8.1)",
    character: "Byte",
    narrative: "Developers love to push code to production on Fridays. I hate it. CC8.1 requires us to authorize, design, develop, test, approve, and implement changes to infrastructure, data, software, and procedures safely.",
    question: "Which of the following represents a significant violation of change management principles (CC8.1)?",
    choices: [
      { id: "a", text: "Requiring a peer review for all code changes before merging.", isCorrect: false, feedback: "This is a good control, not a violation." },
      { id: "b", text: "A single developer writing, testing, and deploying their own code directly to the production environment.", isCorrect: true, feedback: "Correct! This violates the principle of segregation of duties. Deployments should require separate authorization or automated gates to prevent unilateral unauthorized changes." },
      { id: "c", text: "Using automated CI/CD pipelines to deploy code.", isCorrect: false, feedback: "Automated pipelines are highly recommended, provided the pipeline itself has controls and approvals built in." },
      { id: "d", text: "Documenting rollback procedures for every major release.", isCorrect: false, feedback: "This is an excellent resilience practice." }
    ],
    principle: "CC8.1 Change Management",
    principleSummary: "Authorizes, tests, approves, and implements changes to infrastructure, data, software, and procedures safely.",
    hint: "Before you install, you must approve and test."
  },
  {
    id: 12,
    chapterTitle: "Chapter 7: Vendor Management - Trust but Verify (CC9.2)",
    character: "Lex",
    narrative: "We outsource our hosting to AWS, our payroll to ADP, and our support desk to a third party. We are surrounded by vendors! CC9.2 requires us to assess and manage risks associated with vendors and business partners.",
    question: "What ongoing activity must an entity perform regarding its vendors according to the points of focus for CC9.2?",
    choices: [
      { id: "a", text: "Sign a contract once and never talk to them again.", isCorrect: false, feedback: "Incorrect. Vendor risk management is an ongoing lifecycle." },
      { id: "b", text: "Assess vendor and business partner performance periodically based on the risk associated with them.", isCorrect: true, feedback: "Correct! You must continually monitor their performance, perhaps by reviewing their SOC 2 reports, SLAs, or conducting audits." },
      { id: "c", text: "Take full legal responsibility for all actions of the vendor without any indemnification.", isCorrect: false, feedback: "This is a legal decision, not a SOC 2 requirement. SOC 2 requires you to assess the risk they pose to your system." },
      { id: "d", text: "Require all vendors to use the exact same internal software tools as your entity.", isCorrect: false, feedback: "Impractical and not required." }
    ],
    principle: "CC9.2 Vendor Management",
    principleSummary: "Assesses and manages risks associated with vendors and business partners on an ongoing basis.",
    hint: "Communication needs to flow clearly from the top down and inside out."
  },
  {
    id: 13,
    chapterTitle: "Chapter 8: The Availability Pillar (A1.1 & A1.2)",
    character: "Audit-Tron",
    narrative: "If the system is secure but offline, it's useless! Let's talk Availability. A1.1 requires monitoring processing capacity. A1.2 requires environmental protections and backups.",
    question: "Which of the following is a requirement for data backups under the Availability criteria (A1.2)?",
    choices: [
      { id: "a", text: "Backups must only be stored on the exact same physical server as the primary data.", isCorrect: false, feedback: "Terrible idea. If the server catches fire, you lose the data and the backup." },
      { id: "b", text: "Backup data must be stored in a location at a distance from its principal storage location sufficient to reduce the likelihood of a single event destroying both.", isCorrect: true, feedback: "Spot on! Geographic separation or offsite storage is a critical point of focus for recoverability." },
      { id: "c", text: "Backups are only required for financial data, not operational data.", isCorrect: false, feedback: "Incorrect. You must backup data necessary to meet the entity's availability objectives." },
      { id: "d", text: "Backups never need to be tested if the software claims it was successful.", isCorrect: false, feedback: "Incorrect. A1.3 explicitly requires testing the integrity and completeness of backup data." }
    ],
    principle: "A1.1 & A1.2 Availability & Resilience",
    principleSummary: "Maintains processing capacity, implements environmental protections, and tests recovery plan procedures.",
    hint: "Not every vendor is critical, but the ones holding your keys are."
  },
  {
    id: 14,
    chapterTitle: "Chapter 8: Processing Integrity (PI1.1 & PI1.2)",
    character: "Byte",
    narrative: "Processing Integrity ensures the system does what it's supposed to do—completely, validly, accurately, and timely. If we are processing financial transactions, PI is critical.",
    question: "According to PI1.2, what must an entity do regarding system inputs?",
    choices: [
      { id: "a", text: "Accept all inputs without validation to ensure maximum processing speed.", isCorrect: false, feedback: "Incorrect. 'Garbage in, garbage out'. Validation is essential." },
      { id: "b", text: "Evaluate processing inputs for compliance with defined input requirements.", isCorrect: true, feedback: "Correct! You must define what constitutes valid input and validate the data against those specifications (e.g., data type checks, range checks)." },
      { id: "c", text: "Only process inputs that are submitted during business hours.", isCorrect: false, feedback: "Timeliness depends on the system commitments, not arbitrary business hours." },
      { id: "d", text: "Manually review every single data packet.", isCorrect: false, feedback: "Impractical. Automated validation controls are typically used." }
    ],
    principle: "PI1.1 & PI1.2 Processing Integrity",
    principleSummary: "Implements policies over system inputs and processing to ensure completeness, validity, and accuracy.",
    hint: "Assurance means actively checking, not just trusting."
  },
  {
    id: 15,
    chapterTitle: "Chapter 8: Confidentiality - Keeping Secrets (C1.1 & C1.2)",
    character: "Lex",
    narrative: "We handle trade secrets and proprietary data for our clients. The Confidentiality criteria (C1.1, C1.2) mandate that we identify, protect, and properly dispose of this information.",
    question: "What is a key requirement for the disposal of confidential information (C1.2)?",
    choices: [
      { id: "a", text: "Policies and procedures must be in place to automatically or manually erase or destroy confidential information identified for destruction.", isCorrect: true, feedback: "Correct! When the retention period ends, the data must be securely destroyed." },
      { id: "b", text: "Confidential information must be retained forever just in case the client asks for it.", isCorrect: false, feedback: "Incorrect. C1.1 states it should be retained for no longer than necessary to fulfill the identified purpose." },
      { id: "c", text: "Disposal is only required if the client explicitly sends a certified letter requesting it.", isCorrect: false, feedback: "Incorrect. Data retention and disposal policies should be systematically enforced." },
      { id: "d", text: "Confidential data can simply be marked as 'hidden' in the database UI.", isCorrect: false, feedback: "Incorrect. 'Hidden' is not destroyed. It must be erased or rendered unreadable." }
    ],
    principle: "C1.1 & C1.2 Confidentiality",
    principleSummary: "Identifies, protects, and securely disposes of confidential information according to defined retention periods.",
    hint: "Availability means more than just turning it on; it means keeping it running under pressure."
  },
  {
    id: 16,
    chapterTitle: "Chapter 9: The Privacy Paradigm - Notice & Choice (P1.1 & P2.1)",
    character: "Lex",
    narrative: "Privacy is about Personal Information (PI). It's highly regulated (think GDPR, CCPA). P1.1 requires us to provide a privacy notice. P2.1 requires us to communicate choices.",
    question: "What MUST be included in the privacy notice provided to data subjects (P1.1)?",
    choices: [
      { id: "a", text: "The underlying source code of the application.", isCorrect: false, feedback: "No, that's proprietary." },
      { id: "b", text: "The purpose for collecting personal information, types of data collected, methods of collection, and third-party disclosures.", isCorrect: true, feedback: "Exactly. The notice must clearly explain what you are collecting and why." },
      { id: "c", text: "A list of all other customers using the platform.", isCorrect: false, feedback: "That violates confidentiality!" },
      { id: "d", text: "The personal home addresses of the executive team.", isCorrect: false, feedback: "Irrelevant and dangerous." }
    ],
    principle: "P1.1 & P2.1 Privacy Notice & Choice",
    principleSummary: "Provides notice to data subjects about privacy practices and communicates available choices regarding their personal data.",
    hint: "If the data is corrupted, being fast doesn't matter."
  },
  {
    id: 17,
    chapterTitle: "Chapter 9: Privacy - Collection & Access (P3.1 & P5.1)",
    character: "Audit-Tron",
    narrative: "We can't just hoard data. P3.1 says collection must be limited to what's necessary. And P5.1 gives data subjects the right to access their own data.",
    question: "Before granting a data subject access to their stored personal information (P5.1), what critical step must the entity perform?",
    choices: [
      { id: "a", text: "Charge the data subject a non-refundable $500 fee.", isCorrect: false, feedback: "Incorrect. Access must generally be provided at a reasonable cost, if any." },
      { id: "b", text: "Authenticate the identity of the data subject requesting access.", isCorrect: true, feedback: "Crucial! You cannot hand over personal data without verifying the person asking is actually who they claim to be." },
      { id: "c", text: "Print out the entire database and mail it to them.", isCorrect: false, feedback: "Impractical and insecure." },
      { id: "d", text: "Notify the government that an access request was made.", isCorrect: false, feedback: "Not required by SOC 2 criteria." }
    ],
    principle: "P3.1 & P5.1 Privacy Collection & Access",
    principleSummary: "Limits collection to what is necessary and grants authenticated data subjects access to their stored personal information.",
    hint: "Confidentiality isn't just about hackers; it's about restricting access even internally."
  },
  {
    id: 18,
    chapterTitle: "Chapter 10: Describing the Beast - The System Description (DC1 & DC2)",
    character: "Byte",
    narrative: "We've built the controls. Now we have to write the 'System Description' for the auditors. This isn't just a marketing brochure. DC1 requires detailing the types of services provided. DC2 is about principal service commitments and system requirements.",
    question: "What is the purpose of disclosing 'principal service commitments and system requirements' (DC2) in the system description?",
    choices: [
      { id: "a", text: "To brag about the company's financial success.", isCorrect: false, feedback: "Incorrect. SOC 2 is not a financial audit." },
      { id: "b", text: "To enable report users to understand the objectives that drive the operation of the system and how the trust services criteria were used to evaluate controls.", isCorrect: true, feedback: "Correct! It sets the baseline. The auditor evaluates if your controls actually help you meet the promises you made to your customers." },
      { id: "c", text: "To list every single internal engineering goal for the next decade.", isCorrect: false, feedback: "Only the 'principal' commitments relevant to the broad range of report users need to be disclosed." },
      { id: "d", text: "To provide a step-by-step guide for hackers on how the system works.", isCorrect: false, feedback: "The description should balance detail with security, avoiding disclosing sensitive vulnerabilities." }
    ],
    principle: "DC1 & DC2 System Description",
    principleSummary: "Discloses the types of services provided, principal service commitments, and system requirements.",
    hint: "Privacy is about protecting personal identities, not just trade secrets."
  },
  {
    id: 19,
    chapterTitle: "Chapter 10: System Components (DC3)",
    character: "Lex",
    narrative: "The system is made of parts. DC3 says the description must include the components used to provide the services: Infrastructure, Software, People, Procedures, and Data.",
    question: "Under the 'People' component of the system description, what information should generally be included?",
    choices: [
      { id: "a", text: "The home phone numbers of all developers.", isCorrect: false, feedback: "No! Privacy violation." },
      { id: "b", text: "Information about personnel involved in governance, management, operations, and security, including their roles and responsibilities.", isCorrect: true, feedback: "Correct. It helps users understand who is operating the controls and managing the system." },
      { id: "c", text: "The salary and bonus structure of the executive team.", isCorrect: false, feedback: "Irrelevant to a SOC 2." },
      { id: "d", text: "Only the names of the external auditors.", isCorrect: false, feedback: "The focus is on the service organization's personnel operating the system." }
    ],
    principle: "DC3 System Components",
    principleSummary: "Describes the components used to provide the services: Infrastructure, Software, People, Procedures, and Data.",
    hint: "Data retention policies mean letting go when the time comes."
  },
  {
    id: 20,
    chapterTitle: "Chapter 10: Incidents in the Description (DC4)",
    character: "Audit-Tron",
    narrative: "Transparency is key. If things went wrong, you might have to disclose it. DC4 addresses identified system incidents that resulted in a significant failure.",
    question: "If a significant security breach occurred during the audit period that caused a failure to meet service commitments, what must be disclosed in the description?",
    choices: [
      { id: "a", text: "Nothing, keep it a secret to protect the company's reputation.", isCorrect: false, feedback: "This is fraudulent and violates the purpose of the report." },
      { id: "b", text: "The nature of the incident, the timing surrounding it, and the extent (or effect) of the incident and its disposition.", isCorrect: true, feedback: "Correct! Report users need to understand the risks realized and how the organization handled it." },
      { id: "c", text: "Only the name of the hacker who caused it.", isCorrect: false, feedback: "Attribution is hard and not the primary concern of the report user; the impact and remediation are." },
      { id: "d", text: "The exact line of vulnerable code that was exploited.", isCorrect: false, feedback: "Incorrect. You should not provide detailed technical data that could expose you to further attacks." }
    ],
    principle: "DC4 Incident Disclosure",
    principleSummary: "Discloses significant system incidents that resulted in a failure to meet service commitments.",
    hint: "An exception must still be tracked and risk-assessed."
  },
  {
    id: 21,
    chapterTitle: "Chapter 11: The Shared Responsibility Model (DC6 - CUECs)",
    character: "Byte",
    narrative: "We can't do it all alone! Sometimes, our customers have to configure things on their end for the system to be secure. We call these Complementary User Entity Controls (CUECs).",
    question: "How should Complementary User Entity Controls (CUECs) be handled in the system description (DC6)?",
    choices: [
      { id: "a", text: "They must be listed clearly, as they are necessary in combination with the service organization's controls to achieve the service commitments.", isCorrect: true, feedback: "Spot on! If you require users to set up MFA on their accounts for the system to be secure, you must state that CUEC clearly." },
      { id: "b", text: "They should be hidden in the terms of service.", isCorrect: false, feedback: "They must be explicitly stated in the SOC 2 description so auditors and users understand the shared responsibility." },
      { id: "c", text: "The service organization is responsible for auditing the user entities to ensure they implemented the CUECs.", isCorrect: false, feedback: "Incorrect. The service organization states them; it's the user entity's own auditor who checks if they followed them." },
      { id: "d", text: "CUECs are not allowed in SOC 2 reports.", isCorrect: false, feedback: "They are very common and often necessary." }
    ],
    principle: "DC6 CUECs",
    principleSummary: "Identifies Complementary User Entity Controls necessary to achieve the service commitments.",
    hint: "Physical security perimeters aren't just for servers."
  },
  {
    id: 22,
    chapterTitle: "Chapter 11: Subservice Organizations (DC7)",
    character: "Lex",
    narrative: "Just like our users rely on us, we rely on vendors. AWS, GCP, Azure... these are Subservice Organizations. DC7 gives us two ways to handle them in the report: The Carve-Out Method or the Inclusive Method.",
    question: "What is the key difference between the Carve-Out method and the Inclusive method for subservice organizations?",
    choices: [
      { id: "a", text: "Carve-out means firing the vendor; Inclusive means buying the vendor.", isCorrect: false, feedback: "Funny, but no." },
      { id: "b", text: "Carve-out excludes the vendor's controls from the description and audit scope, while Inclusive includes the vendor's controls in the description and subjects them to the auditor's testing.", isCorrect: true, feedback: "Correct! Carve-out is most common for cloud hosts like AWS, where you rely on their own separate SOC 2 report." },
      { id: "c", text: "Carve-out means the vendor writes the SOC 2 report.", isCorrect: false, feedback: "The service auditor writes the report." },
      { id: "d", text: "There is no difference; they are interchangeable terms.", isCorrect: false, feedback: "They are fundamentally different approaches to defining the system boundary." }
    ],
    principle: "DC7 Subservice Organizations",
    principleSummary: "Describes the use of subservice organizations using either the inclusive or carve-out method.",
    hint: "Penetration testing goes beyond automated vulnerability scans."
  },
  {
    id: 23,
    chapterTitle: "Chapter 12: Materiality and Judgment",
    character: "Audit-Tron",
    narrative: "Preparing a system description requires judgment. The concept of Materiality applies here too. You don't have to describe every single server, but you can't omit things that matter.",
    question: "When evaluating if the description is in accordance with the description criteria, how is materiality considered?",
    choices: [
      { id: "a", text: "Materiality is strictly based on a dollar amount threshold of revenue.", isCorrect: false, feedback: "Incorrect. For SOC 2, disclosures are primarily nonfinancial." },
      { id: "b", text: "Management considers whether there is a substantial likelihood that misstatements or omissions would influence the judgments made by specified parties using the report.", isCorrect: true, feedback: "Correct! It's a qualitative judgment about what information the report users need to make informed decisions." },
      { id: "c", text: "Materiality does not apply to SOC 2 reports.", isCorrect: false, feedback: "It absolutely applies to the completeness and accuracy of the description." },
      { id: "d", text: "Only the external auditor determines materiality, management has no say.", isCorrect: false, feedback: "Management prepares the description and must apply materiality judgments when doing so." }
    ],
    principle: "Materiality",
    principleSummary: "Considers the informational needs of report users to ensure the description does not omit significant information.",
    hint: "Patch management is a race against newly discovered vulnerabilities."
  },
  {
    id: 24,
    chapterTitle: "Chapter 12: Continuous Monitoring (CC4.1 & CC4.2)",
    character: "Byte",
    narrative: "We can't just set controls and forget them. CC4.1 requires ongoing or separate evaluations to see if controls are functioning. CC4.2 says we must evaluate and communicate deficiencies.",
    question: "If a vulnerability scanner identifies a critical flaw, but the IT team ignores the alert, which COSO principle is primarily failing here?",
    choices: [
      { id: "a", text: "Principle 1: Tone at the Top", isCorrect: false, feedback: "While poor tone might lead to this, the direct failure is in monitoring and correction." },
      { id: "b", text: "Principle 17 (CC4.2): Evaluating and communicating internal control deficiencies in a timely manner to take corrective action.", isCorrect: true, feedback: "Exactly. The tool detected it (CC7.1/7.2), but the failure to evaluate, communicate, and remediate the deficiency is a failure of CC4.2." },
      { id: "c", text: "Principle 6: Specifying objectives", isCorrect: false, feedback: "Objectives are likely defined, but the operational monitoring is failing." },
      { id: "d", text: "Principle 11: General controls over technology", isCorrect: false, feedback: "The failure is specifically in the monitoring and remediation loop." }
    ],
    principle: "CC4.1 & CC4.2 Continuous Monitoring",
    principleSummary: "Performs ongoing/separate evaluations and communicates/remediates internal control deficiencies timely.",
    hint: "Access reviews must be periodic and thorough, not just a rubber stamp."
  },
  {
    id: 25,
    chapterTitle: "Chapter 13: The Final Exam - Putting it all together",
    character: "Audit-Tron",
    narrative: "You've survived the gauntlet. One last scenario. A SaaS company uses AWS (carved out). They commit to 99.9% uptime. They use GitHub for code changes, require MFA for all employees, and have a written Incident Response plan they test annually.",
    question: "Which of the following aligns correctly with the SOC 2 framework components?",
    choices: [
      { id: "a", text: "AWS is a CUEC, GitHub is a physical access control, MFA is an availability control.", isCorrect: false, feedback: "Completely mixed up." },
      { id: "b", text: "AWS is a Subservice Organization, 99.9% uptime is a Principal Service Commitment (DC2), MFA is a Logical Access control (CC6.1), and testing the IR plan meets CC7.4.", isCorrect: true, feedback: "Flawless victory! You have correctly mapped the operational reality to the SOC 2 and Description Criteria frameworks." },
      { id: "c", text: "Uptime is a Privacy criteria, IR plan is a Change Management criteria.", isCorrect: false, feedback: "Incorrect mapping." },
      { id: "d", text: "Using AWS means the company does not need a SOC 2 report.", isCorrect: false, feedback: "Incorrect. The SaaS company still operates logical controls, code deployments, and manages user data." }
    ],
    principle: "Systematic Review",
    principleSummary: "Applies SOC 2 framework components in context (CUECs, Subservices, Trust Services Criteria).",
    hint: "The system description is the map of your entire compliance landscape."
  }
];
