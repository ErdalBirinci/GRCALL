import { TisaxQuestion } from '../../types';

export const TISAX_QUESTIONS: TisaxQuestion[] = [
  {
    id: 'tisax-1',
    category: 'Prototype Protection',
    clause: 'VDA ISA 5.0 - Control 5.1.1 (Prototype Handling)',
    question: 'Auditor Vance inspects your Automotive Prototype Testing Lab (TISAX Assessment Level 3). He notices windows facing a public street are covered with standard blinds, but not locked or film-reinforced. What is the immediate audit finding under AL3 Prototype Protection?',
    options: [
      {
        text: 'Conformity - Standard window blinds are sufficient if closed during work hours.',
        isCorrect: false,
        explanation: 'Incorrect. TISAX AL3 requires anti-sight film, unbreakable security glass, or locked physical barriers preventing unauthorized photography from outside.'
      },
      {
        text: 'Non-Conformity - Physical security against sight inspection (e.g. anti-sight film, locked security blinds) is strictly mandatory for AL3 prototype zones.',
        isCorrect: true,
        explanation: 'Correct! TISAX AL3 prototype protection requires physical anti-sight protection to prevent telephoto espionage from public areas.'
      },
      {
        text: 'Opportunity for Improvement - Only required if prototype components exceed 1 meter in size.',
        isCorrect: false,
        explanation: 'Incorrect. Size does not exempt prototype components from physical anti-sight controls.'
      }
    ]
  },
  {
    id: 'tisax-2',
    category: 'Third Party Connections',
    clause: 'VDA ISA 5.0 - Control 3.2.1 (External Connections)',
    question: 'A Tier-1 supplier connects directly to your CAD server via an unencrypted site-to-site IPsec VPN without 2-factor authentication for maintenance engineers. How does a TISAX auditor classify this?',
    options: [
      {
        text: 'Major Deficiency - High-protection TISAX zones require strong mutual authentication and encryption for all external third-party connections.',
        isCorrect: true,
        explanation: 'Correct! Unauthenticated or weakly authenticated third-party connections into TISAX zones represent a major compliance breach.'
      },
      {
        text: 'Full Compliance - Site-to-site IPsec VPNs automatically satisfy AL3 requirements without user-level 2FA.',
        isCorrect: false,
        explanation: 'Incorrect. IPsec alone without individual user multi-factor authentication or strict jump-box controls fails TISAX AL3.'
      }
    ]
  },
  {
    id: 'tisax-3',
    category: 'Physical Security',
    clause: 'VDA ISA 5.0 - Control 5.2.3 (Clean Desk & Screen)',
    question: 'During a walkthrough of the automotive design unit at 8:00 PM, Auditor Vance spots an unattended workstation displaying unreleased vehicle chassis CAD drawings with screen timeout set to 45 minutes. What is the required rule?',
    options: [
      {
        text: 'Screen locks must trigger automatically within 5 minutes maximum (or 1 minute in high-protection AL3 zones), and Clean Screen policy enforced.',
        isCorrect: true,
        explanation: 'Correct! TISAX mandates automated screen lock triggers (typically 1-5 mins) and strict Clean Screen enforcement.'
      },
      {
        text: '45 minutes is acceptable if the building perimeter has card-access doors.',
        isCorrect: false,
        explanation: 'Incorrect. Physical perimeter security does not replace endpoint screen lock policies.'
      }
    ]
  }
];
