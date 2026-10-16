import { CharacterId } from '../types';

export interface CharacterMonologue {
  character: CharacterId;
  thought: string;
  dilemmaContext?: string;
}

// Map of contextual internal thoughts for characters across privacy dilemmas
export const DEFAULT_CHARACTER_MONOLOGUES: Record<CharacterId, string[]> = {
  lexi: [
    "If we don't enforce unbundled consent here, regulator fines will wipe out our Q3 budget... but Buzz wants quick growth.",
    "ISO 29151 Clause 10.1 requires field-level AES encryption before Shadowbyte's team exposes the staging database.",
    "My DPO radar is tingling! Is this dark pattern UI going to pass Auditor Thorne's compliance inspection?",
    "Retention clocks require crypto-shredding inactive PII after 90 days. I need to make sure the cron job actually runs.",
    "A 72-hour breach clock is no joke. If raw session tokens leaked, we must notify the Supervisory Authority immediately!"
  ],
  shadowbyte: [
    "Who cares about consent popups? If we don't track device fingerprints, our ad retargeting retention drops by 40%!",
    "Encryption slows down my SQL queries by 5 milliseconds... Is field-level AES-256 really necessary for email hashes?",
    "I secretly saved a backup copy of raw user telemetry before Lexi's sanitization script scrubbed the staging logs...",
    "Why build automated data purge routines when storage space is so cheap? Let's keep the user records indefinitely!",
    "A 72-hour breach notice window? If I patch the vulnerability silently, maybe nobody will ever notice the leak..."
  ],
  buzz: [
    "Pre-ticking the marketing newsletter box gets us 80% higher conversion rates! Why is Lexi being so strict?",
    "Can't we just rename 'device tracking & fingerprinting' to 'personalized user experience optimization' in the notice?",
    "If we delete user email addresses after 90 days of inactivity, how am I supposed to run re-engagement campaigns next year?",
    "I hope Auditor Thorne doesn't inspect our third-party SaaS analytics tracker during the ISO review...",
    "Users love free features! They won't mind if we monetize their anonymized location breadcrumbs, right?"
  ],
  bytes: [
    "BEEP BOOP! Unencrypted PII detected in HTTP headers! Compliance circuits reaching critical temperature!",
    "SCANNING... Dark pattern detected! Option A uses confirmshaming font colors and hidden rejection links!",
    "ISO 29151 Sub-clause 10.1 alert: Hashing passwords without a unique cryptographic salt exposes database to rainbow tables!",
    "Retention countdown active: 3... 2... 1... Executing crypto-shredding on unreferenced user session keys!",
    "ANALYTICAL ALERT: 94% probability of non-conformity fine if vendor data processing agreements lack audit rights!"
  ],
  thorne: [
    "Hmm... Let's see if their Access Control Matrix actually enforces Role-Based Access or if every developer has root permissions.",
    "ISO 29151 non-conformity warning! A privacy policy hidden in a 10pt light-gray footer does NOT meet clear notice standards.",
    "I'm auditing their incident response records. Did they notify regulators within the mandatory 72-hour timeline?",
    "A solid Privacy Impact Assessment (PIA) must evaluate risk likelihood AND technical mitigation controls, not just checkboxes.",
    "Field-level encryption at rest combined with masked log streams is the hallmark of a mature ISO 29151 implementation."
  ]
};

// Specific step overrides for deeper narrative immersion
export const STEP_CHARACTER_MONOLOGUES: Record<string, Partial<Record<CharacterId, string>>> = {
  'ch1-step1': {
    lexi: "Shadowbyte thinks IP addresses aren't PII, but ISO 29151 Clause 5.1 classifies any re-identifiable indirect vector as PII!",
    shadowbyte: "It's just an IP address and user-agent string! Nobody can trace that back to a real person without a court order... right?",
    buzz: "I need those IP location logs to show localized billboard ads in our top 5 target cities!"
  },
  'ch1-step2': {
    lexi: "Biometric face vectors and medical history are Special Category PII. They require explicit opt-in and field encryption!",
    bytes: "ALERT: Special category PII detected in unencrypted database staging table! High risk of GDPR Article 9 violation!",
    thorne: "If I find raw biometric templates stored in plain text, I'm issuing an immediate major non-conformity finding."
  },
  'ch2-step1': {
    buzz: "If I use a giant green 'ACCEPT ALL' button and a tiny gray 'Custom Settings' link, conversion rates go through the roof!",
    lexi: "Asymmetric button colors and hidden reject toggles are classic dark patterns. ISO 29151 demands equal visual prominence.",
    bytes: "DETECTED: Confirmshaming microcopy detected ('No thanks, I dislike privacy'). Calculating user coercion penalty..."
  },
  'ch3-step1': {
    shadowbyte: "Why purge inactive user accounts? What if they come back in 5 years and want their purchase history intact?",
    lexi: "Clause 7.1 requires data minimization. Retaining PII past its active business purpose creates massive breach exposure.",
    thorne: "Automated retention clocks with crypto-shredding are essential. Manual deletion scripts always fail during audits."
  },
  'ch4-step1': {
    lexi: "Developer staging environments must use anonymized synthetic data or salted hashes, NEVER live production PII!",
    shadowbyte: "Testing with real customer data is just so much faster! Nobody outside our internal dev team can see it anyway...",
    thorne: "Exposing production customer records to unvetted developer environments is a textbook security breach waiting to happen."
  },
  'ch5-step1': {
    shadowbyte: "An API key leaked on GitHub? Let me just delete the repository and pretend it never happened!",
    lexi: "Covering up a breach guarantees maximum regulatory fines. We need instant firewall isolation and 72-hour escalation.",
    bytes: "CRITICAL: Malicious IP detected scraping leaked database credentials! Isolating affected microservices NOW!"
  }
};

/**
 * Returns a contextual internal monologue for a character in a specific scenario step.
 */
export function getCharacterMonologue(character: CharacterId, stepId?: string, textSnippet?: string): string {
  // 1. Check for specific step override
  if (stepId && STEP_CHARACTER_MONOLOGUES[stepId]?.[character]) {
    return STEP_CHARACTER_MONOLOGUES[stepId][character]!;
  }

  // 2. Select a deterministic thought based on character and optional textSnippet length
  const list = DEFAULT_CHARACTER_MONOLOGUES[character] || DEFAULT_CHARACTER_MONOLOGUES.lexi;
  const hash = textSnippet ? textSnippet.length : 0;
  const index = hash % list.length;
  return list[index];
}
