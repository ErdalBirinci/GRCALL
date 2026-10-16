import { BadgeDefinition, GameState } from '../types';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'security-sherlock',
    title: 'Security Sherlock',
    moduleId: 'module1',
    moduleName: 'Module 1: SIG / CAIQ Audit',
    icon: '🕵️‍♂️',
    badgeBg: 'bg-yellow-400 border-black',
    textColor: 'text-black',
    description: 'Cross-examined questionnaire assertions with forensic precision to expose hidden operational traps.',
    thresholdDescription: 'Achieve Security Score ≥ 70% upon completing Module 1',
    checkUnlocked: (state: GameState) => state.completedModules.module1 && state.securityScore >= 70,
  },
  {
    id: 'soc2-detective',
    title: 'SOC 2 Detective',
    moduleId: 'module2',
    moduleName: 'Module 2: SOC 2 Detective',
    icon: '🔍',
    badgeBg: 'bg-rose-500 border-black',
    textColor: 'text-white',
    description: 'Discovered qualified audit opinions, 11-month testing period gaps, and unmanaged 4th-party AI subprocessors.',
    thresholdDescription: 'Identify at least 2 SOC 2 findings & maintain Security Score ≥ 72%',
    checkUnlocked: (state: GameState) => state.completedModules.module2 && state.m2FoundFindings.length >= 2 && state.securityScore >= 72,
  },
  {
    id: 'cryptographic-guardian',
    title: 'Cryptographic Guardian',
    moduleId: 'module3',
    moduleName: 'Module 3: Cloud & Key Security',
    icon: '🔑',
    badgeBg: 'bg-purple-600 border-black',
    textColor: 'text-yellow-300',
    description: 'Configured AWS KMS Customer-Managed Keys (BYOK) and localized AI data processing inside the EU under GDPR.',
    thresholdDescription: 'Achieve Security Score ≥ 75% in Cloud Residency & Cryptography',
    checkUnlocked: (state: GameState) => state.completedModules.module3 && state.securityScore >= 75,
  },
  {
    id: 'risk-master',
    title: 'Risk Master',
    moduleId: 'module4',
    moduleName: 'Module 4: NIST SP 800-161 Risk Matrix',
    icon: '🎯',
    badgeBg: 'bg-emerald-500 border-black',
    textColor: 'text-black',
    description: 'Calibrated 5x5 NIST threat ratings and mandated pre-onboarding security blockers for critical vendor risks.',
    thresholdDescription: 'Achieve Security Score ≥ 80% in Risk Matrix Scoring',
    checkUnlocked: (state: GameState) => state.completedModules.module4 && state.securityScore >= 80,
  },
  {
    id: 'dpa-hawk',
    title: 'DPA Hawk',
    moduleId: 'module5',
    moduleName: 'Module 5: DPA Negotiation',
    icon: '📜',
    badgeBg: 'bg-blue-600 border-black',
    textColor: 'text-white',
    description: 'Locked in 24-hour security breach notifications, mandatory annual audits, and NIST 800-88 data destruction certificates.',
    thresholdDescription: 'Achieve Security Score ≥ 80% upon completing DPA negotiations',
    checkUnlocked: (state: GameState) => state.completedModules.module5 && state.securityScore >= 80,
  },
  {
    id: 'fourth-party-sentinel',
    title: 'Fourth-Party Sentinel',
    moduleId: 'overall',
    moduleName: 'Supply Chain Governance',
    icon: '🛡️',
    badgeBg: 'bg-amber-500 border-black',
    textColor: 'text-black',
    description: 'Intercepted hidden 4th-party subprocessor vulnerabilities and unexecuted Business Associate Agreements (BAAs).',
    thresholdDescription: 'Identify unmanaged subservice providers in Module 2 or Module 3',
    checkUnlocked: (state: GameState) => (state.completedModules.module2 || state.completedModules.module3) && state.m2FoundFindings.length >= 1,
  },
  {
    id: 'velocity-virtuoso',
    title: 'Velocity Virtuoso',
    moduleId: 'overall',
    moduleName: 'Procurement Speed',
    icon: '⚡',
    badgeBg: 'bg-cyan-400 border-black',
    textColor: 'text-black',
    description: 'Accelerated deal velocity and business onboarding without introducing unmitigated security debt.',
    thresholdDescription: 'Achieve Procurement Velocity Score ≥ 75%',
    checkUnlocked: (state: GameState) => state.velocityScore >= 75,
  },
  {
    id: 'supply-chain-master',
    title: 'Supply Chain Master',
    moduleId: 'reportCard',
    moduleName: 'Final Assessment',
    icon: '🏆',
    badgeBg: 'bg-yellow-300 border-black',
    textColor: 'text-black',
    description: 'Attained Grade S or A overall designation as an elite Cyber Supply Chain Risk Auditor.',
    thresholdDescription: 'Achieve Overall Average Score (Security + Velocity) ≥ 80% upon final assessment',
    checkUnlocked: (state: GameState) => state.completedModules.reportCard && (state.securityScore + state.velocityScore) / 2 >= 80,
  },
];

export function evaluateBadges(state: GameState): { updatedBadges: string[]; newlyEarned: BadgeDefinition[] } {
  const currentBadgeIds = new Set(state.badges || []);
  const newlyEarned: BadgeDefinition[] = [];

  for (const bDef of BADGE_DEFINITIONS) {
    if (!currentBadgeIds.has(bDef.id) && bDef.checkUnlocked(state)) {
      currentBadgeIds.add(bDef.id);
      newlyEarned.push(bDef);
    }
  }

  return {
    updatedBadges: Array.from(currentBadgeIds),
    newlyEarned,
  };
}
