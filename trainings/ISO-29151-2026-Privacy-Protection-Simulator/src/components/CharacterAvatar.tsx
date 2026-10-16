import React from 'react';
import { CharacterId, CharacterEmotion } from '../types';

interface CharacterAvatarProps {
  character: CharacterId;
  emotion?: CharacterEmotion;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  className?: string;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  character,
  emotion = 'normal',
  size = 'md',
  showName = true,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12 text-xs',
    md: 'w-20 h-20 text-sm',
    lg: 'w-28 h-28 text-base',
    xl: 'w-36 h-36 text-lg',
  }[size];

  const characterMeta = {
    lexi: {
      name: 'Agent Lexi',
      role: 'Chief Privacy Officer',
      bg: 'bg-yellow-300',
      border: 'border-black',
      tagBg: 'bg-purple-600 text-white',
    },
    bytes: {
      name: 'Bytes',
      role: 'Cyber Privacy Companion',
      bg: 'bg-cyan-300',
      border: 'border-black',
      tagBg: 'bg-cyan-700 text-white',
    },
    shadowbyte: {
      name: 'Dr. Shadowbyte',
      role: 'Growth Hacker',
      bg: 'bg-purple-300',
      border: 'border-black',
      tagBg: 'bg-gray-800 text-purple-300',
    },
    buzz: {
      name: 'CMO Buzz',
      role: 'Marketing Lead',
      bg: 'bg-orange-300',
      border: 'border-black',
      tagBg: 'bg-orange-600 text-white',
    },
    thorne: {
      name: 'Auditor Thorne',
      role: 'ISO Lead Auditor',
      bg: 'bg-emerald-300',
      border: 'border-black',
      tagBg: 'bg-emerald-800 text-white',
    },
  }[character];

  // SVG face details based on character & emotion
  const renderSvgAvatar = () => {
    switch (character) {
      case 'lexi':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
            {/* Hair Back */}
            <path d="M 20 45 Q 15 85 30 90 L 70 90 Q 85 85 80 45 Z" fill="#6B21A8" stroke="#000" strokeWidth="3" />
            {/* Head */}
            <circle cx="50" cy="50" r="32" fill="#FFE4E1" stroke="#000" strokeWidth="3" />
            {/* Hair Front Bangs */}
            <path d="M 22 45 Q 50 20 78 45 Q 50 35 22 45 Z" fill="#9333EA" stroke="#000" strokeWidth="3" />
            {/* Glasses */}
            <rect x="28" y="42" width="18" height="14" rx="3" fill="#38BDF8" fillOpacity="0.4" stroke="#000" strokeWidth="3" />
            <rect x="54" y="42" width="18" height="14" rx="3" fill="#38BDF8" fillOpacity="0.4" stroke="#000" strokeWidth="3" />
            <line x1="46" y1="48" x2="54" y2="48" stroke="#000" strokeWidth="3" />
            {/* Eyes behind glasses */}
            <circle cx="37" cy="49" r="3" fill="#000" />
            <circle cx="63" cy="49" r="3" fill="#000" />
            {/* Mouth based on emotion */}
            {emotion === 'happy' && <path d="M 38 65 Q 50 75 62 65" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />}
            {emotion === 'shocked' && <circle cx="50" cy="67" r="6" fill="#FF3366" stroke="#000" strokeWidth="2" />}
            {emotion === 'thinking' && <path d="M 38 67 Q 45 62 62 67" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />}
            {(emotion === 'normal' || emotion === 'confident') && (
              <path d="M 38 66 Q 50 70 62 66" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            )}
            {/* Confidence Star / Earring */}
            <polygon points="18,52 20,56 24,56 21,58 22,62 18,60 14,62 15,58 12,56 16,56" fill="#FFE600" stroke="#000" strokeWidth="1" />
          </svg>
        );

      case 'bytes':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
            {/* Cyber Antenna Ears */}
            <path d="M 25 35 L 15 15 L 28 28 Z" fill="#06B6D4" stroke="#000" strokeWidth="3" />
            <path d="M 75 35 L 85 15 L 72 28 Z" fill="#06B6D4" stroke="#000" strokeWidth="3" />
            <circle cx="15" cy="15" r="5" fill="#FFE600" stroke="#000" strokeWidth="2" />
            <circle cx="85" cy="15" r="5" fill="#FFE600" stroke="#000" strokeWidth="2" />
            {/* Robot Dog Head */}
            <rect x="22" y="28" width="56" height="50" rx="16" fill="#E0F2FE" stroke="#000" strokeWidth="3" />
            {/* Visor Screen */}
            <rect x="30" y="38" width="40" height="24" rx="8" fill="#0F172A" stroke="#000" strokeWidth="2" />
            {/* Screen Expression */}
            {emotion === 'happy' && (
              <>
                <path d="M 35 48 Q 40 42 45 48" fill="none" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
                <path d="M 55 48 Q 60 42 65 48" fill="none" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
            {emotion === 'shocked' && (
              <>
                <circle cx="40" cy="48" r="4" fill="#FF3366" />
                <circle cx="60" cy="48" r="4" fill="#FF3366" />
              </>
            )}
            {(emotion === 'normal' || emotion === 'thinking' || emotion === 'confident') && (
              <>
                <circle cx="40" cy="48" r="4" fill="#22D3EE" />
                <circle cx="60" cy="48" r="4" fill="#22D3EE" />
              </>
            )}
            {/* Nose & Bone Tag */}
            <circle cx="50" cy="65" r="4" fill="#000" />
            <path d="M 44 70 Q 50 74 56 70" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
            <rect x="42" y="78" width="16" height="8" rx="4" fill="#FFE600" stroke="#000" strokeWidth="2" />
          </svg>
        );

      case 'shadowbyte':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
            {/* Hoodie */}
            <path d="M 15 85 Q 15 25 50 20 Q 85 25 85 85 Z" fill="#334155" stroke="#000" strokeWidth="3" />
            {/* Shadow Face */}
            <ellipse cx="50" cy="55" rx="26" ry="24" fill="#1E293B" stroke="#000" strokeWidth="2" />
            {/* Glowing Glasses */}
            <rect x="30" y="46" width="16" height="10" fill="#A855F7" stroke="#000" strokeWidth="2" />
            <rect x="54" y="46" width="16" height="10" fill="#A855F7" stroke="#000" strokeWidth="2" />
            <line x1="46" y1="51" x2="54" y2="51" stroke="#A855F7" strokeWidth="2" />
            {/* Smirk */}
            <path d="M 40 68 Q 55 72 60 64" fill="none" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case 'buzz':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
            {/* Slick Hair */}
            <path d="M 20 40 Q 50 10 80 30 Q 85 50 75 85 L 25 85 Z" fill="#7C2D12" stroke="#000" strokeWidth="3" />
            {/* Head */}
            <circle cx="50" cy="50" r="30" fill="#FFEDD5" stroke="#000" strokeWidth="3" />
            {/* Slick Hair Overhead */}
            <path d="M 22 42 Q 50 25 78 35 Q 50 20 22 42 Z" fill="#9A3412" stroke="#000" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="38" cy="46" r="3.5" fill="#000" />
            <circle cx="62" cy="46" r="3.5" fill="#000" />
            {/* Eyebrows */}
            <path d="M 32 38 Q 38 34 44 38" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
            <path d="M 56 38 Q 62 34 68 38" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
            {/* Big Smile or Nervous Mouth */}
            {emotion === 'happy' && <path d="M 36 62 Q 50 75 64 62 Z" fill="#EF4444" stroke="#000" strokeWidth="2" />}
            {emotion === 'shocked' && <ellipse cx="50" cy="65" rx="8" ry="10" fill="#EF4444" stroke="#000" strokeWidth="2" />}
            {emotion !== 'happy' && emotion !== 'shocked' && (
              <path d="M 36 64 Q 50 70 64 60" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            )}
            {/* Tie / Suit collar at bottom */}
            <polygon points="44,80 56,80 53,95 47,95" fill="#DC2626" stroke="#000" strokeWidth="2" />
          </svg>
        );

      case 'thorne':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
            {/* Hat / Inspector Cap */}
            <path d="M 18 35 Q 50 15 82 35 L 88 42 L 12 42 Z" fill="#065F46" stroke="#000" strokeWidth="3" />
            <rect x="25" y="32" width="50" height="8" fill="#10B981" stroke="#000" strokeWidth="1" />
            <circle cx="50" cy="36" r="3" fill="#FFE600" />
            {/* Head */}
            <circle cx="50" cy="54" r="28" fill="#FEF3C7" stroke="#000" strokeWidth="3" />
            {/* Moustache */}
            <path d="M 34 62 Q 50 56 66 62 Q 50 70 34 62 Z" fill="#374151" stroke="#000" strokeWidth="2" />
            {/* Strict Eyes */}
            <line x1="32" y1="48" x2="44" y2="50" stroke="#000" strokeWidth="3" />
            <line x1="68" y1="48" x2="56" y2="50" stroke="#000" strokeWidth="3" />
            <circle cx="38" cy="52" r="2.5" fill="#000" />
            <circle cx="62" cy="52" r="2.5" fill="#000" />
            {/* Magnifying glass overlay */}
            <circle cx="70" cy="68" r="12" fill="#38BDF8" fillOpacity="0.3" stroke="#000" strokeWidth="3" />
            <line x1="78" y1="76" x2="90" y2="88" stroke="#000" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div
        className={`relative ${sizeClasses} rounded-2xl ${characterMeta.bg} border-3 ${characterMeta.border} shadow-[4px_4px_0px_0px_#000] p-1 flex items-center justify-center transition-transform hover:scale-105`}
      >
        {renderSvgAvatar()}
        {emotion === 'shocked' && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white font-black text-xs px-1.5 py-0.5 rounded-full border border-black animate-bounce">
            !
          </span>
        )}
        {emotion === 'happy' && (
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-black font-black text-xs px-1.5 py-0.5 rounded-full border border-black">
            ★
          </span>
        )}
      </div>

      {showName && (
        <div className="mt-2 text-center">
          <span className={`text-xs font-black px-2 py-0.5 rounded-md border border-black shadow-[2px_2px_0px_0px_#000] ${characterMeta.tagBg}`}>
            {characterMeta.name}
          </span>
          <p className="text-[10px] text-gray-700 font-bold mt-0.5">{characterMeta.role}</p>
        </div>
      )}
    </div>
  );
};
