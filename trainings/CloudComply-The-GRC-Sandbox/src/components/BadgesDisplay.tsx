import React from 'react';
import { GameState } from '../types';
import { Award, Shield, Trophy, Zap, Star, Lock } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface BadgesDisplayProps {
  badges: GameState['badges'];
}

export function BadgesDisplay({ badges }: BadgesDisplayProps) {
  if (!badges || badges.length === 0) {
    return null;
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'shield': return <Shield className="w-5 h-5 text-emerald-500" />;
      case 'zap': return <Zap className="w-5 h-5 text-amber-500" />;
      case 'star': return <Star className="w-5 h-5 text-yellow-500" />;
      case 'lock': return <Lock className="w-5 h-5 text-gray-800" />;
      case 'trophy': return <Trophy className="w-5 h-5 text-blue-500" />;
      default: return <Award className="w-5 h-5 text-indigo-500" />;
    }
  };

  const getBgColor = (iconName: string) => {
    switch (iconName) {
      case 'shield': return 'comic-panel-yellow';
      case 'zap': return 'bg-amber-50 border-amber-100';
      case 'star': return 'bg-yellow-50 border-yellow-100';
      case 'lock': return 'bg-yellow-50 border-slate-200';
      case 'trophy': return 'bg-blue-50 border-blue-100';
      default: return 'bg-indigo-50 border-indigo-100';
    }
  };

  return (
    <div className="px-4 py-2 border-t border-slate-100">
      <div className="flex items-center gap-2 mb-3 px-2">
        <Award className="w-4 h-4 text-slate-600" />
        <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">Earned Badges</span>
      </div>
      <div className="flex flex-wrap gap-2 px-2">
        {badges.map(badge => (
          <Tooltip key={badge.id} content={
            <div className="flex flex-col gap-1 max-w-[200px]">
              <span className="font-bold">{badge.name}</span>
              <span className="text-[10px] text-slate-600 whitespace-normal leading-tight">{badge.description}</span>
            </div>
          } position="top">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${getBgColor(badge.icon)} shadow-sm hover:scale-110 transition-transform cursor-help`}>
              {getIcon(badge.icon)}
            </div>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
