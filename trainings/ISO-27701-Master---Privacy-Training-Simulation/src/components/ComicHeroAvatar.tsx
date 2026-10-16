import React from 'react';
import { 
  ShieldCheck, 
  UserCheck, 
  ClipboardCheck, 
  Code, 
  Server, 
  AlertTriangle 
} from 'lucide-react';
import { CHARACTERS } from '../data/charactersData';

interface ComicHeroAvatarProps {
  characterId: string;
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
}

export const ComicHeroAvatar: React.FC<ComicHeroAvatarProps> = ({
  characterId,
  size = 'md',
  showBadge = true
}) => {
  const char = CHARACTERS[characterId] || CHARACTERS.captain_privacy;

  const renderIcon = () => {
    switch (char.iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-full h-full" />;
      case 'UserCheck': return <UserCheck className="w-full h-full" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-full h-full" />;
      case 'Code': return <Code className="w-full h-full" />;
      case 'Server': return <Server className="w-full h-full" />;
      case 'AlertTriangle': return <AlertTriangle className="w-full h-full" />;
      default: return <ShieldCheck className="w-full h-full" />;
    }
  };

  const sizeClasses = {
    sm: 'w-10 h-10 border-2 text-xs',
    md: 'w-14 h-14 border-3 text-sm',
    lg: 'w-20 h-20 border-4 text-base'
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`relative rounded-2xl ${char.avatarColor} ${sizeClasses[size]} shadow-[3px_3px_0_0_#0f172a] flex items-center justify-center p-2 transform hover:scale-105 transition-transform`}>
        {renderIcon()}
      </div>

      {showBadge && (
        <div>
          <div className="font-black text-slate-900 text-sm tracking-tight flex items-center gap-1.5">
            <span>{char.name}</span>
          </div>
          <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            {char.roleTitle}
          </div>
        </div>
      )}
    </div>
  );
};
