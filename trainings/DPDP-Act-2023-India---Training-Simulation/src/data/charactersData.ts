import { Character } from '../types';

export const CHARACTERS: Record<string, Character> = {
  priya: {
    id: 'priya',
    name: 'Inspector Priya',
    role: 'DPDP Data Advocate & Inspector',
    avatarColor: 'bg-yellow-400 text-black border-2 border-black',
    badgeBg: 'bg-yellow-400 text-black border border-black'
  },
  aarav: {
    id: 'aarav',
    name: 'Aarav Tech',
    role: 'Founder, TechNova Apps',
    avatarColor: 'bg-cyan-400 text-black border-2 border-black',
    badgeBg: 'bg-cyan-400 text-black border border-black'
  },
  rohan: {
    id: 'rohan',
    name: 'Rohan',
    role: 'Chief Data Officer, OmniRetail',
    avatarColor: 'bg-purple-400 text-white border-2 border-black',
    badgeBg: 'bg-purple-400 text-white border border-black'
  },
  ananya: {
    id: 'ananya',
    name: 'Ananya',
    role: 'Data Principal & Citizen Advocate',
    avatarColor: 'bg-emerald-400 text-black border-2 border-black',
    badgeBg: 'bg-emerald-400 text-black border border-black'
  },
  dev: {
    id: 'dev',
    name: 'Dev',
    role: 'Data Processor & Cloud Architect',
    avatarColor: 'bg-blue-400 text-white border-2 border-black',
    badgeBg: 'bg-blue-400 text-white border border-black'
  },
  judge: {
    id: 'judge',
    name: 'Chairperson Justice Sharma',
    role: 'DPBI Board Chairperson',
    avatarColor: 'bg-amber-600 text-white border-2 border-black',
    badgeBg: 'bg-amber-600 text-white border border-black'
  }
};
