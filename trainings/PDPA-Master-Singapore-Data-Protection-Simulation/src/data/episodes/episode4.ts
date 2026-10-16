import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_4: Episode = {
  id: 'episode-4',
  number: 4,
  title: 'Episode 4: Accountability, Breach Notification & Data Portability',
  subtitle: 'DPO Duties, DPIAs, Mandatory 72-Hour Breach Escalations, and Data Portability',
  estimatedMinutes: 7,
  iconName: 'Siren',
  summary: 'Master Obligations 9, 10, and 11: DPO designation and accountability policies, mandatory data breach notification thresholds and 3-day reporting windows, and data portability rights.',
  keyTakeaways: [
    'Accountability requires appointing a DPO, making DPO contact details public, and conducting Data Protection Impact Assessments (DPIA).',
    'Data Breach Notification is MANDATORY if a breach causes significant harm OR affects 500+ individuals.',
    'PDPC MUST be notified as soon as practicable, but NO LATER THAN 3 CALENDAR DAYS (72 hours) after assessing a notifiable breach.',
    'Covering up or delaying reporting of a breach drastically escalates financial penalties!'
  ],
  slides: [
    {
      id: 'ep4-s1',
      title: 'CRISIS IN LION CITY: RED ALERT!',
      subtitle: 'Accountability & Emergency Breach Response',
      speaker: CHARACTERS.commanderShield,
      narration: 'WAR ROOM EMERGENCY LIGHTS FLASH RED! Sirens wail across Lion City Enterprise HQ at 02:00 AM.',
      dialogue: "AGENT MAYA! A critical server incident has been detected! Today we master Accountability, Mandatory Data Breach Notification, and Data Portability under Part 6A of the PDPA!",
      comicStyle: 'single-panel',
      visualTheme: 'breach'
    },
    {
      id: 'ep4-s2',
      title: 'OBLIGATION 9: ACCOUNTABILITY & THE DPO',
      subtitle: 'Who Takes Responsibility?',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel projects corporate governance charts showing DPO roles and DPIA workflows.',
      dialogue: "PDPA SECTION 11 MANDATE! Every organization MUST appoint at least one Data Protection Officer (DPO) and publish their business contact info publicly (e.g., dpo@company.com). DPOs oversee compliance, handle complaints, and conduct Data Protection Impact Assessments (DPIA) before launching new IT systems!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep4-s3',
      title: 'OBLIGATION 10: MANDATORY DATA BREACH NOTIFICATION',
      subtitle: 'When Is a Breach Notifiable to PDPC?',
      speaker: CHARACTERS.inspectorLee,
      narration: 'Inspector Lee presents the statutory threshold test for Data Breach Notification under PDPA Part 6A.',
      dialogue: "Agent Maya, memorize these 2 golden rules! A data breach is NOTIFIABLE to PDPC if:\n1. It results in, or is likely to result in, SIGNIFICANT HARM to affected individuals (e.g. leaked passwords, financial records, NRIC, medical data); OR\n2. It affects 500 OR MORE individuals!",
      comicStyle: 'single-panel',
      visualTheme: 'alert'
    },
    {
      id: 'ep4-s4',
      title: 'DILEMMA: THE 72-HOUR BREACH ESCALATION COUNTDOWN',
      subtitle: 'Ransomware Attack on Lion City FinTech',
      speaker: CHARACTERS.leakMaster,
      narration: 'Friday 04:00 PM. Hackers breach Lion City FinTech database, compromising 1,200 customer credit card numbers and NRIC copies. The IT Manager wants to stay quiet over the weekend to avoid bad PR!',
      dialogue: "Shhh! If we report this breach to PDPC, our stock price will drop! Let us spend 2 weeks trying to fix it quietly in secret. If anyone asks, we will say we were still investigating!",
      comicStyle: 'dilemma-card',
      visualTheme: 'breach',
      choices: [
        {
          id: 'ep4-c1-a',
          text: 'REJECT COVER-UP! Notify PDPC as soon as practicable, but NO LATER THAN 3 CALENDAR DAYS (72h) after confirming a notifiable breach.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'CORRECT ESCALATION! Under PDPA Section 26C, organizations MUST notify PDPC within 3 calendar days of assessing a breach as notifiable!',
          pdpaSectionRef: 'PDPA Section 26C',
          explanation: 'Affected individuals must also be notified as soon as practicable so they can block compromised credit cards or change passwords.'
        },
        {
          id: 'ep4-c1-b',
          text: 'DELAY REPORTING. Take 14 days to fix the system before telling PDPC.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'MAXIMUM PENALTY INCOMING! Deliberately delaying breach reporting beyond 3 calendar days incurs maximum statutory fines up to S$1 Million or 10% turnover!',
          pdpaSectionRef: 'PDPA Section 26C & Section 48J',
          explanation: 'PDPC views breach cover-ups and late notifications as severe aggravating factors during financial penalty calculations.'
        }
      ]
    },
    {
      id: 'ep4-s5',
      title: 'OBLIGATION 11: DATA PORTABILITY OBLIGATION',
      subtitle: 'Switching Providers Seamlessly',
      speaker: CHARACTERS.commanderShield,
      narration: 'A customer wants to transfer their financial portfolio and transaction history from Lion City Wealth to a competing robo-advisor.',
      dialogue: "Under PDPA Part 6B Data Portability Obligation, an organization must, upon request, transmit the individual's personal data in its possession to another organization in a standard machine-readable format (e.g. JSON/CSV).",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    }
  ]
};
