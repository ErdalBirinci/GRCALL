import { Character } from '../types';

export const CHARACTERS: Record<string, Character> = {
  vance: {
    id: 'vance',
    name: 'Auditor Victor Vance',
    role: 'Lead ISO 27001 & SOC 2 Principal Auditor',
    avatarColor: 'bg-rose-600 border-rose-900 text-white',
    badgeBg: 'bg-rose-500 text-white',
  },
  elena: {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'VP of Information Security (Your Mentor)',
    avatarColor: 'bg-blue-600 border-blue-900 text-white',
    badgeBg: 'bg-blue-500 text-white',
  },
  dave: {
    id: 'dave',
    name: 'Dave "CodeSlinger" Miller',
    role: 'Lead DevOps Engineer & CTO',
    avatarColor: 'bg-amber-500 border-amber-900 text-slate-900',
    badgeBg: 'bg-amber-400 text-slate-900',
  },
  maya: {
    id: 'maya',
    name: 'Maya Lin',
    role: 'General Counsel & Chief Data Protection Officer',
    avatarColor: 'bg-purple-600 border-purple-900 text-white',
    badgeBg: 'bg-purple-500 text-white',
  },
};
