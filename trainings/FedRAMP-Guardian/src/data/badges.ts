export interface BadgeDefinition {
  id: string;
  title: string;
  category: 'Chapter Milestone' | 'Lab Mastery' | 'Security Stance' | 'Codex Scholar';
  description: string;
  requirements: string;
  comicTag: string;
  badgeBg: string;
  borderColor: string;
  iconType: 'shield' | 'file-text' | 'activity' | 'zap' | 'award' | 'lock' | 'cpu' | 'compass' | 'check';
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'fedramp_categorizer',
    title: 'FIPS 199 Categorizer',
    category: 'Chapter Milestone',
    description: 'Mastered Federal Information Processing Standards 199 Impact Level Categorization (Low, Moderate, High, LiS-SaaS).',
    requirements: 'Complete Chapter 1: The FIPS 199 Ignition',
    comicTag: 'IMPACT LEVEL CHAMPION',
    badgeBg: 'bg-gradient-to-br from-yellow-300 to-amber-400',
    borderColor: 'border-black',
    iconType: 'shield'
  },
  {
    id: 'pathway_navigator',
    title: 'Pathways Navigator',
    category: 'Chapter Milestone',
    description: 'Successfully analyzed JAB Authorization vs. Agency Authorization pathways and 3PAO governance.',
    requirements: 'Complete Chapter 2: The Dual Pathways',
    comicTag: 'JAB & AGENCY STRAT',
    badgeBg: 'bg-gradient-to-br from-cyan-300 to-blue-400',
    borderColor: 'border-black',
    iconType: 'compass'
  },
  {
    id: 'boundary_defender',
    title: 'Boundary Defender',
    category: 'Lab Mastery',
    description: 'Architected a compliant FedRAMP Authorization Boundary Diagram (ABD) separating external APIs and corporate DBs.',
    requirements: 'Complete Chapter 3 or Boundary Canvas Lab',
    comicTag: 'ABD MAPPER',
    badgeBg: 'bg-gradient-to-br from-emerald-300 to-teal-400',
    borderColor: 'border-black',
    iconType: 'shield'
  },
  {
    id: 'ssp_architect',
    title: 'SSP Architect',
    category: 'Lab Mastery',
    description: 'Drafted a 400+ page System Security Plan (SSP) with control implementations and baseline validations.',
    requirements: 'Complete Chapter 4 or SSP & POA&M Lab',
    comicTag: '400-PAGE MASTER',
    badgeBg: 'bg-gradient-to-br from-rose-300 to-pink-400',
    borderColor: 'border-black',
    iconType: 'file-text'
  },
  {
    id: 'fips_cryptographer',
    title: 'FIPS Cryptographer',
    category: 'Chapter Milestone',
    description: 'Enforced FIPS 140-2/3 validated cryptographic modules for data at rest and data in transit across all boundary endpoints.',
    requirements: 'Complete Chapter 5: FIPS 140 Cryptographic Fortress',
    comicTag: '140-3 VALIDATED',
    badgeBg: 'bg-gradient-to-br from-purple-300 to-indigo-400',
    borderColor: 'border-black',
    iconType: 'cpu'
  },
  {
    id: 'audit_conqueror',
    title: '3PAO Audit Conqueror',
    category: 'Lab Mastery',
    description: 'Survived rigorous 3PAO SAR (Security Assessment Report) interviews and evidence sampling without critical findings.',
    requirements: 'Complete Chapter 6 or Audit Simulator Lab',
    comicTag: '3PAO APPROVED',
    badgeBg: 'bg-gradient-to-br from-orange-300 to-amber-500',
    borderColor: 'border-black',
    iconType: 'award'
  },
  {
    id: 'conmon_master',
    title: 'ConMon Master',
    category: 'Lab Mastery',
    description: 'Operated 24/7 Continuous Monitoring, monthly vulnerability scans, annual penetration testing, and POA&M remediation.',
    requirements: 'Complete Chapter 7 or ConMon Simulator Lab',
    comicTag: '24/7 DEFENDER',
    badgeBg: 'bg-gradient-to-br from-sky-300 to-indigo-400',
    borderColor: 'border-black',
    iconType: 'activity'
  },
  {
    id: 'ato_guardian',
    title: 'Supreme ATO Guardian',
    category: 'Chapter Milestone',
    description: 'Earned the official Agency / JAB Authority to Operate (ATO) sign-off on the Federal Cloud Marketplace.',
    requirements: 'Complete Chapter 8 Final Authorization Exam',
    comicTag: 'ATO CERTIFIED',
    badgeBg: 'bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400',
    borderColor: 'border-black',
    iconType: 'zap'
  },
  {
    id: 'stance_centurion',
    title: 'Stance Centurion',
    category: 'Security Stance',
    description: 'Elevated federal security stance score past 1,000 points through scenario choices and lab accomplishments.',
    requirements: 'Reach 1,000+ Security Stance Score',
    comicTag: '1000+ PTS CLUB',
    badgeBg: 'bg-gradient-to-br from-lime-300 to-emerald-400',
    borderColor: 'border-black',
    iconType: 'zap'
  },
  {
    id: 'perfect_inspector',
    title: 'Perfect Inspector',
    category: 'Security Stance',
    description: 'Achieved 100% flawless score on any NIST audit quiz.',
    requirements: 'Get 100% on any Chapter Quiz',
    comicTag: '100% ACCURACY',
    badgeBg: 'bg-gradient-to-br from-fuchsia-300 to-purple-400',
    borderColor: 'border-black',
    iconType: 'check'
  },
  {
    id: 'codex_scholar',
    title: 'NIST Codex Scholar',
    category: 'Codex Scholar',
    description: 'Consulted the FedRAMP Codex & NIST SP 800-53 Rev 5 Control Encyclopedia to verify security baselines.',
    requirements: 'Open and explore the Codex & NIST Encyclopedia',
    comicTag: 'FEDRAMP SCHOLAR',
    badgeBg: 'bg-gradient-to-br from-cyan-200 to-sky-300',
    borderColor: 'border-black',
    iconType: 'file-text'
  },
  {
    id: 'daily_reauditor',
    title: 'Daily Re-Auditor',
    category: 'Security Stance',
    description: 'Completed a Daily Security Mission re-audit and earned the daily compliance streak bonus.',
    requirements: 'Complete 1 Daily Security Mission',
    comicTag: 'DAILY STREAK',
    badgeBg: 'bg-gradient-to-br from-rose-300 via-orange-300 to-yellow-300',
    borderColor: 'border-black',
    iconType: 'zap'
  }
];
