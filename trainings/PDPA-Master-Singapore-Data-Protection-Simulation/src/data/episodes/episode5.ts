import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_5: Episode = {
  id: 'episode-5',
  number: 5,
  title: 'Episode 5: The Do Not Call (DNC) Registry & Marketing',
  subtitle: 'Mastering the 3 DNC Registers, 30-Day Filtering Rules, and B2B Exceptions',
  estimatedMinutes: 6,
  iconName: 'PhoneOff',
  summary: 'Navigate Part 9 of the PDPA: Checking Singapore phone numbers against the 3 DNC Registers, understanding validity periods, enforcing opt-out links, and applying B2B exemptions.',
  keyTakeaways: [
    'The 3 DNC Registers cover No Voice Call, No Text Message (SMS/MMS/WhatsApp/Telegram), and No Fax.',
    'DNC Registry filter results are valid for 30 CALENDAR DAYS.',
    'B2B telemarketing messages sent to corporate numbers purely for business purposes are EXEMPT from DNC rules.',
    'All marketing telemarketing messages MUST identify the sender and provide a clear contact/opt-out mechanism.'
  ],
  slides: [
    {
      id: 'ep5-s1',
      title: 'THE DNC REGISTRY WAR ROOM',
      subtitle: 'Stopping Unsolicited Telemarketing',
      speaker: CHARACTERS.spamSpectre,
      narration: 'SPAM SPECTRE APPEARS! He sits surrounded by automated dialers, ready to blast 100,000 promotional SMS messages to random Singapore mobile numbers (+65).',
      dialogue: "Mwahaha! I bought a list of 100,000 Singapore phone numbers online! I am launching an automated SMS blast at midnight for our investment scheme! DNC Registry? I don't care about DNC!",
      comicStyle: 'single-panel',
      visualTheme: 'dnc'
    },
    {
      id: 'ep5-s2',
      title: 'THE 3 DNC REGISTERS EXPLAINED',
      subtitle: 'PDPA Part 9 Directives',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel projects the three official DNC Registers maintained by the PDPC.',
      dialogue: "DNC REGISTRY AUDIT! Singapore residents can register their +65 numbers on:\n1. No Voice Call Register\n2. No Text Message Register (SMS, MMS, messaging apps)\n3. No Fax Message Register!\nBefore sending telemarketing messages to Singapore numbers, organizations MUST filter their recipient lists against the DNC Registry!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep5-s3',
      title: 'DILEMMA: THE 30-DAY DNC LOOKUP VALIDITY',
      subtitle: 'When Does Your DNC Search Expire?',
      speaker: CHARACTERS.commanderShield,
      narration: 'Lion City Marketing checked their 50,000 customer list against the DNC Registry portal on January 1st. Today is March 15th, and they want to re-use the January 1st results for a new campaign.',
      dialogue: "Agent Maya, can marketing re-use DNC search results obtained 75 days ago without running a fresh DNC check on the portal?",
      comicStyle: 'dilemma-card',
      visualTheme: 'dnc',
      choices: [
        {
          id: 'ep5-c1-a',
          text: 'NO! DNC Registry portal filter results are ONLY valid for 30 CALENDAR DAYS. A fresh check is required!',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'CORRECT! Under PDPA Section 43, results from the DNC Registry portal are valid for 30 calendar days.',
          pdpaSectionRef: 'PDPA Section 43',
          explanation: 'Consumers can add their numbers to the DNC registry at any time. Re-using stale search results beyond 30 days leads to illegal calls and fines up to S$10,000 per message!'
        },
        {
          id: 'ep5-c1-b',
          text: 'YES. DNC lookup results remain valid for 1 full year.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'WRONG! 1 year is way too long. The statutory validity period is strictly 30 calendar days.',
          pdpaSectionRef: 'PDPA Section 43',
          explanation: 'Failing to re-check DNC lists every 30 days is a top source of individual telemarketing enforcement actions.'
        }
      ]
    },
    {
      id: 'ep5-s4',
      title: 'THE B2B TELEMARKETING EXEMPTION',
      subtitle: 'Business vs Consumer Outreach',
      speaker: CHARACTERS.commanderShield,
      narration: 'Lion City Enterprise B2B team calls corporate procurement directors on their company office desk numbers to offer cloud servers.',
      dialogue: "Does a B2B sales call made purely to a corporate office number offering enterprise software require checking against the DNC Registry?",
      comicStyle: 'dilemma-card',
      visualTheme: 'default',
      choices: [
        {
          id: 'ep5-c2-a',
          text: 'EXEMPT! Telemarketing messages sent strictly to businesses (B2B) for business purposes are EXEMPT from DNC rules.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'SPOT ON! B2B telemarketing messages sent to an organization to promote B2B products/services are EXEMPT from the DNC Provisions.',
          pdpaSectionRef: 'PDPA Eighth Schedule',
          explanation: 'However, if a sales call is made to a personal mobile number promoting consumer personal products, DNC rules apply in full!'
        },
        {
          id: 'ep5-c2-b',
          text: 'NOT EXEMPT. All phone numbers in Singapore require DNC checking regardless of B2B context.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'INCORRECT! The Eighth Schedule explicitly exempts business-to-business marketing communications.',
          pdpaSectionRef: 'PDPA Eighth Schedule',
          explanation: 'B2B commerce relies on direct business outreach.'
        }
      ]
    }
  ]
};
