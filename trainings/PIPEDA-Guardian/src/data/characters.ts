import { Character } from '../types';

export const CHARACTERS: Record<string, Character> = {
  maya: {
    id: 'maya',
    name: 'Maya Lin',
    role: 'Chief Privacy Officer (CPO)',
    avatarBg: 'bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]',
    avatarEmoji: '👩‍💼',
    accentColor: '#F59E0B',
    quote: 'Privacy by design isn\'t a roadblock—it\'s our organization\'s ultimate shield of trust!'
  },
  leo: {
    id: 'leo',
    name: 'Leo Vance',
    role: 'VP of Digital Marketing',
    avatarBg: 'bg-cyan-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]',
    avatarEmoji: '👨‍💻',
    accentColor: '#06B6D4',
    quote: 'We have 500,000 customer records! Imagine the targeted ads we could run...'
  },
  sam: {
    id: 'sam',
    name: 'Sam Mercer',
    role: 'Director of Cybersecurity & IT',
    avatarBg: 'bg-emerald-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]',
    avatarEmoji: '👨‍🔧',
    accentColor: '#10B981',
    quote: 'Unencrypted backups sent over public Wi-Fi? Over my dead body!'
  },
  chloe: {
    id: 'chloe',
    name: 'Chloe Tremblay',
    role: 'Director of Human Resources',
    avatarBg: 'bg-purple-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]',
    avatarEmoji: '👩‍💻',
    accentColor: '#A855F7',
    quote: 'Can we install keyloggers to monitor remote staff efficiency?'
  },
  sterling: {
    id: 'sterling',
    name: 'Inspector Sterling',
    role: 'Senior OPC Audit Commissioner',
    avatarBg: 'bg-rose-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white',
    avatarEmoji: '🕵️‍♂️',
    accentColor: '#F43F5E',
    quote: 'Under Schedule 1 of PIPEDA, compliance is non-negotiable. Show me your audit trails.'
  },
  alex: {
    id: 'alex',
    name: 'Alex Rivera',
    role: 'Canadian Consumer & Data Subject',
    avatarBg: 'bg-indigo-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]',
    avatarEmoji: '🙋‍♂️',
    accentColor: '#6366F1',
    quote: 'I gave you my email to ship my parcel, not to sell my profile to 12 ad networks!'
  }
};
