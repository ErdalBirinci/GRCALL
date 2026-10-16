export interface GRCTermDefinition {
  id: string;
  term: string;
  matchedPhrases: string[]; // Regex/literal phrases to look for in dialogue
  framework: 'NIST SP 800-39' | 'ISO 27001' | 'ISACA Risk IT' | 'SOC 2' | 'General GRC';
  category: string;
  definition: string;
  keyNote?: string;
}

export const GRC_GLOSSARY_TERMS: GRCTermDefinition[] = [
  {
    id: 'term-nist-800-39',
    term: 'NIST SP 800-39',
    matchedPhrases: ['NIST SP 800-39', 'NIST 800-39', 'NIST SP800-39'],
    framework: 'NIST SP 800-39',
    category: 'Risk Management Framework',
    definition: 'NIST guideline structuring enterprise risk into 3 tiers: Tier 1 (Organization), Tier 2 (Mission/Business Process), and Tier 3 (Information System).',
    keyNote: 'Ensures security exception decisions at Tier 3 align with board-approved risk tolerance set at Tier 1.'
  },
  {
    id: 'term-iso-27001',
    term: 'ISO 27001',
    matchedPhrases: ['ISO 27001', 'ISO/IEC 27001', 'ISO-27001', 'Annex A'],
    framework: 'ISO 27001',
    category: 'Information Security Governance',
    definition: 'Global ISMS standard requiring formal risk treatment plans, Annex A controls, and time-stamped Policy Exception Logs for audit compliance.',
    keyNote: 'Unapproved security waivers trigger Major Non-Conformity findings during external certification audits.'
  },
  {
    id: 'term-compensating-controls',
    term: 'Compensating Control',
    matchedPhrases: ['compensating control', 'compensating controls', 'compensating safeguard'],
    framework: 'General GRC',
    category: 'Technical Safeguards',
    definition: 'Alternative technical or administrative defense mechanism implemented when standard baseline controls are operationally infeasible.',
    keyNote: 'Must satisfy the exact risk objective of the violated requirement and remain temporary.'
  },
  {
    id: 'term-risk-appetite',
    term: 'Risk Appetite',
    matchedPhrases: ['risk appetite', 'risk tolerance', 'corporate risk posture'],
    framework: 'ISACA Risk IT',
    category: 'Governance & Strategy',
    definition: 'The boundary level and types of operational risk an enterprise leadership team explicitly agrees to absorb in pursuit of commercial growth.',
    keyNote: 'Determines whether aggressive commercial expansion justifies calculated security trade-offs.'
  },
  {
    id: 'term-residual-risk',
    term: 'Residual Risk',
    matchedPhrases: ['residual risk', 'residual exposure', 'residual threat'],
    framework: 'NIST SP 800-39',
    category: 'Risk Assessment',
    definition: 'The net remaining risk exposure left behind after all primary safeguards, compensating controls, and risk treatments are deployed.',
    keyNote: 'Residual Risk = Inherent Risk - Mitigating Control Efficacy.'
  },
  {
    id: 'term-inherent-risk',
    term: 'Inherent Risk',
    matchedPhrases: ['inherent risk', 'baseline risk exposure', 'raw risk'],
    framework: 'NIST SP 800-39',
    category: 'Risk Assessment',
    definition: 'The raw, unmitigated threat level present in a system or project before any security controls or safeguards are applied.',
    keyNote: 'Calculated as Threat Likelihood multiplied by Potential Financial or Operational Impact.'
  },
  {
    id: 'term-policy-exception',
    term: 'Policy Exception / Waiver',
    matchedPhrases: ['policy exception', 'executive waiver', 'security waiver', 'exception ticket', 'policy exception log'],
    framework: 'ISO 27001',
    category: 'Governance & Audit',
    definition: 'Formal, time-bound approval signed by a designated Risk Owner permitting temporary deviation from mandatory security standards.',
    keyNote: 'Requires a designated sunset date, business justification, and active compensating controls.'
  },
  {
    id: 'term-risk-owner',
    term: 'Risk Owner',
    matchedPhrases: ['risk owner', 'business owner accountability', 'risk acceptance authority'],
    framework: 'ISO 27001',
    category: 'Governance Accountability',
    definition: 'A designated executive or VP-level leader accountable for accepting operational consequences and signing policy exceptions.',
    keyNote: 'Security advisors advise on risk; executive Risk Owners carry formal accountability for accepting it.'
  },
  {
    id: 'term-siem',
    term: 'SIEM & Canary Logging',
    matchedPhrases: ['SIEM', 'canary tripwire', 'canary logging', 'SIEM log forwarding', 'log forwarding'],
    framework: 'General GRC',
    category: 'Detective Controls',
    definition: 'Security Information and Event Management tool analyzing continuous security event telemetry and triggering alerts on anomalies.',
    keyNote: 'Serves as a crucial detective compensating control when preventative access controls are relaxed.'
  },
  {
    id: 'term-edr',
    term: 'EDR (Endpoint Detection)',
    matchedPhrases: ['EDR', 'endpoint protection agent', 'EDR agent'],
    framework: 'General GRC',
    category: 'Preventative Controls',
    definition: 'Software deployed on servers and devices that continuously monitors endpoint activity, detects malware, and blocks malicious processes.',
    keyNote: 'Skipping EDR on high-velocity servers requires strict network isolation as a compensating control.'
  },
  {
    id: 'term-zero-trust',
    term: 'Zero Trust Network Architecture',
    matchedPhrases: ['zero trust', 'zero-trust', 'micro-segmentation', 'network segmentation', 'VPC Private Links'],
    framework: 'NIST SP 800-39',
    category: 'Infrastructure Security',
    definition: 'Security framework assuming no network perimeter is trusted, enforcing strict authentication and micro-segmentation for every access request.',
    keyNote: 'Prevents lateral attacker movement even if an perimeter service or legacy monolith is compromised.'
  },
  {
    id: 'term-soc2',
    term: 'SOC 2 Type II',
    matchedPhrases: ['SOC 2', 'SOC 2 Type II', 'SOC2'],
    framework: 'SOC 2',
    category: 'Third-Party Attestation',
    definition: 'Independent CPA audit report evaluating whether a company maintains effective security controls over extended operating periods (6-12 months).',
    keyNote: 'Crucial for enterprise sales; unmitigated policy exceptions can lead to qualified audit opinions.'
  },
  {
    id: 'term-byok',
    term: 'BYOK / CMEK Encryption',
    matchedPhrases: ['BYOK', 'CMEK', 'Bring Your Own Key', 'Customer-Managed Encryption Keys'],
    framework: 'ISO 27001',
    category: 'Cryptography & Privacy',
    definition: 'Bring Your Own Key architecture allowing cloud clients to retain exclusive control over encryption keys stored in Hardware Security Modules (HSM).',
    keyNote: 'Protects enterprise tenant data against provider-level breaches and subpoena exposures.'
  },
  {
    id: 'term-sast-dast',
    term: 'SAST / DAST Code Scans',
    matchedPhrases: ['SAST', 'DAST', 'CI/CD pipeline gates', 'automated security gates'],
    framework: 'General GRC',
    category: 'DevSecOps',
    definition: 'Static & Dynamic Application Security Testing integrated directly into software build pipelines to block code vulnerabilities before deployment.',
    keyNote: 'Bypassing SAST/DAST gates speeds up code delivery but drastically increases inherent software vulnerabilities.'
  },
  {
    id: 'term-risk-mitigation',
    term: 'Risk Mitigation',
    matchedPhrases: ['risk mitigation', 'mitigate', 'mitigating risk'],
    framework: 'ISACA Risk IT',
    category: 'Risk Response Strategy',
    definition: 'Applying technical, physical, or administrative controls to reduce threat likelihood or impact down to acceptable enterprise levels.',
    keyNote: 'One of the four core risk responses alongside Acceptance, Avoidance, and Transfer.'
  },
  {
    id: 'term-risk-avoidance',
    term: 'Risk Avoidance',
    matchedPhrases: ['risk avoidance', 'avoid the risk', 'risk-avoidance'],
    framework: 'ISACA Risk IT',
    category: 'Risk Response Strategy',
    definition: 'Eliminating risk by completely cancelling or opting out of the high-risk business activity or technological feature.',
    keyNote: 'Achieves zero security risk, but carries a 100% commercial opportunity cost for potential growth.'
  },
  {
    id: 'term-risk-transfer',
    term: 'Risk Transfer',
    matchedPhrases: ['risk transfer', 'transfer risk', 'transferring risk'],
    framework: 'ISACA Risk IT',
    category: 'Risk Response Strategy',
    definition: 'Sharing or shifting the financial/operational consequences of a risk to a third party, such as cyber insurance or cloud vendor SLAs.',
    keyNote: 'Reduces financial impact but does not absolve the company from reputational damage during a breach.'
  },
  {
    id: 'term-risk-acceptance',
    term: 'Risk Acceptance',
    matchedPhrases: ['risk acceptance', 'accepting risk', 'accept the risk'],
    framework: 'ISACA Risk IT',
    category: 'Risk Response Strategy',
    definition: 'An informed executive decision to absorb a known security exposure without deploying additional mitigating safeguards.',
    keyNote: 'Must be formally signed off by an authorized Risk Owner and logged with a designated review date.'
  }
];
