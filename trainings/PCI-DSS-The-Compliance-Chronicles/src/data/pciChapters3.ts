import { Chapter } from '../types';

export const pciChaptersPart3: Chapter[] = [
  {
    id: 9,
    requirementNumber: 9,
    title: "Restrict Physical Access",
    shortDesc: "Lock server rooms and paper-based card data.",
    story: [
      { id: 1, character: 'villain', text: "I disguised myself as a courier and no one asked for my ID. I walked right into the data center!" },
      { id: 2, character: 'hero', text: "Stop right there! All visitors are registered, wear badges, and are escorted." },
      { id: 3, character: 'narrator', text: "The security guard throws the intruder out." }
    ],
    learningContent: [
      "Rule 9: Restrict Physical Access to Cardholder Data.",
      "Physical access to rooms housing servers and sensitive areas must be strictly controlled (Cameras, Card readers).",
      "Visitors must be identified, badged, and escorted at all times.",
      "Physical media containing card data must be securely stored and securely destroyed when no longer needed.",
      "Point-of-sale (POS) devices must be protected from tampering and unauthorized substitution (skimming)."
    ],
    quiz: [
      {
        id: 1,
        question: "What should be done with paper documents containing cardholder data when they are no longer needed?",
        options: ["Thrown in the recycling bin", "Thrown in the regular trash", "Cross-cut shredded, incinerated, or pulped", "Moved to storage"],
        correctAnswer: 2,
        explanation: "Physical materials containing card data must be securely destroyed so they cannot be reconstructed."
      },
      {
        id: 2,
        question: "How should access to sensitive areas (like a data center) be monitored?",
        options: ["By trusting employees", "With video cameras or physical access control mechanisms", "By keeping the door open", "By writing down names on a notepad"],
        correctAnswer: 1,
        explanation: "Entry and exit points to sensitive areas must be monitored with video cameras or physical access controls."
      },
      {
        id: 3,
        question: "How long must physical access monitoring data (e.g., video camera footage) be stored?",
        options: ["1 week", "1 month", "At least 3 months", "1 year"],
        correctAnswer: 2,
        explanation: "Collected data from video cameras and physical access controls must be stored for at least three months."
      },
      {
        id: 4,
        question: "What is required for visitors entering a sensitive area?",
        options: ["They can roam freely", "They must be authorized, clearly identified with a badge, and escorted at all times", "They just need to sign a log", "They must leave their phone outside"],
        correctAnswer: 1,
        explanation: "Visitors must be authorized before entering, escorted at all times, and given a visible badge."
      },
      {
        id: 5,
        question: "What must happen to a visitor's badge when they leave?",
        options: ["They can keep it as a souvenir", "It must be surrendered or deactivated", "It is mailed back later", "Nothing"],
        correctAnswer: 1,
        explanation: "Visitor badges must be surrendered or deactivated before visitors leave the facility or upon expiration."
      },
      {
        id: 6,
        question: "What information must a visitor log contain?",
        options: ["Only their name", "Visitor's name, organization, date, time, and name of personnel authorizing access", "Their social security number", "Their email address"],
        correctAnswer: 1,
        explanation: "Visitor logs must maintain a physical record including name, firm, date, time, and authorizing personnel."
      },
      {
        id: 7,
        question: "How long must visitor logs be retained?",
        options: ["1 week", "1 month", "At least 3 months", "1 year"],
        correctAnswer: 2,
        explanation: "Visitor logs must be retained for at least three months."
      },
      {
        id: 8,
        question: "How must offline media backups containing cardholder data be stored?",
        options: ["On the IT manager's desk", "In a secure location", "In the breakroom", "In an unlocked cabinet"],
        correctAnswer: 1,
        explanation: "Offline media backups must be stored in a secure location, preferably an off-site facility."
      },
      {
        id: 9,
        question: "What is the requirement for transporting media containing cardholder data outside the facility?",
        options: ["Use regular mail", "Media must be logged, tracked, and sent by a secured courier", "Give it to an intern to carry", "It cannot leave the facility"],
        correctAnswer: 1,
        explanation: "Media sent outside must be logged and sent via a secured courier or delivery method that can be accurately tracked."
      },
      {
        id: 10,
        question: "Who must approve the movement of media containing cardholder data outside the facility?",
        options: ["The security guard", "Management", "Any employee", "The courier"],
        correctAnswer: 1,
        explanation: "Management must approve all media with cardholder data that is moved outside the facility."
      },
      {
        id: 11,
        question: "How often must inventories of electronic media with cardholder data be conducted?",
        options: ["Daily", "Monthly", "At least once every 12 months", "Never"],
        correctAnswer: 2,
        explanation: "Inventories of electronic media must be conducted at least annually."
      },
      {
        id: 12,
        question: "What is 'skimming' in the context of POI devices?",
        options: ["Reading a document quickly", "Attaching a physical device to illegitimately capture information from a payment card", "Stealing the whole terminal", "Hacking via Wi-Fi"],
        correctAnswer: 1,
        explanation: "Skimming involves tampering with or substituting a card reader to steal card data."
      },
      {
        id: 13,
        question: "What must be maintained for all Point-of-Interaction (POI) devices?",
        options: ["A daily cleaning schedule", "An up-to-date list including make, model, location, and serial number", "A photo of the cashier", "A dedicated IP address"],
        correctAnswer: 1,
        explanation: "An up-to-date list of POI devices is required to track devices and identify missing ones."
      },
      {
        id: 14,
        question: "What must personnel do with POI device surfaces?",
        options: ["Paint them", "Periodically inspect them to detect tampering and unauthorized substitution", "Hide them from customers", "Wrap them in plastic"],
        correctAnswer: 1,
        explanation: "POI devices must be periodically inspected for skimmers, broken casings, or suspicious attachments."
      },
      {
        id: 15,
        question: "What should personnel in POI environments be trained to do?",
        options: ["Fix broken terminals", "Verify the identity of third-party repair personnel and be aware of suspicious behavior", "Process refunds without approval", "Ignore the terminals"],
        correctAnswer: 1,
        explanation: "Personnel must be trained to verify repairmen, ensure devices aren't swapped, and report suspicious behavior."
      },
      {
        id: 16,
        question: "How should publicly accessible network jacks be managed?",
        options: ["Labeled clearly", "Physical and/or logical controls implemented to restrict their use", "Painted red", "Available to everyone for free Wi-Fi"],
        correctAnswer: 1,
        explanation: "Access to network jacks in public areas must be restricted to prevent unauthorized individuals from plugging into the network."
      },
      {
        id: 17,
        question: "What must happen to consoles in sensitive areas when not in use?",
        options: ["Left on for updates", "Restricted via locking", "Turned off completely", "Covered with a cloth"],
        correctAnswer: 1,
        explanation: "Access to consoles in sensitive areas must be restricted via locking when not in use to prevent unauthorized access."
      },
      {
        id: 18,
        question: "What is a 'sensitive area'?",
        options: ["The cafeteria", "Any area that houses systems considered critical to the CDE, such as server rooms", "The parking lot", "The customer restroom"],
        correctAnswer: 1,
        explanation: "Sensitive areas are subsets of the CDE that house critical systems or aggregate cardholder data."
      },
      {
        id: 19,
        question: "How should electronic media be destroyed?",
        options: ["Thrown in the trash", "Deleted using the OS 'delete' function", "Rendered unrecoverable (e.g., secure wiping, degaussing, or physical shredding)", "Buried"],
        correctAnswer: 2,
        explanation: "Electronic media must be destroyed such that cardholder data cannot be reconstructed."
      },
      {
        id: 20,
        question: "If an employee is terminated, what must happen to their physical access mechanisms (keys, access cards)?",
        options: ["They are deactivated at the end of the month", "They are returned or disabled immediately", "The employee can keep them", "They are given to their replacement"],
        correctAnswer: 1,
        explanation: "Physical access mechanisms for terminated personnel must be returned or disabled immediately."
      }
    ]
  },
  {
    id: 10,
    requirementNumber: 10,
    title: "Monitor and Log Networks",
    shortDesc: "Who, when, where, what did they do? Record it all.",
    story: [
      { id: 1, character: 'boss', text: "There were strange activities on our system last night but we don't know who did it!" },
      { id: 2, character: 'hero', text: "I'm activating system and application logs. They will be forwarded to a central Log Server and cannot be altered." },
      { id: 3, character: 'narrator', text: "It's impossible to escape without leaving a trace. All movements are now logged." }
    ],
    learningContent: [
      "Rule 10: Log and Monitor All Access to System Components and Cardholder Data.",
      "All user access, administrative actions, and changes to security settings must be recorded as Audit Logs.",
      "Log records must be protected from modification or deletion (File Integrity Monitoring / FIM can be used).",
      "Logs for all critical system components must be reviewed at least daily.",
      "Logs must be retained for at least 1 year, with the most recent 3 months immediately available."
    ],
    quiz: [
      {
        id: 1,
        question: "According to PCI DSS, for how long must audit logs be retained at a minimum?",
        options: ["1 Month", "3 Months", "1 Year", "3 Years"],
        correctAnswer: 2,
        explanation: "Audit logs must be retained for at least 1 year (12 months)."
      },
      {
        id: 2,
        question: "How many months of audit logs must be immediately available for analysis?",
        options: ["1 Month", "At least the most recent 3 months", "6 Months", "12 Months"],
        correctAnswer: 1,
        explanation: "At least the most recent three months of logs must be immediately available online."
      },
      {
        id: 3,
        question: "How often must logs of all critical system components be reviewed?",
        options: ["Weekly", "Monthly", "At least once daily", "Annually"],
        correctAnswer: 2,
        explanation: "Logs of all critical system components, security events, and systems processing CHD must be reviewed at least once daily."
      },
      {
        id: 4,
        question: "What specific action must ALWAYS be captured by audit logs?",
        options: ["Mouse movements", "All individual user access to cardholder data", "Typing speed", "Monitor brightness changes"],
        correctAnswer: 1,
        explanation: "Audit logs must capture all individual user access to cardholder data to identify compromised accounts."
      },
      {
        id: 5,
        question: "Which of the following must be logged?",
        options: ["All actions taken by individuals with administrative access", "Only failed login attempts", "Only successful transactions", "Only firewall reboots"],
        correctAnswer: 0,
        explanation: "Audit logs must capture all actions taken by any individual with administrative access."
      },
      {
        id: 6,
        question: "Why must audit logs capture all invalid logical access attempts?",
        options: ["To slow down the server", "To detect brute-force password guessing attacks", "To track employee attendance", "To test the hard drive"],
        correctAnswer: 1,
        explanation: "Multiple invalid access attempts may indicate an attacker trying to guess a password."
      },
      {
        id: 7,
        question: "What must be logged regarding the audit logs themselves?",
        options: ["The color of the log text", "All access to audit logs, initialization, pausing, or stopping of logs", "The font size", "Nothing"],
        correctAnswer: 1,
        explanation: "To prevent attackers from hiding their tracks, any access, pausing, or stopping of logs must be captured."
      },
      {
        id: 8,
        question: "Which details must be recorded for each auditable event?",
        options: ["User ID, Event type, Date/Time, Success/Failure, Origination, Affected resource", "Only the Time and User ID", "Only the Event type", "The weather at the time"],
        correctAnswer: 0,
        explanation: "Logs must answer Who, What, When, Where, and the outcome (Success/Failure)."
      },
      {
        id: 9,
        question: "How should audit logs be protected?",
        options: ["They should be public", "Protected from destruction and unauthorized modifications", "Stored on a USB drive", "Printed daily"],
        correctAnswer: 1,
        explanation: "Audit logs must be protected so malicious individuals cannot edit them to hide their activity."
      },
      {
        id: 10,
        question: "What is a good practice to secure audit logs from external-facing technologies?",
        options: ["Keep them on the external server", "Promptly back them up to a secure, central, internal log server", "Delete them daily", "Email them to the admin"],
        correctAnswer: 1,
        explanation: "Logs from external-facing systems should be backed up to a secure internal server so they aren't lost if the external system is compromised."
      },
      {
        id: 11,
        question: "What technology should be used on audit logs to ensure data cannot be changed without generating alerts?",
        options: ["A password", "File Integrity Monitoring (FIM) or change-detection mechanisms", "Antivirus", "A firewall"],
        correctAnswer: 1,
        explanation: "FIM tools check for changes, additions, and deletions to log files and alert administrators."
      },
      {
        id: 12,
        question: "What is necessary to establish an exact sequence of events across multiple systems during a forensic investigation?",
        options: ["Good memory", "Time-synchronization technology (e.g., NTP)", "A stopwatch", "Fast network cables"],
        correctAnswer: 1,
        explanation: "System clocks and time must be synchronized using technology like NTP to accurately correlate logs."
      },
      {
        id: 13,
        question: "Where should the designated central time server receive its time from?",
        options: ["The admin's watch", "Specific industry-accepted external sources (based on UTC)", "Any random internet server", "The database server"],
        correctAnswer: 1,
        explanation: "Time must be received from authoritative external sources based on Coordinated Universal Time (UTC)."
      },
      {
        id: 14,
        question: "Who should have access to time data and time synchronization settings?",
        options: ["Everyone", "Restricted to only personnel with a business need", "Nobody", "Third-party vendors only"],
        correctAnswer: 1,
        explanation: "Attackers try to change time settings to hide activity, so access must be strictly limited."
      },
      {
        id: 15,
        question: "What should be used to facilitate the daily review of large volumes of logs?",
        options: ["A large monitor", "Automated mechanisms (e.g., SIEM, log analyzers)", "More interns", "A printer"],
        correctAnswer: 1,
        explanation: "Because manual review is difficult, automated mechanisms must be used to perform audit log reviews."
      },
      {
        id: 16,
        question: "What must happen if a critical security control system (like a Firewall or Antivirus) fails?",
        options: ["Fix it next month", "Failures must be detected, alerted, and responded to promptly", "Ignore it if the network still works", "Reboot the server"],
        correctAnswer: 1,
        explanation: "Failures of critical security controls must generate an alert and be responded to promptly to prevent a window of vulnerability."
      },
      {
        id: 17,
        question: "When anomalies or exceptions are identified during log reviews, what must happen?",
        options: ["They must be addressed/investigated", "They can be ignored if they are small", "They should be deleted", "They are forwarded to marketing"],
        correctAnswer: 0,
        explanation: "Exceptions and anomalies identified during the review process must be addressed and investigated."
      },
      {
        id: 18,
        question: "What must be logged regarding system-level objects?",
        options: ["Only their size", "All creation and deletion of system-level objects", "Their color", "Their download speed"],
        correctAnswer: 1,
        explanation: "Malware often creates or replaces system-level objects; logging their creation/deletion helps detect unauthorized modifications."
      },
      {
        id: 19,
        question: "How often should logs of non-critical system components be reviewed?",
        options: ["Daily", "Periodically, based on the entity's targeted risk analysis", "Never", "Hourly"],
        correctAnswer: 1,
        explanation: "Logs of all OTHER system components (not specified for daily review) are reviewed periodically based on risk."
      },
      {
        id: 20,
        question: "Why is it important to log the elevation of privileges?",
        options: ["To give out awards", "Attackers often compromise a standard account and elevate privileges to gain admin access", "To track promotions", "To bill the user"],
        correctAnswer: 1,
        explanation: "Logging elevation of privileges helps detect attackers escalating their access rights."
      }
    ]
  },
  {
    id: 11,
    requirementNumber: 11,
    title: "Security Testing",
    shortDesc: "Scan networks regularly and perform Penetration Testing.",
    story: [
      { id: 1, character: 'villain', text: "There is an old software vulnerability. No one noticed, I'll sneak in through here." },
      { id: 2, character: 'hero', text: "You're wrong! We perform Vulnerability Scanning every three months and a Penetration Test. We've patched all vulnerabilities." },
      { id: 3, character: 'narrator', text: "Continuous testing eliminates surprises." }
    ],
    learningContent: [
      "Rule 11: Test Security of Systems and Networks Regularly.",
      "Internal and external vulnerability scans must be performed at least every three months (quarterly) and after significant changes.",
      "External scans must be performed by an ASV (Approved Scanning Vendor).",
      "Penetration Testing must be performed at least once a year.",
      "FIM and IDS/IPS must be used to detect unauthorized changes and network intrusions."
    ],
    quiz: [
      {
        id: 1,
        question: "At least how often should internal and external Vulnerability Scans be performed?",
        options: ["Once a month", "Every 3 months (Quarterly)", "Every 6 months", "Once a year"],
        correctAnswer: 1,
        explanation: "Both internal and external vulnerability scans must be performed at least once every three months."
      },
      {
        id: 2,
        question: "Who must perform the external vulnerability scans?",
        options: ["Any IT employee", "A PCI SSC Approved Scanning Vendor (ASV)", "The CEO", "A firewall vendor"],
        correctAnswer: 1,
        explanation: "External vulnerability scans must be performed by a PCI SSC Approved Scanning Vendor (ASV)."
      },
      {
        id: 3,
        question: "What is the difference between a Vulnerability Scan and a Penetration Test?",
        options: ["They are the same thing", "A scan is automated identification of vulnerabilities; a pen-test is an active manual attempt to exploit vulnerabilities", "Pen-test is for Wi-Fi only", "A scan is manual, pen-test is automated"],
        correctAnswer: 1,
        explanation: "A scan finds potential holes using tools. A penetration test simulates a real-world attacker actively trying to break in."
      },
      {
        id: 4,
        question: "How often must internal and external Penetration Testing be performed?",
        options: ["Daily", "Quarterly", "At least once every 12 months (Annually)", "Never"],
        correctAnswer: 2,
        explanation: "Penetration testing must be performed at least once every 12 months, and after any significant infrastructure or application upgrade."
      },
      {
        id: 5,
        question: "What must happen if a High-Risk or Critical vulnerability is found during an internal scan?",
        options: ["Ignore it", "It must be resolved, and rescans performed to confirm resolution", "Wait for the annual review", "Change the password"],
        correctAnswer: 1,
        explanation: "High-risk and critical vulnerabilities must be resolved and confirmed via rescans."
      },
      {
        id: 6,
        question: "If an entity uses network segmentation to reduce scope, what must be done?",
        options: ["Trust that it works", "Penetration tests must confirm the segmentation controls are operational and effective at isolating the CDE", "Only scan the segmented area", "Remove the firewalls"],
        correctAnswer: 1,
        explanation: "Segmentation controls must be penetration tested at least annually (or every 6 months for service providers) to ensure they actually isolate the CDE."
      },
      {
        id: 7,
        question: "How are unauthorized wireless access points (Rogue APs) detected?",
        options: ["By looking around the office", "By testing for their presence at least once every 3 months using tools like wireless analyzers or wireless IDS", "By asking employees", "By checking the router manual"],
        correctAnswer: 1,
        explanation: "Entities must detect and identify authorized and unauthorized wireless access points at least quarterly."
      },
      {
        id: 8,
        question: "What must be used to detect and/or prevent intrusions into the network?",
        options: ["A heavy door", "Intrusion-detection and/or intrusion-prevention techniques (IDS/IPS)", "A strong password", "A spreadsheet"],
        correctAnswer: 1,
        explanation: "IDS/IPS techniques must be used to monitor traffic at the perimeter and critical points in the CDE."
      },
      {
        id: 9,
        question: "What technology is required to alert personnel to unauthorized modifications of critical files?",
        options: ["Antivirus", "A change-detection mechanism (e.g., File Integrity Monitoring - FIM)", "A backup drive", "A firewall"],
        correctAnswer: 1,
        explanation: "FIM tools or change-detection mechanisms must be deployed to alert personnel to unauthorized modifications of critical files."
      },
      {
        id: 10,
        question: "How often must FIM (change-detection) perform critical file comparisons?",
        options: ["Hourly", "At least once weekly", "Monthly", "Annually"],
        correctAnswer: 1,
        explanation: "Critical file comparisons must be performed at least once weekly."
      },
      {
        id: 11,
        question: "In addition to quarterly scans, when else MUST vulnerability scans be performed?",
        options: ["Only on leap years", "After any significant change to the environment", "Every weekend", "When a new employee joins"],
        correctAnswer: 1,
        explanation: "Scans must also be performed after any significant change (e.g., new system component installations, changes in network topology)."
      },
      {
        id: 12,
        question: "Who can perform internal vulnerability scans?",
        options: ["Only an ASV", "Qualified personnel where organizational independence of the tester exists", "Anyone", "The firewall vendor"],
        correctAnswer: 1,
        explanation: "Internal scans can be performed by qualified internal staff who are independent of the system being tested, or an external party."
      },
      {
        id: 13,
        question: "What kind of scanning provides greater insight into internal vulnerabilities?",
        options: ["Unauthenticated scanning", "Authenticated scanning (scanning with credentials)", "Visual scanning", "Port scanning only"],
        correctAnswer: 1,
        explanation: "Internal vulnerability scans must be performed via authenticated scanning (where supported) to detect vulnerabilities not visible remotely."
      },
      {
        id: 14,
        question: "What must be done to prevent 'skimming' attacks on e-commerce payment pages?",
        options: ["Use a CAPTCHA", "A change- and tamper-detection mechanism to alert upon unauthorized modification to HTTP headers and scripts", "Disable JavaScript completely", "Use FTP"],
        correctAnswer: 1,
        explanation: "A mechanism must be deployed to detect unauthorized changes to payment page scripts (e.g., Magecart attacks)."
      },
      {
        id: 15,
        question: "How often must the e-commerce payment page tamper-detection mechanism run?",
        options: ["Annually", "At least weekly or periodically based on risk", "Every second", "Never"],
        correctAnswer: 1,
        explanation: "It must run at least weekly, or periodically at a frequency defined by a targeted risk analysis."
      },
      {
        id: 16,
        question: "What must be done if exploitable vulnerabilities are found during a penetration test?",
        options: ["They must be corrected, and testing repeated to verify the corrections", "They are just documented as risks", "The tester is fired", "The firewall is turned off"],
        correctAnswer: 0,
        explanation: "Exploitable vulnerabilities found during pen-testing must be remediated and the test repeated to confirm."
      },
      {
        id: 17,
        question: "What should be done with all payment page scripts loaded in the consumer's browser?",
        options: ["Nothing", "Maintain an inventory with justification, and confirm their authorization and integrity", "Make them all open source", "Encrypt them with AES"],
        correctAnswer: 1,
        explanation: "All payment page scripts must be managed, authorized, and their integrity assured to prevent malicious script injection."
      },
      {
        id: 18,
        question: "Can an entity just use an automated vulnerability scanner and call it a 'Penetration Test'?",
        options: ["Yes, they are the same", "No, penetration testing requires manual testing by a competent attacker to simulate real-world attacks", "Yes, if the scanner is expensive", "Only if it is run twice"],
        correctAnswer: 1,
        explanation: "Scanning for vulnerabilities alone is not a penetration test. Pen-testing is a highly manual process."
      },
      {
        id: 19,
        question: "What must the penetration testing methodology cover?",
        options: ["Only the database", "The entire CDE perimeter, critical systems, and both inside/outside the network", "Only the web server", "Only wireless access"],
        correctAnswer: 1,
        explanation: "The methodology must cover the entire CDE perimeter, critical systems, and include both internal and external testing."
      },
      {
        id: 20,
        question: "What must be done to intrusion-detection/prevention engines (IDS/IPS)?",
        options: ["Turn them off at night", "Keep their engines, baselines, and signatures up to date", "Ignore their alerts", "Install them on every mobile phone"],
        correctAnswer: 1,
        explanation: "IDS/IPS engines and signatures must be kept up to date to detect new attack types."
      }
    ]
  },
  {
    id: 12,
    requirementNumber: 12,
    title: "Information Security Policy",
    shortDesc: "Set rules, train personnel, manage risks.",
    story: [
      { id: 1, character: 'boss', text: "I thought security was only the IT team's job. Are there rules everyone needs to know?" },
      { id: 2, character: 'hero', text: "Of course, boss! Security culture starts from the top down. All personnel must receive security awareness training." },
      { id: 3, character: 'narrator', text: "Without policies, technical controls are incomplete. A strong policy is the company's shield." }
    ],
    learningContent: [
      "Rule 12: Support Information Security with Organizational Policies and Programs.",
      "A strong Information Security Policy must be written, distributed to all personnel, and updated annually.",
      "All personnel must receive Security Awareness Training upon hire and at least annually thereafter.",
      "Background checks must be performed before hiring personnel for critical roles.",
      "Third-party Service Providers must be managed with clear contracts.",
      "A comprehensive Incident Response Plan must be created and periodically tested."
    ],
    quiz: [
      {
        id: 1,
        question: "How often should Information Security Awareness training be conducted for personnel?",
        options: ["Only upon hire", "At least once a year (every 12 months)", "Only when there is a breach", "No one outside IT needs it"],
        correctAnswer: 1,
        explanation: "All personnel must receive security awareness training upon hire and at least once every 12 months."
      },
      {
        id: 2,
        question: "What must an entity do with its overall information security policy?",
        options: ["Hide it from employees", "Establish, publish, maintain, and disseminate it to all relevant personnel", "Print it on a t-shirt", "Only show it to auditors"],
        correctAnswer: 1,
        explanation: "The security policy must be published, maintained, and disseminated so everyone knows their responsibilities."
      },
      {
        id: 3,
        question: "How often must the information security policy be reviewed?",
        options: ["Every 5 years", "At least once every 12 months, and updated as needed", "Only when a new CEO is hired", "Never"],
        correctAnswer: 1,
        explanation: "The policy must be reviewed at least annually to ensure it reflects current risks and business objectives."
      },
      {
        id: 4,
        question: "Who must formally acknowledge their information security responsibilities?",
        options: ["Only the IT staff", "All personnel", "Only the executives", "Only external vendors"],
        correctAnswer: 1,
        explanation: "All personnel must be aware of and acknowledge their information security responsibilities."
      },
      {
        id: 5,
        question: "Who should be formally assigned responsibility for information security?",
        options: ["The receptionist", "A Chief Information Security Officer (CISO) or other knowledgeable executive management member", "An intern", "The building manager"],
        correctAnswer: 1,
        explanation: "Responsibility for information security must be formally assigned to a CISO or executive management."
      },
      {
        id: 6,
        question: "What must be defined for end-user technologies (laptops, phones, remote access)?",
        options: ["An unlimited data plan", "Acceptable Use Policies", "A physical chain", "A custom operating system"],
        correctAnswer: 1,
        explanation: "Acceptable use policies must be defined and implemented for end-user technologies."
      },
      {
        id: 7,
        question: "What must an entity do to identify and evaluate risks?",
        options: ["Guess what might happen", "Perform a targeted risk analysis for requirements allowing flexibility", "Wait for an attack", "Ask a fortune teller"],
        correctAnswer: 1,
        explanation: "A formal targeted risk analysis must be performed to identify assets, threats, and define frequencies for certain activities."
      },
      {
        id: 8,
        question: "What must be maintained regarding Third-Party Service Providers (TPSPs)?",
        options: ["A list of their employees", "A list of all TPSPs, a description of services, and written agreements acknowledging their security responsibilities", "Their bank accounts", "A physical copy of their servers"],
        correctAnswer: 1,
        explanation: "Entities must manage risks associated with TPSPs by maintaining a list, written agreements, and monitoring their compliance."
      },
      {
        id: 9,
        question: "What must be done before engaging a new Third-Party Service Provider?",
        options: ["Sign a blank check", "Perform proper due diligence", "Give them full admin access immediately", "Invite them to a party"],
        correctAnswer: 1,
        explanation: "An established process must be implemented for engaging TPSPs, including proper due diligence."
      },
      {
        id: 10,
        question: "How often must an entity monitor its TPSPs' PCI DSS compliance status?",
        options: ["Never", "At least once every 12 months", "Weekly", "Only when a contract is renewed"],
        correctAnswer: 1,
        explanation: "A program must be implemented to monitor TPSPs' PCI DSS compliance status at least once every 12 months."
      },
      {
        id: 11,
        question: "What document clarifies who is responsible for which PCI DSS requirement between an entity and a TPSP?",
        options: ["A menu", "A responsibility matrix (information about which requirements are managed by each party)", "A network diagram", "A receipt"],
        correctAnswer: 1,
        explanation: "Information must be maintained about which requirements are managed by the TPSP, which by the entity, and which are shared."
      },
      {
        id: 12,
        question: "What must an entity have ready in case of a suspected or confirmed security incident?",
        options: ["A resignation letter", "An Incident Response Plan", "A backup building", "A press release denying everything"],
        correctAnswer: 1,
        explanation: "An incident response plan must exist and be ready to be activated immediately."
      },
      {
        id: 13,
        question: "How often must the Incident Response Plan be tested?",
        options: ["When an incident occurs", "At least once every 12 months", "Every 5 years", "Never"],
        correctAnswer: 1,
        explanation: "The incident response plan must be reviewed, updated, and tested at least once every 12 months."
      },
      {
        id: 14,
        question: "What must be done after an incident response plan is invoked?",
        options: ["Celebrate", "Modify and evolve the plan according to lessons learned", "Delete the plan", "Fire the IT team"],
        correctAnswer: 1,
        explanation: "The plan must be modified and evolved according to lessons learned from incidents or tests."
      },
      {
        id: 15,
        question: "What must be included in security awareness training to combat social engineering?",
        options: ["How to shake hands", "Awareness of phishing and related attacks", "How to use a shredder", "How to configure a router"],
        correctAnswer: 1,
        explanation: "Training must include awareness of threats like phishing and social engineering."
      },
      {
        id: 16,
        question: "What is the purpose of screening potential personnel (Background Checks)?",
        options: ["To see if they are popular", "To minimize the risk of attacks from internal sources (insider threats)", "To check their credit score for marketing", "To find their social media"],
        correctAnswer: 1,
        explanation: "Potential personnel who will have access to the CDE must be screened prior to hire to reduce insider threats."
      },
      {
        id: 17,
        question: "Who needs to be available on a 24/7 basis for security incidents?",
        options: ["The whole company", "Specific designated personnel (Incident Response Team)", "Only the CEO", "The cleaning staff"],
        correctAnswer: 1,
        explanation: "Specific personnel must be designated to be available on a 24/7 basis to respond to suspected or confirmed security incidents."
      },
      {
        id: 18,
        question: "How often must the PCI DSS scope be documented and confirmed?",
        options: ["Never", "At least once every 12 months and upon significant changes to the environment", "Every month", "Every 5 years"],
        correctAnswer: 1,
        explanation: "PCI DSS scope must be formally documented and validated at least annually and after significant changes."
      },
      {
        id: 19,
        question: "If an entity is a Service Provider, how often must they validate PCI DSS scope?",
        options: ["Every 12 months", "At least once every 6 months", "Daily", "Never"],
        correctAnswer: 1,
        explanation: "Service providers must validate scope at least once every six months."
      },
      {
        id: 20,
        question: "What must happen if cleartext PAN is discovered outside the CDE?",
        options: ["Ignore it", "Initiate incident response procedures to securely delete or migrate it, and find the root cause", "Copy it to a flash drive", "Email it to the customer"],
        correctAnswer: 1,
        explanation: "Incident response procedures must be initiated to handle unexpected cleartext PAN outside the CDE and remediate the root cause."
      }
    ]
  }
];
