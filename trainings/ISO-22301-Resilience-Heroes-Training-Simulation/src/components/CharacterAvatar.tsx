import React from 'react';
import { CharacterId } from '../types';
import { CHARACTERS } from '../data/characters';

interface CharacterAvatarProps {
  characterId: CharacterId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  expression?: 'normal' | 'happy' | 'shocked' | 'determined' | 'stern';
  className?: string;
  showBadge?: boolean;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  characterId,
  size = 'md',
  expression = 'normal',
  className = '',
  showBadge = false,
}) => {
  const char = CHARACTERS[characterId];

  const sizeClasses = {
    sm: 'w-10 h-10 border-2',
    md: 'w-16 h-16 border-3',
    lg: 'w-24 h-24 border-3',
    xl: 'w-32 h-32 border-4',
  }[size];

  // Vector Sim face rendering
  const renderAvatarGraphic = () => {
    switch (char.id) {
      case CharacterId.CAPTAIN_CONTINUITY:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect width="100" height="100" fill="#0284c7" />
            {/* Superhero Cape & Mask */}
            <path d="M 20 80 Q 50 100 80 80 L 90 100 L 10 100 Z" fill="#0369a1" />
            <circle cx="50" cy="45" r="28" fill="#fde047" />
            {/* Hero Mask */}
            <path d="M 25 38 Q 50 48 75 38 Q 65 52 50 48 Q 35 52 25 38 Z" fill="#09090b" />
            {/* Eyes */}
            <circle cx="40" cy="42" r="3" fill="#ffffff" />
            <circle cx="60" cy="42" r="3" fill="#ffffff" />
            {/* Confident Smile */}
            <path d="M 38 60 Q 50 70 62 60" stroke="#09090b" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* ISO Shield Emblem */}
            <path d="M 50 70 L 60 78 L 50 92 L 40 78 Z" fill="#ef4444" stroke="#000" strokeWidth="1.5" />
            <text x="50" y="84" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">22301</text>
          </svg>
        );

      case CharacterId.ALEX_MERCER:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect width="100" height="100" fill="#f59e0b" />
            {/* Hair */}
            <path d="M 20 40 Q 50 10 80 40 Q 75 25 50 20 Q 25 25 20 40 Z" fill="#451a03" />
            <circle cx="50" cy="50" r="28" fill="#fef08a" />
            {/* Glasses */}
            <rect x="30" y="42" width="16" height="12" rx="3" fill="none" stroke="#000" strokeWidth="3" />
            <rect x="54" y="42" width="16" height="12" rx="3" fill="none" stroke="#000" strokeWidth="3" />
            <line x1="46" y1="48" x2="54" y2="48" stroke="#000" strokeWidth="3" />
            {/* Eyes */}
            <circle cx="38" cy="48" r="2.5" fill="#000" />
            <circle cx="62" cy="48" r="2.5" fill="#000" />
            {/* Expression */}
            {expression === 'shocked' ? (
              <circle cx="50" cy="66" r="6" fill="#000" />
            ) : (
              <path d="M 38 64 Q 50 72 62 64" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
            )}
          </svg>
        );

      case CharacterId.DISASTER_DAN:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect width="100" height="100" fill="#7e22ce" />
            {/* Evil Villain Outfit & Spikes */}
            <path d="M 10 10 L 30 30 L 50 10 L 70 30 L 90 10 L 80 80 L 20 80 Z" fill="#4c1d95" opacity="0.4" />
            <circle cx="50" cy="48" r="27" fill="#e9d5ff" />
            {/* Villain Eyebrows */}
            <path d="M 28 36 L 44 42" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            <path d="M 72 36 L 56 42" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            {/* Mischievous Eyes */}
            <circle cx="36" cy="46" r="4" fill="#dc2626" />
            <circle cx="64" cy="46" r="4" fill="#dc2626" />
            {/* Wicked Grin */}
            <path d="M 32 64 Q 50 80 68 64 L 64 60 Q 50 72 36 60 Z" fill="#000" />
            {/* Lightning bolt emblem */}
            <path d="M 48 78 L 54 78 L 46 88 L 56 88 L 44 98 L 48 88 L 42 88 Z" fill="#fde047" stroke="#000" strokeWidth="1" />
          </svg>
        );

      case CharacterId.CEO_VICTOR:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect width="100" height="100" fill="#b91c1c" />
            {/* Slick Hair */}
            <path d="M 25 35 Q 50 15 75 35 L 75 25 Q 50 10 25 25 Z" fill="#1e293b" />
            <circle cx="50" cy="50" r="27" fill="#fed7aa" />
            {/* Stressed Eyebrows */}
            <path d="M 30 38 Q 40 42 45 38" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M 70 38 Q 60 42 55 38" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Eyes */}
            <circle cx="38" cy="45" r="3" fill="#000" />
            <circle cx="62" cy="45" r="3" fill="#000" />
            {/* Tie & Collar */}
            <path d="M 40 78 L 50 70 L 60 78 L 50 100 Z" fill="#dc2626" stroke="#000" strokeWidth="1.5" />
            {/* Serious mouth */}
            <line x1="38" y1="64" x2="62" y2="64" stroke="#000" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );

      case CharacterId.AUDITOR_ALICE:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect width="100" height="100" fill="#047857" />
            {/* Neat Bun Hair */}
            <circle cx="50" cy="22" r="14" fill="#3f6212" />
            <circle cx="50" cy="50" r="27" fill="#fef3c7" />
            {/* Reading Monocle / Specs */}
            <circle cx="38" cy="45" r="8" fill="none" stroke="#d97706" strokeWidth="2.5" />
            <circle cx="62" cy="45" r="8" fill="none" stroke="#d97706" strokeWidth="2.5" />
            <line x1="46" y1="45" x2="54" y2="45" stroke="#d97706" strokeWidth="2.5" />
            <circle cx="38" cy="45" r="2.5" fill="#000" />
            <circle cx="62" cy="45" r="2.5" fill="#000" />
            {/* Meticulous smirk */}
            <path d="M 40 65 Q 52 68 60 62" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Clipboard badge */}
            <rect x="42" y="78" width="16" height="20" fill="#fef08a" stroke="#000" strokeWidth="1.5" rx="2" />
            <line x1="45" y1="83" x2="55" y2="83" stroke="#000" strokeWidth="1" />
            <line x1="45" y1="87" x2="53" y2="87" stroke="#000" strokeWidth="1" />
          </svg>
        );

      default:
        return <rect width="100" height="100" fill="#64748b" />;
    }
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        className={`${sizeClasses} rounded-full overflow-hidden border-black shadow-md transition-transform hover:scale-105 bg-white shrink-0`}
        title={`${char.name} - ${char.role}`}
      >
        {renderAvatarGraphic()}
      </div>
      {showBadge && (
        <span className="absolute -bottom-1 -right-1 bg-yellow-400 text-black text-[10px] font-bold px-1.5 py-0.5 rounded border border-black shadow-md uppercase tracking-wider">
          {char.name.split(' ')[0]}
        </span>
      )}
    </div>
  );
};
