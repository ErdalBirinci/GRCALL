import React from 'react';
import { Shield, Bot, UserCheck, Skull, PhoneOff, Globe, Scale, AlertTriangle } from 'lucide-react';
import { Character } from '../types';

interface CharacterAvatarProps {
  character?: Character;
  size?: 'sm' | 'md' | 'lg';
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({ character, size = 'md' }) => {
  if (!character) return null;

  const sizeClasses = {
    sm: 'w-10 h-10 border-2 text-xs',
    md: 'w-16 h-16 sm:w-20 sm:h-20 border-3 text-sm',
    lg: 'w-24 h-24 sm:w-28 sm:h-28 border-4 text-base',
  }[size];

  const iconSizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8 sm:w-10 sm:h-10',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
  }[size];

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Shield':
        return <Shield className={iconSizeClasses} />;
      case 'Bot':
        return <Bot className={iconSizeClasses} />;
      case 'UserCheck':
        return <UserCheck className={iconSizeClasses} />;
      case 'Skull':
        return <Skull className={iconSizeClasses} />;
      case 'PhoneOff':
        return <PhoneOff className={iconSizeClasses} />;
      case 'Globe':
        return <Globe className={iconSizeClasses} />;
      case 'Scale':
        return <Scale className={iconSizeClasses} />;
      default:
        return <AlertTriangle className={iconSizeClasses} />;
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={`${sizeClasses} ${character.avatarBg} ${character.borderColor} rounded-full flex items-center justify-center shadow-[3px_3px_0px_#000] relative transform hover:scale-105 transition-transform overflow-hidden`}
      >
        {renderIcon(character.avatarIcon)}
        {/* Comic halftone highlight ring */}
        <div className="absolute inset-0 rounded-full border-2 border-white/30 pointer-events-none" />
      </div>
      <div className="mt-1 bg-black text-white text-[10px] sm:text-xs font-mono font-extrabold px-2 py-0.5 rounded uppercase tracking-wider border border-white shadow-[1px_1px_0_#000]">
        {character.name}
      </div>
      <p className="text-[9px] font-bold text-slate-700 max-w-[110px] leading-tight mt-0.5 hidden sm:block">
        {character.role}
      </p>
    </div>
  );
};
