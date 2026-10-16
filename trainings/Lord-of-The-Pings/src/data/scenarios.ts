export interface ScenarioOption {
  id: string;
  action: string;
  description: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ScenarioDef {
  id: string;
  category: 'm365' | 'iso27001' | 'nis2';
  title: string;
  subtitle: string;
  intelBrief: string;
  objective: string;
  xpReward: number;
  options: ScenarioOption[];
}

export const SCENARIOS: Record<string, ScenarioDef> = {
  // M365 Scenarios
  m365_admin_hijack: {
    id: 'm365_admin_hijack',
    category: 'm365',
    title: 'Global Admin Hijack',
    subtitle: 'Identity Threat',
    intelBrief: 'A Global Administrator account is showing successful sign-ins from an anonymous Tor exit node. Simultaneous inbox rules were created.',
    objective: 'Contain the hijacked global admin and remediate the immediate threat vector.',
    xpReward: 150,
    options: [
      { id: '1', action: 'Reset password and require MFA', description: 'Force a password reset and ensure MFA is prompted.', isCorrect: false, feedback: 'Simply resetting password leaves existing sessions active. The attacker could still maintain access.' },
      { id: '2', action: 'Revoke active sessions, reset password, delete inbox rules', description: 'Immediately kill all tokens, reset auth, and clean up persistence.', isCorrect: true, feedback: 'Correct! You successfully evicted the attacker and removed their persistence mechanisms.' },
      { id: '3', action: 'Audit the user logs', description: 'Wait and watch what the attacker does.', isCorrect: false, feedback: 'Too slow! While you audited, they exfiltrated sensitive tenant data.' }
    ]
  },
  m365_ransomware: {
    id: 'm365_ransomware',
    category: 'm365',
    title: 'SharePoint Ransomware',
    subtitle: 'File Encryption Alert',
    intelBrief: 'Microsoft Defender detects massive file modifications and extension changes in a critical SharePoint site.',
    objective: 'Stop the encryption process and recover the affected data.',
    xpReward: 120,
    options: [
      { id: '1', action: 'Suspend the sync client and isolate the user', description: 'Stop the infected machine from syncing malicious files.', isCorrect: true, feedback: 'Excellent! You stopped the spread. You can now use SharePoint version history to restore.' },
      { id: '2', action: 'Delete the infected site', description: 'Burn it all down to save the tenant.', isCorrect: false, feedback: 'You just did the attackers job for them. All data is lost forever.' },
      { id: '3', action: 'Send a warning email to the user', description: 'Ask the user if they are intentionally encrypting files.', isCorrect: false, feedback: 'The malware continues encrypting while the user is away from their desk.' }
    ]
  },
  m365_impossible_travel: {
    id: 'm365_impossible_travel',
    category: 'm365',
    title: 'Impossible Travel Alert',
    subtitle: 'Atypical Location',
    intelBrief: 'Sales VP logged in from New York, and 10 minutes later, a successful login occurred from a server farm in Russia.',
    objective: 'Determine risk and secure the compromised Sales VP account.',
    xpReward: 100,
    options: [
      { id: '1', action: 'Ignore - probably a VPN', description: 'Assume the VP turned on a proxy.', isCorrect: false, feedback: 'Incorrect assumption. The account was breached and data was stolen.' },
      { id: '2', action: 'Block sign-in from Russia via Conditional Access', description: 'Create a geomap block.', isCorrect: false, feedback: 'Creates a cat-and-mouse game. The attacker will just use a US proxy next time.' },
      { id: '3', action: 'Enforce Identity Protection risky sign-in policy', description: 'Require MFA for risky sign-ins automatically.', isCorrect: true, feedback: 'Correct! Risk-based policies dynamically catch these anomalies without breaking normal use.' }
    ]
  },
  m365_malicious_app: {
    id: 'm365_malicious_app',
    category: 'm365',
    title: 'Malicious OAuth App',
    subtitle: 'Illicit Consent Grant',
    intelBrief: 'Several users clicked "Accept" on a third-party app called "O365 Mail Upgrade" requesting read/write access to their mailboxes.',
    objective: 'Remediate the illicit consent grant.',
    xpReward: 130,
    options: [
      { id: '1', action: 'Revoke the OAuth app permissions in Entra ID', description: 'Remove the malicious enterprise application.', isCorrect: true, feedback: 'Spot on! You severed the API access the attacker was using.' },
      { id: '2', action: 'Change user passwords', description: 'Reset passwords for affected users.', isCorrect: false, feedback: 'OAuth apps use tokens, not passwords. The attacker still has access to their email!' },
      { id: '3', action: 'Enable MFA', description: 'Turn on Multi-Factor Authentication.', isCorrect: false, feedback: 'MFA happens at login. The token was already granted, so MFA is bypassed.' }
    ]
  },
  m365_teams_guest: {
    id: 'm365_teams_guest',
    category: 'm365',
    title: 'Teams Guest Misconfig',
    subtitle: 'Unauthorized Access',
    intelBrief: 'An external guest was invited to a supposedly private "Project Phoenix" Teams channel and is downloading files.',
    objective: 'Secure the confidential project data.',
    xpReward: 110,
    options: [
      { id: '1', action: 'Remove the single guest user', description: 'Kick them out of the team.', isCorrect: false, feedback: 'A temporary fix. Another owner could just invite them back.' },
      { id: '2', action: 'Apply a Sensitivity Label blocking external access', description: 'Use Purview labels to restrict the site at the container level.', isCorrect: true, feedback: 'Perfect! The sensitivity label enforces strict container boundaries permanently.' },
      { id: '3', action: 'Disable Teams globally', description: 'Shut down Microsoft Teams for the company.', isCorrect: false, feedback: 'Business grinds to a halt. You are fired.' }
    ]
  },
  m365_email_forwarding: {
    id: 'm365_email_forwarding',
    category: 'm365',
    title: 'Mass Email Forwarding',
    subtitle: 'Data Exfiltration',
    intelBrief: 'An alert fired for a user creating an inbox rule to forward all emails containing "invoice" or "payment" to an external Gmail address.',
    objective: 'Stop the auto-forwarding data exfiltration.',
    xpReward: 100,
    options: [
      { id: '1', action: 'Delete the inbox rule via PowerShell and block external auto-forwarding', description: 'Remove rule and update outbound spam policy.', isCorrect: true, feedback: 'Correct! You removed the threat and plugged the gap globally.' },
      { id: '2', action: 'Tell the user to delete the rule', description: 'Send an email asking them to fix it.', isCorrect: false, feedback: 'The user account is compromised; the attacker just ignores your email.' },
      { id: '3', action: 'Block Gmail at the firewall', description: 'Block all traffic to gmail.com.', isCorrect: false, feedback: 'Causes massive business disruption and they can just forward to yahoo next.' }
    ]
  },
  m365_brute_force: {
    id: 'm365_brute_force',
    category: 'm365',
    title: 'Legacy Auth Brute Force',
    subtitle: 'IMAP/POP3 Attack',
    intelBrief: 'A massive dictionary attack is targeting the helpdesk service account via IMAP protocols, bypassing MFA requirements.',
    objective: 'Mitigate the legacy authentication attack.',
    xpReward: 140,
    options: [
      { id: '1', action: 'Change the service account password', description: 'Make the password 24 characters long.', isCorrect: false, feedback: 'The brute force will just keep locking the account out, causing denial of service.' },
      { id: '2', action: 'Enable Microsoft Defender for Endpoint', description: 'Install EDR on local machines.', isCorrect: false, feedback: 'This is a cloud identity attack, local EDR does not help.' },
      { id: '3', action: 'Block Legacy Authentication via Conditional Access', description: 'Create a CA policy blocking older protocols.', isCorrect: true, feedback: 'Brilliant! Blocking legacy auth stops these attacks dead in their tracks.' }
    ]
  },
  m365_overprivileged: {
    id: 'm365_overprivileged',
    category: 'm365',
    title: 'Overprivileged Helpdesk',
    subtitle: 'Privilege Escalation Risk',
    intelBrief: 'Helpdesk tier 1 users have been granted the Global Administrator role to reset passwords more easily.',
    objective: 'Enforce the principle of least privilege.',
    xpReward: 125,
    options: [
      { id: '1', action: 'Implement Privileged Identity Management (PIM)', description: 'Require just-in-time elevation and approval for Global Admin.', isCorrect: true, feedback: 'Correct! PIM ensures they only get the access when needed, combined with Helpdesk Admin roles.' },
      { id: '2', action: 'Trust but verify', description: 'Just review the audit logs monthly.', isCorrect: false, feedback: 'A compromised tier 1 account will destroy the tenant before you read the logs.' },
      { id: '3', action: 'Remove all admin rights', description: 'Make them regular users.', isCorrect: false, feedback: 'Now the helpdesk cannot do their jobs.' }
    ]
  },
  m365_dlp_evasion: {
    id: 'm365_dlp_evasion',
    category: 'm365',
    title: 'DLP Evasion Tactics',
    subtitle: 'Insider Threat',
    intelBrief: 'An insider is renaming Excel files containing credit card numbers to .txt files and emailing them to personal accounts to bypass DLP filters.',
    objective: 'Configure Purview DLP to catch evasive exfiltration.',
    xpReward: 140,
    options: [
      { id: '1', action: 'Block all attachments', description: 'Don\'t let anyone send any files.', isCorrect: false, feedback: 'Business operations fail. Everyone hates security now.' },
      { id: '2', action: 'Train the DLP policy on file extensions', description: 'Add .txt to the blocklist.', isCorrect: false, feedback: 'Now nobody can send text files, and the insider just changes it to .jpg.' },
      { id: '3', action: 'Enable Content Inspection for sensitive info types (SITs)', description: 'Inspect the actual file content, ignorant of extension.', isCorrect: true, feedback: 'Great job! True DLP inspects the payload, making extension renaming useless.' }
    ]
  },

  // ISO 27001 Scenarios
  iso_27001: {
    id: 'iso_27001',
    category: 'iso27001',
    title: 'Vendor Risk Management',
    subtitle: 'Stage 2 Finding',
    intelBrief: 'Auditor notes that 3 enterprise vendors were onboarded without an explicit security risk assessment being documented prior to contract signing. This is a Minor Non-Conformity.',
    objective: 'Implement a Corrective and Preventive Action (CAPA).',
    xpReward: 100,
    options: [
      { id: '1', action: 'Immediately terminate contracts with the three vendors', description: 'Removes the specific risks but causes business disruption.', isCorrect: false, feedback: 'Simply firing vendors does not satisfy ISO 27001 continuous improvement requirements.' },
      { id: '2', action: 'Initiate CAPA & retroactively assess vendors', description: 'Formally track the gap, assess the 3 vendors immediately, and update the onboarding workflow.', isCorrect: true, feedback: 'Correct! You initiated a CAPA to update the vendor risk management process.' },
      { id: '3', action: 'Submit Risk Acceptance Form', description: 'Acknowledge that business needed the vendors urgently and accept the risk.', isCorrect: false, feedback: 'The non-conformity stands because you failed to address the process gap.' }
    ]
  },
  iso_asset_mgmt: {
    id: 'iso_asset_mgmt',
    category: 'iso27001',
    title: 'A.8 Asset Inventory Gap',
    subtitle: 'Shadow IT Assets',
    intelBrief: 'Auditor found active AWS servers running company workloads that are not listed in the centralized IT Asset Register.',
    objective: 'Resolve the missing asset inventory non-conformity.',
    xpReward: 100,
    options: [
      { id: '1', action: 'Add the specific servers to the spreadsheet and close finding', description: 'Quickly patch the hole.', isCorrect: false, feedback: 'Fails to address the root cause of how they got there. The auditor will reject this.' },
      { id: '2', action: 'Implement an automated Cloud Security Posture Manager (CSPM)', description: 'Automate asset discovery across clouds.', isCorrect: true, feedback: 'Excellent! Systemic fixes to ensure automatic asset discovery satisfy ISO continuous improvement.' },
      { id: '3', action: 'Delete the AWS servers', description: 'Hide the evidence.', isCorrect: false, feedback: 'You just caused a massive production outage.' }
    ]
  },
  iso_access_review: {
    id: 'iso_access_review',
    category: 'iso27001',
    title: 'A.9 Access Review Failure',
    subtitle: 'Stale Accounts',
    intelBrief: 'During the audit, 5 terminated employees were found to still have active VPN access.',
    objective: 'Establish a compliant access lifecycle.',
    xpReward: 120,
    options: [
      { id: '1', action: 'Disable the 5 accounts', description: 'Manual cleanup.', isCorrect: false, feedback: 'Treats the symptom, not the disease. You lack an offboarding process.' },
      { id: '2', action: 'Implement automated HR-driven auto-provisioning/de-provisioning', description: 'Integrate the HRIS system directly with Active Directory.', isCorrect: true, feedback: 'Success! Automating offboarding ensures zero lag time when a user is terminated.' },
      { id: '3', action: 'Email IT to be more careful', description: 'Rely on humans to not make mistakes.', isCorrect: false, feedback: 'Auditors do not accept "try harder" as a control.' }
    ]
  },
  iso_crypto: {
    id: 'iso_crypto',
    category: 'iso27001',
    title: 'A.10 Crypto Weakness',
    subtitle: 'Deprecated Protocols',
    intelBrief: 'A vulnerability scan during the audit reveals the primary payment gateway still supports TLS 1.0 and 1.1.',
    objective: 'Align cryptographic controls with industry standards.',
    xpReward: 110,
    options: [
      { id: '1', action: 'Disable TLS 1.0/1.1 at the load balancer level immediately', description: 'Force TLS 1.2+ only.', isCorrect: true, feedback: 'Correct. Modern standards require dropping these deprecated protocols immediately.' },
      { id: '2', action: 'Accept the risk for backwards compatibility', description: 'Claim some old clients need it.', isCorrect: false, feedback: 'PCI-DSS and ISO will fail you. It is a critical deficiency.' },
      { id: '3', action: 'Change the certificate', description: 'Buy a new SSL cert.', isCorrect: false, feedback: 'The certificate is fine, the protocol negotiation is the issue.' }
    ]
  },
  iso_phys_sec: {
    id: 'iso_phys_sec',
    category: 'iso27001',
    title: 'A.11 Physical Breach',
    subtitle: 'Tailgating Risk',
    intelBrief: 'An auditor successfully tailgated an employee into the secure server room without badging in.',
    objective: 'Mitigate physical security bypasses.',
    xpReward: 130,
    options: [
      { id: '1', action: 'Fire the employee who held the door', description: 'Make an example of them.', isCorrect: false, feedback: 'Creates a toxic culture; doesn\'t solve the physical vulnerability.' },
      { id: '2', action: 'Install a physical mantrap or anti-passback turnstile', description: 'Implement physical control enforcement.', isCorrect: true, feedback: 'Perfect! Engineering controls beat administrative procedures every time.' },
      { id: '3', action: 'Put up a "Do Not Tailgate" sign', description: 'Signage.', isCorrect: false, feedback: 'The auditor laughs at your sign and writes up a major non-conformity.' }
    ]
  },
  iso_ops_sec: {
    id: 'iso_ops_sec',
    category: 'iso27001',
    title: 'A.12 Malware Outbreak',
    subtitle: 'Antivirus Definition Lag',
    intelBrief: 'Auditor found that 30% of endpoints haven\'t updated their malware definitions in over 14 days.',
    objective: 'Ensure operational security consistency.',
    xpReward: 100,
    options: [
      { id: '1', action: 'Migrate from legacy AV to Cloud-based EDR', description: 'Deploy next-gen behavioral protection.', isCorrect: true, feedback: 'Great! EDR doesn\'t rely solely on signature downloads, closing the gap.' },
      { id: '2', action: 'Run a script to force updates', description: 'Push the update now.', isCorrect: false, feedback: 'Only fixes the current symptom. Laptops in drawers will still fail.' },
      { id: '3', action: 'Ignore it', description: 'Assume they are offline.', isCorrect: false, feedback: 'Fails the audit immediately.' }
    ]
  },
  iso_network_sec: {
    id: 'iso_network_sec',
    category: 'iso27001',
    title: 'A.13 Network Assessment',
    subtitle: 'Flat Network Architecture',
    intelBrief: 'The auditor noticed the guest Wi-Fi can route traffic directly to the internal database VLAN.',
    objective: 'Secure the network perimeters.',
    xpReward: 140,
    options: [
      { id: '1', action: 'Turn off the guest Wi-Fi', description: 'Remove the network entirely.', isCorrect: false, feedback: 'Visitors have no internet now. Business complains.' },
      { id: '2', action: 'Implement strict VLAN segmentation and firewall ACLs', description: 'Isolate guest traffic to the internet only.', isCorrect: true, feedback: 'Spot on! Proper network segmentation prevents lateral movement.' },
      { id: '3', action: 'Hide the Wi-Fi SSID', description: 'Make it invisible.', isCorrect: false, feedback: 'Security by obscurity is not a valid control for ISO.' }
    ]
  },
  iso_sdlc: {
    id: 'iso_sdlc',
    category: 'iso27001',
    title: 'A.14 Secure Development',
    subtitle: 'Hardcoded Secrets',
    intelBrief: 'A review of the Git repositories shows AWS API keys hardcoded into the source code.',
    objective: 'Integrate security into the SDLC.',
    xpReward: 150,
    options: [
      { id: '1', action: 'Ask developers to delete them', description: 'Just remove the lines of code.', isCorrect: false, feedback: 'They are still in the Git commit history! The keys are already compromised.' },
      { id: '2', action: 'Revoke keys, implement GitHub Advanced Security secret scanning, and use Azure Key Vault', description: 'Automate detection and externalize secrets.', isCorrect: true, feedback: 'Correct! You handled the incident and built a systemic preventative control.' },
      { id: '3', action: 'Make the repository private', description: 'Hide the code.', isCorrect: false, feedback: 'Does not protect against insider threats or future leaks.' }
    ]
  },
  iso_incident: {
    id: 'iso_incident',
    category: 'iso27001',
    title: 'A.16 IR Plan Test',
    subtitle: 'Tabletop Exercise Failure',
    intelBrief: 'During a tabletop exercise, no one knew who was authorized to communicate a breach to external media.',
    objective: 'Clarify incident response communication.',
    xpReward: 100,
    options: [
      { id: '1', action: 'Let the IT Director talk to the press', description: 'Technical lead should explain it.', isCorrect: false, feedback: 'IT usually says the wrong things to the press, creating legal liability.' },
      { id: '2', action: 'Formalize a Communications Matrix in the IR Plan involving Legal and PR', description: 'Pre-approve spokespeople.', isCorrect: true, feedback: 'Great! Coordinated, legally-approved messaging is a requirement.' },
      { id: '3', action: 'Deny everything until proven', description: 'Refuse to comment.', isCorrect: false, feedback: 'Creates terrible PR and breaks transparency requirements.' }
    ]
  },
  iso_bcp: {
    id: 'iso_bcp',
    category: 'iso27001',
    title: 'A.17 Business Continuity',
    subtitle: 'RTO Missed',
    intelBrief: 'The annual disaster recovery test showed it took 48 hours to restore databases, missing the 4-hour RTO objective.',
    objective: 'Meet Business Continuity objectives.',
    xpReward: 130,
    options: [
      { id: '1', action: 'Change the business RTO to 48 hours', description: 'Lower the standard to meet reality.', isCorrect: false, feedback: 'The business needs it in 4 hours to survive. You can\'t just lower the bar.' },
      { id: '2', action: 'Invest in active-active cross-region database replication', description: 'Architect for high availability instead of cold backups.', isCorrect: true, feedback: 'Perfect! Upgrading architecture ensures you meet the strict Recovery Time Objective.' },
      { id: '3', action: 'Fire the database admin', description: 'Blame the staff.', isCorrect: false, feedback: 'It is a systemic architecture flaw, not a staff fault.' }
    ]
  },

  // NIS2 Scenarios
  nis2_gap: {
    id: 'nis2_gap',
    category: 'nis2',
    title: '24-hour Early Warning',
    subtitle: 'Incident Response Mandate',
    intelBrief: 'Your incident response SLA currently guarantees reporting to local authorities within 72 hours of a confirmed breach. We also rely heavily on cloud hosting providers.',
    objective: 'Identify Critical Gap & Fix',
    xpReward: 150,
    options: [
      { id: '1', action: 'Increase log retention to 365 days', description: 'Improves forensics but doesn\'t address the reporting timeline mismatch.', isCorrect: false, feedback: 'While helpful, this ignores the strict 24-hour incident reporting mandate required by NIS2.' },
      { id: '2', action: 'Implement 24-hour Early Warning System', description: 'Update IR playbooks to issue an initial early warning report within 24 hours of detecting a significant incident.', isCorrect: true, feedback: 'Correct! NIS2 explicitly mandates a 24-hour early warning mechanism for significant incidents.' },
      { id: '3', action: 'Appoint an EU-based Data Protection Officer', description: 'Solves GDPR responsibilities, but NIS2 has separate requirements.', isCorrect: false, feedback: 'A DPO is for GDPR, but NIS2 has separate requirements for incident notification.' }
    ]
  },
  nis2_supply_chain: {
    id: 'nis2_supply_chain',
    category: 'nis2',
    title: 'Supply Chain Defense',
    subtitle: 'Third-Party Risk',
    intelBrief: 'A managed service provider (MSP) with persistent VPN access into your OT network just suffered a ransomware attack.',
    objective: 'Prevent supply chain lateral movement under NIS2 guidelines.',
    xpReward: 140,
    options: [
      { id: '1', action: 'Immediately slice the VPN tunnel and initiate incident response', description: 'Zero Trust isolation.', isCorrect: true, feedback: 'Correct! Immediate containment prevents the MSPs breach from entering your critical infrastructure.' },
      { id: '2', action: 'Wait for the MSP to provide an update', description: 'Hope it doesn\'t spread.', isCorrect: false, feedback: 'You are now infected.' },
      { id: '3', action: 'Ask the MSP for a discount', description: 'Financial leverage.', isCorrect: false, feedback: 'Not a relevant security control.' }
    ]
  },
  nis2_reporting: {
    id: 'nis2_reporting',
    category: 'nis2',
    title: 'Significant Incident Reporting',
    subtitle: 'CSIRT Notification',
    intelBrief: 'A severe DDoS attack has taken down the main logistics API for 4 hours. Under NIS2, it\'s considered a "significant incident".',
    objective: 'Comply with strict NIS2 notification timelines.',
    xpReward: 130,
    options: [
      { id: '1', action: 'Investigate for 3 days before reporting to ensure accuracy', description: 'Wait for the full picture.', isCorrect: false, feedback: 'Violation of NIS2! You must issue an early warning within 24 hours.' },
      { id: '2', action: 'Submit the Early Warning Report to the national CSIRT within 24 hours', description: 'Notify authorities immediately.', isCorrect: true, feedback: 'Correct! You met the compliance deadline and avoided massive EU fines.' },
      { id: '3', action: 'Only tell your customers', description: 'Keep it quiet from regulators.', isCorrect: false, feedback: 'Failing to report to regulators carries multi-million Euro fines.' }
    ]
  },
  nis2_risk_mgmt: {
    id: 'nis2_risk_mgmt',
    category: 'nis2',
    title: 'Risk Management Strategy',
    subtitle: 'Board Liability',
    intelBrief: 'The Board of Directors refuses to approve the cybersecurity budget required for NIS2 compliance, stating it is "too expensive".',
    objective: 'Communicate executive accountability under NIS2.',
    xpReward: 150,
    options: [
      { id: '1', action: 'Give up and do what you can with zero budget', description: 'Accept defeat.', isCorrect: false, feedback: 'You are failing your duty as a security leader.' },
      { id: '2', action: 'Brief the board that NIS2 holds management personally liable for non-compliance', description: 'Clarify legal stakes.', isCorrect: true, feedback: 'Excellent! NIS2 specifically makes management bodies liable, which usually opens up the budget immediately.' },
      { id: '3', action: 'Resign immediately', description: 'Quit your job.', isCorrect: false, feedback: 'An option, but not the best strategic move.' }
    ]
  },
  nis2_cyber_hygiene: {
    id: 'nis2_cyber_hygiene',
    category: 'nis2',
    title: 'Basic Cyber Hygiene Check',
    subtitle: 'Unpatched Systems',
    intelBrief: 'You perform a NIS2 baseline check and find 400 internet-facing IoT sensors running default passwords.',
    objective: 'Enforce basic computer hygiene mandated by NIS2.',
    xpReward: 110,
    options: [
      { id: '1', action: 'Force credential rotation and implement a zero-trust network gateway', description: 'Secure the edge and rotate auth.', isCorrect: true, feedback: 'Great job! You eliminated the critical vulnerability and secured the ingress point.' },
      { id: '2', action: 'Turn them off completely', description: 'Remove the risk.', isCorrect: false, feedback: 'These sensors operate the factory floor. You stopped production.' },
      { id: '3', action: 'Put a warning sticker on them', description: 'Tell people not to hack them.', isCorrect: false, feedback: 'Hackers don\'t read stickers.' }
    ]
  },
  nis2_exec_accountability: {
    id: 'nis2_exec_accountability',
    category: 'nis2',
    title: 'Exec Accountability Audit',
    subtitle: 'Training Deficit',
    intelBrief: 'NIS2 regulators requested proof that executive management has undergone mandatory cybersecurity training.',
    objective: 'Provide compliance artifacts for executive training.',
    xpReward: 90,
    options: [
      { id: '1', action: 'Fake the certificates', description: 'Forge the documents.', isCorrect: false, feedback: 'This is fraud and carries criminal penalties.' },
      { id: '2', action: 'Enroll all executives in a certified, auditable risk management training program', description: 'Curate a specific C-suite training path.', isCorrect: true, feedback: 'Correct. NIS2 mandates that management bodies receive specific training to assess risks.' },
      { id: '3', action: 'Send them a phishing email', description: 'Test them.', isCorrect: false, feedback: 'Phishing tests are not the formalized training regulators look for.' }
    ]
  },
  nis2_vulnerability: {
    id: 'nis2_vulnerability',
    category: 'nis2',
    title: 'Vulnerability Disclosure',
    subtitle: 'Zero-Day Handling',
    intelBrief: 'A security researcher emailed you claiming they found a remote code execution zero-day in your public web app.',
    objective: 'Establish a Coordinated Vulnerability Disclosure (CVD) process.',
    xpReward: 120,
    options: [
      { id: '1', action: 'Threaten to sue the researcher', description: 'Send a cease and desist.', isCorrect: false, feedback: 'They will just drop the zero-day on Twitter. Huge PR disaster.' },
      { id: '2', action: 'Acknowledge, validate, patch, and publish a Security Advisory', description: 'Follow standard CVD protocols.', isCorrect: true, feedback: 'Perfect! NIS2 encourages CVD. Engaging properly builds trust and remediates risk.' },
      { id: '3', action: 'Ignore the email', description: 'Assume it is spam.', isCorrect: false, feedback: 'Your database is breached 3 days later.' }
    ]
  },
  nis2_crypto: {
    id: 'nis2_crypto',
    category: 'nis2',
    title: 'Cryptography Requirements',
    subtitle: 'Cleartext Passwords',
    intelBrief: 'An audit reveals an internal legacy application stores user passwords in plain text in the database.',
    objective: 'Apply appropriate cryptographic controls.',
    xpReward: 110,
    options: [
      { id: '1', action: 'Encode them in Base64', description: 'Obfuscate the passwords.', isCorrect: false, feedback: 'Base64 is encoding, not encryption or hashing. It takes 1 second to decode.' },
      { id: '2', action: 'Migrate to Argon2 or bcrypt salted hashing', description: 'Implement modern cryptographic hashing.', isCorrect: true, feedback: 'Correct! Strong salted hashing prevents credential dumping attacks.' },
      { id: '3', action: 'Keep the database on a private network', description: 'Network isolation.', isCorrect: false, feedback: 'If the network is breached, the passwords are still plaintext. Defense in depth required.' }
    ]
  },
  nis2_dr: {
    id: 'nis2_dr',
    category: 'nis2',
    title: 'Disaster Recovery Plan',
    subtitle: 'Offline Backups',
    intelBrief: 'Ransomware hits the primary datacenter, and the automated backup server was also encrypted because it was domain-joined.',
    objective: 'Implement resilient backup architectures.',
    xpReward: 130,
    options: [
      { id: '1', action: 'Implement immutable, air-gapped backup storage', description: 'Store backups securely offline or immutably.', isCorrect: true, feedback: 'Spot on! Immutability ensures malware cannot delete or encrypt your safety net.' },
      { id: '2', action: 'Pay the ransom', description: 'Trust the criminals.', isCorrect: false, feedback: 'They took your money and gave you a broken decryptor key.' },
      { id: '3', action: 'Run backups twice a day instead of once', description: 'Increase frequency.', isCorrect: false, feedback: 'You just have two encrypted backups now.' }
    ]
  },
  nis2_training: {
    id: 'nis2_training',
    category: 'nis2',
    title: 'Mandatory Awareness Training',
    subtitle: 'High Click Rate',
    intelBrief: 'A simulated phishing campaign showed a 45% click rate across the organization on links claiming to be "HR Salary Updates".',
    objective: 'Improve basic cyber hygiene through effective training.',
    xpReward: 100,
    options: [
      { id: '1', action: 'Fire everyone who clicked', description: 'Zero tolerance.', isCorrect: false, feedback: 'You just fired half your company.' },
      { id: '2', action: 'Implement targeted micro-training and gamified awareness campaigns', description: 'Educate users positively.', isCorrect: true, feedback: 'Great! Continuous, engaging training slowly reduces human risk.' },
      { id: '3', action: 'Turn off email attachments', description: 'Stop the vector.', isCorrect: false, feedback: 'Business grinds to a halt.' }
    ]
  }
};
