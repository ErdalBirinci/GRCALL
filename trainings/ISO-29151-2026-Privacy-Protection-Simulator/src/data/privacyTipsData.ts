export interface PrivacyTip {
  id: string;
  clause: string;
  title: string;
  tipText: string;
  category: 'Consent' | 'Minimization' | 'Security' | 'Rights' | 'Governance';
  iconEmoji: string;
}

export const PRIVACY_TIPS: PrivacyTip[] = [
  {
    id: 'tip-1',
    clause: 'ISO 29151 Clause 5.2',
    title: 'Direct vs. Indirect PII',
    tipText: 'IP addresses, advertising IDs, and MAC addresses qualify as indirect PII because they can re-identify an individual when combined with logs!',
    category: 'Minimization',
    iconEmoji: '🔍',
  },
  {
    id: 'tip-2',
    clause: 'ISO 29151 Clause 6.2',
    title: 'Pre-Ticked Boxes Are Forbidden',
    tipText: 'Consent under ISO 29151 must be an explicit, affirmative action. Pre-selected opt-in checkboxes are considered coercive dark patterns.',
    category: 'Consent',
    iconEmoji: '🚫',
  },
  {
    id: 'tip-3',
    clause: 'ISO 29151 Clause 6.4',
    title: 'Beware of Function Creep',
    tipText: 'Collecting user phone numbers for 2FA and later using them for marketing without new explicit consent violates the Purpose Specification rule!',
    category: 'Governance',
    iconEmoji: '⚠️',
  },
  {
    id: 'tip-4',
    clause: 'ISO 29151 Clause 7.1',
    title: 'Data Minimization Principle',
    tipText: 'Only collect the absolute minimum PII necessary to fulfill the requested feature. Delete or anonymize data the moment the purpose expires.',
    category: 'Minimization',
    iconEmoji: '🧹',
  },
  {
    id: 'tip-5',
    clause: 'ISO 29151 Clause 8.1',
    title: 'Zero-Trust Encryption',
    tipText: 'All PII in transit must be encrypted with TLS 1.3, and PII at rest should use AES-256 with key rotation under strict KMS controls.',
    category: 'Security',
    iconEmoji: '🔐',
  },
  {
    id: 'tip-6',
    clause: 'ISO 29151 Clause 8.3',
    title: 'Pseudonymization Benefits',
    tipText: 'Replacing real identifiers with cryptographic hashes reduces breach severity by preventing immediate identification of principals.',
    category: 'Security',
    iconEmoji: '🎭',
  },
  {
    id: 'tip-7',
    clause: 'ISO 29151 Clause 9.2',
    title: 'Data Subject Access Rights (DSAR)',
    tipText: 'Users have the statutory right to request a complete machine-readable copy (JSON/CSV) of all PII held by Nova Corp within 30 days.',
    category: 'Rights',
    iconEmoji: '📋',
  },
  {
    id: 'tip-8',
    clause: 'ISO 29151 Clause 16.1',
    title: '72-Hour Breach Notification',
    tipText: 'When a PII breach presents high risk to individuals, supervisors and affected principals must be notified without undue delay within 72 hours.',
    category: 'Governance',
    iconEmoji: '🚨',
  },
  {
    id: 'tip-9',
    clause: 'ISO 29151 Clause 6.1',
    title: 'Privacy Impact Assessments (PIA)',
    tipText: 'Always perform a PIA before launching new microservices, AI analytics pipelines, or migrating customer databases to new clouds.',
    category: 'Governance',
    iconEmoji: '🛡️',
  },
  {
    id: 'tip-10',
    clause: 'ISO 29151 Clause 12.1',
    title: 'Secure Media Destruction',
    tipText: 'Decommissioned hard drives and cloud storage buckets holding PII must undergo cryptographic erasure or physical shredding (DIN 66399).',
    category: 'Security',
    iconEmoji: '💾',
  },
  {
    id: 'tip-11',
    clause: 'ISO 29151 Clause 18.2',
    title: 'Vendor Privacy Audits',
    tipText: 'Third-party PII processors (e.g., analytics or payment APIs) must sign Data Processing Agreements (DPA) and submit to annual audit reviews.',
    category: 'Governance',
    iconEmoji: '🤝',
  },
  {
    id: 'tip-12',
    clause: 'ISO 29151 Clause 7.3',
    title: 'Right to Be Forgotten',
    tipText: 'When a user closes their account, all non-statutory PII must be hard-deleted across primary DBs, replicas, and backup archives within SLA limits.',
    category: 'Rights',
    iconEmoji: '🗑️',
  },
];
