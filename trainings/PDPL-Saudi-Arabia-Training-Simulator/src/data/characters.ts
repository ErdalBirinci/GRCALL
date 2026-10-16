import { Character } from '../types';

export const CHARACTERS: Record<string, Character> = {
  CPO: {
    id: 'CPO',
    name: 'Tariq Al-Mansoor',
    title: 'Chief Privacy Officer (Player)',
    avatar: '👨‍💼',
    color: '#006C35', // KSA Emerald Green
    bgColor: '#f0fdf4',
    accentBorder: 'border-emerald-600',
    quote: 'Compliance is not a constraint; it is our foundation for customer trust.'
  },
  SDAIA_INSPECTOR: {
    id: 'SDAIA_INSPECTOR',
    name: 'Inspector Mona Al-Harbi',
    title: 'Senior SDAIA Compliance Auditor',
    avatar: '👩‍⚖️',
    color: '#d97706', // Amber Gold
    bgColor: '#fffbeb',
    accentBorder: 'border-amber-600',
    quote: 'SDAIA expects full accountability under PDPL Royal Decree M/19.'
  },
  DEVELOPER: {
    id: 'DEVELOPER',
    name: 'Omar Al-Ghamdi',
    title: 'Lead Full-Stack Developer',
    avatar: '👨‍💻',
    color: '#0284c7', // Sky Blue
    bgColor: '#f0f9ff',
    accentBorder: 'border-sky-600',
    quote: 'I built the API feature overnight! Wait, did I forget the consent flag?'
  },
  MARKETING_DIR: {
    id: 'MARKETING_DIR',
    name: 'Fatima Al-Otaibi',
    title: 'Growth & Marketing Director',
    avatar: '👩‍💼',
    color: '#9333ea', // Purple
    bgColor: '#faf5ff',
    accentBorder: 'border-purple-600',
    quote: 'We have 500,000 potential leads! Can we just send them a quick SMS?'
  },
  CEO: {
    id: 'CEO',
    name: 'Khaled Al-Dossary',
    title: 'Chief Executive Officer',
    avatar: '🧔‍♂️',
    color: '#be123c', // Crimson Rose
    bgColor: '#fff1f2',
    accentBorder: 'border-rose-600',
    quote: 'We need to launch by Friday! Are we safe from those 5 Million SAR fines?'
  },
  CUSTOMER: {
    id: 'CUSTOMER',
    name: 'Sara Al-Ghamdi',
    title: 'Retail Customer / Data Subject',
    avatar: '👩',
    color: '#0d9488', // Teal
    bgColor: '#f0fdfa',
    accentBorder: 'border-teal-600',
    quote: 'I want my data erased immediately! It is my fundamental right under Article 4.'
  },
  SECURITY_ENG: {
    id: 'SECURITY_ENG',
    name: 'Zaid Al-Mutairi',
    title: 'Head of Cybersecurity',
    avatar: '🛡️',
    color: '#334155', // Slate
    bgColor: '#f8fafc',
    accentBorder: 'border-slate-700',
    quote: 'Firewall detected suspicious exfiltration attempts! 72-hour clock ticking!'
  },
  SYSTEM: {
    id: 'SYSTEM',
    name: 'PDPL AI Assistant',
    title: 'Regulatory Guidance Engine',
    avatar: '🤖',
    color: '#006C35',
    bgColor: '#ecfdf5',
    accentBorder: 'border-emerald-500',
    quote: 'Analyzing PDPL Articles and Executive Regulations...'
  }
};
