import { EvaluationResult, PolicyDecision } from './types';
import { DifficultyLevel } from './components/DifficultyModal';

export function evaluateDecision({ targetUsers, riskLevel, action }: PolicyDecision, difficulty?: DifficultyLevel): EvaluationResult {
  const startingRisk = difficulty === 'hard' ? 60 : 40;
  
  if (targetUsers === 'AllUsers' && riskLevel === 'High' && action === 'require_mfa') {
    return {
      score: difficulty === 'hard' ? 150 : 100, // Bonus XP for hard mode
      message: "Perfect response, Zero Trust architecture established",
      technicalFeedback: "Triggering immediate MFA and Password Change mechanisms when 'High' risk is detected across all users is a full-fledged example of Zero Trust and GRC compliance. The incident source has been successfully isolated and the organization's overall defense posture has been strengthened.",
      riskReduction: { from: startingRisk, to: 12 }
    };
  }

  if (targetUsers === 'AllUsers' && action === 'block') {
    return {
      score: 50,
      message: "Security ensured but business continuity compromised",
      technicalFeedback: "Reactively blocking access company-wide stops the attack, but completely halts operations (Downtime). According to GRC principles, the right balance must be struck between business continuity and security.",
      riskReduction: { from: startingRisk, to: 10 }
    };
  }

  if (targetUsers === 'AlexW' || action === 'block') {
    return {
      score: 30,
      message: "Reactive approach, root cause not resolved",
      technicalFeedback: "Blocking only an account you know to be suspicious is a temporary fix (Whack-a-Mole). If risk-based identity verification is not implemented company-wide, the attacker can continue downloading from another compromised account.",
      riskReduction: { from: startingRisk, to: 35 }
    };
  }

  return {
    score: 0,
    message: "Inadequate policy configuration",
    technicalFeedback: "The selected configuration is not capable of stopping data exfiltration or abnormal risky sign-in activities. The cybersecurity posture has not improved.",
    riskReduction: { from: startingRisk, to: startingRisk }
  };
}
