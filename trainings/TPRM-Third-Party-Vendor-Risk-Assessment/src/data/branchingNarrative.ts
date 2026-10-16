import { GameState, RiskFindingItem, ContractClause } from '../types';
import { MODULE4_RISKS, MODULE5_CLAUSES } from './tprmScenarios';

export interface BranchConsequence {
  id: string;
  sourceModule: 'module1' | 'module2' | 'module3';
  sourceItemTitle: string;
  decisionType: 'Flawed Approval' | 'Diligent Remediation' | 'Pending';
  affectedModule: 'module4' | 'module5';
  affectedTargetTitle: string;
  narrativeEffect: string;
  gameplayModifierText: string;
  isNegativeEffect: boolean;
}

export interface BranchingNarrativeSummary {
  branchKey: 'rigorous' | 'compromised' | 'balanced' | 'initial';
  branchTitle: string;
  branchBadgeBg: string;
  branchIcon: string;
  summaryText: string;
  consequences: BranchConsequence[];
  m4RiskOverrides: RiskFindingItem[];
  m5ClauseOverrides: ContractClause[];
  negotiationDifficultyModifier: 'Easy (Leverage Advantage)' | 'Standard' | 'Hard (Vendor Stiffens Terms)';
  overallAcceptanceProbabilityBonus: number; // e.g. +15% or -25%
}

export function evaluateBranchingNarrative(gameState: GameState): BranchingNarrativeSummary {
  const m1 = gameState.m1AuditedItems || {};

  // Analyze Module 1 key items
  const sig01Action = m1['sig-01']?.chosenAction; // 24/7 SOC vs IT Roster
  const sig03Action = m1['sig-03']?.chosenAction; // C-Level MFA Bypass
  const sig05Action = m1['sig-05']?.chosenAction; // Unvetted 4th-party AI

  const isSocApproved = sig01Action === 'Approve';
  const isSocRemediated = sig01Action === 'Require CAPA' || sig01Action === 'Reject Control';

  const isMfaApproved = sig03Action === 'Approve';
  const isMfaRemediated = sig03Action === 'Require CAPA' || sig03Action === 'Reject Control';

  const isSubprocessorApproved = sig05Action === 'Approve';
  const isSubprocessorRemediated = sig05Action === 'Require CAPA' || sig05Action === 'Reject Control';

  let flawedCount = 0;
  let diligentCount = 0;

  if (isSocApproved) flawedCount++;
  if (isSocRemediated) diligentCount++;

  if (isMfaApproved) flawedCount++;
  if (isMfaRemediated) diligentCount++;

  if (isSubprocessorApproved) flawedCount++;
  if (isSubprocessorRemediated) diligentCount++;

  // Build List of Consequences
  const consequences: BranchConsequence[] = [];

  // Consequence 1: MFA Bypass (sig-03) -> Module 4 Risk 1 & Module 5 Clause 5
  if (isMfaApproved) {
    consequences.push({
      id: 'cons-mfa-flawed',
      sourceModule: 'module1',
      sourceItemTitle: 'Executive MFA Bypass (SIG-03)',
      decisionType: 'Flawed Approval',
      affectedModule: 'module4',
      affectedTargetTitle: 'Risk #1: Executive Account Takeover',
      narrativeEffect: 'By approving C-level MFA bypasses in Module 1, executive credentials remain exposed to password spraying.',
      gameplayModifierText: 'Threat Likelihood & Impact forced to Maximum 5x5 (Critical Risk)!',
      isNegativeEffect: true,
    });
    consequences.push({
      id: 'cons-mfa-flawed-m5',
      sourceModule: 'module1',
      sourceItemTitle: 'Executive MFA Bypass (SIG-03)',
      decisionType: 'Flawed Approval',
      affectedModule: 'module5',
      affectedTargetTitle: 'Clause #5: Liability & Indemnity',
      narrativeEffect: 'AuraCloud’s CEO Arthur Pendelton uses your MFA approval as leverage to resist unlimited liability caps.',
      gameplayModifierText: 'Ironclad Indemnity acceptance probability reduced by -30%!',
      isNegativeEffect: true,
    });
  } else if (isMfaRemediated) {
    consequences.push({
      id: 'cons-mfa-diligent',
      sourceModule: 'module1',
      sourceItemTitle: 'Executive MFA Bypass (SIG-03)',
      decisionType: 'Diligent Remediation',
      affectedModule: 'module4',
      affectedTargetTitle: 'Risk #1: Executive Account Takeover',
      narrativeEffect: 'Forcing CAPA on executive MFA in Module 1 successfully suppressed key attack vectors.',
      gameplayModifierText: 'Default Threat Likelihood suppressed to 2 (Low Risk)!',
      isNegativeEffect: false,
    });
  }

  // Consequence 2: 24/7 SOC Claim (sig-01) -> Module 5 Clause 1
  if (isSocApproved) {
    consequences.push({
      id: 'cons-soc-flawed',
      sourceModule: 'module1',
      sourceItemTitle: 'Fake 24/7 SOC Claim (SIG-01)',
      decisionType: 'Flawed Approval',
      affectedModule: 'module5',
      affectedTargetTitle: 'Clause #1: 24-Hour Breach Notification',
      narrativeEffect: 'You accepted vendor’s 2-engineer IT contractor schedule without demanding a 24/7 SOC.',
      gameplayModifierText: 'Vendor pushes back hard against 24-Hour Breach Notification (Acceptance -35%)!',
      isNegativeEffect: true,
    });
  } else if (isSocRemediated) {
    consequences.push({
      id: 'cons-soc-diligent',
      sourceModule: 'module1',
      sourceItemTitle: 'Fake 24/7 SOC Claim (SIG-01)',
      decisionType: 'Diligent Remediation',
      affectedModule: 'module5',
      affectedTargetTitle: 'Clause #1: 24-Hour Breach Notification',
      narrativeEffect: 'Forcing 24/7 SOC escalation protocols in Module 1 provided strong leverage for tight breach notice SLAs.',
      gameplayModifierText: '24-Hour Breach Notification clause acceptance probability boosted to 90%!',
      isNegativeEffect: false,
    });
  }

  // Consequence 3: Unvetted 4th-Party AI Subprocessor (sig-05) -> Module 4 Risk 4 & Module 5 Clause 2
  if (isSubprocessorApproved) {
    consequences.push({
      id: 'cons-sub-flawed',
      sourceModule: 'module1',
      sourceItemTitle: 'Unvetted NeuralNet AI Subprocessor (SIG-05)',
      decisionType: 'Flawed Approval',
      affectedModule: 'module4',
      affectedTargetTitle: 'Risk #4: 4th-Party LLM Data Leakage',
      narrativeEffect: 'Approving unvetted NeuralNet AI subprocessor without CAPA created unmonitored data exposure vectors.',
      gameplayModifierText: 'Forces mandatory Pre-Onboarding Blocker requirement in NIST Matrix!',
      isNegativeEffect: true,
    });
    consequences.push({
      id: 'cons-sub-flawed-m5',
      sourceModule: 'module1',
      sourceItemTitle: 'Unvetted NeuralNet AI Subprocessor (SIG-05)',
      decisionType: 'Flawed Approval',
      affectedModule: 'module5',
      affectedTargetTitle: 'Clause #2: Subprocessor Veto Rights',
      narrativeEffect: 'Arthur Pendelton resists 30-day subprocessor approval rights, citing your earlier tacit approval.',
      gameplayModifierText: '30-Day Subprocessor Veto acceptance probability reduced by -25%!',
      isNegativeEffect: true,
    });
  } else if (isSubprocessorRemediated) {
    consequences.push({
      id: 'cons-sub-diligent',
      sourceModule: 'module1',
      sourceItemTitle: 'Unvetted NeuralNet AI Subprocessor (SIG-05)',
      decisionType: 'Diligent Remediation',
      affectedModule: 'module5',
      affectedTargetTitle: 'Clause #2: Subprocessor Veto Rights',
      narrativeEffect: 'Enforcing 4th-party audit CAPA in Module 1 established precedent for strict subprocessor oversight.',
      gameplayModifierText: '30-Day Subprocessor Veto clause acceptance probability boosted!',
      isNegativeEffect: false,
    });
  }

  // Determine Overall Branch Narrative Category
  let branchKey: 'rigorous' | 'compromised' | 'balanced' | 'initial' = 'initial';
  let branchTitle = '🌱 INITIAL AUDIT PATH';
  let branchBadgeBg = 'bg-yellow-400 text-black border-black';
  let branchIcon = '🧭';
  let summaryText = 'Early questionnaire audit selections are actively shaping your procurement threat matrix and vendor negotiation leverage.';
  let difficulty: 'Easy (Leverage Advantage)' | 'Standard' | 'Hard (Vendor Stiffens Terms)' = 'Standard';
  let probabilityBonus = 0;

  if (flawedCount >= 2) {
    branchKey = 'compromised';
    branchTitle = '⚡ COMPROMISED SECURITY BRANCH';
    branchBadgeBg = 'bg-rose-500 text-white border-black';
    branchIcon = '🚨';
    summaryText = 'Multiple flawed approvals in Module 1 (e.g., C-level MFA bypass, fake 24/7 SOC) weakened your leverage! Arthur Pendelton is taking a hardline stance in DPA contract negotiations.';
    difficulty = 'Hard (Vendor Stiffens Terms)';
    probabilityBonus = -25;
  } else if (diligentCount >= 2) {
    branchKey = 'rigorous';
    branchTitle = '🛡️ RIGOROUS AUDITOR BRANCH';
    branchBadgeBg = 'bg-emerald-500 text-white border-black';
    branchIcon = '🦅';
    summaryText = 'Your thorough remediation enforcement in Module 1 forced AuraCloud AI onto the backfoot! Your high compliance leverage increases vendor agreement probabilities in DPA negotiations.';
    difficulty = 'Easy (Leverage Advantage)';
    probabilityBonus = 15;
  } else if (flawedCount === 1 || diligentCount === 1) {
    branchKey = 'balanced';
    branchTitle = '⚖️ BALANCED AUDITOR BRANCH';
    branchBadgeBg = 'bg-amber-400 text-black border-black';
    branchIcon = '⚖️';
    summaryText = 'You took a mixed approach in Module 1. Specific flaws remain active in your threat matrix, requiring careful balancing during DPA clause negotiation.';
    difficulty = 'Standard';
    probabilityBonus = 0;
  }

  // Generate Dynamic Overrides for Module 4 Risks
  const m4RiskOverrides: RiskFindingItem[] = MODULE4_RISKS.map((risk) => {
    let lik = risk.defaultLikelihood;
    let imp = risk.defaultImpact;

    if (risk.id === 'risk-1' && isMfaApproved) {
      lik = 5;
      imp = 5;
    } else if (risk.id === 'risk-1' && isMfaRemediated) {
      lik = 2;
      imp = 3;
    }

    if (risk.id === 'risk-4' && isSubprocessorApproved) {
      lik = 5;
      imp = 4;
    } else if (risk.id === 'risk-4' && isSubprocessorRemediated) {
      lik = 2;
      imp = 3;
    }

    return {
      ...risk,
      defaultLikelihood: lik,
      defaultImpact: imp,
    };
  });

  // Generate Dynamic Overrides for Module 5 Clauses
  const m5ClauseOverrides: ContractClause[] = MODULE5_CLAUSES.map((clause) => {
    const updatedOptions = clause.counterOptions.map((opt) => {
      let baseProb = opt.vendorAcceptanceProbability;
      let rxText = opt.vendorReactionText;

      // Apply overall branch bonus/penalty to strict enterprise clauses
      if (opt.strictnessLevel === 'Ironclad Enterprise') {
        baseProb = Math.min(95, Math.max(10, baseProb + probabilityBonus));
      }

      // Clause specific overrides
      if (clause.id === 'clause-1' && opt.id === 'opt-1c') { // 24-Hour Breach Notice
        if (isSocApproved) {
          baseProb = 40;
          rxText = 'Arthur Pendelton: "You approved our 2-engineer IT roster in Module 1 without requiring 24/7 SOC CAPA! We cannot commit to 24-hour breach notice—72 hours is our absolute limit!"';
        } else if (isSocRemediated) {
          baseProb = 90;
          rxText = 'Arthur Pendelton: "Since you forced us to establish dedicated 24/7 SOC escalation protocols in Module 1, we agree to the 24-hour breach notification SLA."';
        }
      }

      if (clause.id === 'clause-2' && opt.id === 'opt-2c') { // Subprocessor 30-day Veto
        if (isSubprocessorApproved) {
          baseProb = 45;
          rxText = 'Arthur Pendelton: "You approved NeuralNet AI in Module 1 without auditing them. You cannot suddenly demand custom 30-day subprocessor veto rights!"';
        } else if (isSubprocessorRemediated) {
          baseProb = 88;
          rxText = 'Arthur Pendelton: "Your Module 1 subprocessor CAPA requirement set a high bar. We accept the 30-day notice and opt-out veto clause."';
        }
      }

      if (clause.id === 'clause-5' && opt.id === 'opt-5c') { // Super-cap Liability
        if (isMfaApproved) {
          baseProb = 25;
          rxText = 'Arthur Pendelton: "You allowed executive MFA bypasses in Module 1. Our cyber insurers will NOT allow us to accept 5x contract value liability under these security conditions!"';
        } else if (isMfaRemediated) {
          baseProb = 75;
          rxText = 'Arthur Pendelton: "Your strict MFA enforcement in Module 1 satisfied our underwriters. We agree to the 5x liability super-cap for data breaches."';
        }
      }

      return {
        ...opt,
        vendorAcceptanceProbability: baseProb,
        vendorReactionText: rxText,
      };
    });

    return {
      ...clause,
      counterOptions: updatedOptions,
    };
  });

  return {
    branchKey,
    branchTitle,
    branchBadgeBg,
    branchIcon,
    summaryText,
    consequences,
    m4RiskOverrides,
    m5ClauseOverrides,
    negotiationDifficultyModifier: difficulty,
    overallAcceptanceProbabilityBonus: probabilityBonus,
  };
}
