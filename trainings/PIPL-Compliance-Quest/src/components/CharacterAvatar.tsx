import React from 'react';
import { CharacterMood } from '../types';

interface CharacterAvatarProps {
  speakerId: string;
  mood?: CharacterMood;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
}

export const CHARACTERS: Record<string, {
  name: string;
  role: string;
  bgColor: string;
  borderColor: string;
  badge: string;
  badgeColor: string;
}> = {
  inspector: {
    name: 'Inspector Lee',
    role: 'Senior PIPL Enforcement Regulator',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-600',
    badge: 'REGULATOR',
    badgeColor: 'bg-red-600 text-white',
  },
  hero: {
    name: 'Byte the Hero',
    role: 'Compliance Superhero',
    bgColor: 'bg-emerald-100',
    borderColor: 'border-emerald-600',
    badge: 'COMPLIANCE HERO',
    badgeColor: 'bg-emerald-600 text-white',
  },
  ceo: {
    name: 'CEO Victor',
    role: 'Global Tech Founder',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-600',
    badge: 'RISK-TAKER',
    badgeColor: 'bg-amber-600 text-white',
  },
  data_officer: {
    name: 'Officer Mei',
    role: 'Chief Data Protection Officer',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-600',
    badge: 'DPO',
    badgeColor: 'bg-blue-600 text-white',
  },
  lawyer: {
    name: 'Counsel Chen',
    role: 'International Privacy Lawyer',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-600',
    badge: 'LEGAL COUNSEL',
    badgeColor: 'bg-purple-600 text-white',
  },
};

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  speakerId,
  mood = 'neutral',
  size = 'md',
  showBadge = true,
}) => {
  const char = CHARACTERS[speakerId] || CHARACTERS.hero;

  const dimensions = {
    sm: 'w-12 h-12 text-xs',
    md: 'w-16 h-16 text-sm',
    lg: 'w-24 h-24 text-base',
    xl: 'w-32 h-32 text-lg',
  }[size];

  // Render SVG Face Features depending on speaker and mood
  const renderFace = () => {
    switch (speakerId) {
      case 'inspector':
        return (
          <svg className="w-full h-full p-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Inspector face */}
            <circle cx="50" cy="50" r="42" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="5" />
            {/* Hair */}
            <path d="M 20 40 C 20 15, 80 15, 80 40 C 80 30, 20 30, 20 40 Z" fill="#1E293B" />
            {/* Glasses */}
            <rect x="22" y="38" width="22" height="16" rx="3" stroke="#000" strokeWidth="4" fill="#E0F2FE" fillOpacity="0.6" />
            <rect x="56" y="38" width="22" height="16" rx="3" stroke="#000" strokeWidth="4" fill="#E0F2FE" fillOpacity="0.6" />
            <line x1="44" y1="45" x2="56" y2="45" stroke="#000" strokeWidth="4" />
            {/* Eyes based on mood */}
            {mood === 'shocked' ? (
              <>
                <circle cx="33" cy="46" r="3" fill="#000" />
                <circle cx="67" cy="46" r="3" fill="#000" />
              </>
            ) : mood === 'angry' ? (
              <>
                <line x1="25" y1="35" x2="42" y2="40" stroke="#B91C1C" strokeWidth="4" />
                <line x1="75" y1="35" x2="58" y2="40" stroke="#B91C1C" strokeWidth="4" />
                <circle cx="33" cy="46" r="4" fill="#000" />
                <circle cx="67" cy="46" r="4" fill="#000" />
              </>
            ) : (
              <>
                <circle cx="33" cy="46" r="3" fill="#000" />
                <circle cx="67" cy="46" r="3" fill="#000" />
              </>
            )}
            {/* Mouth */}
            {mood === 'happy' || mood === 'victorious' ? (
              <path d="M 36 68 Q 50 80, 64 68" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            ) : mood === 'angry' ? (
              <path d="M 36 74 Q 50 62, 64 74" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            ) : mood === 'shocked' ? (
              <circle cx="50" cy="70" r="7" fill="#000" />
            ) : (
              <line x1="38" y1="70" x2="62" y2="70" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            )}
            {/* Regulator Shield Emblem */}
            <path d="M 45 12 L 55 12 L 55 22 L 50 26 L 45 22 Z" fill="#DC2626" stroke="#000" strokeWidth="2" />
          </svg>
        );

      case 'hero':
        return (
          <svg className="w-full h-full p-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#D1FAE5" stroke="#059669" strokeWidth="5" />
            {/* Superhero mask */}
            <path d="M 18 42 Q 50 35, 82 42 Q 78 62, 50 58 Q 22 62, 18 42 Z" fill="#047857" stroke="#000" strokeWidth="3" />
            {/* Mask Eye Holes */}
            <ellipse cx="34" cy="48" rx="8" ry="6" fill="#FFF" stroke="#000" strokeWidth="2" />
            <ellipse cx="66" cy="48" rx="8" ry="6" fill="#FFF" stroke="#000" strokeWidth="2" />
            <circle cx="34" cy="48" r="3" fill="#000" />
            <circle cx="66" cy="48" r="3" fill="#000" />
            {/* Smile */}
            {mood === 'shocked' ? (
              <ellipse cx="50" cy="74" rx="8" ry="10" fill="#000" />
            ) : (
              <path d="M 32 68 Q 50 84, 68 68" stroke="#000" strokeWidth="4" fill="#FFF" strokeLinecap="round" />
            )}
            {/* Antenna / Hero Crest */}
            <line x1="50" y1="8" x2="50" y2="2" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
            <circle cx="50" cy="2" r="4" fill="#10B981" stroke="#000" strokeWidth="2" />
          </svg>
        );

      case 'ceo':
        return (
          <svg className="w-full h-full p-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#FEF3C7" stroke="#D97706" strokeWidth="5" />
            {/* Stylish Hair */}
            <path d="M 18 36 C 25 10, 75 10, 82 36 C 70 25, 30 25, 18 36 Z" fill="#B45309" stroke="#000" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="34" cy="45" r="4" fill="#000" />
            <circle cx="66" cy="45" r="4" fill="#000" />
            {/* Sweat drop if shocked/thinking/angry */}
            {(mood === 'shocked' || mood === 'thinking' || mood === 'angry') && (
              <path d="M 78 30 Q 84 38, 78 44 Q 72 38, 78 30 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
            )}
            {/* Eyebrows */}
            {mood === 'thinking' || mood === 'suspicious' ? (
              <>
                <line x1="26" y1="36" x2="40" y2="40" stroke="#000" strokeWidth="3" />
                <line x1="60" y1="36" x2="74" y2="34" stroke="#000" strokeWidth="3" />
              </>
            ) : (
              <>
                <line x1="26" y1="36" x2="40" y2="36" stroke="#000" strokeWidth="3" />
                <line x1="60" y1="36" x2="74" y2="36" stroke="#000" strokeWidth="3" />
              </>
            )}
            {/* Mouth */}
            {mood === 'happy' ? (
              <path d="M 34 66 Q 50 80, 66 66" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            ) : mood === 'shocked' ? (
              <rect x="40" y="62" width="20" height="18" rx="4" fill="#000" />
            ) : mood === 'thinking' ? (
              <path d="M 38 68 Q 50 64, 62 70" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            ) : (
              <line x1="36" y1="68" x2="64" y2="68" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            )}
          </svg>
        );

      case 'data_officer':
        return (
          <svg className="w-full h-full p-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#DBEAFE" stroke="#2563EB" strokeWidth="5" />
            {/* Hair */}
            <path d="M 15 50 C 15 12, 85 12, 85 50 C 85 40, 75 22, 50 22 C 25 22, 15 40, 15 50 Z" fill="#1E3A8A" stroke="#000" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="34" cy="48" r="4" fill="#000" />
            <circle cx="66" cy="48" r="4" fill="#000" />
            {/* Headset / Comm gear */}
            <path d="M 12 45 Q 50 15, 88 45" stroke="#475569" strokeWidth="4" fill="none" />
            <rect x="10" y="42" width="8" height="16" rx="2" fill="#0284C7" stroke="#000" strokeWidth="2" />
            <path d="M 14 58 Q 28 68, 38 68" stroke="#475569" strokeWidth="3" fill="none" />
            <circle cx="38" cy="68" r="3" fill="#DC2626" />
            {/* Mouth */}
            {mood === 'victorious' || mood === 'happy' ? (
              <path d="M 36 72 Q 50 82, 64 72" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            ) : (
              <line x1="38" y1="72" x2="62" y2="72" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            )}
          </svg>
        );

      default:
        return (
          <svg className="w-full h-full p-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#F3E8FF" stroke="#9333EA" strokeWidth="5" />
            <path d="M 20 35 C 30 15, 70 15, 80 35" fill="#581C87" stroke="#000" strokeWidth="2" />
            <circle cx="34" cy="48" r="4" fill="#000" />
            <circle cx="66" cy="48" r="4" fill="#000" />
            <path d="M 36 70 Q 50 78, 64 70" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div className="flex flex-col items-center select-none">
      <div
        className={`relative rounded-full border-3 ${char.borderColor} ${char.bgColor} ${dimensions} shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center transition-transform hover:scale-105`}
      >
        {renderFace()}

        {/* Mood indicator badge if not neutral */}
        {mood && mood !== 'neutral' && (
          <div className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-black text-white text-[10px] font-black uppercase tracking-tight shadow border border-white">
            {mood === 'shocked' ? '⚡ WOW' : mood === 'angry' ? '💥 OUCH' : mood === 'happy' ? '✨ YES' : mood === 'thinking' ? '🤔 HM' : '🎯 WIN'}
          </div>
        )}
      </div>

      {showBadge && (
        <div className="mt-1 text-center">
          <div className="font-extrabold text-xs text-slate-900 tracking-tight leading-tight">{char.name}</div>
          <div className={`mt-0.5 px-1.5 py-0.2 rounded text-[10px] font-black uppercase border border-black inline-block ${char.badgeColor}`}>
            {char.badge}
          </div>
        </div>
      )}
    </div>
  );
};
