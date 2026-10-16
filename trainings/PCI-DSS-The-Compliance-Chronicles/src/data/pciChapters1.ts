import { Chapter } from '../types';

export const pciChaptersPart1: Chapter[] = [
  {
    id: 1,
    requirementNumber: 1,
    title: "Network Security Controls",
    shortDesc: "Protect your network, make firewalls impenetrable!",
    story: [
      { id: 1, character: 'boss', text: "Our card data is completely exposed to the outside world! We urgently need a shield!" },
      { id: 2, character: 'villain', text: "Hehehe, infiltrating this network is child's play. All ports are wide open!" },
      { id: 3, character: 'hero', text: "Don't worry! I will block this malicious traffic by installing Network Security Controls!" },
      { id: 4, character: 'narrator', text: "Our hero quickly configures the firewalls and activates the 'Deny All' rule." }
    ],
    learningContent: [
      "Rule 1: Install and Maintain Network Security Controls (NSC).",
      "Network security controls, such as firewalls and routers, monitor network traffic and block unauthorized access.",
      "Connections between all system components and the cardholder data environment (CDE) must be restricted.",
      "Traffic from untrusted networks must be strictly filtered, allowing only business-justified communications.",
      "The default rule must always be 'Deny all traffic'."
    ],
    quiz: [
      {
        id: 1,
        question: "What should be the default rule for network security controls (e.g., Firewall)?",
        options: ["Allow all traffic", "Allow only known sources", "Deny all traffic that is not explicitly allowed", "Deny only outside working hours"],
        correctAnswer: 2,
        explanation: "Network security devices must be configured to deny all traffic that is not explicitly allowed ('deny all')."
      },
      {
        id: 2,
        question: "How should traffic entering and leaving the Cardholder Data Environment (CDE) be managed?",
        options: ["Only encrypted traffic should be allowed", "Only authorized and business-justified traffic should be allowed", "There should be no restrictions", "Only HTTP traffic should be allowed"],
        correctAnswer: 1,
        explanation: "All incoming and outgoing traffic must be restricted, allowing only authorized and business-justified traffic."
      },
      {
        id: 3,
        question: "What is required to be maintained to show all connections to the CDE?",
        options: ["A network diagram", "A user manual", "A password policy", "A physical map"],
        correctAnswer: 0,
        explanation: "An accurate network diagram must be maintained that shows all connections between the CDE and other networks."
      },
      {
        id: 4,
        question: "What must be maintained to show how cardholder data flows across systems?",
        options: ["Network diagram", "Data-flow diagram", "Firewall ruleset", "System inventory"],
        correctAnswer: 1,
        explanation: "An accurate data-flow diagram must be maintained that shows all account data flows across systems and networks."
      },
      {
        id: 5,
        question: "How often should configuration rulesets for Network Security Controls be reviewed?",
        options: ["Monthly", "Every 6 months", "Annually", "Only when a change occurs"],
        correctAnswer: 1,
        explanation: "Configurations of NSCs must be reviewed at least once every six months to confirm they are relevant and effective."
      },
      {
        id: 6,
        question: "What must be documented for every allowed service, protocol, and port?",
        options: ["The creator's name", "A business justification", "The source code", "The exact IP address"],
        correctAnswer: 1,
        explanation: "All services, protocols, and ports allowed must have a defined and documented business need/justification."
      },
      {
        id: 7,
        question: "Where should public-facing web servers be placed?",
        options: ["Directly in the CDE", "In a Demilitarized Zone (DMZ)", "On the internal corporate network", "On a standalone laptop"],
        correctAnswer: 1,
        explanation: "Public-facing services must be placed in a DMZ to separate them from the internal network and CDE."
      },
      {
        id: 8,
        question: "Can internal IP addresses be disclosed to the internet?",
        options: ["Yes, for debugging", "Yes, if encrypted", "No, disclosure must be limited to authorized parties", "Yes, it is required"],
        correctAnswer: 2,
        explanation: "The disclosure of internal IP addresses and routing information must be limited to only authorized parties (e.g., using NAT)."
      },
      {
        id: 9,
        question: "What is required between a wireless network and the CDE?",
        options: ["A Network Security Control (Firewall)", "A direct cable connection", "A switch", "An antivirus"],
        correctAnswer: 0,
        explanation: "NSCs must be installed between all wireless networks and the CDE, regardless of whether the wireless network is a CDE."
      },
      {
        id: 10,
        question: "How should unauthorized traffic (not explicitly allowed) be handled?",
        options: ["Logged and allowed", "Specifically denied", "Quarantined", "Redirected"],
        correctAnswer: 1,
        explanation: "All other traffic (not explicitly allowed) must be specifically denied."
      },
      {
        id: 11,
        question: "Which of the following is considered an untrusted network?",
        options: ["The CDE", "A network strictly isolated for payment processing", "The Internet", "A segmented database network"],
        correctAnswer: 2,
        explanation: "The Internet is a prime example of an open, untrusted network."
      },
      {
        id: 12,
        question: "What must be done when a change to network connections occurs?",
        options: ["Wait for the annual review", "Update the data-flow and network diagrams", "Restart the servers", "Nothing"],
        correctAnswer: 1,
        explanation: "Diagrams must be updated as needed upon changes to the environment."
      },
      {
        id: 13,
        question: "Are direct connections from the internet to the CDE database allowed?",
        options: ["Yes, if firewalled", "Yes, with a strong password", "No, direct access must be restricted", "Only for administrators"],
        correctAnswer: 2,
        explanation: "System components that store cardholder data must not be directly accessible from untrusted networks."
      },
      {
        id: 14,
        question: "What must be done for insecure protocols (e.g., FTP) if they are strictly required?",
        options: ["Use them anyway", "Document business justification and implement additional security features", "Hide the port", "Only use them at night"],
        correctAnswer: 1,
        explanation: "If insecure protocols are used, they must have a business justification and additional security features to mitigate the risk."
      },
      {
        id: 15,
        question: "What is the purpose of anti-spoofing measures?",
        options: ["To speed up the network", "To detect and block forged source IP addresses", "To encrypt traffic", "To monitor employees"],
        correctAnswer: 1,
        explanation: "Anti-spoofing measures are implemented to detect and block forged source IP addresses from entering the trusted network."
      },
      {
        id: 16,
        question: "How should personal/employee devices connecting to the CDE be managed?",
        options: ["They are not allowed", "They must have specific security controls actively running", "They need a static IP", "They don't need management"],
        correctAnswer: 1,
        explanation: "Computing devices that connect to both untrusted networks and the CDE must have active security controls to prevent threats."
      },
      {
        id: 17,
        question: "Who should approve changes to Network Security Control configurations?",
        options: ["Anyone", "Authorized parties via a change control process", "The CEO only", "The firewall vendor"],
        correctAnswer: 1,
        explanation: "All changes to network connections and NSC configurations must be approved and managed via a change control process."
      },
      {
        id: 18,
        question: "What should be done with NSC configuration files?",
        options: ["Stored on a public web server", "Secured from unauthorized access", "Deleted after use", "Printed and framed"],
        correctAnswer: 1,
        explanation: "Configuration files for NSCs must be secured from unauthorized access and kept consistent with active configurations."
      },
      {
        id: 19,
        question: "Can an out-of-scope network be considered trusted?",
        options: ["Yes, if it's in the same building", "Yes, if it's on the same subnet", "No, out-of-scope networks are untrusted", "Only if it has antivirus"],
        correctAnswer: 2,
        explanation: "If a network is out of scope for PCI DSS, it must be considered untrusted."
      },
      {
        id: 20,
        question: "What must stateful packet inspection firewalls do?",
        options: ["Allow all UDP traffic", "Only allow stateful responses to communications initiated from trusted networks", "Block all TCP traffic", "Ignore state"],
        correctAnswer: 1,
        explanation: "Inbound traffic must be restricted to authorized services and stateful responses to communications initiated from trusted networks."
      }
    ]
  },
  {
    id: 2,
    requirementNumber: 2,
    title: "Secure Configurations",
    shortDesc: "Change default passwords and harden systems.",
    story: [
      { id: 1, character: 'villain', text: "Great! They set up a new server and the admin password is still 'admin'. I'm in!" },
      { id: 2, character: 'hero', text: "I can't allow this! We must immediately change the default settings of every new system installed." },
      { id: 3, character: 'narrator', text: "System components are configured according to secure standards. The bad guy stays out." }
    ],
    learningContent: [
      "Rule 2: Apply Secure Configurations to All System Components.",
      "CHANGE vendor-supplied default passwords and accounts before connecting devices to the network.",
      "Only necessary services, protocols, and features should be active. Disable everything unnecessary.",
      "System hardening procedures aligned with industry standards (e.g., CIS, NIST) must be applied.",
      "One primary function per server to prevent differing security levels from affecting each other."
    ],
    quiz: [
      {
        id: 1,
        question: "What is the first thing to do when a new server or software is installed?",
        options: ["Connect it to the internet", "Enable all features", "Change vendor-supplied default passwords", "Backup the server"],
        correctAnswer: 2,
        explanation: "Vendor default passwords are well known. Changing them is the first step before deployment."
      },
      {
        id: 2,
        question: "How many primary functions should a server typically have?",
        options: ["As many as it can handle", "Only one (e.g., web server OR database server)", "At least three", "Depends on the RAM"],
        correctAnswer: 1,
        explanation: "Only one primary function should exist on a system component to prevent functions with differing security levels from co-existing."
      },
      {
        id: 3,
        question: "What should be done with unnecessary services, protocols, and daemons?",
        options: ["Leave them running just in case", "Remove or disable them", "Hide them", "Rename them"],
        correctAnswer: 1,
        explanation: "Only necessary services are enabled, and all unnecessary functionality is removed or disabled."
      },
      {
        id: 4,
        question: "What must be used when encrypting non-console administrative access?",
        options: ["Telnet", "Strong cryptography (e.g., SSH, VPN)", "Base64 encoding", "HTTP"],
        correctAnswer: 1,
        explanation: "All non-console administrative access must be encrypted using strong cryptography."
      },
      {
        id: 5,
        question: "When should secure configuration standards be updated?",
        options: ["Never", "Every 5 years", "As new vulnerability issues are identified", "Only when hardware fails"],
        correctAnswer: 2,
        explanation: "Configuration standards must be updated as new vulnerability issues are identified."
      },
      {
        id: 6,
        question: "If a vendor default account is not going to be used, what should be done?",
        options: ["Change the password to 'password'", "Leave it as is", "Remove or disable the account", "Share it with the team"],
        correctAnswer: 2,
        explanation: "If the vendor default account will not be used, the account must be removed or disabled."
      },
      {
        id: 7,
        question: "What must be documented for all insecure services, protocols, or daemons present?",
        options: ["Source code", "Business justification and additional security features", "The IP address", "The installation date"],
        correctAnswer: 1,
        explanation: "If insecure services are present, business justification and additional security features reducing the risk must be documented."
      },
      {
        id: 8,
        question: "Where should system configuration standards be derived from?",
        options: ["Wikipedia", "Industry-accepted system hardening standards (e.g., CIS, NIST)", "Internal guessing", "Social media"],
        correctAnswer: 1,
        explanation: "Configuration standards must be consistent with industry-accepted system hardening standards."
      },
      {
        id: 9,
        question: "Which of the following is considered an insecure protocol?",
        options: ["SSH", "IPSec", "Telnet", "TLS 1.3"],
        correctAnswer: 2,
        explanation: "Telnet sends data in cleartext and is considered an insecure protocol."
      },
      {
        id: 10,
        question: "What must be done to default wireless encryption keys?",
        options: ["Keep them", "Change them at installation", "Publish them", "Encrypt them with DES"],
        correctAnswer: 1,
        explanation: "All wireless vendor defaults, including encryption keys and passwords, must be changed at installation."
      },
      {
        id: 11,
        question: "How should system security parameters be configured?",
        options: ["To maximize performance over security", "To prevent misuse", "Using default settings", "Randomly"],
        correctAnswer: 1,
        explanation: "System security parameters must be configured to prevent misuse."
      },
      {
        id: 12,
        question: "Are default SNMP strings allowed?",
        options: ["Yes", "No, they must be changed", "Only for internal networks", "Only on routers"],
        correctAnswer: 1,
        explanation: "SNMP defaults are security-related wireless/network vendor defaults and must be changed."
      },
      {
        id: 13,
        question: "Can functions with differing security levels exist on the same server?",
        options: ["Yes, without restrictions", "No, never", "Yes, if they are isolated from each other", "Only if it is a Linux server"],
        correctAnswer: 2,
        explanation: "Primary functions with differing security levels must be isolated from each other or secured to the highest security need."
      },
      {
        id: 14,
        question: "Who must approve the use of insecure protocols?",
        options: ["No one", "Management, accompanied by a business justification", "The IT helpdesk", "The software vendor"],
        correctAnswer: 1,
        explanation: "Insecure protocols must have documented business justification and risk-reducing security features."
      },
      {
        id: 15,
        question: "What is the purpose of system hardening?",
        options: ["To make the server physically heavier", "To reduce the attack surface by disabling unnecessary features", "To increase CPU speed", "To install more software"],
        correctAnswer: 1,
        explanation: "Hardening reduces the attack surface by removing or disabling unnecessary services, protocols, and accounts."
      },
      {
        id: 16,
        question: "What should be done before a system is connected to a production environment?",
        options: ["Format the hard drive", "Apply secure configuration standards", "Create a default admin account", "Disable the firewall"],
        correctAnswer: 1,
        explanation: "Configuration standards must be applied when new systems are configured and before connecting to production."
      },
      {
        id: 17,
        question: "Does Requirement 2 apply to virtual machines and containers?",
        options: ["No, only physical servers", "Yes, all system components", "Only if they run Windows", "Only if they are in the cloud"],
        correctAnswer: 1,
        explanation: "Requirement 2 applies to ALL system components, including virtual machines and containers."
      },
      {
        id: 18,
        question: "What is an example of non-console administrative access?",
        options: ["Typing on the server's physical keyboard", "Using SSH from a laptop to manage the server", "Looking at the server monitor", "Rebooting the server physically"],
        correctAnswer: 1,
        explanation: "Non-console access refers to remote or network-based access, such as SSH or RDP."
      },
      {
        id: 19,
        question: "What must happen if a vendor default account will be used?",
        options: ["Keep the default password", "Change the default password to meet strong password requirements", "Share it with everyone", "Disable it"],
        correctAnswer: 1,
        explanation: "If the account will be used, the default password must be changed per password requirements."
      },
      {
        id: 20,
        question: "Which of the following helps to identify unnecessary services?",
        options: ["Guessing", "A documented list of necessary services, protocols, and daemons", "Leaving them all on and waiting for an attack", "Asking the vendor"],
        correctAnswer: 1,
        explanation: "Necessary services must be identified and documented, so all others can be removed or disabled."
      }
    ]
  },
  {
    id: 3,
    requirementNumber: 3,
    title: "Protect Stored Account Data",
    shortDesc: "Secure card data to make it unreadable.",
    story: [
      { id: 1, character: 'boss', text: "Our database has been leaked! All credit card numbers were stolen in cleartext!" },
      { id: 2, character: 'villain', text: "I'm rich! Thousands of card numbers and security codes (CVV) are now mine." },
      { id: 3, character: 'hero', text: "Wait a minute! We protect this data using Encryption. Also, CVV can NEVER be stored!" }
    ],
    learningContent: [
      "Rule 3: Protect Stored Account Data.",
      "When storing Cardholder Data (PAN), it must be rendered unreadable using encryption, hashing, truncation, or tokenization.",
      "Sensitive Authentication Data (SAD) - e.g., CVV, Track data, PIN - can NEVER BE STORED after authorization.",
      "Cryptographic keys must be strongly protected, separated from data, and changed regularly.",
      "Do not store data unless necessary. Define retention policies and securely delete when no longer needed."
    ],
    quiz: [
      {
        id: 1,
        question: "Which data can NEVER be stored after the authorization process?",
        options: ["Cardholder Name", "Expiration Date", "Sensitive Authentication Data (CVV, PIN, Track Data)", "Masked PAN"],
        correctAnswer: 2,
        explanation: "SAD (Sensitive Authentication Data) must never be stored after authorization, even if encrypted."
      },
      {
        id: 2,
        question: "How must the Primary Account Number (PAN) be stored?",
        options: ["In cleartext", "Rendered unreadable (e.g., encryption, truncation, hashing)", "Encoded in Base64", "Hidden in a text file"],
        correctAnswer: 1,
        explanation: "PAN must be rendered unreadable anywhere it is stored."
      },
      {
        id: 3,
        question: "What is Truncation?",
        options: ["Encrypting the data", "Removing a segment of PAN data so only a portion is stored", "Replacing the PAN with a token", "Hashing the PAN"],
        correctAnswer: 1,
        explanation: "Truncation renders a PAN unreadable by permanently removing a segment of the PAN data."
      },
      {
        id: 4,
        question: "When displaying the PAN, what is the maximum number of digits that can be shown?",
        options: ["The full PAN", "First 6 and last 4 (BIN and last four)", "First 4 only", "Last 6 only"],
        correctAnswer: 1,
        explanation: "PAN must be masked when displayed, showing a maximum of the BIN and last four digits."
      },
      {
        id: 5,
        question: "What must be defined for stored account data?",
        options: ["A public access link", "A data retention and disposal policy", "A monetization plan", "A backup plain-text file"],
        correctAnswer: 1,
        explanation: "Data storage must be kept to a minimum through data retention and disposal policies."
      },
      {
        id: 6,
        question: "What must be done with data that has exceeded its retention period?",
        options: ["Archived indefinitely", "Securely deleted or rendered unrecoverable", "Sold to third parties", "Moved to a public folder"],
        correctAnswer: 1,
        explanation: "Data exceeding its retention period must be securely deleted or rendered unrecoverable."
      },
      {
        id: 7,
        question: "How must cryptographic keys used to protect PAN be stored?",
        options: ["In the same table as the PAN", "Securely and separately from the data-encrypting keys", "In a public GitHub repo", "On a sticky note"],
        correctAnswer: 1,
        explanation: "Keys must be stored securely and separately from the data they protect."
      },
      {
        id: 8,
        question: "Can the CVV code be stored before authorization?",
        options: ["No, never", "Yes, temporarily until authorization is complete", "Yes, indefinitely", "Yes, if encrypted"],
        correctAnswer: 1,
        explanation: "SAD can be temporarily stored only prior to completion of authorization, and then must be deleted."
      },
      {
        id: 9,
        question: "What is required if disk-level encryption is used?",
        options: ["Nothing else is needed", "It must be managed with separate logical access controls independent of the OS", "It can only be used on Windows", "It replaces the need for network security"],
        correctAnswer: 1,
        explanation: "Disk-level encryption must have logical access managed independently of native OS authentication."
      },
      {
        id: 10,
        question: "Who should have access to cleartext cryptographic key components?",
        options: ["All employees", "The fewest number of custodians necessary", "Only the CEO", "Third-party vendors"],
        correctAnswer: 1,
        explanation: "Access to cleartext key components is restricted to the fewest number of custodians necessary."
      },
      {
        id: 11,
        question: "What must be done when a cryptographic key reaches the end of its cryptoperiod?",
        options: ["Renew it for another 10 years", "Retire, replace, or destroy it", "Publish it", "Ignore it"],
        correctAnswer: 1,
        explanation: "Keys must be replaced and retired/destroyed at the end of their defined cryptoperiod."
      },
      {
        id: 12,
        question: "What is the requirement for manual cleartext cryptographic key management operations?",
        options: ["Done by one person quickly", "Must use split knowledge and dual control", "Done over unencrypted email", "Done by interns"],
        correctAnswer: 1,
        explanation: "Manual cleartext key management must use split knowledge and dual control."
      },
      {
        id: 13,
        question: "If an entity stores both a truncated PAN and a hashed PAN, what must be ensured?",
        options: ["They are stored in the same row", "They cannot be correlated to reconstruct the original PAN", "They are identical", "They are public"],
        correctAnswer: 1,
        explanation: "Additional controls must be in place so different versions cannot be correlated to reconstruct the PAN."
      },
      {
        id: 14,
        question: "What must an entity do if they suspect a cryptographic key is compromised?",
        options: ["Wait for the next rotation", "Retire or replace it immediately", "Keep using it but monitor closely", "Tell the attackers to stop"],
        correctAnswer: 1,
        explanation: "Keys suspected of compromise must be retired, replaced, or destroyed."
      },
      {
        id: 15,
        question: "Are issuers allowed to store Sensitive Authentication Data (SAD)?",
        options: ["No, never", "Yes, if they have a legitimate issuing business need and it is secured", "Yes, without any restrictions", "Only CVV, but not PIN"],
        correctAnswer: 1,
        explanation: "Issuers can store SAD if there is a legitimate business need and it is encrypted."
      },
      {
        id: 16,
        question: "What must key custodians formally do?",
        options: ["Sign a non-compete", "Acknowledge that they understand and accept their key-custodian responsibilities", "Memorize the keys", "Work 24/7"],
        correctAnswer: 1,
        explanation: "Custodians must formally acknowledge their responsibilities in writing or electronically."
      },
      {
        id: 17,
        question: "What happens if a PAN is found outside the CDE where it is not expected?",
        options: ["Ignore it", "Initiate incident response procedures to delete or migrate it", "Copy it to a flash drive", "Email it to the admin"],
        correctAnswer: 1,
        explanation: "Incident response procedures must be initiated to securely delete or migrate the unexpected PAN."
      },
      {
        id: 18,
        question: "Can an entity use WEP for wireless encryption?",
        options: ["Yes", "No, it is not strong cryptography", "Only for guest networks", "Yes, if hidden"],
        correctAnswer: 1,
        explanation: "WEP is a weak protocol and does not meet the definition of strong cryptography."
      },
      {
        id: 19,
        question: "What is an index token?",
        options: ["A bitcoin", "A random value from a table corresponding to a PAN", "An encrypted PAN", "A hashed PIN"],
        correctAnswer: 1,
        explanation: "Index tokens can be used to render PAN unreadable by replacing it with a random surrogate value."
      },
      {
        id: 20,
        question: "How often must the data retention policy be verified to ensure data is deleted?",
        options: ["Weekly", "At least once every 3 months", "Every 5 years", "Never"],
        correctAnswer: 1,
        explanation: "A process must verify at least once every three months that data exceeding retention is securely deleted."
      }
    ]
  },
  {
    id: 4,
    requirementNumber: 4,
    title: "Strong Cryptography During Transmission",
    shortDesc: "Encrypt data transmission over open networks.",
    story: [
      { id: 1, character: 'villain', text: "I'm listening (sniffing) the traffic over public Wi-Fi. Let's see whose card information is flying around unencrypted..." },
      { id: 2, character: 'hero', text: "You're trying in vain! All card data transmissions are encrypted with strong cryptography." },
      { id: 3, character: 'narrator', text: "Data flows through secure tunnels over untrusted networks, hidden from malicious eyes." }
    ],
    learningContent: [
      "Rule 4: Protect Cardholder Data with Strong Cryptography During Transmission Over Open, Public Networks.",
      "Strong encryption protocols (e.g., current TLS) must be used when transmitting PAN over untrusted networks.",
      "When sending PAN via end-user messaging technologies (Email, instant messaging, SMS, etc.), the data must always be strongly encrypted.",
      "Old and weak protocols (SSL, TLS 1.0/1.1) must not be used."
    ],
    quiz: [
      {
        id: 1,
        question: "How must PAN be transmitted over open, public networks?",
        options: ["In cleartext", "Using strong cryptography and secure protocols", "Using Base64 encoding", "Compressed as a ZIP file"],
        correctAnswer: 1,
        explanation: "PAN must be encrypted with strong cryptography during transmission over open, public networks."
      },
      {
        id: 2,
        question: "Which of the following is an example of an open, public network?",
        options: ["A secure internal VLAN", "The Internet", "A direct crossover cable", "A closed local area network (LAN)"],
        correctAnswer: 1,
        explanation: "The Internet and wireless networks are considered open, public networks."
      },
      {
        id: 3,
        question: "Can PAN be sent unencrypted via email or SMS?",
        options: ["Yes, if the customer requests it", "No, it must be secured with strong cryptography", "Yes, but only internally", "Only via SMS"],
        correctAnswer: 1,
        explanation: "PAN must be secured with strong cryptography whenever it is sent via end-user messaging technologies like email or SMS."
      },
      {
        id: 4,
        question: "What must be verified regarding the certificates used for transmission?",
        options: ["That they are self-signed by anyone", "That they are trusted, valid, and not expired or revoked", "That they are free", "That they use MD5"],
        correctAnswer: 1,
        explanation: "Only trusted keys and certificates that are valid, not expired, and not revoked must be accepted."
      },
      {
        id: 5,
        question: "Can a system fallback to an insecure protocol version?",
        options: ["Yes, for compatibility", "No, fallback to insecure versions must not be supported", "Yes, if the user is on an old browser", "Only during weekends"],
        correctAnswer: 1,
        explanation: "The protocol in use must not support fallback to, or use of, insecure versions or algorithms."
      },
      {
        id: 6,
        question: "What must be maintained for trusted keys and certificates?",
        options: ["A public broadcast", "An inventory", "A printed catalog", "Nothing"],
        correctAnswer: 1,
        explanation: "An inventory of the entity's trusted keys and certificates used to protect PAN during transmission must be maintained."
      },
      {
        id: 7,
        question: "Are SSL and early TLS considered strong cryptography?",
        options: ["Yes", "No, they are insecure and must not be used (with limited exceptions for existing POS terminals)", "Only TLS 1.0 is safe", "Yes, if used with a VPN"],
        correctAnswer: 1,
        explanation: "SSL and early TLS have known vulnerabilities and do not meet the definition of strong cryptography."
      },
      {
        id: 8,
        question: "How should wireless networks transmitting PAN be configured?",
        options: ["Open to the public", "Using industry best practices to implement strong cryptography for authentication and transmission", "With WEP encryption", "Without a password"],
        correctAnswer: 1,
        explanation: "Wireless networks transmitting PAN must use strong cryptography for authentication and transmission."
      },
      {
        id: 9,
        question: "If an entity receives an unsolicited PAN via an unencrypted email, what should they do?",
        options: ["Reply with the PAN included", "Securely delete it or bring the channel into PCI DSS scope", "Forward it to the team", "Print it out"],
        correctAnswer: 1,
        explanation: "Unsolicited PAN over insecure channels must be securely deleted, or the channel must be secured and brought into scope."
      },
      {
        id: 10,
        question: "What defines 'strong cryptography'?",
        options: ["ROT13", "Base64", "Industry-tested algorithms with minimum 112-bits effective key strength", "A 4-digit PIN"],
        correctAnswer: 2,
        explanation: "Strong cryptography uses industry-tested algorithms (like AES-256, RSA-2048) with adequate key lengths."
      },
      {
        id: 11,
        question: "What is an example of an end-user messaging technology?",
        options: ["IPSec VPN", "Instant Messaging / Chat", "BGP Routing", "Fiber optic cable"],
        correctAnswer: 1,
        explanation: "End-user messaging technologies include Email, Instant Messaging, SMS, and Chat."
      },
      {
        id: 12,
        question: "Why is it important to prevent fallback to older protocols?",
        options: ["It saves bandwidth", "Attackers can force a downgrade attack to exploit vulnerabilities in older protocols", "It looks more modern", "Older protocols are too fast"],
        correctAnswer: 1,
        explanation: "Downgrade attacks force systems to use older, vulnerable protocols, which attackers can then exploit."
      },
      {
        id: 13,
        question: "Who manages the inventory of certificates?",
        options: ["The customer", "The entity protecting the PAN", "The payment brand", "The ISP"],
        correctAnswer: 1,
        explanation: "The assessed entity is responsible for maintaining an inventory of its trusted keys and certificates."
      },
      {
        id: 14,
        question: "What should be done if a certificate used for PAN transmission expires?",
        options: ["Keep using it, it still encrypts", "It must not be accepted; only valid certificates are allowed", "Pay a fine", "Switch to cleartext"],
        correctAnswer: 1,
        explanation: "Certificates must be confirmed as valid and not expired or revoked."
      },
      {
        id: 15,
        question: "Does Requirement 4 apply to data at rest (stored data)?",
        options: ["Yes", "No, it applies to data in transmission", "Only on Tuesdays", "Yes, but only on USB drives"],
        correctAnswer: 1,
        explanation: "Requirement 4 specifically covers protecting data during transmission over open, public networks. Requirement 3 covers stored data."
      },
      {
        id: 16,
        question: "Can an entity use self-signed certificates?",
        options: ["No, never", "Yes, if issued by an internal CA, verified, and not expired", "Yes, but only for the internet", "Yes, without any verification"],
        correctAnswer: 1,
        explanation: "Self-signed certificates can be acceptable if issued by an internal CA and properly verified by the organization."
      },
      {
        id: 17,
        question: "What is the primary risk of sending PAN over an open network?",
        options: ["The file gets too large", "Malicious individuals can easily intercept and divert the data", "It consumes too much power", "The network will crash"],
        correctAnswer: 1,
        explanation: "Open networks are easily accessible to attackers who can use packet sniffers to intercept cleartext data."
      },
      {
        id: 18,
        question: "Is Bluetooth considered a public/untrusted network for PCI DSS?",
        options: ["No, it's short range", "Yes, wireless technologies including Bluetooth are considered open/public networks", "Only in cars", "No, it's perfectly safe"],
        correctAnswer: 1,
        explanation: "Wireless technologies, including Wi-Fi, Bluetooth, and cellular, are considered open, public networks."
      },
      {
        id: 19,
        question: "What is the consequence of not maintaining an inventory of certificates?",
        options: ["You save storage space", "You may miss expired certificates or fail to respond to vulnerabilities in encryption software", "Your network speeds up", "Nothing"],
        correctAnswer: 1,
        explanation: "An inventory enables an entity to respond quickly to vulnerabilities and track expiry dates."
      },
      {
        id: 20,
        question: "How should an entity handle a customer requesting their PAN via chat?",
        options: ["Send it immediately", "Do not send it in cleartext; use a secure, strongly encrypted method or decline the request", "Send it with spaces between numbers", "Send half in chat, half in email"],
        correctAnswer: 1,
        explanation: "PAN must be secured with strong cryptography whenever sent via end-user messaging technologies, regardless of who requests it."
      }
    ]
  }
];
