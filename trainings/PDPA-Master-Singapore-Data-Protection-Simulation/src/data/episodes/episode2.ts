import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_2: Episode = {
  id: 'episode-2',
  number: 2,
  title: 'Episode 2: The Core 11 Obligations - Part I',
  subtitle: 'Consent, Purpose Limitation, Notification, and Access & Correction',
  estimatedMinutes: 7,
  iconName: 'FileCheck',
  summary: 'Master the first 4 pillars of the 11 Data Protection Obligations under the PDPA: Consent types (Express, Deemed), Purpose Limitation, Notification rules, and Access & Correction requests.',
  keyTakeaways: [
    'Consent must be informed, opt-in, and freely given. Pre-ticked opt-in boxes are invalid!',
    'Deemed Consent by Notification allows processing if individuals are notified and given a reasonable opt-out period.',
    'Notification must occur ON or BEFORE data collection.',
    'Organizations MUST fulfill Access & Correction requests within 30 calendar days unless a statutory exception applies.'
  ],
  slides: [
    {
      id: 'ep2-s1',
      title: 'THE 11 OBLIGATIONS: OBLIGATIONS 1 TO 4',
      subtitle: 'The Gateway to PDPA Compliance',
      speaker: CHARACTERS.commanderShield,
      narration: 'COMMAND ROOM 2. Commander Shield projects a golden shield engraved with the 11 Data Protection Obligations.',
      dialogue: "Agent Maya! The backbone of the PDPA rests on 11 core Data Protection Obligations. Today we tackle the first four: Consent, Purpose Limitation, Notification, and Access & Correction!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep2-s2',
      title: 'OBLIGATION 1: CONSENT & DEEMED CONSENT',
      subtitle: 'Types of Legal Consent in Singapore',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel displays four flashing glowing seals representing the types of Consent under PDPA Sections 13 to 15A.',
      dialogue: "ANALYSIS COMPLETE! Consent is required before collecting, using, or disclosing personal data. It comes in 4 forms:\n1. Express Consent (Explicit opt-in)\n2. Deemed Consent by Conduct (Voluntarily providing data)\n3. Deemed Consent by Contractual Necessity\n4. Deemed Consent by Notification (Opt-out period provided)!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep2-s3',
      title: 'DILEMMA: THE PRE-CHECKED OPT-IN BOX',
      subtitle: 'Is Silence Equal to Valid Consent?',
      speaker: CHARACTERS.leakMaster,
      narration: 'The Leak Master updates Lion City E-Commerce checkout page with a pre-ticked box subscribing buyers to 3rd party partner marketing!',
      dialogue: "Look at this masterstroke! On our checkout page, I pre-ticked a small checkbox: '[X] I agree to share my mobile number and email with 50 insurance partners.' If customers click 'Pay Now' without unchecking it, they gave consent! Right?",
      comicStyle: 'dilemma-card',
      visualTheme: 'alert',
      choices: [
        {
          id: 'ep2-c1-a',
          text: 'STRIKE IT DOWN! Pre-ticked boxes DO NOT constitute valid consent under PDPA Guidelines!',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'VICTORY! PDPC explicit guidelines state that silence or pre-selected checkboxes do NOT constitute valid consent!',
          pdpaSectionRef: 'PDPA Section 14 & PDPC Advisory Guidelines on Consent',
          explanation: 'Consent must be obtained through affirmative opt-in action (e.g., an unselected box that the user actively checks).'
        },
        {
          id: 'ep2-c1-b',
          text: 'ALLOW IT. Failure to uncheck a box is considered Deemed Consent by Conduct.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'FOILED! Pre-ticked boxes fail the test for express consent and cannot qualify as deemed consent by conduct!',
          pdpaSectionRef: 'PDPA Section 14',
          explanation: 'Failure to uncheck a pre-selected box is passive silence, not voluntary conduct.'
        }
      ]
    },
    {
      id: 'ep2-s4',
      title: 'OBLIGATION 2 & 3: PURPOSE & NOTIFICATION',
      subtitle: 'Informing Users BEFORE Collection',
      speaker: CHARACTERS.commanderShield,
      narration: 'Lion City App wants to track user GPS location to send push notifications for nearby fast food discounts.',
      dialogue: "Agent Maya, our Mobile App Privacy Policy states: 'We collect user location for service performance.' Now marketing wants to log continuous background GPS location 24/7 to push burger advertisements. Can we use the existing location permission?",
      comicStyle: 'dilemma-card',
      visualTheme: 'default',
      choices: [
        {
          id: 'ep2-c2-a',
          text: 'NO! You must specify the NEW marketing purpose and obtain FRESH explicit consent before logging GPS for ads.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'CORRECT! Purpose Limitation (Section 18) and Notification (Section 20) mandate that users must be informed of specific purposes on or before collection.',
          pdpaSectionRef: 'PDPA Sections 18 & 20',
          explanation: 'A broad generic clause for "service performance" does not cover commercial advertising tracking.'
        },
        {
          id: 'ep2-c2-b',
          text: 'YES! Since they granted location permission to the app, you can use it for any internal marketing purpose.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'PENALTY RISKS! Using personal data for an undisclosed purpose violates Section 18.',
          pdpaSectionRef: 'PDPA Section 18',
          explanation: 'Bundling unnotified purposes into general app permissions is a frequent cause of PDPC enforcement actions.'
        }
      ]
    },
    {
      id: 'ep2-s5',
      title: 'OBLIGATION 4: ACCESS & CORRECTION REQUESTS',
      subtitle: 'The 30-Day Statutory Countdown',
      speaker: CHARACTERS.inspectorLee,
      narration: 'A disgruntled ex-customer submits a formal Access Request under Section 21 demanding a copy of all personal data, chat logs, and account records held by Lion City Enterprise.',
      dialogue: "Agent Maya, under PDPA Section 21, what is the mandatory timeline for responding to a valid Data Access Request, and can we charge a fee?",
      comicStyle: 'dilemma-card',
      visualTheme: 'investigation',
      choices: [
        {
          id: 'ep2-c3-a',
          text: 'Must respond within 30 CALENDAR DAYS. An organization may charge a reasonable fee to recover administrative costs.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'EXCELLENT! Under PDPA Section 21 and Access Regulations, requests must be fulfilled within 30 calendar days (or written extension notice provided). Reasonable admin fees are permitted!',
          pdpaSectionRef: 'PDPA Section 21 & Regulations',
          explanation: 'If unable to respond within 30 days, the organization must inform the requester in writing of the time by which it will respond.'
        },
        {
          id: 'ep2-c3-b',
          text: 'You have 90 days, and you can charge S$500 to discourage people from asking.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'WRONG! Charging exorbitant fees to deter access requests is illegal under PDPA regulations.',
          pdpaSectionRef: 'PDPA Section 21',
          explanation: 'Fees must reflect actual administrative cost, typically S$10 to S$50.'
        }
      ]
    },
    {
      id: 'ep2-s6',
      title: 'EXCEPTIONS TO ACCESS REQUESTS',
      subtitle: 'When Must You DENY Access?',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel highlights critical legal exceptions under the Fifth Schedule of the PDPA.',
      dialogue: "ALERT! An organization MUST NOT provide access if doing so would reveal personal data about ANOTHER individual without consent, or reveal confidential commercial information that could harm competitive position!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    }
  ]
};
