import { NistControl } from '../types';

export const NIST_FAMILIES = [
  { code: 'AC', name: 'Access Control', count: 25 },
  { code: 'AT', name: 'Awareness and Training', count: 6 },
  { code: 'AU', name: 'Audit and Accountability', count: 16 },
  { code: 'CA', name: 'Assessment, Authorization, and Monitoring', count: 9 },
  { code: 'CM', name: 'Configuration Management', count: 14 },
  { code: 'CP', name: 'Contingency Planning', count: 13 },
  { code: 'IA', name: 'Identification and Authentication', count: 13 },
  { code: 'IR', name: 'Incident Response', count: 10 },
  { code: 'MA', name: 'Maintenance', count: 7 },
  { code: 'MP', name: 'Media Protection', count: 8 },
  { code: 'PE', name: 'Physical and Environmental Protection', count: 20 },
  { code: 'PL', name: 'Planning', count: 11 },
  { code: 'PS', name: 'Personnel Security', count: 9 },
  { code: 'RA', name: 'Risk Assessment', count: 10 },
  { code: 'SA', name: 'System and Services Acquisition', count: 23 },
  { code: 'SC', name: 'System and Communications Protection', count: 39 },
  { code: 'SI', name: 'System and Information Integrity', count: 20 },
  { code: 'SR', name: 'Supply Chain Risk Management', count: 12 },
];

export const NIST_KEY_CONTROLS: NistControl[] = [
  {
    id: 'AC-2',
    familyCode: 'AC',
    familyName: 'Access Control',
    title: 'Account Management',
    description: 'Manages information system accounts, including establishing, activating, modifying, disabling, and removing accounts according to automated procedures.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'Requires automated account disabling after 90 days of inactivity and real-time manager approval for federal access.'
  },
  {
    id: 'AC-7',
    familyCode: 'AC',
    familyName: 'Access Control',
    title: 'Unsuccessful Logon Attempts',
    description: 'Enforces a limit of consecutive invalid logon attempts by a user and automatically locks the account.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'FedRAMP requires locking accounts after no more than 3 consecutive invalid password attempts for 15 minutes.'
  },
  {
    id: 'AU-2',
    familyCode: 'AU',
    familyName: 'Audit and Accountability',
    title: 'Event Logging',
    description: 'Identifies events that the system must log, including privilege escalation, authentication attempts, security policy changes, and file access.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'Logs must record WHO, WHAT, WHEN, WHERE, and OUTCOME. Must be forwarded off-instance to a central SIEM in real-time.'
  },
  {
    id: 'CM-8',
    familyCode: 'CM',
    familyName: 'Configuration Management',
    title: 'Information System Component Inventory',
    description: 'Develops and documents an inventory of information system components that accurately reflects the physical/virtual assets within the boundary.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'Monthly ConMon requires delivering an updated component inventory spreadsheet to the FedRAMP PMO repository.'
  },
  {
    id: 'IA-2',
    familyCode: 'IA',
    familyName: 'Identification and Authentication',
    title: 'Multi-Factor Authentication (MFA)',
    description: 'Requires multi-factor authentication for network access to privileged and non-privileged accounts.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'MFA is MANDATORY for all admin and user access. Must use PIV/CAC support or FIPS-validated phishing-resistant authenticators.'
  },
  {
    id: 'IR-6',
    familyCode: 'IR',
    familyName: 'Incident Response',
    title: 'Incident Reporting',
    description: 'Requires personnel to report suspected security incidents to internal response teams and designated federal authorities.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'FedRAMP mandates reporting PII breaches or major incidents to US-CERT (CISA) and FedRAMP PMO within 1 HOUR of confirmation!'
  },
  {
    id: 'SC-13',
    familyCode: 'SC',
    familyName: 'System and Communications Protection',
    title: 'Cryptographic Protection',
    description: 'Requires the system to implement cryptographic modules validated under FIPS 140-2 or FIPS 140-3.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'Using standard OpenSSL without FIPS mode active will result in an IMMEDIATE 3PAO High Finding during audit!'
  },
  {
    id: 'SI-2',
    familyCode: 'SI',
    familyName: 'System and Information Integrity',
    title: 'Flaw Remediation (Vulnerability Patching)',
    description: 'Identifies, reports, and corrects information system flaws and software vulnerabilities.',
    lowBaseline: true,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'FedRAMP strict timeline: High vulnerabilities must be remediated within 30 days; Moderate in 90 days; Low in 180 days.'
  },
  {
    id: 'SR-3',
    familyCode: 'SR',
    familyName: 'Supply Chain Risk Management',
    title: 'Supply Chain Controls and Processes',
    description: 'Establishes processes to identify and manage cybersecurity risks across third-party suppliers, code repositories, and software dependencies.',
    lowBaseline: false,
    moderateBaseline: true,
    highBaseline: true,
    fedrampKeyTakeaway: 'Rev 5 addition: Requires Software Bill of Materials (SBOM) and auditing open-source dependencies for malicious code.'
  }
];
