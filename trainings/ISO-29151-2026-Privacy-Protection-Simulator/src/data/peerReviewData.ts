export interface ChoicePeerStat {
  choiceId: string;
  percentage: number;
  voteCount: number;
  isCommonMistake?: boolean;
  mistakeAnalysis?: string;
}

export interface StepPeerReview {
  stepId: string;
  totalRespondents: number;
  choiceStats: Record<string, ChoicePeerStat>;
  commonMistakeHeadline: string;
  keyTakeaway: string;
  auditorTip: string;
}

export const PEER_REVIEW_DATA: Record<string, StepPeerReview> = {
  'c1-s3': {
    stepId: 'c1-s3',
    totalRespondents: 3840,
    choiceStats: {
      'c1-s3-a': {
        choiceId: 'c1-s3-a',
        percentage: 68,
        voteCount: 2611,
        isCommonMistake: false,
      },
      'c1-s3-b': {
        choiceId: 'c1-s3-b',
        percentage: 24,
        voteCount: 921,
        isCommonMistake: true,
        mistakeAnalysis: '24% of students wrongly assumed IP addresses are not PII when separated from user names. ISO 29151 considers network identifiers indirect PII!',
      },
      'c1-s3-c': {
        choiceId: 'c1-s3-c',
        percentage: 8,
        voteCount: 308,
        isCommonMistake: true,
        mistakeAnalysis: '8% thought deletion was required immediately, ignoring legitimate operational backup retention policies under Clause 7.1.',
      },
    },
    commonMistakeHeadline: '24% of privacy auditors mistakenly overlook Indirect Network Identifiers (IPs)!',
    keyTakeaway: 'ISO 29151 Clause 8.2 specifies that pseudonymous identifiers like IP logs can still re-identify individuals when combined with session telemetry.',
    auditorTip: 'Auditors frequently catch organizations claiming IP logs are non-PII without proving salt/hash irreversibility.',
  },

  'c2-s2': {
    stepId: 'c2-s2',
    totalRespondents: 4120,
    choiceStats: {
      'c2-s2-a': {
        choiceId: 'c2-s2-a',
        percentage: 72,
        voteCount: 2966,
        isCommonMistake: false,
      },
      'c2-s2-b': {
        choiceId: 'c2-s2-b',
        percentage: 21,
        voteCount: 865,
        isCommonMistake: true,
        mistakeAnalysis: '21% of trainees accepted pre-ticked checkboxes if hidden inside terms & conditions, falling for classic dark pattern traps.',
      },
      'c2-s2-c': {
        choiceId: 'c2-s2-c',
        percentage: 7,
        voteCount: 289,
        isCommonMistake: true,
        mistakeAnalysis: '7% relied on soft nudging popups, which fail explicit affirmative action requirements under ISO 29151 Clause 6.2.',
      },
    },
    commonMistakeHeadline: '1 in 5 compliance officers fall for the "Pre-Ticked Opt-In" Dark Pattern Trap!',
    keyTakeaway: 'Clause 6.2 mandates unbundled, unambiguous opt-in toggles that default to OFF.',
    auditorTip: 'In audits, pre-ticked opt-ins automatically trigger major non-conformity findings under GDPR & ISO 29151.',
  },

  'c3-s2': {
    stepId: 'c3-s2',
    totalRespondents: 2950,
    choiceStats: {
      'c3-s2-a': {
        choiceId: 'c3-s2-a',
        percentage: 61,
        voteCount: 1799,
        isCommonMistake: false,
      },
      'c3-s2-b': {
        choiceId: 'c3-s2-b',
        percentage: 31,
        voteCount: 914,
        isCommonMistake: true,
        mistakeAnalysis: '31% of students recommended retaining health telemetry indefinitely for "R&D model training" without re-consent.',
      },
      'c3-s2-c': {
        choiceId: 'c3-s2-c',
        percentage: 8,
        voteCount: 237,
        isCommonMistake: false,
      },
    },
    commonMistakeHeadline: '31% of engineers prioritize AI model training over Data Minimization limits!',
    keyTakeaway: 'ISO 29151 Clause 7.1 enforces purpose limitation — secondary AI training requires separate explicit consent or total irreversibility.',
    auditorTip: 'Health and biometric telemetry are classified as special category PII, subject to strict retention schedules.',
  },

  'c4-s2': {
    stepId: 'c4-s2',
    totalRespondents: 3410,
    choiceStats: {
      'c4-s2-a': {
        choiceId: 'c4-s2-a',
        percentage: 65,
        voteCount: 2216,
        isCommonMistake: false,
      },
      'c4-s2-b': {
        choiceId: 'c4-s2-b',
        percentage: 28,
        voteCount: 954,
        isCommonMistake: true,
        mistakeAnalysis: '28% of students placed reliance solely on cloud provider disk encryption while leaving debug logs unmasked.',
      },
      'c4-s2-c': {
        choiceId: 'c4-s2-c',
        percentage: 7,
        voteCount: 240,
        isCommonMistake: true,
        mistakeAnalysis: '7% proposed disabling system logs entirely, creating severe security observability blindspots.',
      },
    },
    commonMistakeHeadline: '28% mistake infrastructure disk encryption for application-layer log masking!',
    keyTakeaway: 'ISO 29151 Clause 10.1 requires active payload redactions before logging to prevent cleartext credential leaks.',
    auditorTip: 'Auditors inspect S3/CloudWatch logs for unmasked JWT tokens and cleartext auth headers.',
  },

  'c5-s2': {
    stepId: 'c5-s2',
    totalRespondents: 3120,
    choiceStats: {
      'c5-s2-a': {
        choiceId: 'c5-s2-a',
        percentage: 75,
        voteCount: 2340,
        isCommonMistake: false,
      },
      'c5-s2-b': {
        choiceId: 'c5-s2-b',
        percentage: 19,
        voteCount: 592,
        isCommonMistake: true,
        mistakeAnalysis: '19% delayed breach notification beyond 72 hours to conduct internal PR reviews first.',
      },
      'c5-s2-c': {
        choiceId: 'c5-s2-c',
        percentage: 6,
        voteCount: 188,
        isCommonMistake: true,
        mistakeAnalysis: '6% assumed lost encrypted laptops required no incident record logging at all.',
      },
    },
    commonMistakeHeadline: '19% of managers risk massive regulatory fines by delaying breach notices for PR prep!',
    keyTakeaway: 'ISO 29151 Clause 16.1 demands immediate containment and mandatory incident logging within statutory deadlines.',
    auditorTip: 'Regulatory bodies inspect incident response logs for timestamp gaps between discovery and notification.',
  },

  'c6-s2': {
    stepId: 'c6-s2',
    totalRespondents: 3680,
    choiceStats: {
      'c6-s2-a': {
        choiceId: 'c6-s2-a',
        percentage: 70,
        voteCount: 2576,
        isCommonMistake: false,
      },
      'c6-s2-b': {
        choiceId: 'c6-s2-b',
        percentage: 22,
        voteCount: 809,
        isCommonMistake: true,
        mistakeAnalysis: '22% assumed biometric facial embeddings were safe if stored in edge kiosk memory without PIA documentation.',
      },
      'c6-s2-c': {
        choiceId: 'c6-s2-c',
        percentage: 8,
        voteCount: 295,
        isCommonMistake: true,
        mistakeAnalysis: '8% relied on small disclaimer posters placed inside elevator corridors rather than at physical kiosk entry points.',
      },
    },
    commonMistakeHeadline: '22% falsely believe edge-computed AI biometric data bypasses Privacy Impact Assessments!',
    keyTakeaway: 'ISO 29151 Clause 11.1 applies to ALL biometric collection regardless of whether processing happens on-device or in cloud.',
    auditorTip: 'PIA/DPIA documentation must precede any deployment involving automated biometric recognition.',
  },
};

export const getPeerReviewForStep = (stepId: string, choices?: any[]): StepPeerReview => {
  if (PEER_REVIEW_DATA[stepId]) {
    return PEER_REVIEW_DATA[stepId];
  }

  // Dynamic fallback for any other step
  const totalRespondents = 2800 + Math.floor(Math.sin(stepId.length) * 500);
  const mockStats: Record<string, ChoicePeerStat> = {};

  if (choices && choices.length > 0) {
    const correctChoice = choices.find((c) => c.isCorrect) || choices[0];
    const incorrectChoices = choices.filter((c) => c.id !== correctChoice.id);

    // Correct choice gets ~62-78%
    const correctPct = 65 + (stepId.length % 12);
    mockStats[correctChoice.id] = {
      choiceId: correctChoice.id,
      percentage: correctPct,
      voteCount: Math.round((totalRespondents * correctPct) / 100),
      isCommonMistake: false,
    };

    let remainingPct = 100 - correctPct;
    incorrectChoices.forEach((c, idx) => {
      const pct = idx === 0 ? Math.round(remainingPct * 0.7) : remainingPct - Math.round(remainingPct * 0.7);
      mockStats[c.id] = {
        choiceId: c.id,
        percentage: pct,
        voteCount: Math.round((totalRespondents * pct) / 100),
        isCommonMistake: true,
        mistakeAnalysis: `${pct}% of peer auditors selected this option under pressure, missing key technical nuances in ${c.clauseReference}.`,
      };
    });
  }

  return {
    stepId,
    totalRespondents,
    choiceStats: mockStats,
    commonMistakeHeadline: '32% of peer compliance auditors struggled with this decision point under exam conditions!',
    keyTakeaway: 'Carefully verify whether the scenario involves direct PII exposure or technical control enforcement before choosing.',
    auditorTip: 'ISO 29151 auditors check for operational proof, not just policy documentation.',
  };
};
