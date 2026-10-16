import React from 'react';
import { CharacterId } from '../types';

interface Props {
  characterId: CharacterId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const CHARACTERS_INFO = {
  captain_iso: {
    id: 'captain_iso' as CharacterId,
    name: 'Captain ISO',
    role: 'Lead Auditor & ISO Hero',
    avatarColor: 'bg-yellow-400',
    badgeBg: 'bg-yellow-500 text-black',
    speechBorderColor: 'border-yellow-500',
  },
  nova: {
    id: 'nova' as CharacterId,
    name: 'Nova',
    role: 'IT Service Manager',
    avatarColor: 'bg-cyan-400',
    badgeBg: 'bg-cyan-500 text-black',
    speechBorderColor: 'border-cyan-500',
  },
  dr_chaos: {
    id: 'dr_chaos' as CharacterId,
    name: 'Dr. Chaos',
    role: 'Legacy Outage & Risk Imp',
    avatarColor: 'bg-red-500',
    badgeBg: 'bg-red-600 text-white',
    speechBorderColor: 'border-red-600',
  },
  pixel: {
    id: 'pixel' as CharacterId,
    name: 'Pixel',
    role: 'Quality & KPI Analyst',
    avatarColor: 'bg-purple-400',
    badgeBg: 'bg-purple-500 text-white',
    speechBorderColor: 'border-purple-500',
  },
};

export const HeroAvatar: React.FC<Props> = ({ characterId, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-10 h-10 border-2 text-xs',
    md: 'w-16 h-16 border-3 text-sm',
    lg: 'w-24 h-24 border-4 text-base',
    xl: 'w-32 h-32 border-4 text-lg',
  }[size];

  const character = CHARACTERS_INFO[characterId];

  return (
    <div
      className={`relative rounded-2xl flex items-center justify-center font-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-black ${sizeClasses} ${character.avatarColor} ${className}`}
    >
      {characterId === 'captain_iso' && (
        <svg viewBox="0 0 100 100" className="w-full h-full p-1">
          {/* Cape background */}
          <path d="M20,90 L10,30 L90,30 L80,90 Z" fill="#E11D48" stroke="#000" strokeWidth="4" />
          {/* Head */}
          <circle cx="50" cy="45" r="28" fill="#FDE047" stroke="#000" strokeWidth="4" />
          {/* Hero Mask */}
          <path d="M25,38 Q50,48 75,38 L72,48 Q50,56 28,48 Z" fill="#1E293B" stroke="#000" strokeWidth="3" />
          <circle cx="38" cy="42" r="3" fill="#FFF" />
          <circle cx="62" cy="42" r="3" fill="#FFF" />
          {/* Hero Smile */}
          <path d="M40,62 Q50,70 60,62" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
          {/* Star Badge on chest */}
          <path d="M50,75 L53,81 L60,82 L55,86 L56,93 L50,89 L44,93 L45,86 L40,82 L47,81 Z" fill="#3B82F6" stroke="#000" strokeWidth="2" />
        </svg>
      )}

      {characterId === 'nova' && (
        <svg viewBox="0 0 100 100" className="w-full h-full p-1">
          {/* Cool Hair */}
          <path d="M15,50 Q15,15 50,15 Q85,15 85,50 Q85,70 75,80 Q50,85 25,80 Z" fill="#06B6D4" stroke="#000" strokeWidth="4" />
          {/* Face */}
          <circle cx="50" cy="50" r="26" fill="#FFEDD5" stroke="#000" strokeWidth="4" />
          {/* Headset microphone */}
          <path d="M25,50 C20,50 20,70 40,72" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
          <circle cx="42" cy="72" r="5" fill="#E11D48" stroke="#000" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="40" cy="46" r="4" fill="#000" />
          <circle cx="60" cy="46" r="4" fill="#000" />
          {/* Confident smile */}
          <path d="M42,60 Q50,66 58,60" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {characterId === 'dr_chaos' && (
        <svg viewBox="0 0 100 100" className="w-full h-full p-1">
          {/* Wild Chaos Hair */}
          <path d="M10,40 L25,10 L40,30 L50,5 L60,30 L75,10 L90,40 L80,70 L20,70 Z" fill="#DC2626" stroke="#000" strokeWidth="4" />
          {/* Face */}
          <circle cx="50" cy="52" r="25" fill="#FED7AA" stroke="#000" strokeWidth="4" />
          {/* Evil Eyebrows & Eyes */}
          <path d="M30,40 L45,46" stroke="#000" strokeWidth="4" strokeLinecap="round" />
          <path d="M70,40 L55,46" stroke="#000" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="48" r="3" fill="#000" />
          <circle cx="62" cy="48" r="3" fill="#000" />
          {/* Wicked Grin */}
          <path d="M36,65 Q50,54 64,65 Z" fill="#000" stroke="#000" strokeWidth="2" />
        </svg>
      )}

      {characterId === 'pixel' && (
        <svg viewBox="0 0 100 100" className="w-full h-full p-1">
          {/* Stylish Hair */}
          <path d="M20,45 Q20,20 50,20 Q80,20 80,45 L85,80 L15,80 Z" fill="#A855F7" stroke="#000" strokeWidth="4" />
          {/* Face */}
          <circle cx="50" cy="50" r="25" fill="#FEF08A" stroke="#000" strokeWidth="4" />
          {/* Smart Glasses */}
          <rect x="26" y="40" width="20" height="14" rx="3" fill="#38BDF8" stroke="#000" strokeWidth="3" />
          <rect x="54" y="40" width="20" height="14" rx="3" fill="#38BDF8" stroke="#000" strokeWidth="3" />
          <line x1="46" y1="46" x2="54" y2="46" stroke="#000" strokeWidth="3" />
          {/* Friendly Smile */}
          <path d="M42,62 Q50,68 58,62" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};
