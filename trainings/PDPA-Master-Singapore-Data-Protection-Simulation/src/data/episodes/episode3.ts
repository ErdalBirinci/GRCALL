import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_3: Episode = {
  id: 'episode-3',
  number: 3,
  title: 'Episode 3: The Core 11 Obligations - Part II',
  subtitle: 'Accuracy, Protection, Retention Limitation, and Transfer Limitation',
  estimatedMinutes: 7,
  iconName: 'Lock',
  summary: 'Master Obligations 5 through 8: Ensuring data accuracy for critical decisions, applying robust security safeguards, establishing retention disposal schedules, and enforcing overseas transfer protections.',
  keyTakeaways: [
    'Accuracy Obligation requires reasonable effort to ensure data is accurate if used to make decisions affecting the individual.',
    'Protection Obligation demands administrative, physical, and technical safeguards (e.g. MFA, encryption, clean desk).',
    'Retention Limitation mandates ceasing retention as soon as business/legal purpose expires. Do NOT hoard data indefinitely!',
    'Transfer Limitation requires overseas data transfers to maintain a standard of protection comparable to PDPA (e.g. SCCs, BCRs).'
  ],
  slides: [
    {
      id: 'ep3-s1',
      title: 'THE DEFENSE SHIELD EXPANDS!',
      subtitle: 'Safeguarding Data Security & Retention',
      speaker: CHARACTERS.commanderShield,
      narration: 'COMMAND ROOM 3. Cyber alarms blare as Commander Shield reviews security logs and cross-border server routes.',
      dialogue: "Agent Maya! Storing personal data without security is like leaving banknotes on a MRT seat! Today we examine Accuracy, Protection, Retention Limitation, and Transfer Limitation!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep3-s2',
      title: 'OBLIGATION 6: THE PROTECTION OBLIGATION',
      subtitle: 'The 3 Pillars of Security Safeguards',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel projects a three-sided security fortress detailing Administrative, Physical, and Technical controls.',
      dialogue: "SECURITY CHECK! Section 24 requires reasonable security arrangements to prevent unauthorized access, disclosure, or risk.\n1. Administrative: DPO appointment, employee NDAs, access lists.\n2. Physical: Keycard server locks, clean desk policies.\n3. Technical: End-to-end encryption (AES-256), Multi-Factor Authentication (MFA), vulnerability testing!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep3-s3',
      title: 'DILEMMA: THE UNENCRYPTED LAPTOP IN TAXI',
      subtitle: 'A Nightmare Scenario at Lion City Finance',
      speaker: CHARACTERS.leakMaster,
      narration: 'The Leak Master gloats as a senior manager accidentally leaves an unencrypted work laptop in a taxi containing 50,000 credit card records!',
      dialogue: "Mwahaha! The manager used simple password '123456' and no full-disk encryption because 'encryption slowed down boot speed.' Is Lion City Enterprise in breach of the Protection Obligation?",
      comicStyle: 'dilemma-card',
      visualTheme: 'alert',
      choices: [
        {
          id: 'ep3-c1-a',
          text: 'CRITICAL BREACH! Unencrypted laptops carrying sensitive customer data violate Section 24 Protection Obligation!',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'EXACTLY! PDPC repeatedly fines organizations for failing to mandate full-disk encryption (BitLocker/FileVault) on portable devices!',
          pdpaSectionRef: 'PDPA Section 24',
          explanation: 'If the laptop was encrypted with strong BitLocker/AES-256 and complex MFA, the data might remain inaccessible, mitigating breach risk.'
        },
        {
          id: 'ep3-c1-b',
          text: 'NO BREACH. A lost laptop is a physical theft accident, not a PDPA violation.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'WRONG! Physical security and portable device controls are direct components of Section 24.',
          pdpaSectionRef: 'PDPA Section 24',
          explanation: 'Failing to implement device management policies and encryption is a primary cause of financial penalties.'
        }
      ]
    },
    {
      id: 'ep3-s4',
      title: 'OBLIGATION 7: RETENTION LIMITATION',
      subtitle: 'When Must You Purge Customer Records?',
      speaker: CHARACTERS.commanderShield,
      narration: 'Lion City Retail stored 100,000 former customer profiles from a discontinued 2012 marketing campaign on an old office server.',
      dialogue: "Agent Maya, marketing says: 'We might launch a reunion campaign in 2028, so let us keep these 14-year-old inactive customer profiles forever!' Is retaining obsolete data legal under PDPA Section 25?",
      comicStyle: 'dilemma-card',
      visualTheme: 'default',
      choices: [
        {
          id: 'ep3-c2-a',
          text: 'ILLEGAL HOARDING! Retention must cease when the original purpose is fulfilled and no legal/business reason remains.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'CORRECT! Section 25 mandates that organizations MUST destroy or anonymize personal data as soon as retention purpose expires!',
          pdpaSectionRef: 'PDPA Section 25',
          explanation: 'Speculative future marketing does NOT justify indefinite retention. Old unpurged databases are prime targets for hackers!'
        },
        {
          id: 'ep3-c2-b',
          text: 'LEGAL. You can retain data forever as long as customers gave consent when they originally signed up in 2012.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'INCORRECT! Original consent does NOT grant a license for perpetual data retention.',
          pdpaSectionRef: 'PDPA Section 25',
          explanation: 'When the purpose ends, data retention MUST end.'
        }
      ]
    },
    {
      id: 'ep3-s5',
      title: 'OBLIGATION 8: CROSS-BORDER TRANSFER LIMITATION',
      subtitle: 'Exporting Singapore Data to Overseas Cloud Servers',
      speaker: CHARACTERS.phantomExfiltrator,
      narration: 'PHANTOM EXFILTRATOR APPEARS! He attempts to transfer 200,000 Singapore resident records to an unverified offshore cloud server in a region without privacy laws!',
      dialogue: "Mwahaha! Overseas cloud hosting is 80% cheaper! I am migrating all Singapore patient records to an unencrypted offshore server with zero privacy contracts! You cannot stop me!",
      comicStyle: 'dilemma-card',
      visualTheme: 'alert',
      choices: [
        {
          id: 'ep3-c3-a',
          text: 'BLOCK THE TRANSFER! Section 26 forbids transferring personal data outside Singapore unless legally enforceable safeguards ensure comparable protection.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'HEROIC INTERVENTION! To export data outside Singapore, you MUST use Standard Contractual Clauses (SCCs), Binding Corporate Rules (BCRs), or APEC CBPR certification!',
          pdpaSectionRef: 'PDPA Section 26 & Regulations 9 & 10',
          explanation: 'The overseas recipient must be legally bound to provide a standard of protection comparable to Singapore PDPA.'
        },
        {
          id: 'ep3-c3-b',
          text: 'PERMIT IT. Data transfers are exempt from PDPA as long as the server belongs to a registered company.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'FOILED! Unrestricted cross-border transfers leave Singapore residents unprotected and violate Section 26.',
          pdpaSectionRef: 'PDPA Section 26',
          explanation: 'Organizations face severe enforcement fines for exporting data to overseas entities without contractual safeguards.'
        }
      ]
    }
  ]
};
