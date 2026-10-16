import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_8: Episode = {
  id: 'episode-8',
  number: 8,
  title: 'Episode 8: The Grand PDPA Mastery Exam & Certification',
  subtitle: 'Official Assessment, Score Breakdown & Certification Issuance',
  estimatedMinutes: 8,
  iconName: 'Award',
  summary: 'Complete the official PDPA Compliance Certification Exam. Test your knowledge across all 11 Obligations, DNC rules, NRIC guidelines, breach notification standards, and receive your official Certificate of Completion.',
  keyTakeaways: [
    'Complete the comprehensive 12-question statutory exam.',
    'Achieve a passing score of 75% or higher to earn your Certified Data Protection Practitioner Seal.',
    'View detailed statutory citations for every answer to reinforce learning.',
    'Download and print your personalized official Certificate of Completion!'
  ],
  slides: [
    {
      id: 'ep8-s1',
      title: 'THE FINAL TEST OF THE DATA DEFENDER!',
      subtitle: 'Graduation Day at Lion City HQ',
      speaker: CHARACTERS.commanderShield,
      narration: 'GRADUATION CEREMONY WAR ROOM. Commander Shield and Inspector Lee present the official PDPA Mastery Certification Exam scroll.',
      dialogue: "CONGRATULATIONS AGENT MAYA! You have journeyed through all core pillars of Singapore's Personal Data Protection Act! Now, step up to the testing console and prove your mastery in the Grand Certification Assessment!",
      comicStyle: 'single-panel',
      visualTheme: 'success'
    }
  ]
};
