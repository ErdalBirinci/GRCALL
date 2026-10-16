import { ModuleData } from '../../types';

export const MODULE_5: ModuleData = {
  id: 5,
  title: '72-Hour Data Breach Crisis Room',
  shortCode: 'MOD-05',
  description: 'Navigate a high-stakes data leak scenario under Article 14 (72-hour SDAIA notification mandate) and Article 15 (data subject breach notices).',
  estimatedMinutes: 8,
  badgeTitle: '72-Hour Breach Crisis Hero',
  badgeIcon: '🚨',
  hasMiniGame: true,
  miniGameType: 'breach_crisis',
  panels: [
    {
      id: 'm5_p1',
      panelTitle: 'CHAPTER 5: RED ALERT AT 02:00 AM',
      panelSubtitle: 'Falcon Cybersecurity War Room — 02:15 AM',
      bgPattern: 'bg-rose-50',
      dialogues: [
        {
          id: 'd40',
          characterId: 'SECURITY_ENG',
          text: 'RED ALERT! Tariq! Security monitoring caught an unauthenticated API endpoint exfiltrating 120,000 user records, including full names, hashed passwords, and payment card tokens!',
          soundEffect: 'SIREN! ALERT!',
          mood: 'shocked'
        },
        {
          id: 'd41',
          characterId: 'CEO',
          text: 'Do NOT tell anyone! If news gets out, our stock price will drop and investors will panic. Can’t we just fix the bug silently and sweep this under the rug?',
          soundEffect: 'NO NO NO!',
          mood: 'angry'
        },
        {
          id: 'd42',
          characterId: 'CPO',
          text: 'Sweeping a data breach under the rug violates PDPL Article 14! The 72-hour SDAIA notification clock is ticking RIGHT NOW!',
          mood: 'authoritative'
        }
      ],
      choices: [
        {
          id: 'm5_c1',
          label: 'Isolate affected endpoint immediately and submit formal 72-hour breach notice to SDAIA',
          description: 'Contain the leak, preserve server forensics, log breach details, and notify SDAIA within 72 hours per Article 14 requirements.',
          isCompliant: true,
          impact: { scoreChange: 20, fineRiskChangeSAR: -1000000, trustChange: 15, badgeUnlock: 'BREACH_HERO' },
          feedbackTitle: 'HEROIC BREACH CONTAINMENT!',
          feedbackText: 'Outstanding leadership! PDPL Article 14 mandates notifying SDAIA within 72 hours of becoming aware of a breach. Timely containment and transparent notification reduce fine risk significantly.',
          pdplArticleReference: 'PDPL Article 14 & Executive Regulations'
        },
        {
          id: 'm5_c2',
          label: 'Conceal the breach internally and hope no one notices',
          description: 'Yield to pressure and cover up the incident without notifying authorities.',
          isCompliant: false,
          impact: { scoreChange: -30, fineRiskChangeSAR: 2500000, trustChange: -40 },
          feedbackTitle: 'CATASTROPHIC BREACH COVER-UP!',
          feedbackText: 'Concealing a data breach is a severe offense under PDPL Article 14 & 36, triggering maximum administrative fines up to SAR 5,000,000 and possible criminal liability under Article 35.',
          pdplArticleReference: 'PDPL Article 14, 35 & 36'
        }
      ]
    },
    {
      id: 'm5_p2',
      panelTitle: 'NOTIFYING AFFECTED DATA SUBJECTS',
      panelSubtitle: 'Crisis Management Headquarters — Day 2, 11:00 AM',
      bgPattern: 'bg-amber-50',
      dialogues: [
        {
          id: 'd43',
          characterId: 'CUSTOMER',
          text: 'My credit card provider alerted me about suspicious activity! Did Falcon leak my payment tokens?',
          soundEffect: 'ANGRY CALL!',
          mood: 'angry'
        },
        {
          id: 'd44',
          characterId: 'CPO',
          text: 'Under Article 15, because the breach poses a high risk to individuals, we must issue a clear data subject notification immediately.',
          mood: 'neutral'
        }
      ],
      choices: [
        {
          id: 'm5_c2_1',
          label: 'Send direct, transparent breach notice with actionable mitigation steps (password reset link)',
          description: 'Inform users in plain language, explain what happened, and advise on protective measures.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -200000, trustChange: 10 },
          feedbackTitle: 'TRANSPARENT RISK MITIGATION',
          feedbackText: 'PDPL Article 15 requires notifying data subjects without undue delay when a breach poses serious harm or high risk to their rights and financial security.',
          pdplArticleReference: 'PDPL Article 15'
        },
        {
          id: 'm5_c2_2',
          label: 'Send a vague email claiming routine system maintenance',
          description: 'Mislead affected users to avoid public embarrassment.',
          isCompliant: false,
          impact: { scoreChange: -15, fineRiskChangeSAR: 500000, trustChange: -30 },
          feedbackTitle: 'DECEPTIVE NOTICE VIOLATION',
          feedbackText: 'Deceiving data subjects during an active breach exacerbates consumer harm and incurs additional regulatory sanctions under SDAIA guidelines.',
          pdplArticleReference: 'PDPL Article 15'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q5_1',
      question: 'What is the statutory deadline for a Data Controller to notify SDAIA after becoming aware of a Personal Data Breach under PDPL Article 14?',
      options: [
        { id: 'a', text: 'Within 24 hours', isCorrect: false, explanation: '24 hours is faster than required by law.' },
        { id: 'b', text: 'Within 72 hours', isCorrect: true, explanation: 'PDPL Article 14 specifies 72 hours as the official notification window to SDAIA.' },
        { id: 'c', text: 'Within 30 business days', isCorrect: false, explanation: '30 days is for DSR responses, not breach notifications.' },
        { id: 'd', text: 'Only when the police complete their investigation', isCorrect: false, explanation: 'Notification cannot wait for full police investigation.' }
      ],
      pdplArticle: 'PDPL Article 14'
    },
    {
      id: 'q5_2',
      question: 'When is a Controller required to notify AFFECTED DATA SUBJECTS about a data breach under PDPL Article 15?',
      options: [
        { id: 'a', text: 'For every tiny minor incident regardless of impact', isCorrect: false, explanation: 'Low-risk incidents with zero impact do not mandate subject notice.' },
        { id: 'b', text: 'When the breach causes high risk or serious harm to data subjects’ rights, privacy, or financial safety', isCorrect: true, explanation: 'Article 15 triggers subject notification when a high risk of harm exists.' },
        { id: 'c', text: 'Only if requested by a news reporter', isCorrect: false, explanation: 'Media reports do not dictate legal obligations.' },
        { id: 'd', text: 'Never, data subjects should never be informed', isCorrect: false, explanation: 'Subject notification is legally required for high-risk breaches.' }
      ],
      pdplArticle: 'PDPL Article 15'
    },
    {
      id: 'q5_3',
      question: 'What information MUST be included in the official breach notification submitted to SDAIA under Article 14?',
      options: [
        { id: 'a', text: 'Nature of breach, estimated affected individuals count, likely consequences, and immediate technical remediation measures', isCorrect: true, explanation: 'Article 14 requires breach description, records affected, impact analysis, and remediation steps.' },
        { id: 'b', text: 'A list of employee annual performance reviews', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'c', text: 'The personal home address of the company CEO', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'd', text: 'Future quarterly earnings forecasts', isCorrect: false, explanation: 'Irrelevant.' }
      ],
      pdplArticle: 'PDPL Article 14'
    },
    {
      id: 'q5_4',
      question: 'Does a Data Processor (vendor) notify SDAIA directly during a breach, or do they notify the Data Controller?',
      options: [
        { id: 'a', text: 'Processor notifies Controller immediately, and Controller notifies SDAIA', isCorrect: true, explanation: 'Processors must notify the Controller without delay; the Controller holds legal duty to notify SDAIA.' },
        { id: 'b', text: 'Processor notifies only the media', isCorrect: false, explanation: 'Media is not a regulatory authority.' },
        { id: 'c', text: 'Processor is exempt from reporting', isCorrect: false, explanation: 'Processors must report to Controller promptly.' },
        { id: 'd', text: 'Processor waits 6 months before informing Controller', isCorrect: false, explanation: 'Delay violates processor duties.' }
      ],
      pdplArticle: 'PDPL Article 14 & 18'
    },
    {
      id: 'q5_5',
      question: 'What technical measure significantly reduces the risk and harm of a data leak if an database file is stolen?',
      options: [
        { id: 'a', text: 'Strong AES-256 field-level encryption at rest with separate key management', isCorrect: true, explanation: 'Strong encryption makes stolen data unreadable and reduces risk to data subjects.' },
        { id: 'b', text: 'Changing the file extension from .csv to .txt', isCorrect: false, explanation: 'Renaming file extensions provides zero protection.' },
        { id: 'c', text: 'Hiding the database behind a long folder name', isCorrect: false, explanation: 'Security by obscurity is invalid.' },
        { id: 'd', text: 'Storing database backups on an unencrypted USB flash drive', isCorrect: false, explanation: 'Unencrypted flash drives create massive security risks.' }
      ],
      pdplArticle: 'PDPL Article 13'
    }
  ]
};
