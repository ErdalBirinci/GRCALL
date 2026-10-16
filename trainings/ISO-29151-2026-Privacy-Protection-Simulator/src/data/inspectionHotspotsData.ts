export interface InspectionHotspot {
  id: string;
  stepId: string;
  label: string;
  position: { top: string; left: string }; // e.g. top: "28%", left: "75%"
  title: string;
  isoClause: string;
  vulnerabilityType: 'CRITICAL NON-CONFORMITY' | 'UNPROTECTED PII EXPOSURE' | 'COMPLIANCE FLAG' | 'BEST PRACTICE DEFICIT';
  severity: 'high' | 'medium' | 'low';
  detectedPii: string;
  description: string;
  remediation: string;
  xpBonus: number;
}

export const INSPECTION_HOTSPOTS: Record<string, InspectionHotspot[]> = {
  'c1-s1': [
    {
      id: 'hs-c1s1-1',
      stepId: 'c1-s1',
      label: 'Cloud Document',
      position: { top: '18%', left: '82%' },
      title: 'Unrestricted Public Cloud Link',
      isoClause: 'ISO 29151 Clause 8.2 - Access Control & Storage Security',
      vulnerabilityType: 'CRITICAL NON-CONFORMITY',
      severity: 'high',
      detectedPii: '10,000 Customer Names, Emails & IP Addresses',
      description: 'The customer spreadsheet sharing permission was configured to "Anyone with link can view" without requiring authentication or expiration.',
      remediation: 'Restrict cloud object permissions to authenticated OAuth users with Role-Based Access Control (RBAC) and mandatory MFA.',
      xpBonus: 30,
    },
    {
      id: 'hs-c1s1-2',
      stepId: 'c1-s1',
      label: 'Whiteboard',
      position: { top: '38%', left: '12%' },
      title: 'Exposed Network Subnet Diagrams',
      isoClause: 'ISO 29151 Clause 12.1 - Network & Infrastructure Protection',
      vulnerabilityType: 'COMPLIANCE FLAG',
      severity: 'medium',
      detectedPii: 'Internal VPN Subnet IPs & Master Database Hostnames',
      description: 'Sensitive database server IP addresses drawn on a meeting room whiteboard visible from public office hallways.',
      remediation: 'Enforce clean-room policies and erase physical diagrams containing internal server architecture post-meeting.',
      xpBonus: 20,
    },
  ],

  'c1-s3': [
    {
      id: 'hs-c1s3-1',
      stepId: 'c1-s3',
      label: 'Workstation',
      position: { top: '25%', left: '78%' },
      title: 'Unlocked Terminal with Active PII Session',
      isoClause: 'ISO 29151 Clause 11.2 - Unattended User Equipment Controls',
      vulnerabilityType: 'UNPROTECTED PII EXPOSURE',
      severity: 'high',
      detectedPii: 'User Health Logs & Real-Time Step Tracker Coordinates',
      description: 'Employee terminal left unattended while logged into the live production database console without screenlock.',
      remediation: 'Configure automated 3-minute screenlock policies and mandatory hardware security key re-authentication.',
      xpBonus: 25,
    },
  ],

  'c2-s1': [
    {
      id: 'hs-c2s1-1',
      stepId: 'c2-s1',
      label: 'Form UI',
      position: { top: '22%', left: '80%' },
      title: 'Coercive Pre-Ticked Opt-In Checkbox',
      isoClause: 'ISO 29151 Clause 6.2 - Consent & Choice Architecture',
      vulnerabilityType: 'COMPLIANCE FLAG',
      severity: 'medium',
      detectedPii: 'User Email, Phone Number & Third-Party Advertiser IDs',
      description: 'Registration UI defaults marketing opt-in checkboxes to pre-checked status, violating explicit consent requirements.',
      remediation: 'Replace pre-ticked boxes with unbundled, clear, affirmative opt-in toggles.',
      xpBonus: 25,
    },
  ],

  'c3-s1': [
    {
      id: 'hs-c3s1-1',
      stepId: 'c3-s1',
      label: 'Backup Server',
      position: { top: '30%', left: '85%' },
      title: 'Over-retained Physical Backup Media',
      isoClause: 'ISO 29151 Clause 7.1 - Data Minimization & Retention Limits',
      vulnerabilityType: 'CRITICAL NON-CONFORMITY',
      severity: 'high',
      detectedPii: '7-Year-Old Expired Customer Credit History Records',
      description: 'Legacy magnetic tapes containing customer financial records retained beyond the statutory 3-year retention schedule.',
      remediation: 'Implement automated crypto-shredding and certified physical degaussing for expired backup archives.',
      xpBonus: 30,
    },
  ],

  'c4-s1': [
    {
      id: 'hs-c4s1-1',
      stepId: 'c4-s1',
      label: 'Terminal Log',
      position: { top: '20%', left: '75%' },
      title: 'Plaintext Credentials in Debug Logs',
      isoClause: 'ISO 29151 Clause 10.1 - Cryptographic Controls & Logging',
      vulnerabilityType: 'UNPROTECTED PII EXPOSURE',
      severity: 'high',
      detectedPii: 'User Auth Tokens, Cleartext Passwords & Card CVVs',
      description: 'Node.js backend logs raw request payloads into unencrypted log files stored on public web server paths.',
      remediation: 'Apply automated regex log masking filters and encrypt application log buckets at rest using AES-256.',
      xpBonus: 30,
    },
  ],

  'c5-s1': [
    {
      id: 'hs-c5s1-1',
      stepId: 'c5-s1',
      label: 'Laptop Bag',
      position: { top: '35%', left: '20%' },
      title: 'Unencrypted Mobile Device in Public Transit',
      isoClause: 'ISO 29151 Clause 16.1 - Mobile Device Security & Breach Protocol',
      vulnerabilityType: 'CRITICAL NON-CONFORMITY',
      severity: 'high',
      detectedPii: '50,000 Patient Medical Records in Local SQLite Database',
      description: 'Employee laptop left unencrypted in a public taxi without Full Disk Encryption (FDE) or remote-wipe safeguards.',
      remediation: 'Enforce BitLocker/FileVault hardware encryption and MDM remote-wipe policies on all corporate endpoints.',
      xpBonus: 35,
    },
  ],

  'c6-s1': [
    {
      id: 'hs-c6s1-1',
      stepId: 'c6-s1',
      label: 'AI Kiosk Camera',
      position: { top: '22%', left: '82%' },
      title: 'Unannounced Biometric Facial Scanner',
      isoClause: 'ISO 29151 Clause 11.1 - Privacy Impact Assessment (PIA)',
      vulnerabilityType: 'COMPLIANCE FLAG',
      severity: 'high',
      detectedPii: 'Visitor Biometric Facial Embeddings & Emotion Analytics',
      description: 'Lobby AI kiosk scanning facial geometry without prior Privacy Impact Assessment (PIA) or explicit consent banners.',
      remediation: 'Conduct a formal PIA prior to deployment and implement prominent transparent notice signage with opt-out mechanisms.',
      xpBonus: 30,
    },
  ],
};

export const getHotspotsForStep = (stepId: string): InspectionHotspot[] => {
  return INSPECTION_HOTSPOTS[stepId] || [];
};
