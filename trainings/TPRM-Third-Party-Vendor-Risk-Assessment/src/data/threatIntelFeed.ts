export interface ThreatIntelItem {
  id: string;
  headline: string;
  source: string;
  timestamp: string;
  category: 'SIG Questionnaire' | 'SOC 2 Audit' | 'Cloud KMS & Residency' | 'NIST Risk Matrix' | 'DPA & Legal';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  summary: string;
  tprmTakeaway: string;
  relatedModuleId: 'module1' | 'module2' | 'module3' | 'module4' | 'module5';
  tags: string[];
}

export const THREAT_INTEL_FEED: ThreatIntelItem[] = [
  {
    id: 'intel-01',
    headline: 'Unvetted 4th-Party LLM API Leaks 4.2M Healthcare Records in Supply Chain Breach',
    source: 'CyberRisk OSINT Daily',
    timestamp: '2 hours ago',
    category: 'SIG Questionnaire',
    severity: 'CRITICAL',
    summary: 'A leading Enterprise AI vendor integrated an unvetted subprocessor (NeuralNet AI) for model inference without conducting 4th-party security audits. NeuralNet AI stored unencrypted prompt logs in a publicly readable S3 bucket, exposing sensitive customer data.',
    tprmTakeaway: 'In Module 1 (SIG Questionnaire), do NOT approve 4th-party AI subprocessor claims without requiring a formal CAPA or subprocessor audit report. Verify subprocessor isolation protocols.',
    relatedModuleId: 'module1',
    tags: ['AI Subprocessor', '4th-Party Risk', 'Data Leakage', 'LLM Privacy'],
  },
  {
    id: 'intel-02',
    headline: 'Auditors Flag "Stale Exception Window" in Major SaaS Vendor’s SOC 2 Type II Report',
    source: 'Dark Reading Digest',
    timestamp: '5 hours ago',
    category: 'SOC 2 Audit',
    severity: 'HIGH',
    summary: 'A recent SEC filing revealed that a cloud SaaS vendor suffered a major ransomware attack during a 3-month gap between annual SOC 2 auditing periods. The vendor hid the exception in an un-carved bridge letter.',
    tprmTakeaway: 'In Module 2 (SOC 2 Detective), scrutinize the testing period dates and management response to carve-out controls. Ensure bridge letters explicitly cover gap periods.',
    relatedModuleId: 'module2',
    tags: ['SOC 2 Type II', 'Audit Gaps', 'Bridge Letter', 'Carve-Out Controls'],
  },
  {
    id: 'intel-03',
    headline: 'EU Data Protection Board Issues Record €12M Fine for Sovereign Cloud Data Misrouting',
    source: 'EU Regulatory Wire',
    timestamp: '1 day ago',
    category: 'Cloud KMS & Residency',
    severity: 'CRITICAL',
    summary: 'European regulators penalized a US-based cloud analytics provider for storing customer encryption keys in a US AWS KMS region despite contractual EU data residency commitments, allowing US FISA 702 subpoena access.',
    tprmTakeaway: 'In Module 3 (Cloud & Key Security), insist on Dedicated EU KMS Key Regions and Customer Managed Keys (BYOK/HYOK) to enforce sovereign data boundaries.',
    relatedModuleId: 'module3',
    tags: ['GDPR', 'Data Residency', 'Cloud KMS', 'HYOK/BYOK'],
  },
  {
    id: 'intel-04',
    headline: 'NIST SP 800-161 Threat Advisory: Software Bill of Materials (SBOM) Gaps Exploit Enterprise Supply Chains',
    source: 'NIST Security Vulnerability Index',
    timestamp: '2 days ago',
    category: 'NIST Risk Matrix',
    severity: 'HIGH',
    summary: 'NIST released updated supply chain risk guidance warning enterprises that vendors omitting secondary dependency trees in SBOMs account for 68% of unmitigated zero-day vulnerability intrusions.',
    tprmTakeaway: 'In Module 4 (NIST Risk Matrix), prioritize mandatory SBOM submission and automated dependency scanning in the risk scoring board before onboarding vendors.',
    relatedModuleId: 'module4',
    tags: ['NIST SP 800-161', 'SBOM', 'Supply Chain Risk', 'Zero-Day Vulnerability'],
  },
  {
    id: 'intel-05',
    headline: 'Enterprise Wins Landmark Court Battle Against SaaS Vendor Over 72-Hour Breach Delay',
    source: 'TechLaw Journal',
    timestamp: '3 days ago',
    category: 'DPA & Legal',
    severity: 'HIGH',
    summary: 'An enterprise healthcare buyer successfully enforced a $5M breach penalty against an AI vendor whose DPA contained a vague "as soon as commercially feasible" notification clause instead of a strict 24-hour SLA.',
    tprmTakeaway: 'In Module 5 (DPA Negotiation), reject vendor counter-offers that replace 24-hour breach notification deadlines with vague "commercially reasonable effort" phrasing.',
    relatedModuleId: 'module5',
    tags: ['DPA Contract', 'Breach Notification SLA', 'Indemnity', 'Liability Cap'],
  },
  {
    id: 'intel-06',
    headline: 'Hackers Target Executive C-Suite Accounts via "MFA Exemption" Backdoors',
    source: 'Zero-Day Intelligence Brief',
    timestamp: '4 days ago',
    category: 'SIG Questionnaire',
    severity: 'CRITICAL',
    summary: 'Threat actors compromised 14 corporate tenants by targeting executive accounts that were granted permanent multi-factor authentication (MFA) exemptions for "travel convenience."',
    tprmTakeaway: 'In Module 1 (SIG Questionnaire item SIG-03), never accept MFA bypass exceptions for executives. Demand hardware security keys (FIDO2/WebAuthn).',
    relatedModuleId: 'module1',
    tags: ['MFA Bypass', 'Executive Credential Theft', 'Zero-Trust', 'FIDO2'],
  },
];
