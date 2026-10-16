export interface ConditionalAccessRuleConfig {
  targetUsers: string;
  targetApp: string;
  networkLocation: string;
  userRiskLevel: string;
  grantAction: 'allow' | 'mfa' | 'compliant_device' | 'block';
}

export interface DLPRuleConfig {
  sitsSelected: string[];
  scopeWorkloads: string[];
  action: 'notify_only' | 'block_external' | 'block_all';
  policyTipText: string;
}

export interface IncidentActionState {
  deviceIsolated: boolean;
  emailDeleted: boolean;
  userDisabled: boolean;
  passwordReset: boolean;
}

export interface ComplianceScoreAction {
  id: string;
  title: string;
  category: 'Identity' | 'Data Protection' | 'Device' | 'Governance';
  points: number;
  completed: boolean;
  description: string;
  sc900Tip: string;
}

export const INITIAL_COMPLIANCE_ACTIONS: ComplianceScoreAction[] = [
  {
    id: 'mfa_admin',
    title: 'Require Multi-Factor Authentication for all Administrators',
    category: 'Identity',
    points: 27,
    completed: false,
    description: 'Enforce MFA for Global Admins, Security Admins, and Privileged Role Admins via Conditional Access.',
    sc900Tip: 'MFA blocks over 99.2% of automated identity attacks according to Microsoft Threat Intelligence.'
  },
  {
    id: 'sspr_enable',
    title: 'Enable Self-Service Password Reset (SSPR) with Banned Passwords',
    category: 'Identity',
    points: 15,
    completed: false,
    description: 'Allow users to reset passwords securely using SSPR and custom banned password dictionaries in Entra ID.',
    sc900Tip: 'SSPR reduces helpdesk password reset load while enforcing strong custom password protection lists.'
  },
  {
    id: 'purview_labels',
    title: 'Publish Auto-Labeling Sensitivity Labels for Credit Card SITs',
    category: 'Data Protection',
    points: 22,
    completed: false,
    description: 'Automatically encrypt and apply "Confidential" watermarks when credit cards are detected in documents.',
    sc900Tip: 'Auto-labeling ensures consistent encryption even when employees forget to select labels manually.'
  },
  {
    id: 'dlp_teams',
    title: 'Turn on Data Loss Prevention (DLP) for Teams & Exchange',
    category: 'Data Protection',
    points: 18,
    completed: false,
    description: 'Block external sharing of Sensitive Information Types (SITs) across Exchange Email and Teams chat.',
    sc900Tip: 'DLP rules prevent accidental or intentional external exfiltration of SSNs and financial data.'
  },
  {
    id: 'audit_premium',
    title: 'Enable Microsoft Purview Audit (Premium) Forensic Logging',
    category: 'Governance',
    points: 10,
    completed: false,
    description: 'Retain audit logs for 1+ years and record crucial forensic events like MailItemsAccessed.',
    sc900Tip: 'Audit Premium logs provide essential forensic telemetry during legal and security investigations.'
  },
  {
    id: 'resource_locks',
    title: 'Apply CanNotDelete Resource Locks to Azure Production Vaults',
    category: 'Governance',
    points: 8,
    completed: false,
    description: 'Prevent accidental or malicious deletion of production resource groups and storage accounts.',
    sc900Tip: 'Resource Locks override subscription owner permissions to prevent resource deletion.'
  }
];

export const KQL_SAMPLE_QUERIES = [
  {
    id: 'failed_logins',
    title: 'Query 1: Detect Failed Logins by IP Address',
    kql: `SigninLogs\n| where ResultType != 0\n| summarize FailedCount = count() by IPAddress, UserPrincipalName\n| where FailedCount > 5\n| sort by FailedCount desc`,
    explanation: 'Filters SigninLogs where ResultType is non-zero (failed), summarizes by IP and UPN, and flags IPs with >5 failures.',
    simulatedResult: [
      { IPAddress: '198.51.100.42 (Rogue TOR Proxy)', UserPrincipalName: 'admin@contoso.com', FailedCount: 142, Status: 'HIGH RISK ALERT' },
      { IPAddress: '203.0.113.19', UserPrincipalName: 'finance@contoso.com', FailedCount: 8, Status: 'SUSPICIOUS' }
    ]
  },
  {
    id: 'impossible_travel',
    title: 'Query 2: Identify Anomaly Sign-ins Across Geographies',
    kql: `SigninLogs\n| where Location != "United States"\n| project TimeGenerated, UserPrincipalName, Location, IPAddress, RiskLevelDuringSignIn\n| where RiskLevelDuringSignIn in ("high", "medium")`,
    explanation: 'Scans for international logins associated with elevated Entra ID Protection risk signals.',
    simulatedResult: [
      { TimeGenerated: '2026-07-29 14:22:01', UserPrincipalName: 'ceo@contoso.com', Location: 'Unknown Foreign Proxy', IPAddress: '185.220.101.5', RiskLevelDuringSignIn: 'high' }
    ]
  },
  {
    id: 'dlp_exfiltration',
    title: 'Query 3: Monitor Bulk File Exfiltration on Endpoints',
    kql: `DeviceFileEvents\n| where ActionType == "FileCopiedToRemovableMedia"\n| where FileSize > 10000000\n| summarize CopiedFiles = count(), TotalMB = sum(FileSize)/1024/1024 by DeviceName, AccountName`,
    explanation: 'Queries Defender for Endpoint telemetry for large file copies to USB drives.',
    simulatedResult: [
      { DeviceName: 'FINANCE-LAPTOP-09', AccountName: 'disgruntled.user@contoso.com', CopiedFiles: 42, TotalMB: '1450 MB', Status: 'POTENTIAL LEAK' }
    ]
  }
];
