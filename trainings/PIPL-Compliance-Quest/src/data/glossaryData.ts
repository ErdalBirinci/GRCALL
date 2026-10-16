import { Achievement } from '../types';

export interface GdprVsPiplRow {
  topic: string;
  piplRule: string;
  gdprRule: string;
  strictness: 'PIPL Stricter' | 'GDPR Stricter' | 'Equivalent';
  details: string;
}

export const GDPR_VS_PIPL_MATRIX: GdprVsPiplRow[] = [
  {
    topic: 'Extraterritorial Reach',
    piplRule: 'Applies outside China if targeting Chinese natural persons (offering goods/services or analyzing behavior). Requires local Chinese Representative (Art. 3, 52).',
    gdprRule: 'Applies outside EU if targeting EU residents (offering goods/services or monitoring behavior). Requires EU Representative (Art. 3, 27).',
    strictness: 'Equivalent',
    details: 'Both laws feature powerful extraterritorial reach protecting residents regardless of controller location.',
  },
  {
    topic: 'Legal Basis: Legitimate Interest',
    piplRule: 'NO "Legitimate Interest" legal ground exists in PIPL Art. 13! Processor must rely on Consent, Contract, Statutory Duty, HR rules, or Public Interest.',
    gdprRule: 'Contains broad "Legitimate Interest" ground under Art. 6(1)(f) for commercial processing.',
    strictness: 'PIPL Stricter',
    details: 'Crucial difference! Companies cannot justify marketing or profiling under legitimate interest in China.',
  },
  {
    topic: 'Separate Consent Mandate',
    piplRule: 'Mandatory standalone "Separate Consent" required for: 1) Third-party sharing (Art. 23); 2) Sensitive PI (Art. 29); 3) Public disclosure (Art. 25); 4) Cross-border transfer (Art. 39).',
    gdprRule: 'Requires "Explicit Consent" for special categories, but does not mandate distinct unbundled consent popups for each transfer scenario.',
    strictness: 'PIPL Stricter',
    details: 'PIPL forces granular, standalone consent popups for high-risk processing activities.',
  },
  {
    topic: 'Sensitive Data Scope',
    piplRule: 'Includes biometrics, medical health, financial accounts, precise location tracking, and data of minors under 14 (Art. 28).',
    gdprRule: 'Special categories include race, health, biometrics, sexual orientation, political beliefs. Location tracking and financial accounts are NOT automatically special categories.',
    strictness: 'PIPL Stricter',
    details: 'PIPL explicitly classifies location tracking and bank account numbers as Sensitive PI.',
  },
  {
    topic: 'Cross-Border Transfer Routes',
    piplRule: 'Outbound export requires: 1) CAC Security Assessment (mandatory if >1M users or CIIO); 2) CAC Standard Contract (SCC) filing; 3) Certification. Must localise data if over threshold (Art. 38, 40).',
    gdprRule: 'Adequacy Decisions, EU SCCs, Binding Corporate Rules (BCRs). No mandatory government security assessment for private entities.',
    strictness: 'PIPL Stricter',
    details: 'China requires government CAC filings and mandatory security assessments for large data volumes.',
  },
  {
    topic: 'Automated Decision-Making & AI',
    piplRule: 'Article 24 mandates fair pricing, prohibition of price discrimination based on user traits, and mandatory non-targeted recommendation feeds or opt-out toggles.',
    gdprRule: 'Article 22 covers profiling with legal/significant effects. Less specific on algorithmic price discrimination in e-commerce.',
    strictness: 'PIPL Stricter',
    details: 'PIPL directly targets dynamic price gouging and personalized algorithm push feeds.',
  },
  {
    topic: 'Maximum Financial Fine',
    piplRule: 'Up to 50 Million RMB (~$7 Million USD) or 5% of previous year annual turnover (Art. 66).',
    gdprRule: 'Up to €20 Million or 4% of global annual turnover (Art. 83).',
    strictness: 'PIPL Stricter',
    details: 'PIPL allows up to 5% global annual turnover fines, exceeding GDPR’s 4% cap.',
  },
  {
    topic: 'Executive Personal Liability',
    piplRule: 'Directly responsible personnel face personal fines from 100k to 1 Million RMB, plus bans from executive or DPO roles (Art. 66).',
    gdprRule: 'Fines target corporate entities. Direct personal administrative fines on corporate managers are not standard in GDPR.',
    strictness: 'PIPL Stricter',
    details: 'PIPL enforces strong personal executive accountability and career bans for compliance failures.',
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_1',
    title: 'First Step to Compliance',
    description: 'Complete Chapter 1 and understand PIPL Extraterritorial Reach.',
    icon: '🛡️',
    requiredChapters: 1,
    unlocked: false,
  },
  {
    id: 'ach_2',
    title: 'Unbound Consent Hero',
    description: 'Master Article 13 & 14 and reject dark-pattern bundled checkboxes.',
    icon: '✍️',
    requiredChapters: 2,
    unlocked: false,
  },
  {
    id: 'ach_3',
    title: 'Guardian of Minors & Biometrics',
    description: 'Protect location tracking, biometrics, and children under 14.',
    icon: '👶',
    requiredChapters: 3,
    unlocked: false,
  },
  {
    id: 'ach_4',
    title: 'Cross-Border Fortress Commander',
    description: 'Master CAC Security Assessments, SCCs, and data localization.',
    icon: '🌐',
    requiredChapters: 4,
    unlocked: false,
  },
  {
    id: 'ach_5',
    title: 'AI Algorithmic Master',
    description: 'Provide algorithmic transparency and data subject self-service portals.',
    icon: '🤖',
    requiredChapters: 5,
    unlocked: false,
  },
  {
    id: 'ach_6',
    title: '50 Million RMB Defender',
    description: 'Complete all 6 storyline chapters and defeat executive liability risks.',
    icon: '🏆',
    requiredChapters: 6,
    unlocked: false,
  },
  {
    id: 'ach_7',
    title: 'Scenario Strategist',
    description: 'Successfully complete all 8 real-world corporate case studies.',
    icon: '💼',
    unlocked: false,
  },
  {
    id: 'ach_8',
    title: 'Certified PIPL Master',
    description: 'Pass the 25-question Master Certification Exam with 80%+ score.',
    icon: '📜',
    unlocked: false,
  },
];
