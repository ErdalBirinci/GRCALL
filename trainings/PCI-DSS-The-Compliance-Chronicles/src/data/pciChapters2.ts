import { Chapter } from '../types';

export const pciChaptersPart2: Chapter[] = [
  {
    id: 5,
    requirementNumber: 5,
    title: "Protect Against Malicious Software",
    shortDesc: "Protect systems from viruses and ransomware.",
    story: [
      { id: 1, character: 'villain', text: "I sent the user that phishing email. One click, and I will encrypt the entire network with ransomware!" },
      { id: 2, character: 'hero', text: "We have an active, up-to-date anti-virus solution on all systems. Furthermore, our users are trained against phishing attacks!" },
      { id: 3, character: 'narrator', text: "The anti-malware software instantly detects the threat and quarantines it." }
    ],
    learningContent: [
      "Rule 5: Protect All Systems and Networks from Malicious Software.",
      "Anti-Malware (Antivirus) solutions must be installed, active, and regularly updated on all systems.",
      "Continuous (real-time) scanning must be performed, or automatic scans scheduled at regular intervals.",
      "Anti-malware protections cannot be disabled or altered by users (without administrator approval).",
      "Organizations must implement anti-phishing mechanisms to protect users against phishing attacks."
    ],
    quiz: [
      {
        id: 1,
        question: "Which systems require anti-malware solutions?",
        options: ["Only Windows machines", "All system components, except those periodically evaluated as not at risk", "Only email servers", "Only employee laptops"],
        correctAnswer: 1,
        explanation: "Anti-malware must be deployed on all system components unless a periodic evaluation confirms they are not at risk."
      },
      {
        id: 2,
        question: "Can regular users disable the anti-malware software?",
        options: ["Yes, if it slows down their computer", "No, it cannot be disabled unless specifically authorized by management case-by-case", "Yes, during lunch breaks", "Only on Fridays"],
        correctAnswer: 1,
        explanation: "Anti-malware mechanisms cannot be disabled or altered by users unless authorized by management for a limited time."
      },
      {
        id: 3,
        question: "How should anti-malware solutions be updated?",
        options: ["Manually once a year", "Kept current via automatic updates", "When a virus is detected", "They don't need updates"],
        correctAnswer: 1,
        explanation: "The anti-malware solution must be kept current via automatic updates."
      },
      {
        id: 4,
        question: "What kind of scanning must the anti-malware solution perform?",
        options: ["Only when the user clicks 'Scan'", "Periodic scans AND active/real-time scans (or continuous behavioral analysis)", "Only boot-time scans", "Only scans of email attachments"],
        correctAnswer: 1,
        explanation: "The solution must perform periodic scans and active/real-time scans, or continuous behavioral analysis."
      },
      {
        id: 5,
        question: "What must be done for removable electronic media (like USB drives)?",
        options: ["Ban them entirely", "Perform automatic scans when inserted/connected", "Ask the user if it's safe", "Format them immediately"],
        correctAnswer: 1,
        explanation: "Anti-malware must perform automatic scans or behavioral analysis when removable media is inserted or logically mounted."
      },
      {
        id: 6,
        question: "What must be done with audit logs for anti-malware solutions?",
        options: ["Deleted to save space", "Enabled and retained", "Printed and stored", "Sent to the attacker"],
        correctAnswer: 1,
        explanation: "Audit logs for anti-malware solutions must be enabled and retained in accordance with Requirement 10.5.1."
      },
      {
        id: 7,
        question: "How does an entity prove a system is 'not at risk' for malware?",
        options: ["By assuming it is safe", "Through periodic evaluations documented in a targeted risk analysis", "Because it is a Mac", "Because it is in the cloud"],
        correctAnswer: 1,
        explanation: "Systems not at risk must be evaluated periodically to identify evolving threats and confirm they still don't need protection."
      },
      {
        id: 8,
        question: "What is the purpose of anti-phishing mechanisms?",
        options: ["To catch fish", "To detect and protect personnel against phishing attacks", "To encrypt emails", "To block all external emails"],
        correctAnswer: 1,
        explanation: "Anti-phishing mechanisms are deployed to detect and protect users from phishing attacks."
      },
      {
        id: 9,
        question: "What must an anti-malware solution be capable of doing to malware?",
        options: ["Only logging it", "Detecting, removing, blocking, or containing it", "Sending an email to the creator", "Renaming the file"],
        correctAnswer: 1,
        explanation: "The solution must detect all known types of malware and remove, block, or contain them."
      },
      {
        id: 10,
        question: "If anti-malware is disabled for a legitimate maintenance reason, what must happen?",
        options: ["It stays off forever", "It is authorized for a limited time period and additional security measures are implemented", "The network is shut down", "Nothing"],
        correctAnswer: 1,
        explanation: "Disabling requires management approval, a time limit, and additional security measures during that period."
      },
      {
        id: 11,
        question: "What is a common method for malware to enter a network?",
        options: ["Through clean air", "Via phishing emails or malicious links", "Through power cables", "By staring at the monitor"],
        correctAnswer: 1,
        explanation: "Malware often enters via business-approved activities like email (phishing) and internet use."
      },
      {
        id: 12,
        question: "What is a zero-day attack?",
        options: ["An attack that takes 0 days to resolve", "An attack exploiting a previously unknown vulnerability", "An attack at midnight", "A failed attack"],
        correctAnswer: 1,
        explanation: "Zero-day attacks exploit vulnerabilities before the vendor knows about them or can issue a patch."
      },
      {
        id: 13,
        question: "What does 'behavioral analysis' mean in the context of anti-malware?",
        options: ["Psychoanalyzing the user", "Monitoring software behavior for suspicious activities instead of relying solely on known signatures", "Checking the server's temperature", "Reviewing HR records"],
        correctAnswer: 1,
        explanation: "Behavioral analysis looks at what a program does (e.g., trying to encrypt all files) rather than just checking its code against a database of known viruses."
      },
      {
        id: 14,
        question: "Why must anti-malware logs be retained?",
        options: ["To slow down the disk", "To track the effectiveness of the mechanisms and analyze how malware entered", "To show employees they are being watched", "Because logs look cool"],
        correctAnswer: 1,
        explanation: "Logs allow entities to determine how malware entered the environment and track its activity."
      },
      {
        id: 15,
        question: "Which of the following is an example of an anti-phishing control?",
        options: ["Domain-based Message Authentication (DMARC)", "Adding more RAM", "Using a mechanical keyboard", "Unplugging the router"],
        correctAnswer: 0,
        explanation: "DMARC, SPF, and DKIM are technical controls that help stop phishers from spoofing domains."
      },
      {
        id: 16,
        question: "Can an organization rely ONLY on security awareness training to stop phishing?",
        options: ["Yes, training is enough", "No, automated technical mechanisms must also be in place to detect and protect against phishing", "Yes, if they train monthly", "No, they must ban email"],
        correctAnswer: 1,
        explanation: "Requirement 5.4.1 requires processes and automated mechanisms to detect and protect against phishing, alongside training."
      },
      {
        id: 17,
        question: "If an OS is currently not commonly targeted by malware, what must the entity do?",
        options: ["Uninstall all security software", "Periodically evaluate it for evolving malware threats", "Switch all servers to it", "Ignore it forever"],
        correctAnswer: 1,
        explanation: "Systems not at risk must be periodically evaluated to ensure they are still not at risk."
      },
      {
        id: 18,
        question: "What should be done with malware when it is detected?",
        options: ["It is forwarded to the CEO", "It is removed, blocked, or contained", "It is stored in the CDE", "It is ignored if it's small"],
        correctAnswer: 1,
        explanation: "Deployed solutions must remove, block, or contain all known types of malware."
      },
      {
        id: 19,
        question: "What is ransomware?",
        options: ["Software that makes your PC faster", "Malware that encrypts data and demands payment for the decryption key", "A type of firewall", "A secure protocol"],
        correctAnswer: 1,
        explanation: "Ransomware is a malicious software designed to block access to a computer system until a sum of money is paid."
      },
      {
        id: 20,
        question: "How does periodic scanning complement real-time scanning?",
        options: ["It doesn't", "It catches malware that was inactive or introduced before a signature was available", "It saves electricity", "It deletes old files"],
        correctAnswer: 1,
        explanation: "Periodic scans can identify malware that was present but inactive, or zero-day malware that real-time scans missed earlier."
      }
    ]
  },
  {
    id: 6,
    requirementNumber: 6,
    title: "Secure Software Development",
    shortDesc: "Develop applications without security vulnerabilities and patch systems.",
    story: [
      { id: 1, character: 'boss', text: "We released the new version of our app. It was very fast!" },
      { id: 2, character: 'villain', text: "Great! They didn't do any security testing. I will download the entire database with an SQL Injection attack." },
      { id: 3, character: 'hero', text: "Too late! Code reviews were done, critical patches were installed within 30 days, and we set up a Web Application Firewall (WAF)." }
    ],
    learningContent: [
      "Rule 6: Develop and Maintain Secure Systems and Software.",
      "All critical security patches must be installed within 1 month after release.",
      "In-house developed software must be written according to secure coding standards and must go through a Code Review before being released.",
      "Public-facing web applications must be continuously protected with a WAF (Web Application Firewall).",
      "Changes to the environment must go through a strict Change Control process."
    ],
    quiz: [
      {
        id: 1,
        question: "When a Critical or High-risk security patch is released, what is the maximum timeframe to install it?",
        options: ["Within 1 week", "Within 1 month (30 days)", "Within 3 months", "Wait until next year"],
        correctAnswer: 1,
        explanation: "Critical and high-risk security patches must be installed within one month of release."
      },
      {
        id: 2,
        question: "How often must lower-risk vulnerabilities be patched?",
        options: ["Never", "Within an appropriate timeframe determined by the entity's targeted risk analysis", "Within 30 days", "Within 10 days"],
        correctAnswer: 1,
        explanation: "All other patches must be installed within a timeframe determined by the entity's assessment of risk."
      },
      {
        id: 3,
        question: "What must happen to bespoke and custom software before being released to production?",
        options: ["It must be reviewed to identify and correct potential coding vulnerabilities (Code Review)", "It must be uploaded to public GitHub", "It must be compiled in debug mode", "Nothing"],
        correctAnswer: 0,
        explanation: "Software must be reviewed (manual or automated code review) prior to release."
      },
      {
        id: 4,
        question: "Who should perform a manual code review?",
        options: ["The original code author", "Individuals OTHER than the original author, knowledgeable in secure coding", "The CEO", "A customer"],
        correctAnswer: 1,
        explanation: "Code must be reviewed by individuals other than the originating code author."
      },
      {
        id: 5,
        question: "How must public-facing web applications be protected against attacks?",
        options: ["By hiding the URL", "By installing an automated technical solution like a WAF (Web Application Firewall) that continually detects and prevents attacks", "By disabling HTTP", "By checking logs once a month"],
        correctAnswer: 1,
        explanation: "A WAF or similar automated technical solution must be installed in front of public-facing web apps."
      },
      {
        id: 6,
        question: "What is an SQL Injection attack?",
        options: ["Injecting medicine into a server", "An attack that manipulates database queries via malicious input", "A network flood", "Stealing a physical hard drive"],
        correctAnswer: 1,
        explanation: "SQL injection is a common software attack that developers must prevent using secure coding techniques."
      },
      {
        id: 7,
        question: "What must the change control process include for all system component changes?",
        options: ["A party", "Reason, security impact documentation, approval, and testing", "Only a verbal agreement", "A tweet announcing the change"],
        correctAnswer: 1,
        explanation: "Changes must include the reason, security impact, approval, testing, and procedures to address failures."
      },
      {
        id: 8,
        question: "What is the rule regarding live PANs in pre-production/test environments?",
        options: ["They are great for realistic testing", "Live PANs are NOT used in pre-production environments (unless the environment is part of the CDE and fully protected)", "Use them if masked", "They can be used for 1 week"],
        correctAnswer: 1,
        explanation: "Live PANs must not be used in test/pre-production environments to avoid exposing real card data."
      },
      {
        id: 9,
        question: "What must be done with test data and test accounts before a system goes into production?",
        options: ["Leave them for future debugging", "Remove them", "Change their passwords", "Rename them"],
        correctAnswer: 1,
        explanation: "Test data and test accounts must be removed before the system goes into production."
      },
      {
        id: 10,
        question: "Why should roles and functions be separated between production and pre-production?",
        options: ["To spend more money", "To provide accountability so that only reviewed and approved changes are deployed", "To confuse developers", "To slow down releases"],
        correctAnswer: 1,
        explanation: "Separation of duties ensures that a developer cannot independently write, approve, and deploy code to production."
      },
      {
        id: 11,
        question: "What must software developers be trained on at least every 12 months?",
        options: ["Marketing strategies", "Secure software design and secure coding techniques", "How to type faster", "Hardware repair"],
        correctAnswer: 1,
        explanation: "Software development personnel must be trained on software security relevant to their job and languages."
      },
      {
        id: 12,
        question: "What must an entity maintain to manage third-party software vulnerabilities?",
        options: ["A list of employee names", "An inventory of bespoke/custom software and incorporated third-party components", "A physical safe", "A public forum"],
        correctAnswer: 1,
        explanation: "An inventory of software components is required to facilitate vulnerability and patch management."
      },
      {
        id: 13,
        question: "How are new security vulnerabilities identified?",
        options: ["Waiting to be hacked", "Using industry-recognized sources for vulnerability information (e.g., CERTs, CVEs)", "Guessing", "Reading a newspaper"],
        correctAnswer: 1,
        explanation: "Entities must use industry-recognized sources to identify new vulnerabilities."
      },
      {
        id: 14,
        question: "What is Cross-Site Scripting (XSS)?",
        options: ["Writing a script across two monitors", "An attack where malicious scripts are injected into trusted websites", "A firewall feature", "A secure protocol"],
        correctAnswer: 1,
        explanation: "XSS is a vulnerability that must be mitigated through secure coding techniques."
      },
      {
        id: 15,
        question: "What must a Web Application Firewall (WAF) be configured to do?",
        options: ["Allow all traffic to pass faster", "Either block web-based attacks or generate an alert that is immediately investigated", "Encrypt the database", "Translate languages"],
        correctAnswer: 1,
        explanation: "A WAF must detect and either block attacks or generate an alert for immediate investigation."
      },
      {
        id: 16,
        question: "What must be confirmed after a significant change is completed?",
        options: ["That all applicable PCI DSS requirements are still in place", "That the server is loud", "That everyone went home", "That the vendor was paid"],
        correctAnswer: 0,
        explanation: "Upon completion of a significant change, all applicable PCI DSS requirements must be confirmed to be in place."
      },
      {
        id: 17,
        question: "How should pre-production environments be separated from production?",
        options: ["They shouldn't be", "With a physical line on the floor", "The separation is enforced with access controls", "By using different monitor colors"],
        correctAnswer: 2,
        explanation: "Pre-production environments must be separated from production, enforced by access controls."
      },
      {
        id: 18,
        question: "What is the risk of using live PANs in a test environment?",
        options: ["The test might fail", "Test environments are often less secure, exposing real card data to compromise", "It uses too much memory", "The cards might expire"],
        correctAnswer: 1,
        explanation: "Pre-production environments often lack the strict controls of the CDE, making live data vulnerable."
      },
      {
        id: 19,
        question: "What must an entity do if a vulnerability scan identifies a critical vulnerability?",
        options: ["Patch it within 1 month", "Ignore it if it's on an internal server", "Wait for the annual review", "Uninstall the software completely"],
        correctAnswer: 0,
        explanation: "Critical vulnerabilities must be patched within one month of release."
      },
      {
        id: 20,
        question: "Why must test accounts be removed before production?",
        options: ["They take up too much hard drive space", "They often have weak, well-known passwords and excessive privileges, creating an easy target", "They cause software bugs", "They slow down the network"],
        correctAnswer: 1,
        explanation: "Test accounts are often insecure and provide an easy backdoor for attackers if left in production."
      }
    ]
  },
  {
    id: 7,
    requirementNumber: 7,
    title: "Need to Know Principle",
    shortDesc: "Grant users only enough privileges to do their jobs.",
    story: [
      { id: 1, character: 'boss', text: "I gave everyone in the company full database access. I thought it would speed up the work." },
      { id: 2, character: 'villain', text: "The intern's account was compromised! And yes, I can access all customer card records!" },
      { id: 3, character: 'hero', text: "I reconfigured access rights with Role-Based Access Control (RBAC). Now everyone only accesses data on a 'Need to Know' basis." }
    ],
    learningContent: [
      "Rule 7: Restrict Access to System Components and Cardholder Data by Business Need to Know.",
      "Access to critical data must be set to 'Deny All' by default.",
      "Access rights must be defined according to the personnel's role (Job Function), applying the 'Least Privilege' principle.",
      "Privileges must be approved by authorized personnel.",
      "All access must be reviewed periodically (every 6 months) to ensure it is still appropriate."
    ],
    quiz: [
      {
        id: 1,
        question: "What does the 'Least Privilege' principle mean?",
        options: ["Giving users all the privileges they want", "Administrators being able to access everything", "Granting users only the minimum level of access required to perform their job duties", "Giving access to no one"],
        correctAnswer: 2,
        explanation: "Least privilege ensures users only have the exact access they need to do their job, nothing more."
      },
      {
        id: 2,
        question: "What should the default setting for an access control system be?",
        options: ["Allow all", "Deny all", "Allow read-only", "Ask the administrator"],
        correctAnswer: 1,
        explanation: "Access control systems must be set to 'deny all' by default, requiring explicit permission to grant access."
      },
      {
        id: 3,
        question: "How often must user accounts and related access privileges be reviewed?",
        options: ["Once a year", "Every 6 months", "Only when someone is hired", "Never"],
        correctAnswer: 1,
        explanation: "All user accounts and privileges must be reviewed at least once every six months to ensure they remain appropriate."
      },
      {
        id: 4,
        question: "What is 'Need to Know'?",
        options: ["A gossip protocol", "Providing access to only the least amount of data needed to perform a job", "A training requirement", "A password sharing rule"],
        correctAnswer: 1,
        explanation: "Need to know restricts access to data unless it is absolutely necessary for a person's role."
      },
      {
        id: 5,
        question: "Who must approve the privileges assigned to a user?",
        options: ["The user themselves", "Authorized personnel (Management)", "The IT Helpdesk without verification", "The receptionist"],
        correctAnswer: 1,
        explanation: "Required privileges must be formally approved by authorized personnel."
      },
      {
        id: 6,
        question: "What should be done when an employee changes roles within the company?",
        options: ["They keep their old privileges and get new ones", "Their access rights are reviewed and adjusted to fit their new job function", "Their account is deleted", "Nothing"],
        correctAnswer: 1,
        explanation: "Access must be strictly based on current job classification and function."
      },
      {
        id: 7,
        question: "How should access to query databases containing cardholder data be restricted?",
        options: ["Available to all staff", "Via applications/programmatic methods based on roles, restricting direct unfiltered access", "No one can query it", "Only via USB"],
        correctAnswer: 1,
        explanation: "Direct, unfiltered (ad-hoc) query access to databases is prohibited except for authorized administrators."
      },
      {
        id: 8,
        question: "Do application and system accounts (service accounts) need their privileges restricted?",
        options: ["No, they always need root access", "Yes, they must be based on least privileges necessary for the operability of the system", "Only if they are on a Linux server", "Service accounts don't use privileges"],
        correctAnswer: 1,
        explanation: "System and application accounts must also be restricted using the least privilege principle."
      },
      {
        id: 9,
        question: "What happens if a user's privileges are found to be inappropriate during a 6-month review?",
        options: ["They get a warning", "The inappropriate access is addressed (revoked/modified)", "They are fired", "Nothing, it's just a review"],
        correctAnswer: 1,
        explanation: "Any inappropriate access identified during the review must be addressed immediately."
      },
      {
        id: 10,
        question: "Does Requirement 7 apply to third-party vendors accessing the CDE?",
        options: ["No, only employees", "Yes, it applies to all user accounts including third-party/vendor accounts", "Only if they ask for it", "Only for hardware vendors"],
        correctAnswer: 1,
        explanation: "Access controls and reviews apply to all accounts, including those of third-party vendors."
      },
      {
        id: 11,
        question: "What is Role-Based Access Control (RBAC)?",
        options: ["A video game genre", "Assigning access based on a user's role or job function rather than individually", "A physical lock", "A firewall rule"],
        correctAnswer: 1,
        explanation: "RBAC simplifies access management by tying permissions to job functions."
      },
      {
        id: 12,
        question: "If a user needs temporary admin access, what is the best practice?",
        options: ["Give them the admin password forever", "Grant it temporarily and review/revoke it when the task is complete", "Give them a new computer", "Share a generic admin account"],
        correctAnswer: 1,
        explanation: "Access should be strictly limited to what is needed, and revoked when no longer required."
      },
      {
        id: 13,
        question: "Why is 'Deny All' by default important?",
        options: ["It saves electricity", "It ensures no one is granted access unless a rule specifically allows it, preventing accidental exposure", "It is easier to program", "It stops viruses"],
        correctAnswer: 1,
        explanation: "Deny all ensures that any forgotten or unconfigured accounts do not automatically have access."
      },
      {
        id: 14,
        question: "What must management do after a 6-month access review?",
        options: ["Delete the logs", "Acknowledge that access remains appropriate", "Reboot the servers", "Change all passwords"],
        correctAnswer: 1,
        explanation: "Management must formally acknowledge that the reviewed access remains appropriate."
      },
      {
        id: 15,
        question: "Can an application account be used for interactive login by a human?",
        options: ["Yes, always", "No, interactive use is prevented unless needed for an exceptional circumstance and strictly managed", "Only by developers", "Yes, if it has MFA"],
        correctAnswer: 1,
        explanation: "Application/system accounts should not be used interactively. If an exception is needed, it must be approved, time-limited, and traceable."
      },
      {
        id: 16,
        question: "What is a 'service account'?",
        options: ["An account for customer service reps", "An account that executes processes or performs tasks on a computer system/application, not typically used by a human", "A bank account", "An account for the CEO"],
        correctAnswer: 1,
        explanation: "Service accounts are system/application accounts used for automated processes."
      },
      {
        id: 17,
        question: "Why should direct database queries be restricted?",
        options: ["To save CPU cycles", "To prevent users from bypassing application logic and accessing/modifying data directly", "Because SQL is hard to learn", "To prevent internet outages"],
        correctAnswer: 1,
        explanation: "Direct access allows users to bypass the application's built-in access controls and logging."
      },
      {
        id: 18,
        question: "If a user transfers to a completely different department, what should happen to their old access?",
        options: ["They keep it as a backup", "It must be revoked as it is no longer required for their new job function", "It is suspended for 30 days", "They share it with their replacement"],
        correctAnswer: 1,
        explanation: "Access must always map to the current job function."
      },
      {
        id: 19,
        question: "Who is responsible for determining 'Need to Know'?",
        options: ["The IT department alone", "Management and data owners who understand the business requirements", "The employee", "The firewall"],
        correctAnswer: 1,
        explanation: "Management and authorized personnel must define and approve what access is actually needed."
      },
      {
        id: 20,
        question: "What must be defined for an access control model?",
        options: ["Nothing, just use defaults", "Appropriate access depending on business needs, job classification, and least privileges", "A 100-page manual", "A complex mathematical formula"],
        correctAnswer: 1,
        explanation: "An access control model must be defined to grant access based on business needs, job function, and least privileges."
      }
    ]
  },
  {
    id: 8,
    requirementNumber: 8,
    title: "User Authentication",
    shortDesc: "Use MFA and assign unique IDs.",
    story: [
      { id: 1, character: 'villain', text: "I found the shared 'admin' password that everyone uses! They'll never know who logged in." },
      { id: 2, character: 'hero', text: "I banned shared accounts! Every user has a Unique ID. Also, Multi-Factor Authentication (MFA) is mandatory." },
      { id: 3, character: 'narrator', text: "Now, every action in the system is precisely recorded by who performed it." }
    ],
    learningContent: [
      "Rule 8: Identify Users and Authenticate Access to System Components.",
      "All users must be assigned a unique ID. Shared, generic accounts (e.g., 'admin', 'guest') must not be used.",
      "Multi-Factor Authentication (MFA) is mandatory for all non-console administrative access and all remote access to the CDE.",
      "MFA must include at least 2 of these 3 factors: Something you know (password), Something you have (token), Something you are (biometric).",
      "Passwords must be complex (min 12 chars), and sessions must lock after a 15-minute idle timeout."
    ],
    quiz: [
      {
        id: 1,
        question: "Which authentication method is mandatory for anyone accessing the CDE remotely?",
        options: ["Only a complex password", "MFA (Multi-Factor Authentication)", "IP address restriction", "Only Biometric authentication"],
        correctAnswer: 1,
        explanation: "MFA is mandatory for all remote access originating from outside the entity's network that could access the CDE."
      },
      {
        id: 2,
        question: "Why must every user have a unique ID?",
        options: ["To make them feel special", "To ensure accountability and traceability for every action performed on the system", "To increase password length", "To slow down logins"],
        correctAnswer: 1,
        explanation: "Unique IDs ensure that actions can be traced to a specific individual, preventing anonymous malicious activity."
      },
      {
        id: 3,
        question: "Can a generic account like 'root' or 'admin' be shared among the IT team?",
        options: ["Yes, it's standard practice", "No, shared or generic IDs are prohibited unless necessary for an exceptional circumstance and strictly controlled", "Yes, if the password is 20 characters long", "Only on weekends"],
        correctAnswer: 1,
        explanation: "Shared accounts prevent individual accountability and are only allowed in strictly controlled, exceptional cases."
      },
      {
        id: 4,
        question: "What must happen to a user's account immediately upon termination of employment?",
        options: ["It is kept active for 30 days", "It is immediately revoked/disabled", "The password is changed to 'password'", "It is given to their manager"],
        correctAnswer: 1,
        explanation: "Access for terminated users must be immediately revoked to prevent former employees from accessing the network."
      },
      {
        id: 5,
        question: "If an account has been inactive for 90 days, what must happen?",
        options: ["Send the user an email", "Remove or disable the account", "Nothing", "Reset the password"],
        correctAnswer: 1,
        explanation: "Inactive user accounts must be removed or disabled within 90 days of inactivity."
      },
      {
        id: 6,
        question: "What is the requirement for session idle timeouts?",
        options: ["Lock the session after 15 minutes of inactivity", "Lock after 1 hour", "Never lock", "Lock only on mobile devices"],
        correctAnswer: 0,
        explanation: "User sessions must be locked and require re-authentication after being idle for 15 minutes or less."
      },
      {
        id: 7,
        question: "What are the components of Multi-Factor Authentication (MFA)?",
        options: ["Two passwords", "Something you know, something you have, something you are (must use at least 2 different types)", "Username and Password", "Security question and password"],
        correctAnswer: 1,
        explanation: "MFA requires at least two DIFFERENT types of factors (know, have, are). Using two passwords is just two of the same factor."
      },
      {
        id: 8,
        question: "What is the minimum password length requirement?",
        options: ["6 characters", "8 characters", "12 characters (or 8 if the system doesn't support 12)", "20 characters"],
        correctAnswer: 2,
        explanation: "Passwords must be a minimum of 12 characters (or 8 if the system cannot support 12)."
      },
      {
        id: 9,
        question: "What must happen when a user types the wrong password too many times?",
        options: ["The computer shuts down", "The account is locked out after not more than 10 attempts", "They are prompted for a captcha", "Nothing"],
        correctAnswer: 1,
        explanation: "Invalid authentication attempts must be limited by locking out the ID after no more than 10 attempts."
      },
      {
        id: 10,
        question: "How long must an account remain locked out?",
        options: ["5 minutes", "A minimum of 30 minutes or until the user's identity is confirmed", "24 hours", "Forever"],
        correctAnswer: 1,
        explanation: "Lockout duration must be at least 30 minutes, or until an admin confirms the user's identity."
      },
      {
        id: 11,
        question: "Can a user reuse their old password?",
        options: ["Yes, after 1 month", "Yes, if it was a strong password", "No, they cannot use any of the last 4 passwords", "Only if they add a '1' to the end"],
        correctAnswer: 2,
        explanation: "Individuals are not allowed to submit a new password that is the same as any of the last four used."
      },
      {
        id: 12,
        question: "How should passwords/passphrases be transmitted and stored?",
        options: ["In cleartext", "Rendered unreadable using strong cryptography", "Encoded in Base64", "Written on paper"],
        correctAnswer: 1,
        explanation: "All authentication factors must be rendered unreadable during transmission and storage using strong cryptography."
      },
      {
        id: 13,
        question: "What must a user do the first time they log in with a new password assigned by an admin?",
        options: ["Keep it for 90 days", "Force change the password immediately", "Share it with their manager", "Write it down"],
        correctAnswer: 1,
        explanation: "Initial passwords must be unique and forced to be changed immediately after the first use."
      },
      {
        id: 14,
        question: "If a third-party vendor needs remote access for support, how should their account be managed?",
        options: ["Enabled 24/7", "Enabled only during the time period needed and disabled when not in use", "Given the same password as the CEO", "Not logged"],
        correctAnswer: 1,
        explanation: "Vendor remote access accounts must be enabled only when needed and disabled immediately after."
      },
      {
        id: 15,
        question: "Can a single MFA token be shared among multiple users?",
        options: ["Yes, to save money", "No, authentication factors must be assigned to an individual user and not shared", "Yes, if they work the same shift", "Only physical tokens can be shared"],
        correctAnswer: 1,
        explanation: "Factors like tokens or smart cards must be assigned to an individual to maintain accountability."
      },
      {
        id: 16,
        question: "Is using a password and an SMS code considered MFA?",
        options: ["No, SMS is banned", "Yes, password (know) and SMS sent to phone (have)", "No, they are both 'something you know'", "Only if the phone is encrypted"],
        correctAnswer: 1,
        explanation: "Yes, it uses two different factors (knowledge and possession). However, phishing-resistant MFA is encouraged."
      },
      {
        id: 17,
        question: "What must happen before modifying an authentication factor (like resetting a password)?",
        options: ["The user must send an email", "The user's identity must be verified", "The user must pay a fee", "The firewall must be disabled"],
        correctAnswer: 1,
        explanation: "User identity must be strictly verified (e.g., via security questions or a phone call) before resetting a password to prevent social engineering."
      },
      {
        id: 18,
        question: "How must passwords for application and system accounts be handled?",
        options: ["Hardcoded in the source code", "Not hardcoded in scripts or source code", "Written in a public config file", "Shared on Slack"],
        correctAnswer: 1,
        explanation: "Passwords for system/application accounts must not be hardcoded in scripts, config files, or source code."
      },
      {
        id: 19,
        question: "What must MFA systems be protected against?",
        options: ["Power outages", "Replay attacks and bypass attempts", "Loud noises", "Water damage"],
        correctAnswer: 1,
        explanation: "MFA systems must not be susceptible to replay attacks and cannot be bypassed by any users."
      },
      {
        id: 20,
        question: "If an entity uses ONLY single-factor authentication (passwords) for user access (where allowed), what must they do?",
        options: ["Nothing", "Change passwords every 90 days OR dynamically analyze security posture", "Change passwords every year", "Use a 5-character password"],
        correctAnswer: 1,
        explanation: "If passwords are the only factor, they must be changed at least every 90 days, or the account's security posture must be dynamically analyzed."
      }
    ]
  }
];
