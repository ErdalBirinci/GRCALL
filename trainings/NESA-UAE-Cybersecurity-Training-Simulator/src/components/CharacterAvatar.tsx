import React from 'react';
import { CharacterId } from '../types';
import { CHARACTERS } from '../data/characters';
import { Shield, UserCheck, Cpu, Skull, Award } from 'lucide-react';

interface Props {
  characterId: CharacterId;
  expression?: 'speaking' | 'excited' | 'serious' | 'warning' | 'victorious';
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const CharacterAvatar: React.FC<Props> = ({
  characterId,
  expression = 'speaking',
  size = 'md',
  showDetails = true,
}) => {
  const char = CHARACTERS[characterId] || CHARACTERS.saeed;

  const getCharacterIcon = () => {
    switch (characterId) {
      case 'saeed':
        return <Shield className="w-6 h-6 text-black" />;
      case 'maya':
        return <UserCheck className="w-6 h-6 text-white" />;
      case 'tariq':
        return <Cpu className="w-6 h-6 text-white" />;
      case 'hacker':
        return <Skull className="w-6 h-6 text-white" />;
      case 'auditor':
        return <Award className="w-6 h-6 text-white" />;
      default:
        return <Shield className="w-6 h-6 text-black" />;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-10 h-10 text-xs';
      case 'lg':
        return 'w-20 h-20 text-lg';
      default:
        return 'w-14 h-14 text-sm';
    }
  };

  const getExpressionBadge = () => {
    switch (expression) {
      case 'excited':
        return '⚡ AHA!';
      case 'serious':
        return '❗ ALERT';
      case 'warning':
        return '⚠️ WARN';
      case 'victorious':
        return '🎉 BOOM!';
      default:
        return '💬 SPEAK';
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div
          className={`${getSizeClasses()} ${char.avatarBg} rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-bold overflow-hidden transition-transform hover:scale-105`}
        >
          {getCharacterIcon()}
        </div>
        {expression && (
          <span className="absolute -top-2 -right-2 bg-black text-yellow-300 text-[10px] font-app-header px-1.5 py-0.5 rounded border border-yellow-400 font-bold tracking-wider shadow">
            {getExpressionBadge()}
          </span>
        )}
      </div>

      {showDetails && (
        <div className="flex flex-col">
          <span className="font-app-header text-lg tracking-wide text-black flex items-center gap-1.5">
            {char.name}
          </span>
          <span className="text-xs font-sans-ui text-gray-700 font-semibold leading-tight">
            {char.title}
          </span>
        </div>
      )}
    </div>
  );
};
