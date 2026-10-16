import { Character } from '../types';

export const CHARACTERS: Character[] = [
  {
    id: 'maya',
    name: 'Maya "The Cyber Sentinel"',
    role: 'ACSC Senior Cyber Advisor',
    avatar: 'ShieldAlert',
    bio: 'Former ASD operative with 12 years of experience guiding Australian agencies through ISM controls and Essential Eight compliance.',
    badge: 'ACSC Mentor',
    color: 'bg-cyan-500 text-white'
  },
  {
    id: 'jack',
    name: 'Jack "The Audit Maverick"',
    role: 'Lead IRAP Registered Assessor',
    avatar: 'FileCheck2',
    bio: 'Independent IRAP assessor who has audited over 100 cloud and defense architectures. Known for sharp eye on evidence verification.',
    badge: 'IRAP Assessor #842',
    color: 'bg-amber-500 text-slate-900'
  },
  {
    id: 'vance',
    name: 'CISO Vance',
    role: 'Gov Agency Chief Information Security Officer',
    avatar: 'Building2',
    bio: 'Balancing agency operational speed with strict ISM compliance for a major federal digital transformation program.',
    badge: 'Agency Executive',
    color: 'bg-blue-600 text-white'
  },
  {
    id: 'shadow',
    name: 'Shadow-Byte',
    role: 'Adversary & Pen-Tester',
    avatar: 'Skull',
    bio: 'Simulated Advanced Persistent Threat (APT) actor testing Australian government systems for Essential Eight gaps.',
    badge: 'Red Team Lead',
    color: 'bg-rose-600 text-white'
  }
];
