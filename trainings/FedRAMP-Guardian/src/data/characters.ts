import { Character, CharacterId } from '../types';

export const CHARACTERS: Record<CharacterId, Character> = {
  alex: {
    id: 'alex',
    name: 'Agent Alex',
    title: 'Lead CISO & Cyber Guardian',
    role: 'Superhero CISO of Cloud City',
    badgeBg: 'bg-cyan-500 text-black',
    textColor: 'text-cyan-900',
    bubbleColor: 'bg-cyan-50 border-cyan-500',
    avatarSvg: `
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#06b6d4" stroke="#000000" stroke-width="4"/>
        <!-- Cape -->
        <path d="M20 70 Q 50 95 80 70 L 85 100 L 15 100 Z" fill="#1e3a8a" stroke="#000" stroke-width="3"/>
        <!-- Face -->
        <ellipse cx="50" cy="45" rx="28" ry="30" fill="#fde047" stroke="#000" stroke-width="3"/>
        <!-- Superhero Mask -->
        <path d="M24 38 Q 50 32 76 38 Q 78 48 50 52 Q 22 48 24 38 Z" fill="#0284c7" stroke="#000" stroke-width="3"/>
        <circle cx="38" cy="42" r="5" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="62" cy="42" r="5" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="39" cy="42" r="2" fill="#000"/>
        <circle cx="63" cy="42" r="2" fill="#000"/>
        <!-- Confident Smile -->
        <path d="M38 62 Q 50 72 62 62" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round"/>
        <!-- Security Shield Emblem on Chest -->
        <path d="M50 75 L 62 82 L 62 92 L 50 98 L 38 92 L 38 82 Z" fill="#eab308" stroke="#000" stroke-width="2"/>
        <text x="50" y="91" font-family="Bangers" font-size="8" text-anchor="middle" fill="#000">F</text>
      </svg>
    `
  },
  vance: {
    id: 'vance',
    name: 'Commander Vance',
    title: 'FedRAMP PMO Director',
    role: 'Federal Program Chief',
    badgeBg: 'bg-yellow-400 text-black',
    textColor: 'text-yellow-900',
    bubbleColor: 'bg-amber-50 border-amber-500',
    avatarSvg: `
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#f59e0b" stroke="#000000" stroke-width="4"/>
        <!-- Military/Gov Cap -->
        <path d="M22 35 Q 50 15 78 35 L 82 40 L 18 40 Z" fill="#1e293b" stroke="#000" stroke-width="3"/>
        <path d="M15 40 Q 50 30 85 40 L 88 44 Q 50 38 12 44 Z" fill="#eab308" stroke="#000" stroke-width="2"/>
        <!-- Star Emblem on Hat -->
        <polygon points="50,20 52,26 58,26 53,30 55,36 50,32 45,36 47,30 42,26 48,26" fill="#fde047" stroke="#000" stroke-width="1"/>
        <!-- Face -->
        <ellipse cx="50" cy="58" rx="26" ry="28" fill="#fde047" stroke="#000" stroke-width="3"/>
        <!-- Eyebrows & Glasses -->
        <rect x="26" y="50" width="20" height="12" rx="3" fill="#cbd5e1" fill-opacity="0.6" stroke="#000" stroke-width="2"/>
        <rect x="54" y="50" width="20" height="12" rx="3" fill="#cbd5e1" fill-opacity="0.6" stroke="#000" stroke-width="2"/>
        <line x1="46" y1="56" x2="54" y2="56" stroke="#000" stroke-width="2"/>
        <!-- Mustache -->
        <path d="M35 72 Q 50 68 65 72 Q 50 80 35 72 Z" fill="#334155" stroke="#000" stroke-width="2"/>
      </svg>
    `
  },
  cyber: {
    id: 'cyber',
    name: 'Dr. Cyber',
    title: 'Lead 3PAO Assessor',
    role: 'Accredited Independent Auditor',
    badgeBg: 'bg-emerald-400 text-black',
    textColor: 'text-emerald-900',
    bubbleColor: 'bg-emerald-50 border-emerald-500',
    avatarSvg: `
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#10b981" stroke="#000000" stroke-width="4"/>
        <!-- Lab Coat/Suit -->
        <path d="M20 70 L 38 100 L 62 100 L 80 70 Z" fill="#f8fafc" stroke="#000" stroke-width="3"/>
        <path d="M42 70 L 50 100 L 58 70 Z" fill="#0284c7" stroke="#000" stroke-width="2"/>
        <!-- Face -->
        <ellipse cx="50" cy="45" rx="25" ry="27" fill="#fde047" stroke="#000" stroke-width="3"/>
        <!-- High-Tech Visor/Glasses -->
        <polygon points="25,38 75,38 72,48 28,48" fill="#10b981" stroke="#000" stroke-width="2"/>
        <line x1="30" y1="43" x2="70" y2="43" stroke="#a7f3d0" stroke-width="2"/>
        <!-- Hair -->
        <path d="M25 32 Q 50 18 75 32 Q 50 22 25 32 Z" fill="#475569" stroke="#000" stroke-width="2"/>
        <!-- Magnifying Glass/Scanner in Hand -->
        <circle cx="78" cy="72" r="12" fill="#e0f2fe" stroke="#000" stroke-width="3"/>
        <line x1="86" y1="80" x2="96" y2="92" stroke="#000" stroke-width="4" stroke-linecap="round"/>
        <text x="78" y="76" font-family="Bangers" font-size="10" text-anchor="middle" fill="#000">3P</text>
      </svg>
    `
  },
  zhang: {
    id: 'zhang',
    name: 'Inspector Zhang',
    title: 'Agency Authorizing Official (AO)',
    role: 'DoD / Federal Risk Approver',
    badgeBg: 'bg-purple-400 text-black',
    textColor: 'text-purple-900',
    bubbleColor: 'bg-purple-50 border-purple-500',
    avatarSvg: `
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#a855f7" stroke="#000000" stroke-width="4"/>
        <!-- Face -->
        <ellipse cx="50" cy="48" rx="26" ry="28" fill="#fde047" stroke="#000" stroke-width="3"/>
        <!-- Hair -->
        <path d="M22 45 Q 20 18 50 18 Q 80 18 78 45 Q 70 25 50 25 Q 30 25 22 45 Z" fill="#1e1b4b" stroke="#000" stroke-width="2"/>
        <!-- Sharp Glasses -->
        <rect x="28" y="42" width="18" height="10" rx="2" fill="#38bdf8" fill-opacity="0.7" stroke="#000" stroke-width="2"/>
        <rect x="54" y="42" width="18" height="10" rx="2" fill="#38bdf8" fill-opacity="0.7" stroke="#000" stroke-width="2"/>
        <line x1="46" y1="46" x2="54" y2="46" stroke="#000" stroke-width="2"/>
        <!-- Serious/Discerning Mouth -->
        <line x1="40" y1="64" x2="60" y2="64" stroke="#000" stroke-width="3" stroke-linecap="round"/>
        <!-- Official Badge -->
        <path d="M42 80 L 58 80 L 50 95 Z" fill="#eab308" stroke="#000" stroke-width="2"/>
        <text x="50" y="89" font-family="Bebas Neue" font-size="8" text-anchor="middle" fill="#000">AO</text>
      </svg>
    `
  },
  sam: {
    id: 'sam',
    name: 'Rookie Sam',
    title: 'Lead Cloud Architect',
    role: 'DevOps Hero building Cloud Shield',
    badgeBg: 'bg-orange-400 text-black',
    textColor: 'text-orange-900',
    bubbleColor: 'bg-orange-50 border-orange-500',
    avatarSvg: `
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#f97316" stroke="#000000" stroke-width="4"/>
        <!-- Face -->
        <ellipse cx="50" cy="48" rx="25" ry="27" fill="#fde047" stroke="#000" stroke-width="3"/>
        <!-- Messy Dev Hair -->
        <path d="M22 35 Q 30 15 45 25 Q 55 10 70 22 Q 80 30 78 42 Q 60 25 50 30 Q 30 25 22 35 Z" fill="#78350f" stroke="#000" stroke-width="2"/>
        <!-- Big Excited Eyes -->
        <circle cx="38" cy="45" r="6" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="62" cy="45" r="6" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="40" cy="45" r="2.5" fill="#000"/>
        <circle cx="64" cy="45" r="2.5" fill="#000"/>
        <!-- Wide Eager Smile -->
        <path d="M36 60 Q 50 72 64 60 Z" fill="#fff" stroke="#000" stroke-width="2"/>
        <!-- Coffee Cup in Hand -->
        <rect x="70" y="70" width="16" height="20" rx="3" fill="#cbd5e1" stroke="#000" stroke-width="2"/>
        <path d="M86 75 C 92 75 92 85 86 85" fill="none" stroke="#000" stroke-width="2"/>
        <text x="78" y="84" font-family="Bangers" font-size="8" text-anchor="middle" fill="#000">DEV</text>
      </svg>
    `
  },
  vex: {
    id: 'vex',
    name: 'Hacker Vex',
    title: 'Cyber Threat Adversary',
    role: 'Sophisticated Threat Actor',
    badgeBg: 'bg-rose-500 text-white',
    textColor: 'text-rose-950',
    bubbleColor: 'bg-rose-50 border-rose-500',
    avatarSvg: `
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="46" fill="#e11d48" stroke="#000000" stroke-width="4"/>
        <!-- Dark Hoodie -->
        <path d="M15 80 Q 50 20 85 80 L 90 100 L 10 100 Z" fill="#0f172a" stroke="#000" stroke-width="3"/>
        <!-- Face in Shadow -->
        <ellipse cx="50" cy="55" rx="22" ry="24" fill="#334155" stroke="#000" stroke-width="2"/>
        <!-- Glowing Red Hack Visor -->
        <polygon points="32,48 68,48 64,56 36,56" fill="#ef4444" stroke="#000" stroke-width="2"/>
        <line x1="34" y1="52" x2="66" y2="52" stroke="#fef08a" stroke-width="2"/>
        <!-- Evil Smirk -->
        <path d="M40 68 Q 50 64 60 70" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `
  }
};
