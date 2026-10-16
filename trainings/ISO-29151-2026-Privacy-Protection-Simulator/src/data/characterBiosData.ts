import { CharacterId, CharacterEmotion } from '../types';

export interface CharacterBio {
  id: CharacterId;
  name: string;
  title: string;
  unlockedAtChapter: number;
  bgGradient: string;
  badgeTagBg: string;
  avatarBg: string;
  quote: string;
  isoClauseSpecialty: string;
  bioSummary: string;
  privacyRoleInIso29151: string;
  keyPrinciples: string[];
  personalityTraits: string[];
  signatureSound: 'pop' | 'chime' | 'swoosh' | 'alert' | 'success';
}

export const CHARACTER_BIOS: CharacterBio[] = [
  {
    id: 'lexi',
    name: 'Agent Lexi',
    title: 'Chief Privacy Officer (CPO)',
    unlockedAtChapter: 1,
    bgGradient: 'from-yellow-300 via-amber-200 to-yellow-400',
    badgeTagBg: 'bg-purple-900 text-yellow-300',
    avatarBg: 'bg-yellow-300',
    quote: 'Privacy by Design is not a hurdle — it is Nova Corp’s ultimate competitive armor!',
    isoClauseSpecialty: 'Clause 6.1 (Privacy Governance) & Clause 6.2 (Consent & Notice)',
    bioSummary:
      'A brilliant privacy strategist and former cyber-law attorney. Lexi leads Nova Corp’s privacy engineering squad, translating complex ISO/IEC 29151 controls into actionable software architecture.',
    privacyRoleInIso29151:
      'Oversees executive compliance oversight, Privacy Impact Assessments (PIA), data subject rights workflows, and ensures all product engineering adheres to ISO 27001/27701/29151 frameworks.',
    keyPrinciples: [
      'Unbundled, explicit opt-in consent before any PII processing',
      'Purpose specification and strictly enforced processing boundaries',
      'Continuous Privacy Impact Assessment (PIA) for high-risk software changes',
    ],
    personalityTraits: ['Strategic', 'Uncompromising on Rights', 'Witty', 'Calm under Audit'],
    signatureSound: 'chime',
  },
  {
    id: 'bytes',
    name: 'Bytes',
    title: 'Cyber Privacy Companion & AI Sentinel',
    unlockedAtChapter: 1,
    bgGradient: 'from-cyan-300 via-sky-200 to-cyan-400',
    badgeTagBg: 'bg-cyan-800 text-white',
    avatarBg: 'bg-cyan-300',
    quote: 'WOOF! PII anomaly detected on Port 443! Sniffing out unencrypted tokens!',
    isoClauseSpecialty: 'Clause 8.1 (Technical PII Protection) & Cryptographic Controls',
    bioSummary:
      'Nova Corp’s autonomous AI privacy hound. Built on quantum neural networks, Bytes sniffs out raw email addresses, national IDs, and unmasked credit cards across microservice logs.',
    privacyRoleInIso29151:
      'Automates real-time PII classification, tokenization, pseudonymization at rest, and flags function creep before data hits public clouds.',
    keyPrinciples: [
      'Automated PII detection across unstructured logs and telemetry',
      'Zero-Trust encryption with AES-256 for all PII in transit and at rest',
      'Immediate automated alerting on unauthorized database queries',
    ],
    personalityTraits: ['Hyper-alert', 'Loyal', 'Energetic', 'Precision-driven'],
    signatureSound: 'swoosh',
  },
  {
    id: 'shadowbyte',
    name: 'Dr. Shadowbyte',
    title: 'Rogue Growth Hacker & Product Arch-Rival',
    unlockedAtChapter: 2,
    bgGradient: 'from-purple-300 via-indigo-200 to-purple-400',
    badgeTagBg: 'bg-gray-900 text-purple-300',
    avatarBg: 'bg-purple-300',
    quote: 'Why ask for opt-in consent when pre-checked boxes double our user conversion overnight?',
    isoClauseSpecialty: 'Clause 6.4 (Anti-Function Creep) & Dark Pattern Prevention',
    bioSummary:
      'A former underground growth hacker notorious for inventing sneaky UI toggles and hidden tracking pixels. Pushes boundaries to maximize user acquisition, serving as Nova Corp’s ultimate privacy test.',
    privacyRoleInIso29151:
      'Represents real-world non-conformity risks. By challenging Dr. Shadowbyte’s dark patterns, champions learn how to identify hidden tracking, coercive consent, and unauthorized data hoarding.',
    keyPrinciples: [
      'Identifies deceptive user interface designs (Dark Patterns)',
      'Exposes hidden background tracking and excessive data scraping',
      'Teaches champions how to audit user registration flows for fairness',
    ],
    personalityTraits: ['Cunning', 'Metrics-obsessed', 'Provocative', 'Reformed Privacy Ally'],
    signatureSound: 'alert',
  },
  {
    id: 'buzz',
    name: 'CMO Buzz',
    title: 'Chief Marketing Officer',
    unlockedAtChapter: 1,
    bgGradient: 'from-orange-300 via-amber-200 to-orange-400',
    badgeTagBg: 'bg-orange-800 text-white',
    avatarBg: 'bg-orange-300',
    quote: 'I just need 100,000 emails for our viral flash sale! We can figure out privacy later, right?',
    isoClauseSpecialty: 'Clause 9.1 (Marketing Transparency) & ROPA Inventory',
    bioSummary:
      'Nova Corp’s energetic marketing lead who thrives on viral campaigns and social engagement. While passionate about company growth, Buzz frequently needs guidance on data minimization and consent choices.',
    privacyRoleInIso29151:
      'Highlights the operational tension between commercial marketing goals and privacy regulations. Learns to execute compliant double opt-in email campaigns and clean unsubscribe lists.',
    keyPrinciples: [
      'Granular consent choices for marketing communications',
      'Unsubscribe links with immediate processing within 24 hours',
      'Zero third-party broker list purchasing without verified provenance',
    ],
    personalityTraits: ['Enthusiastic', 'Fast-talking', 'Eager to Learn', 'Creative'],
    signatureSound: 'pop',
  },
  {
    id: 'thorne',
    name: 'Auditor Thorne',
    title: 'Lead ISO/IEC 27001 & 29151 External Auditor',
    unlockedAtChapter: 4,
    bgGradient: 'from-emerald-300 via-teal-200 to-emerald-400',
    badgeTagBg: 'bg-emerald-900 text-white',
    avatarBg: 'bg-emerald-300',
    quote: 'Show me your evidence, your audit logs, and your verified ROPA. In God we trust; all others bring logs.',
    isoClauseSpecialty: 'Clause 18.1 (Compliance Verification) & Incident Handling',
    bioSummary:
      'A legendary international auditor with 25+ years of experience inspecting global data centers. Known for meticulous inspection of non-conformities, retention schedules, and breach notification SLAs.',
    privacyRoleInIso29151:
      'Evaluates Nova Corp during certification milestones. Verifies evidence of ISO 29151 compliance, tests incident response times, and awards official Lead PII Champion status.',
    keyPrinciples: [
      'Tamper-proof audit logs for all PII access and administrative actions',
      '72-hour incident response notification SLAs for data breaches',
      'Independent verification of data deletion and destruction certificates',
    ],
    personalityTraits: ['Strict', 'Meticulous', 'Fair', 'Unshakeable Standard Bearer'],
    signatureSound: 'success',
  },
];
