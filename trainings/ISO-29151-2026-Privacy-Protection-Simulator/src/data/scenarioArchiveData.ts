import { CharacterId, CharacterEmotion, DialogueLine } from '../types';

export interface ScenarioChoiceBranch {
  id: string;
  label: string; // e.g. "Option A: Hide in General Terms"
  clauseReference: string;
  isCompliant: boolean;
  scoreImpact: number;
  explanation: string;
  summaryTitle: string;
  reactionDialogue: DialogueLine[];
  realWorldRisk: string; // e.g. "Regulatory fine under GDPR Article 83 & ISO 29151 Audit Failure"
}

export interface ScenarioArchiveEntry {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  stepId: string;
  scenarioTitle: string;
  contextTag: string;
  isoClause: string;
  characterInvolved: CharacterId;
  dilemmaQuestion: string;
  backgroundStory: string;
  choices: ScenarioChoiceBranch[];
}

export const SCENARIO_ARCHIVE: ScenarioArchiveEntry[] = [
  {
    id: 'sc-1',
    chapterNumber: 1,
    chapterTitle: 'Chapter 1: The Awakening',
    stepId: 'c1-s3',
    scenarioTitle: 'HealthApp Purpose Specification & Function Creep',
    contextTag: 'Clause 6.2 - Consent & Purpose Specification',
    isoClause: 'ISO 29151 Clause 6.2',
    characterInvolved: 'buzz',
    backgroundStory:
      'Nova Corp launches a new fitness app "HealthSync". CMO Buzz wants to monetize step-count and health metadata by packaging it for commercial health insurance brokers without asking users.',
    dilemmaQuestion: 'Under ISO 29151 Clause 6.2, how must Nova Corp handle PII processing for HealthSync?',
    choices: [
      {
        id: 'c1-a',
        label: 'Bury processing terms in 50 pages of general EULA terms',
        clauseReference: 'ISO 29151 Clause 6.2 & 9.1',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'Deceptive Concealment (Non-Conformity)',
        explanation: 'Concealing secondary processing in obscure terms violates transparency and purpose specification principles. PII principals must be given clear, unbundled options.',
        realWorldRisk: 'High risk of regulatory enforcement actions, class-action lawsuits, and immediate ISO audit non-conformity.',
        reactionDialogue: [
          {
            id: 'sc1-r1',
            character: 'thorne',
            emotion: 'angry',
            text: 'MAJOR NON-CONFORMITY! Hiding secondary purpose processing inside dense general terms is strictly prohibited under ISO 29151!',
            soundEffect: 'alert',
          },
          {
            id: 'sc1-r2',
            character: 'lexi',
            emotion: 'thinking',
            text: 'If we do this, our privacy certification is revoked before launch day.',
            soundEffect: 'pop',
          },
        ],
      },
      {
        id: 'c1-b',
        label: 'Explicit purpose notice at collection with unbundled opt-in consent for third-party sharing',
        clauseReference: 'ISO 29151 Clause 6.2',
        isCompliant: true,
        scoreImpact: 100,
        summaryTitle: 'ISO 29151 Fully Compliant Path',
        explanation: 'ISO 29151 requires explicit purpose specification at or before collection. Secondary processing requires unbundled, freely given opt-in consent.',
        realWorldRisk: 'Zero regulatory risk; builds strong user trust and complies with global privacy laws.',
        reactionDialogue: [
          {
            id: 'sc1-r3',
            character: 'lexi',
            emotion: 'happy',
            text: 'EXCELLENT! You prevented a massive regulatory violation and function creep!',
            soundEffect: 'success',
          },
          {
            id: 'sc1-r4',
            character: 'bytes',
            emotion: 'happy',
            text: 'WOOF! Clean consent logs stored in immutable ledger! Zero unauthorized leaks!',
            soundEffect: 'chime',
          },
        ],
      },
      {
        id: 'c1-c',
        label: 'Assume implied consent because the software is provided for free',
        clauseReference: 'ISO 29151 Clause 6.1',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'Implied Consent Fallacy',
        explanation: 'Free software downloads do NOT grant implied permission to repurpose or sell user health PII. Consent must be affirmative.',
        realWorldRisk: 'Illusion of legality leading to statutory fines under ePrivacy and ISO 29151 guidelines.',
        reactionDialogue: [
          {
            id: 'sc1-r5',
            character: 'bytes',
            emotion: 'shocked',
            text: 'WOOF! Free app does NOT mean free-for-all PII exploitation! Implied consent is invalid!',
            soundEffect: 'alert',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-2',
    chapterNumber: 2,
    chapterTitle: 'Chapter 2: Shield of Consent & Choice',
    stepId: 'c2-s3',
    scenarioTitle: 'Consent Revocation & Children’s PII Rights',
    contextTag: 'Clause 6.1 & 10.1 - Frictionless Revocation',
    isoClause: 'ISO 29151 Clause 6.1',
    characterInvolved: 'shadowbyte',
    backgroundStory:
      'Nova Corp’s children math game "DinoMath" collects minor PII. CMO Buzz suggests charging parents a $25 administrative fee and requiring mailed paper forms if they wish to revoke consent.',
    dilemmaQuestion: 'Under ISO 29151 Clause 6.1 & 10.1, how must consent withdrawal and children’s PII rights be handled?',
    choices: [
      {
        id: 'c2-a',
        label: 'Withdrawal must be as frictionless as giving consent, free of charge, with verifiable parental consent',
        clauseReference: 'ISO 29151 Clause 6.1 & 10.1',
        isCompliant: true,
        scoreImpact: 100,
        summaryTitle: 'Frictionless Rights Enforcement (Compliant)',
        explanation: 'Withdrawing consent must be as easy as providing it, completely fee-free. Children require verifiable parental consent safeguards.',
        realWorldRisk: 'Maintains COPPA/GDPR-K compliance and ISO 29151 certification standard.',
        reactionDialogue: [
          {
            id: 'sc2-r1',
            character: 'thorne',
            emotion: 'confident',
            text: 'AUDITOR VERDICT: Fully compliant choice mechanism. Outstanding adherence to PII Principal rights!',
            soundEffect: 'success',
          },
        ],
      },
      {
        id: 'c2-b',
        label: 'Charge a $25 processing fee and require paper notarized letters via mail',
        clauseReference: 'ISO 29151 Clause 6.1',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'Punitive Administrative Hurdle (Non-Conformity)',
        explanation: 'Imposing monetary penalties or unreasonable administrative hurdles to discourage consent revocation is strictly non-compliant.',
        realWorldRisk: 'Direct violation of ISO 29151 Clause 6.1, triggering immediate regulatory investigation and customer backlash.',
        reactionDialogue: [
          {
            id: 'sc2-r2',
            character: 'lexi',
            emotion: 'angry',
            text: 'No way! You cannot penalize users or build friction to stop them from exercising their privacy rights!',
            soundEffect: 'alert',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-3',
    chapterNumber: 3,
    chapterTitle: 'Chapter 3: Minimization & Retention Labyrinth',
    stepId: 'c3-s3',
    scenarioTitle: 'Pseudonymization vs True Anonymization',
    contextTag: 'Clause 7.1 & 8.1 - Data De-identification',
    isoClause: 'ISO 29151 Technical Safeguards',
    characterInvolved: 'shadowbyte',
    backgroundStory:
      'Dr. Shadowbyte wants to share 1,000 medical research records with an external AI analytics contractor. He replaces patient names with random IDs, but keeps the master decryption key on his personal laptop.',
    dilemmaQuestion: 'How should Dr. Shadowbyte’s dataset be classified under ISO 29151 definitions?',
    choices: [
      {
        id: 'c3-a',
        label: 'It is Pseudonymized PII requiring full ISO 29151 technical protection and encryption',
        clauseReference: 'ISO 29151 Pseudonymization Definition',
        isCompliant: true,
        scoreImpact: 100,
        summaryTitle: 'Accurate PII Classification (Compliant)',
        explanation: 'Because a key exists that can re-identify individuals, the dataset remains PII under ISO 29151 and must be safeguarded accordingly.',
        realWorldRisk: 'Ensures the secret key is secured in a Hardware Security Module (HSM) rather than an unprotected laptop.',
        reactionDialogue: [
          {
            id: 'sc3-r1',
            character: 'lexi',
            emotion: 'confident',
            text: 'BINGO! Pseudonymization reduces breach risk, but it remains PII that requires ISO 29151 controls!',
            soundEffect: 'success',
          },
        ],
      },
      {
        id: 'c3-b',
        label: 'It is fully Anonymized, so it can be uploaded freely to public cloud repositories',
        clauseReference: 'ISO 29151 Anonymization Definition',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'False Anonymization Myth (Non-Conformity)',
        explanation: 'Anonymization is irreversible. If a lookup key exists anywhere, the data is pseudonymized and still classified as PII.',
        realWorldRisk: 'Unprotected transfer of pseudonymized data leading to catastrophic re-identification data leaks.',
        reactionDialogue: [
          {
            id: 'sc3-r2',
            character: 'thorne',
            emotion: 'shocked',
            text: 'SERIOUS ERROR! Reversible key lookup is NOT anonymization! You just exposed medical PII!',
            soundEffect: 'alert',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-4',
    chapterNumber: 4,
    chapterTitle: 'Chapter 4: Fortress of Technical Controls',
    stepId: 'c4-s3',
    scenarioTitle: 'Cross-Border Cloud Transfer & Data Processing Agreements',
    contextTag: 'Clause 8.2 & 15.1 - Vendor Privacy Governance',
    isoClause: 'ISO 29151 Clause 15.1',
    characterInvolved: 'buzz',
    backgroundStory:
      'Nova Corp plans to move European customer database backups to an offshore cloud hosting provider "GlobalCloud Inc". The provider offers a 50% price cut if Nova Corp skips signing a formal Data Processing Agreement (DPA).',
    dilemmaQuestion: 'What is required by ISO 29151 Clause 8.2 & 15.1 before transferring PII to GlobalCloud Inc?',
    choices: [
      {
        id: 'c4-a',
        label: 'Skip the contract to save budget; cloud providers have default security anyway',
        clauseReference: 'ISO 29151 Clause 15.1',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'Vendor Governance Failure (Non-Conformity)',
        explanation: 'Transferring PII to third-party processors without binding contracts, security guarantees, and audit rights violates supply chain privacy controls.',
        realWorldRisk: 'Unlawful international data transfers resulting in severe multi-million dollar fines.',
        reactionDialogue: [
          {
            id: 'sc4-r1',
            character: 'thorne',
            emotion: 'angry',
            text: 'FATAL NON-CONFORMITY! Uncontracted cloud vendors are strictly prohibited under ISO 29151!',
            soundEffect: 'alert',
          },
        ],
      },
      {
        id: 'c4-b',
        label: 'Execute a binding DPA specifying processing limits, security SLAs, SCCs, and audit rights',
        clauseReference: 'ISO 29151 Clause 8.2 & 15.1',
        isCompliant: true,
        scoreImpact: 100,
        summaryTitle: 'Robust Vendor Supply Chain Control (Compliant)',
        explanation: 'ISO 29151 mandates written processor agreements (DPAs) with strict security, confidentiality, transfer mechanisms (SCCs), and audit inspection rights.',
        realWorldRisk: 'Protects Nova Corp legally and technically across global vendor cloud boundaries.',
        reactionDialogue: [
          {
            id: 'sc4-r2',
            character: 'lexi',
            emotion: 'happy',
            text: 'SPOT ON! Supply chain privacy governance secured across all offshore cloud nodes!',
            soundEffect: 'success',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-5',
    chapterNumber: 5,
    chapterTitle: 'Chapter 5: Code Red – PII Breach Simulation',
    stepId: 'c5-s2',
    scenarioTitle: '72-Hour Breach Containment & Notification SLAs',
    contextTag: 'Clause 14.1 & 16.1 - Incident Response',
    isoClause: 'ISO 29151 Clause 16.1',
    characterInvolved: 'shadowbyte',
    backgroundStory:
      'A stolen employee laptop contains 50,000 unencrypted customer PII files. The marketing department suggests hushing up the incident for 6 months to protect stock prices.',
    dilemmaQuestion: 'Under ISO 29151 Clause 16.1, what is the mandatory incident escalation timeline for high-risk PII breaches?',
    choices: [
      {
        id: 'c5-a',
        label: 'Notify supervisory authorities and affected PII principals without undue delay (within 72 hours)',
        clauseReference: 'ISO 29151 Clause 16.1',
        isCompliant: true,
        scoreImpact: 100,
        summaryTitle: 'Statutory 72-Hour Escalation (Compliant)',
        explanation: 'When a PII breach presents high risk to principals, notification must occur without undue delay, typically within 72 hours of verification.',
        realWorldRisk: 'Minimizes identity theft damage to users and prevents maximum statutory non-reporting penalties.',
        reactionDialogue: [
          {
            id: 'sc5-r1',
            character: 'lexi',
            emotion: 'confident',
            text: 'CORRECT! Immediate containment and transparent reporting within 72 hours is the ISO gold standard!',
            soundEffect: 'success',
          },
        ],
      },
      {
        id: 'c5-b',
        label: 'Hide the breach internally for 6 months until the public media cycle cools down',
        clauseReference: 'ISO 29151 Clause 16.1',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'Active Breach Cover-up (Catastrophic Non-Conformity)',
        explanation: 'Concealing a known PII breach multiplies statutory liability, destroys corporate credibility, and triggers criminal investigations.',
        realWorldRisk: 'Catastrophic liability, revocation of security licenses, and executive negligence charges.',
        reactionDialogue: [
          {
            id: 'sc5-r2',
            character: 'thorne',
            emotion: 'shocked',
            text: 'CRIMINAL NON-CONFORMITY! Hiding a breach destroys trust and guarantees maximum regulatory penalties!',
            soundEffect: 'alert',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-6',
    chapterNumber: 6,
    chapterTitle: 'Chapter 6: Privacy Impact Assessment (PIA)',
    stepId: 'c6-s2',
    scenarioTitle: 'Biometric AI Facial Kiosk Pre-Deployment Assessment',
    contextTag: 'Clause 11.1 - Privacy by Design & PIA',
    isoClause: 'ISO 29151 Clause 11.1',
    characterInvolved: 'buzz',
    backgroundStory:
      'CMO Buzz installs a lobby kiosk that scans employee faces and uses emotion AI to adjust building HVAC. He wants to skip a Privacy Impact Assessment (PIA) to hit the launch deadline.',
    dilemmaQuestion: 'Why is a formal Privacy Impact Assessment mandatory under ISO 29151 Clause 11.1 before deploying biometric technology?',
    choices: [
      {
        id: 'c6-a',
        label: 'Conduct a formal PIA to map biometric data flows, assess proportionality, and embed safeguards before live launch',
        clauseReference: 'ISO 29151 Clause 11.1',
        isCompliant: true,
        scoreImpact: 100,
        summaryTitle: 'Privacy by Design PIA (Compliant)',
        explanation: 'Biometric PII is special category sensitive data. ISO 29151 requires a pre-deployment PIA to identify risks and mandate technical controls.',
        realWorldRisk: 'Prevents costly post-launch software rewrites and unauthorized biometric surveillance liability.',
        reactionDialogue: [
          {
            id: 'sc6-r1',
            character: 'bytes',
            emotion: 'happy',
            text: 'WOOF! PIA completed! Biometric templates encrypted with local zero-trust TPM hardware!',
            soundEffect: 'chime',
          },
        ],
      },
      {
        id: 'c6-b',
        label: 'Skip the PIA because office kiosks are internal hardware devices and not public web apps',
        clauseReference: 'ISO 29151 Clause 11.1',
        isCompliant: false,
        scoreImpact: 0,
        summaryTitle: 'Biometric Oversight Omission (Non-Conformity)',
        explanation: 'Internal hardware systems processing biometric PII carry identical or higher risk than web apps. Skimping on PIAs is prohibited.',
        realWorldRisk: 'Immediate shutdown order from labor regulators and total failure of ISO 29151 audit inspection.',
        reactionDialogue: [
          {
            id: 'sc6-r2',
            character: 'thorne',
            emotion: 'angry',
            text: 'AUDITOR REJECTION! Internal biometric processing requires full PIA rigor!',
            soundEffect: 'alert',
          },
        ],
      },
    ],
  },
];
