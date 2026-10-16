import { Character, CharacterId } from '../types';

export const CHARACTERS: Record<CharacterId, Character> = {
  [CharacterId.CAPTAIN_CONTINUITY]: {
    id: CharacterId.CAPTAIN_CONTINUITY,
    name: 'Captain Continuity',
    role: 'ISO 22301 Master & Lead Mentor',
    avatarColor: '#0284c7', // Sky Blue
    avatarBg: 'bg-sky-500',
    badge: 'ISO Superhero',
    bio: 'Certified Lead Implementer & ISO 22301 Specialist with 15+ years of crisis resilience mastery.',
    svgPreset: 'captain'
  },
  [CharacterId.ALEX_MERCER]: {
    id: CharacterId.ALEX_MERCER,
    name: 'Alex Mercer (You)',
    role: 'BCMS Manager in Training',
    avatarColor: '#eab308', // Yellow
    avatarBg: 'bg-yellow-500',
    badge: 'Resilience Hero',
    bio: 'Dedicated professional on a mission to shield GlobalTech Solutions from disaster and earn ISO certification.',
    svgPreset: 'alex'
  },
  [CharacterId.DISASTER_DAN]: {
    id: CharacterId.DISASTER_DAN,
    name: 'Disaster Dan',
    role: 'Master of Chaos & Disruptions',
    avatarColor: '#a855f7', // Purple
    avatarBg: 'bg-purple-600',
    badge: 'Threat Generator',
    bio: 'Commands Ransomware, Power Grid Blackouts, Supply Chain Collapses, and Floods to test your organization!',
    svgPreset: 'dan'
  },
  [CharacterId.CEO_VICTOR]: {
    id: CharacterId.CEO_VICTOR,
    name: 'CEO Victor Sterling',
    role: 'Chief Executive Officer',
    avatarColor: '#ef4444', // Red
    avatarBg: 'bg-red-500',
    badge: 'Top Management',
    bio: 'Demands clear ROI, minimal operational downtime, and unyielding compliance to protect company reputation.',
    svgPreset: 'victor'
  },
  [CharacterId.AUDITOR_ALICE]: {
    id: CharacterId.AUDITOR_ALICE,
    name: 'Auditor Alice',
    role: 'External Lead Certification Auditor',
    avatarColor: '#10b981', // Emerald Green
    avatarBg: 'bg-emerald-600',
    badge: 'ISO Auditor',
    bio: 'Uncompromising auditor who searches for nonconformities and grants ISO 22301 certification.',
    svgPreset: 'alice'
  }
};
