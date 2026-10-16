import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_7: Episode = {
  id: 'episode-7',
  number: 7,
  title: 'Episode 7: Advanced Scenarios - AI, CCTV & Workplace Privacy',
  subtitle: 'Surveillance Signage, HR Employee Data, and PDPC Generative AI Guidelines',
  estimatedMinutes: 6,
  iconName: 'Cpu',
  summary: 'Navigate modern frontiers: Deploying CCTV surveillance legally, managing HR employee personal data under Employment exceptions, and applying PDPC Advisory Guidelines on Generative AI systems.',
  keyTakeaways: [
    'Workplace CCTV requires prominent notification signage informing staff and visitors of video recording.',
    'Managing employee relations (evaluations, payroll) is generally exempt from consent, but data must still be protected and notified!',
    'Uploading customer personal data or NRIC details into public AI tools without anonymization violates PDPA Protection & Purpose obligations.',
    'PDPC encourages synthetic data generation and 5-step anonymization for AI model training.'
  ],
  slides: [
    {
      id: 'ep7-s1',
      title: 'THE FUTURE OF COMPLIANCE: AI & SURVEILLANCE',
      subtitle: 'Modern Workplace Privacy Challenges',
      speaker: CHARACTERS.commanderShield,
      narration: 'COMMAND ROOM 7. Commander Shield points to smart AI cameras and generative AI LLM workflows being tested at Lion City Tech.',
      dialogue: "Agent Maya! Emerging technology creates fresh PDPA challenges. Today we cover CCTV surveillance, HR employee privacy, and the 2024 PDPC Advisory Guidelines on Generative AI!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep7-s2',
      title: 'WORKPLACE CCTV & FACIAL RECOGNITION',
      subtitle: 'Rules for Cameras in Office Premises',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Lion City Office installs facial recognition cameras at entry turnstiles and office corridors for security monitoring.',
      dialogue: "To operate CCTV surveillance legally under PDPA, organizations MUST place prominent notification signs at all entrance points stating that video surveillance is active, the purpose, and DPO contact details!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep7-s3',
      title: 'DILEMMA: THE AI LLM DATA SPILL TRAP',
      subtitle: 'Feeding Customer Data into Public AI Tools',
      speaker: CHARACTERS.leakMaster,
      narration: 'A Lion City Customer Service rep wants to summarize 5,000 sensitive customer complaint emails (containing names, phone numbers, credit card disputes) using a free public AI chat tool on the web!',
      dialogue: "Look how fast this free public AI summarizes customer complaint emails! I just pasted 5,000 customer names, phone numbers, and bank dispute details directly into the chat prompt! Is this compliant with PDPA?",
      comicStyle: 'dilemma-card',
      visualTheme: 'alert',
      choices: [
        {
          id: 'ep7-c1-a',
          text: 'HALT IMMEDIATELY! Pasting unencrypted customer personal data into third-party public AI tools violates Protection & Transfer Limitation Obligations!',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'CRITICAL DEFENSE! Public AI tools may retain prompt inputs for global model re-training, exposing sensitive customer data on overseas servers!',
          pdpaSectionRef: 'PDPC Advisory Guidelines on AI Systems (2024)',
          explanation: 'Before using AI tools, organizations MUST anonymize datasets or use enterprise enterprise-grade AI instances with explicit data non-retention agreements.'
        },
        {
          id: 'ep7-c1-b',
          text: 'PERMIT IT. AI prompts are temporary internet text, so PDPA does not apply.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'PENALTY RISKS! Text typed into web portals is stored in server memory and database logs.',
          pdpaSectionRef: 'PDPA Section 24 & 26',
          explanation: 'Failing to govern employee use of public AI tools is a major emerging liability.'
        }
      ]
    },
    {
      id: 'ep7-s4',
      title: 'EMPLOYEE DATA & HR EXEMPTIONS',
      subtitle: 'Managing HR Records Under PDPA',
      speaker: CHARACTERS.commanderShield,
      narration: 'Lion City HR Department processes employee performance reviews, salary slips, and medical leave records without asking every staff member for explicit consent.',
      dialogue: "Agent Maya, under PDPA Second & Third Schedules, collecting personal data for managing or terminating an employment relationship is EXEMPT from obtaining consent! However, HR must still NOTIFY employees of the purposes and keep HR records strictly protected!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    }
  ]
};
