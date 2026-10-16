import React from 'react';
import { CHARACTERS } from '../data/charactersAndBadges';
import { Character } from '../types';

interface CharacterAvatarProps {
  characterId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  expressionStyle?: 'hero' | 'thoughtful' | 'concerned' | 'strict' | 'happy' | 'determined';
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  characterId,
  size = 'md',
  showLabel = false,
  expressionStyle,
}) => {
  const char: Character = CHARACTERS[characterId] || {
    id: characterId,
    name: 'Unknown Agent',
    role: 'Quality Inspector',
    avatarColor: 'bg-yellow-400 border-black',
    expressionStyle: 'hero',
  };

  const activeExpression = expressionStyle || char.expressionStyle || 'hero';

  const expressionBadge = {
    hero: '⭐',
    thoughtful: '💡',
    concerned: '⚠️',
    strict: '🛑',
    happy: '🎉',
    determined: '🔥',
  }[activeExpression];

  const sizeClasses = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-16 h-16 text-sm',
    lg: 'w-24 h-24 text-base',
    xl: 'w-32 h-32 text-lg',
  }[size];

  // Vector graphics / initials for pop art avatar
  const getAvatarGraphic = (id: string) => {
    switch (id) {
      case 'nova':
        return (
          <div className="relative w-full h-full flex items-center justify-center font-black text-black">
            <span className="text-2xl tracking-tighter drop-shadow-sm">NOVA</span>
            <div className="absolute top-1 right-1 text-xs">⭐</div>
          </div>
        );
      case 'victor':
        return (
          <div className="relative w-full h-full flex items-center justify-center font-black text-black">
            <span className="text-xl tracking-tight">CEO</span>
            <div className="absolute top-1 left-1 text-xs">💼</div>
          </div>
        );
      case 'maya':
        return (
          <div className="relative w-full h-full flex items-center justify-center font-black text-black">
            <span className="text-xl tracking-tight">MAYA</span>
            <div className="absolute bottom-1 right-1 text-xs">⚙️</div>
          </div>
        );
      case 'kai':
        return (
          <div className="relative w-full h-full flex items-center justify-center font-black text-black">
            <span className="text-xl tracking-tight">KAI</span>
            <div className="absolute top-1 right-1 text-xs">🧪</div>
          </div>
        );
      case 'sam':
        return (
          <div className="relative w-full h-full flex items-center justify-center font-black text-black">
            <span className="text-xl tracking-tight">SAM</span>
            <div className="absolute bottom-1 left-1 text-xs">📦</div>
          </div>
        );
      case 'sarah':
        return (
          <div className="relative w-full h-full flex items-center justify-center font-black text-white">
            <span className="text-xl font-extrabold tracking-tight">SARAH</span>
            <div className="absolute top-1 left-1 text-xs">📋</div>
          </div>
        );
      default:
        return <div className="font-bold">{char.name.substring(0, 2).toUpperCase()}</div>;
    }
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <div
          className={`${sizeClasses} ${char.avatarColor} rounded-full border-4 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex items-center justify-center transition-transform hover:scale-105`}
        >
          {getAvatarGraphic(characterId)}
        </div>
        <div
          title={`Expression: ${activeExpression}`}
          className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white border-2 border-black flex items-center justify-center text-[10px] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] z-10"
        >
          {expressionBadge}
        </div>
      </div>
      {showLabel && (
        <div className="text-center">
          <p className="font-black text-xs uppercase tracking-wider text-black">{char.name}</p>
          <p className="text-[10px] font-bold text-gray-700">{char.role}</p>
        </div>
      )}
    </div>
  );
};
