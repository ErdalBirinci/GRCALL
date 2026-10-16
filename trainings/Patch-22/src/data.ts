import { Alert, Upgrade, GlobalEvent } from './types';

export const DEFAULT_UPGRADES: Upgrade[] = [
  {
    id: 'upg-1',
    name: 'Automation Playbooks',
    description: 'Reduces the productivity hit of Remediation actions by 50%.',
    cost: 3000,
    iconName: 'Zap',
    purchased: false,
    effectType: 'productivityArmor',
    effectValue: 0.5
  },
  {
    id: 'upg-2',
    name: 'Advanced Threat Intel',
    description: 'Increases all Security Posture gains by 30%.',
    cost: 4500,
    iconName: 'Shield',
    purchased: false,
    effectType: 'postureBoost',
    effectValue: 1.3
  },
  {
    id: 'upg-3',
    name: 'Enterprise E5 Licenses',
    description: 'Reduces the budget cost of all actions by 25%.',
    cost: 5000,
    iconName: 'TrendingDown',
    purchased: false,
    effectType: 'discount',
    effectValue: 0.75
  },
  {
    id: 'upg-4',
    name: 'Zero Trust Architecture',
    description: 'Increases all Security Posture gains by an additional 20%.',
    cost: 6000,
    iconName: 'Shield',
    purchased: false,
    effectType: 'postureBoost',
    effectValue: 1.5
  },
  {
    id: 'upg-5',
    name: 'AI-Driven SOC Assistant',
    description: 'Drastically reduces the budget cost of all actions by 50%.',
    cost: 8500,
    iconName: 'Zap',
    purchased: false,
    effectType: 'discount',
    effectValue: 0.5
  }
];

export const SCENARIO_POOL: Alert[] = [
  {
    id: "ENT-001",
    title: "MFA Fatigue Attack Detected",
    description: "User 'jsmith@patch22.com' received 45 MFA push notifications within a 10-minute window. The user eventually approved the prompt from an unknown IP address.",
    severity: "Critical",
    department: 'Finance',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Sign-in & Reset Password",
        description: "Instantly revoke all active sessions, block sign-in, and force password reset.",
        effect: { postureChange: 15, productivityChange: -10, budgetChange: 0 },
        logMessage: "User session revoked and password reset forced.",
        explanation: 'Impact: ' + "User session revoked and password reset forced."
      },
      {
        id: "act-2",
        label: "Enable Number Matching MFA",
        description: "Deploy Microsoft Authenticator number matching to mitigate push fatigue.",
        effect: { postureChange: 8, productivityChange: -2, budgetChange: -500 },
        logMessage: "Number matching enabled for MFA.",
        explanation: 'Impact: ' + "Number matching enabled for MFA."
      },
      {
        id: "act-3",
        label: "Assume User Error & Ignore",
        description: "Assume the user accidentally spammed the prompt and meant to approve it.",
        effect: { postureChange: -25, productivityChange: 5, budgetChange: 0 },
        logMessage: "Ignored MFA fatigue warning."
      }
    ]
  },
  {
    id: "INT-001",
    title: "Jailbroken iOS Device Enrolled",
    description: "A user enrolled an iPad for BYOD access that failed the Intune jailbreak detection policy. It is currently attempting to sync corporate email.",
    severity: "High",
    department: 'IT',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Wipe Corporate Data",
        description: "Immediately perform a selective wipe to remove all corporate data from the device.",
        effect: { postureChange: 10, productivityChange: -8, budgetChange: 0 },
        logMessage: "Selective wipe executed on jailbroken device."
      },
      {
        id: "act-2",
        label: "Quarantine & Notify",
        description: "Block access and send the user remediation instructions.",
        effect: { postureChange: 5, productivityChange: -3, budgetChange: -200 },
        logMessage: "Device quarantined. User notified.",
        explanation: 'Impact: ' + "Device quarantined. User notified."
      },
      {
        id: "act-3",
        label: "Grant Exception",
        description: "Allow the device for development purposes.",
        effect: { postureChange: -15, productivityChange: 5, budgetChange: 0 },
        logMessage: "Exception granted for jailbroken device."
      }
    ]
  },
  {
    id: "ENT-002",
    title: "Legacy Authentication Attempt",
    description: "Multiple failed login attempts using IMAP4 from a legacy client located in North Korea targeting the CEO's mailbox.",
    severity: "High",
    department: 'IT',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Enforce Block Legacy Auth CAP",
        description: "Enable tenant-wide Conditional Access Policy blocking all legacy authentication protocols.",
        effect: { postureChange: 12, productivityChange: -8, budgetChange: 0 },
        logMessage: "Legacy authentication blocked tenant-wide."
      },
      {
        id: "act-2",
        label: "Block IP Range",
        description: "Add the specific source IP range to the named locations blocklist.",
        effect: { postureChange: 5, productivityChange: -1, budgetChange: -100 },
        logMessage: "Source IP range blocked.",
        explanation: 'Impact: ' + "Source IP range blocked."
      },
      {
        id: "act-3",
        label: "Ignore Attempt",
        description: "Authentication failed anyway, so no immediate action is needed.",
        effect: { postureChange: -10, productivityChange: 2, budgetChange: 0 },
        logMessage: "Ignored legacy auth attempts.",
        explanation: 'Impact: ' + "Ignored legacy auth attempts."
      }
    ]
  },
  {
    id: "INT-002",
    title: "BitLocker Encryption Suspended",
    description: "A Windows 11 Enterprise device in the Finance department reported that BitLocker encryption was suspended locally by the user.",
    severity: "Medium",
    department: 'Sales',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke Access via CAP",
        description: "Mark device as non-compliant and block M365 access until encrypted.",
        effect: { postureChange: 8, productivityChange: -6, budgetChange: 0 },
        logMessage: "Device marked non-compliant. Access blocked."
      },
      {
        id: "act-2",
        label: "Force Silent Resume",
        description: "Deploy a PowerShell script via Intune to silently resume BitLocker.",
        effect: { postureChange: 5, productivityChange: 0, budgetChange: -300 },
        logMessage: "BitLocker silent resume script deployed."
      },
      {
        id: "act-3",
        label: "Send Warning Email",
        description: "Just send an email asking the user to re-enable it.",
        effect: { postureChange: -8, productivityChange: 2, budgetChange: 0 },
        logMessage: "Warning email sent to user."
      }
    ]
  },
  {
    id: "ENT-003",
    title: "Token Theft: Pass-the-Cookie",
    description: "An active session token was used from an unfamiliar location and device without an initial authentication or MFA prompt. Indicates session hijacking.",
    severity: "Critical",
    department: 'Engineering',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke All Sessions",
        description: "Strictly revoke all tokens and block sign-in until identity is verified.",
        effect: { postureChange: 15, productivityChange: -10, budgetChange: 0 },
        logMessage: "All sessions revoked. Sign-in blocked."
      },
      {
        id: "act-2",
        label: "Require Re-authentication",
        description: "Force MFA re-authentication for the specific user session.",
        effect: { postureChange: 8, productivityChange: -3, budgetChange: -200 },
        logMessage: "Forced MFA re-authentication.",
        explanation: 'Impact: ' + "Forced MFA re-authentication."
      },
      {
        id: "act-3",
        label: "Assume User Traveling",
        description: "User might be using a new device on a VPN. Ignore.",
        effect: { postureChange: -30, productivityChange: 5, budgetChange: 0 },
        logMessage: "Pass-the-cookie alert ignored.",
        explanation: 'Impact: ' + "Pass-the-cookie alert ignored."
      }
    ]
  },
  {
    id: "INT-003",
    title: "Unapproved VPN App Installed",
    description: "A managed Android Enterprise device installed 'FreeVPN Proxy', an application known for data harvesting, circumventing corporate traffic routing.",
    severity: "Medium",
    department: 'Engineering',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Uninstall App & Restrict Play Store",
        description: "Force uninstall the app and lock down Google Play to approved apps only.",
        effect: { postureChange: 10, productivityChange: -6, budgetChange: 0 },
        logMessage: "VPN app uninstalled. Play store restricted."
      },
      {
        id: "act-2",
        label: "Add to Restricted Apps List",
        description: "Mark the app as restricted and notify the user to remove it.",
        effect: { postureChange: 4, productivityChange: -2, budgetChange: -100 },
        logMessage: "App marked restricted. User notified.",
        explanation: 'Impact: ' + "App marked restricted. User notified."
      },
      {
        id: "act-3",
        label: "Allow Personal Apps",
        description: "It's a BYOD device, users can install what they want.",
        effect: { postureChange: -12, productivityChange: 4, budgetChange: 0 },
        logMessage: "Ignored VPN app installation."
      }
    ]
  },
  {
    id: "ENT-004",
    title: "Global Admin Role Assigned",
    description: "User 'helpdesk1@patch22.com' was assigned the Global Administrator role outside of Privileged Identity Management (PIM).",
    severity: "Critical",
    department: 'Engineering',
    isZeroDay: true,
    timeLimit: 30,
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Remove Role & Suspend Account",
        description: "Immediately strip the role and suspend the helpdesk account pending review.",
        effect: { postureChange: 14, productivityChange: -8, budgetChange: 0 },
        logMessage: "Global Admin role removed and account suspended."
      },
      {
        id: "act-2",
        label: "Enforce PIM",
        description: "Remove direct assignment and require PIM activation with approval.",
        effect: { postureChange: 7, productivityChange: -4, budgetChange: -400 },
        logMessage: "Role converted to PIM eligible."
      },
      {
        id: "act-3",
        label: "Acknowledge Delegation",
        description: "Assume IT management authorized this delegation.",
        effect: { postureChange: -20, productivityChange: 5, budgetChange: 0 },
        logMessage: "Global Admin assignment ignored.",
        explanation: 'Impact: ' + "Global Admin assignment ignored."
      }
    ]
  },
  {
    id: "INT-004",
    title: "Outdated iOS Version Detected",
    description: "50+ iOS devices are running iOS 15, which has known unpatched zero-day vulnerabilities being actively exploited.",
    severity: "High",
    department: 'Finance',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Access Until Updated",
        description: "Modify compliance policy to block access for iOS versions below 17.0.",
        effect: { postureChange: 12, productivityChange: -15, budgetChange: 0 },
        logMessage: "Access blocked for outdated iOS devices.",
        explanation: 'Impact: ' + "Access blocked for outdated iOS devices."
      },
      {
        id: "act-2",
        label: "Schedule Managed Update",
        description: "Force iOS update deployment via Intune over the weekend.",
        effect: { postureChange: 6, productivityChange: -2, budgetChange: -300 },
        logMessage: "Managed iOS update scheduled.",
        explanation: 'Impact: ' + "Managed iOS update scheduled."
      },
      {
        id: "act-3",
        label: "Extend Grace Period",
        description: "Give users another 90 days to update their devices.",
        effect: { postureChange: -15, productivityChange: 8, budgetChange: 0 },
        logMessage: "Grace period extended for iOS updates.",
        explanation: 'Impact: ' + "Grace period extended for iOS updates."
      }
    ]
  },
  {
    id: "ENT-005",
    title: "Suspicious Inbox Forwarding Rule",
    description: "The CFO's mailbox just created an inbox rule forwarding all emails containing 'invoice' or 'payment' to an external gmail.com address.",
    severity: "Critical",
    department: 'IT',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Disable Rule & Block User",
        description: "Delete the rule, block sign-in, and initiate incident response.",
        effect: { postureChange: 15, productivityChange: -10, budgetChange: 0 },
        logMessage: "Forwarding rule deleted. CFO account blocked.",
        explanation: 'Impact: ' + "Forwarding rule deleted. CFO account blocked."
      },
      {
        id: "act-2",
        label: "Delete Rule & Require MFA",
        description: "Delete the rule and force the user to re-authenticate with MFA.",
        effect: { postureChange: 8, productivityChange: -3, budgetChange: -250 },
        logMessage: "Rule deleted. MFA forced for CFO.",
        explanation: 'Impact: ' + "Rule deleted. MFA forced for CFO."
      },
      {
        id: "act-3",
        label: "Assume Authorized",
        description: "CFO is probably using a personal email for convenience.",
        effect: { postureChange: -25, productivityChange: 2, budgetChange: 0 },
        logMessage: "External forwarding rule ignored.",
        explanation: 'Impact: ' + "External forwarding rule ignored."
      }
    ]
  },
  {
    id: "INT-005",
    title: "MDM Profile Removed by User",
    description: "A Senior Executive removed the Intune management profile from their personal iPhone, disconnecting it from corporate control.",
    severity: "Medium",
    department: 'Finance',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke Exchange Access",
        description: "Block the device from accessing corporate email via Conditional Access.",
        effect: { postureChange: 8, productivityChange: -8, budgetChange: 0 },
        logMessage: "Exchange access revoked for unmanaged device.",
        explanation: 'Impact: ' + "Exchange access revoked for unmanaged device."
      },
      {
        id: "act-2",
        label: "Deploy App Protection Policy",
        description: "Switch to MAM (Mobile Application Management) to secure app data without MDM.",
        effect: { postureChange: 5, productivityChange: -1, budgetChange: -200 },
        logMessage: "MAM policies applied to executive device.",
        explanation: 'Impact: ' + "MAM policies applied to executive device."
      },
      {
        id: "act-3",
        label: "Executive Exception",
        description: "Executives don't like MDM. Let them access email anyway.",
        effect: { postureChange: -15, productivityChange: 6, budgetChange: 0 },
        logMessage: "Exception granted for executive device."
      }
    ]
  },
  {
    id: "ENT-006",
    title: "Anonymous IP Sign-in",
    description: "Successful login from an anonymous proxy network (Tor) to the SharePoint Admin center.",
    severity: "High",
    department: 'Executive',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Tor Access Tenant-wide",
        description: "Create CAP blocking all sign-ins from anonymous IP addresses.",
        effect: { postureChange: 12, productivityChange: -5, budgetChange: 0 },
        logMessage: "Tor and anonymous IPs blocked tenant-wide."
      },
      {
        id: "act-2",
        label: "Require Phishing-Resistant MFA",
        description: "Force FIDO2/Windows Hello authentication for risky sign-ins.",
        effect: { postureChange: 7, productivityChange: -2, budgetChange: -600 },
        logMessage: "Phishing-resistant MFA enforced for anonymous IPs.",
        explanation: 'Impact: ' + "Phishing-resistant MFA enforced for anonymous IPs."
      },
      {
        id: "act-3",
        label: "Dismiss Alert",
        description: "Admin might be traveling and using a VPN.",
        effect: { postureChange: -18, productivityChange: 3, budgetChange: 0 },
        logMessage: "Anonymous IP sign-in ignored."
      }
    ]
  },
  {
    id: "INT-006",
    title: "Third-Party Keyboard Installed",
    description: "A managed Android device installed an untrusted third-party keyboard app, posing a severe keylogging risk to corporate data.",
    severity: "High",
    department: 'Engineering',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Wipe Corporate Data",
        description: "Execute a selective wipe to prevent data exfiltration.",
        effect: { postureChange: 10, productivityChange: -6, budgetChange: 0 },
        logMessage: "Corporate data wiped due to keylogger risk.",
        explanation: 'Impact: ' + "Corporate data wiped due to keylogger risk."
      },
      {
        id: "act-2",
        label: "Block Corporate Apps",
        description: "Use App Protection Policies to block access until the keyboard is uninstalled.",
        effect: { postureChange: 6, productivityChange: -3, budgetChange: -150 },
        logMessage: "Corporate apps blocked until keyboard removed.",
        explanation: 'Impact: ' + "Corporate apps blocked until keyboard removed."
      },
      {
        id: "act-3",
        label: "Ignore",
        description: "User prefers the custom keyboard.",
        effect: { postureChange: -20, productivityChange: 5, budgetChange: 0 },
        logMessage: "Third-party keyboard allowed.",
        explanation: 'Impact: ' + "Third-party keyboard allowed."
      }
    ]
  },
  {
    id: "ENT-007",
    title: "Leaked Credentials Detected",
    description: "Entra ID Identity Protection found a match for user 'mkane@patch22.com' credentials on the dark web.",
    severity: "High",
    department: 'Finance',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Force Password Reset & Block",
        description: "Block account immediately until password is changed securely.",
        effect: { postureChange: 12, productivityChange: -5, budgetChange: 0 },
        logMessage: "Account blocked and password reset forced.",
        explanation: 'Impact: ' + "Account blocked and password reset forced."
      },
      {
        id: "act-2",
        label: "Enforce Azure AD Password Protection",
        description: "Deploy custom banned password list to prevent reuse of leaked passwords.",
        effect: { postureChange: 8, productivityChange: -2, budgetChange: -300 },
        logMessage: "Banned password list updated.",
        explanation: 'Impact: ' + "Banned password list updated."
      },
      {
        id: "act-3",
        label: "Notify User Only",
        description: "Just send an email suggesting they change their password.",
        effect: { postureChange: -18, productivityChange: 4, budgetChange: 0 },
        logMessage: "User notified of leaked credentials."
      }
    ]
  },
  {
    id: "INT-007",
    title: "Windows Defender Disabled",
    description: "Real-time protection in Windows Defender was disabled via local registry edit on a developer's workstation.",
    severity: "Critical",
    department: 'HR',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Isolate Device",
        description: "Cut off network access to the device using Defender for Endpoint.",
        effect: { postureChange: 15, productivityChange: -10, budgetChange: 0 },
        logMessage: "Device isolated from network."
      },
      {
        id: "act-2",
        label: "Force Policy Sync",
        description: "Push Intune compliance policy to re-enable Defender automatically.",
        effect: { postureChange: 7, productivityChange: -1, budgetChange: -100 },
        logMessage: "Defender re-enabled via Intune sync.",
        explanation: 'Impact: ' + "Defender re-enabled via Intune sync."
      },
      {
        id: "act-3",
        label: "Allow for Development",
        description: "Developers need to disable AV for compiling code.",
        effect: { postureChange: -25, productivityChange: 8, budgetChange: 0 },
        logMessage: "Defender disabled allowed for developer."
      }
    ]
  },
  {
    id: "ENT-008",
    title: "Malicious App Consent",
    description: "An OAuth application 'O365 Email Backup' requested and was granted 'Mail.Read' permissions by 10 users.",
    severity: "High",
    department: 'Finance',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke Consent & Disable App",
        description: "Remove consent for all users and block the app tenant-wide.",
        effect: { postureChange: 14, productivityChange: -6, budgetChange: 0 },
        logMessage: "Malicious app blocked and consent revoked.",
        explanation: 'Impact: ' + "Malicious app blocked and consent revoked."
      },
      {
        id: "act-2",
        label: "Enable Admin Consent Workflow",
        description: "Require admin approval for all future OAuth app requests.",
        effect: { postureChange: 8, productivityChange: -3, budgetChange: -400 },
        logMessage: "Admin consent workflow enabled."
      },
      {
        id: "act-3",
        label: "Trust Users",
        description: "Assume it's a legitimate tool users found.",
        effect: { postureChange: -20, productivityChange: 6, budgetChange: 0 },
        logMessage: "OAuth app consent ignored."
      }
    ]
  },
  {
    id: "INT-008",
    title: "Mass Device Wipe Initiated",
    description: "An administrator account initiated a remote wipe command on 25 Intune-managed devices simultaneously.",
    severity: "Critical",
    department: 'Sales',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Cancel Wipes & Suspend Admin",
        description: "Cancel pending wipes and block the admin account.",
        effect: { postureChange: 15, productivityChange: -8, budgetChange: 0 },
        logMessage: "Wipes cancelled. Admin account suspended."
      },
      {
        id: "act-2",
        label: "Require Approval for Wipes",
        description: "Implement multi-admin approval for bulk device actions.",
        effect: { postureChange: 8, productivityChange: -2, budgetChange: -500 },
        logMessage: "Multi-admin approval required for wipes.",
        explanation: 'Impact: ' + "Multi-admin approval required for wipes."
      },
      {
        id: "act-3",
        label: "Let Wipes Proceed",
        description: "Assume the admin is performing routine offboarding.",
        effect: { postureChange: -25, productivityChange: -10, budgetChange: 0 },
        logMessage: "Mass wipe allowed to proceed."
      }
    ]
  },
  {
    id: "ENT-009",
    title: "Guest User Accessing HR Site",
    description: "A guest user from a partner organization accessed a highly sensitive SharePoint site containing employee salaries.",
    severity: "High",
    department: 'HR',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke Guest Access & Block",
        description: "Immediately remove the guest user from the tenant.",
        effect: { postureChange: 12, productivityChange: -4, budgetChange: 0 },
        logMessage: "Guest user removed from tenant."
      },
      {
        id: "act-2",
        label: "Implement Sensitivity Labels",
        description: "Apply Purview sensitivity labels to block guest access to the site.",
        effect: { postureChange: 8, productivityChange: -2, budgetChange: -350 },
        logMessage: "Sensitivity labels applied to HR site.",
        explanation: 'Impact: ' + "Sensitivity labels applied to HR site."
      },
      {
        id: "act-3",
        label: "Ignore",
        description: "Assume the partner needs access for an audit.",
        effect: { postureChange: -18, productivityChange: 4, budgetChange: 0 },
        logMessage: "Guest access to HR site ignored."
      }
    ]
  },
  {
    id: "INT-009",
    title: "USB Drive Plugged into Secure Kiosk",
    description: "An unknown USB mass storage device was plugged into a frontline worker kiosk running Windows 11.",
    severity: "Medium",
    department: 'Sales',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Removable Storage",
        description: "Push Intune device restriction policy blocking all USB drives.",
        effect: { postureChange: 10, productivityChange: -5, budgetChange: 0 },
        logMessage: "Removable storage blocked via Intune.",
        explanation: 'Impact: ' + "Removable storage blocked via Intune."
      },
      {
        id: "act-2",
        label: "Enable Defender USB Scan",
        description: "Force automated malware scan on USB insertion.",
        effect: { postureChange: 5, productivityChange: -1, budgetChange: -150 },
        logMessage: "Defender USB scan enabled.",
        explanation: 'Impact: ' + "Defender USB scan enabled."
      },
      {
        id: "act-3",
        label: "Ignore",
        description: "Workers need USBs to transfer files.",
        effect: { postureChange: -15, productivityChange: 5, budgetChange: 0 },
        logMessage: "USB insertion ignored."
      }
    ]
  },
  {
    id: "ENT-010",
    title: "High-Volume Data Exfiltration",
    description: "Over 500GB of data was downloaded from SharePoint via a compromised account within 2 hours.",
    severity: "Critical",
    department: 'IT',
    source: "Entra ID",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Disable Account & Block IP",
        description: "Instantly disable the user and block the source IP at the firewall.",
        effect: { postureChange: 15, productivityChange: -8, budgetChange: 0 },
        logMessage: "Account disabled and IP blocked."
      },
      {
        id: "act-2",
        label: "Trigger Incident Response Playbook",
        description: "Engage external IR team to investigate the breach.",
        effect: { postureChange: 8, productivityChange: 0, budgetChange: -2000 },
        logMessage: "External IR team engaged.",
        explanation: 'Impact: ' + "External IR team engaged."
      },
      {
        id: "act-3",
        label: "Assume Legitimate Backup",
        description: "User is probably backing up their files before leaving.",
        effect: { postureChange: -30, productivityChange: 2, budgetChange: 0 },
        logMessage: "Mass download ignored.",
        explanation: 'Impact: ' + "Mass download ignored."
      }
    ]
  },
  {
    id: "INT-010",
    title: "Rooted Android Device Access",
    description: "A rooted Android device enrolled via BYOD attempted to access Microsoft Teams and Outlook.",
    severity: "High",
    department: 'Executive',
    source: "Intune",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Device & Wipe Apps",
        description: "Block access and wipe corporate apps from the rooted device.",
        effect: { postureChange: 12, productivityChange: -6, budgetChange: 0 },
        logMessage: "Device blocked and apps wiped."
      },
      {
        id: "act-2",
        label: "Enforce App Protection",
        description: "Require PIN and prevent copy/paste for corporate apps.",
        effect: { postureChange: 6, productivityChange: -2, budgetChange: -200 },
        logMessage: "App protection enforced on rooted device.",
        explanation: 'Impact: ' + "App protection enforced on rooted device."
      },
      {
        id: "act-3",
        label: "Allow Access",
        description: "Rooted devices are fine for developers.",
        effect: { postureChange: -18, productivityChange: 5, budgetChange: 0 },
        logMessage: "Rooted device access allowed."
      }
    ]
  },
  {
    id: "PUR-001",
    title: "Credit Card Data in Teams Chat",
    description: "User shared an unencrypted Excel file containing 450 customer credit card numbers in a public Teams channel.",
    severity: "Critical",
    department: 'Executive',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Message & Enforce Training",
        description: "Delete the message, block the file, and assign mandatory compliance training.",
        effect: { postureChange: 14, productivityChange: -5, budgetChange: -200 },
        logMessage: "Message blocked. Compliance training assigned.",
        explanation: 'Impact: ' + "Message blocked. Compliance training assigned."
      },
      {
        id: "act-2",
        label: "Block Message & Notify Manager",
        description: "Block the file and automatically notify the user's manager.",
        effect: { postureChange: 8, productivityChange: -2, budgetChange: 0 },
        logMessage: "PCI data blocked in Teams. Manager notified."
      },
      {
        id: "act-3",
        label: "Override as False Positive",
        description: "Assume they are test credit cards for development.",
        effect: { postureChange: -25, productivityChange: 5, budgetChange: 0 },
        logMessage: "DLP alert overridden."
      }
    ]
  },
  {
    id: "DEF-001",
    title: "Malicious Macro in Email",
    description: "Defender for Office 365 detected an invoice PDF containing an embedded malicious macro targeting the HR department.",
    severity: "High",
    department: 'Sales',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "ZAP & Block Sender Domain",
        description: "Purge all copies of the email and block the entire sending domain at the tenant level.",
        effect: { postureChange: 12, productivityChange: -4, budgetChange: 0 },
        logMessage: "Malicious email ZAPped. Domain blocked."
      },
      {
        id: "act-2",
        label: "Soft Quarantine",
        description: "Move the email to quarantine and allow admins to review.",
        effect: { postureChange: 6, productivityChange: -1, budgetChange: -100 },
        logMessage: "Email moved to admin quarantine."
      },
      {
        id: "act-3",
        label: "Release to Inboxes",
        description: "HR complains they need the invoice. Release it.",
        effect: { postureChange: -20, productivityChange: 6, budgetChange: 0 },
        logMessage: "Malicious macro email released to users.",
        explanation: 'Impact: ' + "Malicious macro email released to users."
      }
    ]
  },
  {
    id: "PUR-002",
    title: "Mass Download by Departing Employee",
    description: "Insider Risk Management detected a user who gave their two weeks' notice downloading 50GB of confidential R&D files from SharePoint.",
    severity: "Critical",
    department: 'Sales',
    isZeroDay: true,
    timeLimit: 30,
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke Access & Legal Hold",
        description: "Block M365 access immediately, place mailbox on legal hold, and notify HR.",
        effect: { postureChange: 15, productivityChange: -8, budgetChange: -500 },
        logMessage: "Access revoked. Legal hold applied."
      },
      {
        id: "act-2",
        label: "Block Download & Warn",
        description: "Block further downloads and send a warning to the user.",
        effect: { postureChange: 8, productivityChange: -2, budgetChange: 0 },
        logMessage: "Downloads blocked for departing employee."
      },
      {
        id: "act-3",
        label: "Ignore Activity",
        description: "They probably just want to keep their personal files.",
        effect: { postureChange: -30, productivityChange: 4, budgetChange: 0 },
        logMessage: "Insider risk alert ignored."
      }
    ]
  },
  {
    id: "DEF-002",
    title: "Mimikatz Execution Detected",
    description: "Defender for Endpoint blocked an attempt to dump LSASS memory using a known Mimikatz signature on a Domain Controller.",
    severity: "Critical",
    department: 'Executive',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Isolate Server & Run AV Scan",
        description: "Network isolate the Domain Controller and run a full Microsoft Defender Antivirus scan.",
        effect: { postureChange: 18, productivityChange: -20, budgetChange: 0 },
        logMessage: "Domain Controller isolated. Full scan initiated."
      },
      {
        id: "act-2",
        label: "Engage Incident Response",
        description: "Keep server online but hire external IR to investigate the credential dumping attempt.",
        effect: { postureChange: 10, productivityChange: 0, budgetChange: -3000 },
        logMessage: "External IR engaged for Mimikatz alert.",
        explanation: 'Impact: ' + "External IR engaged for Mimikatz alert."
      },
      {
        id: "act-3",
        label: "Mark as False Positive",
        description: "Assume it's an admin running a security tool.",
        effect: { postureChange: -35, productivityChange: 5, budgetChange: 0 },
        logMessage: "Mimikatz alert dismissed."
      }
    ]
  },
  {
    id: "PUR-003",
    title: "PII Sent to External Gmail",
    description: "A user emailed a spreadsheet containing Social Security Numbers of 50 employees to a personal Gmail account.",
    severity: "High",
    department: 'IT',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Recall Message & Block User",
        description: "Attempt to recall the message using Office 365 message recall and disable the sender's account.",
        effect: { postureChange: 12, productivityChange: -5, budgetChange: 0 },
        logMessage: "Message recalled. User blocked."
      },
      {
        id: "act-2",
        label: "Apply OME Encryption",
        description: "Automatically encrypt the email using Office 365 Message Encryption.",
        effect: { postureChange: 7, productivityChange: -1, budgetChange: -100 },
        logMessage: "Email encrypted via DLP policy."
      },
      {
        id: "act-3",
        label: "Allow with Justification",
        description: "Allow the email to be sent because the user clicked 'Override: Business Justification'.",
        effect: { postureChange: -15, productivityChange: 6, budgetChange: 0 },
        logMessage: "DLP override accepted for SSN data."
      }
    ]
  },
  {
    id: "DEF-003",
    title: "Ransomware Behavior Blocked",
    description: "Controlled Folder Access blocked a suspicious executable from encrypting files in a user's Documents folder.",
    severity: "High",
    department: 'IT',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Isolate Endpoint & Image",
        description: "Disconnect device from network and submit the executable to Microsoft for deep analysis.",
        effect: { postureChange: 14, productivityChange: -6, budgetChange: 0 },
        logMessage: "Endpoint isolated due to ransomware behavior.",
        explanation: 'Impact: ' + "Endpoint isolated due to ransomware behavior."
      },
      {
        id: "act-2",
        label: "Quarantine Executable",
        description: "Remove the suspicious file but leave the device on the network.",
        effect: { postureChange: 6, productivityChange: -2, budgetChange: -50 },
        logMessage: "Suspicious executable quarantined."
      },
      {
        id: "act-3",
        label: "Allow App Through CFA",
        description: "Add an exception for the executable, assuming it's a legitimate custom line-of-business app.",
        effect: { postureChange: -25, productivityChange: 8, budgetChange: 0 },
        logMessage: "Ransomware behavior exception added.",
        explanation: 'Impact: ' + "Ransomware behavior exception added."
      }
    ]
  },
  {
    id: "PUR-004",
    title: "Source Code Uploaded to GitHub",
    description: "Endpoint DLP detected a developer uploading proprietary source code files (.cs, .js) to a public GitHub repository.",
    severity: "Critical",
    department: 'HR',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Upload & Revoke GitHub Access",
        description: "Block the file transfer via Endpoint DLP and block github.com via Defender Web Content Filtering.",
        effect: { postureChange: 15, productivityChange: -12, budgetChange: 0 },
        logMessage: "Source code upload blocked. GitHub restricted.",
        explanation: 'Impact: ' + "Source code upload blocked. GitHub restricted."
      },
      {
        id: "act-2",
        label: "Warn User",
        description: "Show a policy tip warning the user not to upload intellectual property.",
        effect: { postureChange: 5, productivityChange: -1, budgetChange: -200 },
        logMessage: "DLP warning displayed for source code."
      },
      {
        id: "act-3",
        label: "Ignore",
        description: "Developers need to share code. It's fine.",
        effect: { postureChange: -28, productivityChange: 5, budgetChange: 0 },
        logMessage: "Source code upload ignored.",
        explanation: 'Impact: ' + "Source code upload ignored."
      }
    ]
  },
  {
    id: "DEF-004",
    title: "Suspicious PowerShell Command",
    description: "A base64 encoded PowerShell command was executed on a workstation, attempting to connect to a known C2 server.",
    severity: "High",
    department: 'Sales',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Kill Process & Block C2",
        description: "Terminate the PowerShell process and add the C2 IP to the tenant blocklist.",
        effect: { postureChange: 12, productivityChange: -4, budgetChange: 0 },
        logMessage: "Malicious PowerShell killed. C2 blocked."
      },
      {
        id: "act-2",
        label: "Run Automated Investigation",
        description: "Trigger Defender's Automated Investigation and Response (AIR) playbook.",
        effect: { postureChange: 8, productivityChange: -1, budgetChange: -150 },
        logMessage: "AIR playbook started for PowerShell alert."
      },
      {
        id: "act-3",
        label: "Dismiss Alert",
        description: "Assume an IT admin is running a logon script.",
        effect: { postureChange: -22, productivityChange: 3, budgetChange: 0 },
        logMessage: "PowerShell alert dismissed."
      }
    ]
  },
  {
    id: "PUR-005",
    title: "Downgrading Sensitivity Label",
    description: "A user manually changed the sensitivity label of a document from 'Highly Confidential' to 'Public'.",
    severity: "Medium",
    department: 'Finance',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revert Label & Lock File",
        description: "Automatically revert to 'Highly Confidential' and restrict access to the file owner.",
        effect: { postureChange: 10, productivityChange: -5, budgetChange: 0 },
        logMessage: "Sensitivity label reverted. File locked."
      },
      {
        id: "act-2",
        label: "Require Justification",
        description: "Force the user to provide a written justification for the downgrade.",
        effect: { postureChange: 5, productivityChange: -2, budgetChange: -50 },
        logMessage: "Justification required for label downgrade."
      },
      {
        id: "act-3",
        label: "Accept Downgrade",
        description: "Assume the document is ready for public release.",
        effect: { postureChange: -15, productivityChange: 4, budgetChange: 0 },
        logMessage: "Label downgrade accepted.",
        explanation: 'Impact: ' + "Label downgrade accepted."
      }
    ]
  },
  {
    id: "DEF-005",
    title: "Business Email Compromise (BEC)",
    description: "Defender detected an email originating from a high-profile executive's spoofed domain, requesting an urgent wire transfer.",
    severity: "Critical",
    department: 'Finance',
    isZeroDay: true,
    timeLimit: 30,
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Email & Enforce DMARC",
        description: "Drop the email and change DMARC policy to 'reject' for the spoofed domain.",
        effect: { postureChange: 16, productivityChange: -8, budgetChange: 0 },
        logMessage: "BEC email dropped. DMARC policy updated."
      },
      {
        id: "act-2",
        label: "Send to Junk",
        description: "Route the email to the user's junk folder with a safety tip.",
        effect: { postureChange: 6, productivityChange: -1, budgetChange: -100 },
        logMessage: "BEC email routed to junk."
      },
      {
        id: "act-3",
        label: "Deliver to Inbox",
        description: "Deliver it just in case it's actually the executive using a different email.",
        effect: { postureChange: -30, productivityChange: 5, budgetChange: 0 },
        logMessage: "Spoofed email delivered."
      }
    ]
  },
  {
    id: "PUR-006",
    title: "Confidential Project Data Shared Externally",
    description: "A SharePoint folder containing 'Project Apollo' financials was shared with an anonymous, anyone-can-view link.",
    severity: "High",
    department: 'Finance',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke All External Links",
        description: "Remove all anonymous sharing links for the entire site collection.",
        effect: { postureChange: 14, productivityChange: -10, budgetChange: 0 },
        logMessage: "Anonymous links revoked for SharePoint site.",
        explanation: 'Impact: ' + "Anonymous links revoked for SharePoint site."
      },
      {
        id: "act-2",
        label: "Expire Link in 24 Hours",
        description: "Set the sharing link to expire automatically tomorrow.",
        effect: { postureChange: 6, productivityChange: -2, budgetChange: -150 },
        logMessage: "Anonymous link set to expire.",
        explanation: 'Impact: ' + "Anonymous link set to expire."
      },
      {
        id: "act-3",
        label: "Ignore Sharing",
        description: "The user must have wanted it public.",
        effect: { postureChange: -22, productivityChange: 6, budgetChange: 0 },
        logMessage: "Anonymous sharing allowed."
      }
    ]
  },
  {
    id: "DEF-006",
    title: "Lateral Movement Detected",
    description: "Defender for Identity detected a Pass-the-Hash attack attempting to access multiple servers using compromised credentials.",
    severity: "Critical",
    department: 'Executive',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Disable Compromised Account",
        description: "Immediately disable the user account in Active Directory to halt lateral movement.",
        effect: { postureChange: 16, productivityChange: -6, budgetChange: 0 },
        logMessage: "Account disabled due to lateral movement."
      },
      {
        id: "act-2",
        label: "Deploy Honeypot Tokens",
        description: "Inject fake credentials into LSASS to track the attacker's next move.",
        effect: { postureChange: 8, productivityChange: -1, budgetChange: -800 },
        logMessage: "Honeypot tokens deployed.",
        explanation: 'Impact: ' + "Honeypot tokens deployed."
      },
      {
        id: "act-3",
        label: "Monitor Only",
        description: "Watch the attack to see what they are trying to access.",
        effect: { postureChange: -35, productivityChange: 2, budgetChange: 0 },
        logMessage: "Lateral movement monitored passively.",
        explanation: 'Impact: ' + "Lateral movement monitored passively."
      }
    ]
  },
  {
    id: "PUR-007",
    title: "USB Copy of Patient Records",
    description: "Endpoint DLP blocked a user copying a CSV file with 1,000 patient medical records (HIPAA) to a removable USB drive.",
    severity: "High",
    department: 'HR',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Maintain Block & Alert Compliance Officer",
        description: "Keep the block active and generate a high-severity incident for the privacy team.",
        effect: { postureChange: 12, productivityChange: -4, budgetChange: 0 },
        logMessage: "USB transfer blocked. Compliance notified.",
        explanation: 'Impact: ' + "USB transfer blocked. Compliance notified."
      },
      {
        id: "act-2",
        label: "Require Endpoint Encryption",
        description: "Allow copy only if the USB drive is BitLocker encrypted.",
        effect: { postureChange: 7, productivityChange: -2, budgetChange: -200 },
        logMessage: "USB transfer allowed with BitLocker.",
        explanation: 'Impact: ' + "USB transfer allowed with BitLocker."
      },
      {
        id: "act-3",
        label: "Override Block",
        description: "User says they need to take the files to a remote clinic.",
        effect: { postureChange: -25, productivityChange: 8, budgetChange: 0 },
        logMessage: "HIPAA data transfer override approved."
      }
    ]
  },
  {
    id: "DEF-007",
    title: "Zero-Day Vulnerability Exploit",
    description: "Defender Vulnerability Management detected an active exploit attempt against an unpatched Adobe Reader vulnerability.",
    severity: "Critical",
    department: 'Engineering',
    isZeroDay: true,
    timeLimit: 30,
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Application",
        description: "Use Defender Application Control to block Adobe Reader from running entirely until patched.",
        effect: { postureChange: 15, productivityChange: -15, budgetChange: 0 },
        logMessage: "Adobe Reader blocked tenant-wide.",
        explanation: 'Impact: ' + "Adobe Reader blocked tenant-wide."
      },
      {
        id: "act-2",
        label: "Push Emergency Patch",
        description: "Deploy an out-of-band update via Intune to mitigate the vulnerability.",
        effect: { postureChange: 9, productivityChange: -3, budgetChange: -500 },
        logMessage: "Emergency patch deployed."
      },
      {
        id: "act-3",
        label: "Accept Risk",
        description: "Wait for the normal patch Tuesday cycle.",
        effect: { postureChange: -28, productivityChange: 5, budgetChange: 0 },
        logMessage: "Zero-day risk accepted.",
        explanation: 'Impact: ' + "Zero-day risk accepted."
      }
    ]
  },
  {
    id: "PUR-008",
    title: "Printing Sensitive Documents",
    description: "A user in the Legal department is attempting to print 50 pages of 'M&A Confidential' documents to a home printer.",
    severity: "Medium",
    department: 'IT',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Print & Enforce Corporate Printers",
        description: "Prevent the print job and restrict printing to approved corporate network printers.",
        effect: { postureChange: 10, productivityChange: -6, budgetChange: 0 },
        logMessage: "Home printing blocked for sensitive data.",
        explanation: 'Impact: ' + "Home printing blocked for sensitive data."
      },
      {
        id: "act-2",
        label: "Apply Watermark",
        description: "Allow printing but force a visible 'CONFIDENTIAL - DO NOT DISTRIBUTE' watermark.",
        effect: { postureChange: 6, productivityChange: -1, budgetChange: -100 },
        logMessage: "Watermark applied to printed documents.",
        explanation: 'Impact: ' + "Watermark applied to printed documents."
      },
      {
        id: "act-3",
        label: "Allow Unrestricted Printing",
        description: "Let the lawyer print their documents at home without interference.",
        effect: { postureChange: -15, productivityChange: 5, budgetChange: 0 },
        logMessage: "Unrestricted home printing allowed.",
        explanation: 'Impact: ' + "Unrestricted home printing allowed."
      }
    ]
  },
  {
    id: "DEF-008",
    title: "Malicious URL Clicked in Teams",
    description: "Safe Links protected a user who clicked a phishing link in a Teams message from a compromised external guest.",
    severity: "High",
    department: 'Engineering',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block Domain & Remove Guest",
        description: "Block the malicious domain globally and revoke the external guest's access to Teams.",
        effect: { postureChange: 12, productivityChange: -4, budgetChange: 0 },
        logMessage: "Malicious domain blocked. Guest removed.",
        explanation: 'Impact: ' + "Malicious domain blocked. Guest removed."
      },
      {
        id: "act-2",
        label: "Warn User on Click",
        description: "Show a Safe Links warning page but allow the user to click through if they choose.",
        effect: { postureChange: 4, productivityChange: 0, budgetChange: -50 },
        logMessage: "Safe Links warning enabled.",
        explanation: 'Impact: ' + "Safe Links warning enabled."
      },
      {
        id: "act-3",
        label: "Disable Safe Links",
        description: "Safe Links is slowing down browsing. Turn it off.",
        effect: { postureChange: -20, productivityChange: 8, budgetChange: 0 },
        logMessage: "Safe Links disabled."
      }
    ]
  },
  {
    id: "PUR-009",
    title: "Data Deletion by Insider",
    description: "An Insider Risk policy triggered because a disgruntled employee permanently deleted 10,000 files from their OneDrive.",
    severity: "Critical",
    department: 'IT',
    isZeroDay: true,
    timeLimit: 30,
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Restore Files & Suspend User",
        description: "Initiate OneDrive rollback to restore the files and immediately suspend the user account.",
        effect: { postureChange: 14, productivityChange: -5, budgetChange: 0 },
        logMessage: "OneDrive restored. User suspended.",
        explanation: 'Impact: ' + "OneDrive restored. User suspended."
      },
      {
        id: "act-2",
        label: "Retain via Retention Policy",
        description: "Ensure the files are kept in the Preservation Hold library for compliance review.",
        effect: { postureChange: 8, productivityChange: -1, budgetChange: -200 },
        logMessage: "Deleted files retained via policy."
      },
      {
        id: "act-3",
        label: "Let Them Delete",
        description: "They are probably just cleaning up old drafts.",
        effect: { postureChange: -25, productivityChange: 2, budgetChange: 0 },
        logMessage: "Mass deletion ignored.",
        explanation: 'Impact: ' + "Mass deletion ignored."
      }
    ]
  },
  {
    id: "DEF-009",
    title: "Brute Force Attack on RDP",
    description: "Defender for Endpoint detected thousands of failed RDP login attempts against an Azure VM from a foreign IP.",
    severity: "High",
    department: 'Sales',
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Block RDP & Require Bastion",
        description: "Close port 3389 and force admins to use Azure Bastion for remote access.",
        effect: { postureChange: 15, productivityChange: -8, budgetChange: -300 },
        logMessage: "RDP blocked. Azure Bastion enforced.",
        explanation: 'Impact: ' + "RDP blocked. Azure Bastion enforced."
      },
      {
        id: "act-2",
        label: "Block Attacker IP",
        description: "Add the specific attacker IP to the Network Security Group blocklist.",
        effect: { postureChange: 6, productivityChange: -1, budgetChange: 0 },
        logMessage: "Attacker IP blocked in NSG.",
        explanation: 'Impact: ' + "Attacker IP blocked in NSG."
      },
      {
        id: "act-3",
        label: "Ignore Logs",
        description: "RDP brute force happens all the time. It's fine as long as they don't get in.",
        effect: { postureChange: -15, productivityChange: 2, budgetChange: 0 },
        logMessage: "RDP brute force ignored.",
        explanation: 'Impact: ' + "RDP brute force ignored."
      }
    ]
  },
  {
    id: "PUR-010",
    title: "Inappropriate Content in Teams",
    description: "Communication Compliance detected toxic language and harassment in a private Teams chat between two employees.",
    severity: "Medium",
    department: 'Finance',
    source: "Purview",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Remove Message & Escalate to HR",
        description: "Delete the offending message and automatically open a case with Human Resources.",
        effect: { postureChange: 10, productivityChange: -4, budgetChange: 0 },
        logMessage: "Harassment message removed. HR notified.",
        explanation: 'Impact: ' + "Harassment message removed. HR notified."
      },
      {
        id: "act-2",
        label: "Send Policy Reminder",
        description: "Send an automated Teams bot message reminding the users of the Code of Conduct.",
        effect: { postureChange: 5, productivityChange: -1, budgetChange: -50 },
        logMessage: "Code of conduct reminder sent.",
        explanation: 'Impact: ' + "Code of conduct reminder sent."
      },
      {
        id: "act-3",
        label: "Ignore Chat",
        description: "Don't police employee conversations.",
        effect: { postureChange: -10, productivityChange: 3, budgetChange: 0 },
        logMessage: "Toxic chat ignored."
      }
    ]
  },
  {
    id: "DEF-010",
    title: "OAuth App Exfiltration",
    description: "Defender for Cloud Apps identified a sudden spike in data downloaded via a previously approved OAuth application.",
    severity: "Critical",
    department: 'Sales',
    isZeroDay: true,
    timeLimit: 30,
    source: "Defender",
    timestamp: new Date().toISOString(),
    actions: [
      {
        id: "act-1",
        label: "Revoke OAuth Token",
        description: "Immediately invalidate the application's API token to stop the exfiltration.",
        effect: { postureChange: 14, productivityChange: -6, budgetChange: 0 },
        logMessage: "OAuth token revoked for suspicious app."
      },
      {
        id: "act-2",
        label: "Throttle API Access",
        description: "Apply a conditional access session control to limit the download speed.",
        effect: { postureChange: 7, productivityChange: -2, budgetChange: -200 },
        logMessage: "API access throttled for OAuth app."
      },
      {
        id: "act-3",
        label: "Assume Legitimate Sync",
        description: "It's probably just a monthly backup job running.",
        effect: { postureChange: -25, productivityChange: 5, budgetChange: 0 },
        logMessage: "OAuth data spike ignored.",
        explanation: 'Impact: ' + "OAuth data spike ignored."
      }
    ]
  }
];

const getRandomAlert = () => SCENARIO_POOL[Math.floor(Math.random() * SCENARIO_POOL.length)];
export const GLOBAL_EVENTS: GlobalEvent[] = [
  {
    id: "GE-001",
    title: "Microsoft 365 Global Outage",
    description: "A major Azure networking issue has taken M365 offline globally. Users cannot access Teams or Outlook.",
    impact: { postureChange: -5, productivityChange: -30, budgetChange: 0 }
  },
  {
    id: "GE-002",
    title: "Zero-Day Vulnerability Discovered",
    description: "A critical zero-day flaw in Windows Kernel was just published. Active exploitation is happening in the wild.",
    impact: { postureChange: -20, productivityChange: 0, budgetChange: -500 }
  },
  {
    id: "GE-003",
    title: "Phishing Campaign Targets Our Industry",
    description: "A sophisticated state-sponsored phishing campaign is aggressively targeting competitors in our sector.",
    impact: { postureChange: -15, productivityChange: -5, budgetChange: 0 }
  },
  {
    id: "GE-004",
    title: "New Privacy Regulation Enacted",
    description: "The government just passed a strict new data privacy law. Compliance requirements are immediately increased.",
    impact: { postureChange: -10, productivityChange: -10, budgetChange: -1000 }
  },
  {
    id: "GE-005",
    title: "Cloud Service Provider Breach",
    description: "A third-party HR vendor we use was breached. Their systems are compromised, putting our employee data at risk.",
    impact: { postureChange: -25, productivityChange: -5, budgetChange: 0 }
  },
  {
    id: "GE-006",
    title: "Supply Chain Attack on Software Vendor",
    description: "A popular IT management tool we use pushed a compromised update. We need to isolate systems immediately.",
    impact: { postureChange: -30, productivityChange: -15, budgetChange: 0 }
  },
  {
    id: "GE-007",
    title: "Ransomware Gang Hits Key Supplier",
    description: "One of our main hardware suppliers is down due to ransomware, disrupting our device procurement pipeline.",
    impact: { postureChange: 0, productivityChange: -20, budgetChange: -2000 }
  },
  {
    id: "GE-008",
    title: "Board Demands Security Audit",
    description: "After news of a competitor's breach, the Board of Directors demands an immediate, comprehensive security audit.",
    impact: { postureChange: 10, productivityChange: -15, budgetChange: -5000 }
  },
  {
    id: "GE-009",
    title: "Major Competitor Breached",
    description: "A rival company lost all their customer data. Customers are flocking to us, but scrutiny on our security is sky-high.",
    impact: { postureChange: -10, productivityChange: 20, budgetChange: 0 }
  },
  {
    id: "GE-010",
    title: "Global Cyber Warfare Escalation",
    description: "Geopolitical tensions have led to massive DDoS attacks globally. Internet routing is unstable.",
    impact: { postureChange: -5, productivityChange: -25, budgetChange: 0 }
  }
];

export const INITIAL_ALERTS: Alert[] = [
  { ...getRandomAlert(), id: 'ALT-1001' },
  { ...getRandomAlert(), id: 'ALT-1002' },
  { ...getRandomAlert(), id: 'ALT-1003' }
];
