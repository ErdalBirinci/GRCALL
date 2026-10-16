import { EntraIDLog, PurviewDLPLog } from './types';

export const entraLogs: EntraIDLog[] = [
  {
    id: "LOG-E001",
    timestamp: "2026-06-21T01:14:22Z",
    user: "AlexW",
    ipAddress: "185.199.110.153",
    location: "Moscow, RU",
    riskLevel: "High",
    mfaStatus: "Bypassed",
    event: "Sign-in successful"
  },
  {
    id: "LOG-E002",
    timestamp: "2026-06-21T02:05:11Z",
    user: "AlexW",
    ipAddress: "185.199.110.153",
    location: "Moscow, RU",
    riskLevel: "High",
    mfaStatus: "Not Required",
    event: "SharePoint access"
  },
  {
    id: "LOG-E003",
    timestamp: "2026-06-20T08:30:00Z",
    user: "AlexW",
    ipAddress: "203.0.113.45",
    location: "London, UK",
    riskLevel: "Low",
    mfaStatus: "Success",
    event: "Sign-in successful"
  }
];

export const purviewLogs: PurviewDLPLog[] = [
  {
    id: "DLP-P001",
    timestamp: "2026-06-21T02:15:45Z",
    user: "AlexW",
    fileName: "Q3_Financial_Projections_Final.xlsx",
    sensitivityLabel: "Highly Confidential / Board",
    fileSizeMB: 14.5,
    action: "Downloaded"
  },
  {
    id: "DLP-P002",
    timestamp: "2026-06-21T02:17:10Z",
    user: "AlexW",
    fileName: "Project_Apollo_Source_Code.zip",
    sensitivityLabel: "Confidential / Engineering",
    fileSizeMB: 245.8,
    action: "Downloaded"
  },
  {
    id: "DLP-P003",
    timestamp: "2026-06-21T02:19:05Z",
    user: "AlexW",
    fileName: "Customer_PII_Database_Export.csv",
    sensitivityLabel: "GDPR / Restricted",
    fileSizeMB: 58.2,
    action: "Downloaded"
  }
];
