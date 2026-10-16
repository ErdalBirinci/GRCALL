import React from 'react';
import { BADGES_DATABASE } from '../data/badges';
import { Award, Lock, CheckCircle2, Shield, Layers, Building, Target, Lock as LockIcon, Network, Zap, BookOpen, Crown, Clock } from 'lucide-react';

interface Props {
  unlockedBadgeIds: string[];
}

export const BadgesGallery: React.FC<Props> = ({ unlockedBadgeIds }) => {
  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-8 h-8" />;
      case 'Layers':
        return <Layers className="w-8 h-8" />;
      case 'Building':
        return <Building className="w-8 h-8" />;
      case 'Target':
        return <Target className="w-8 h-8" />;
      case 'Lock':
        return <LockIcon className="w-8 h-8" />;
      case 'Network':
        return <Network className="w-8 h-8" />;
      case 'Zap':
        return <Zap className="w-8 h-8" />;
      case 'BookOpen':
        return <BookOpen className="w-8 h-8" />;
      case 'Crown':
        return <Crown className="w-8 h-8 text-yellow-300" />;
      case 'Clock':
        return <Clock className="w-8 h-8" />;
      default:
        return <Award className="w-8 h-8" />;
    }
  };

  const unlockedCount = unlockedBadgeIds.length;
  const totalCount = BADGES_DATABASE.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-8 h-8 text-yellow-500 fill-yellow-400" />
          <div>
            <h2 className="font-app-header text-2xl text-black">
              CYBER GUARDIAN BADGES & ACHIEVEMENTS
            </h2>
            <p className="font-sans-ui text-xs font-bold text-gray-600">
              COLLECT ALL 12 POP-ART ACHIEVEMENTS ACROSS YOUR NESA TRAINING JOURNEY
            </p>
          </div>
        </div>

        {/* Progress Badge */}
        <div className="bg-black text-yellow-300 border-2 border-yellow-400 font-app-header px-4 py-2 rounded-xl text-lg shadow flex items-center gap-2">
          <span>{unlockedCount} / {totalCount} UNLOCKED</span>
          <span className="text-xs bg-yellow-400 text-black px-2 py-0.5 rounded font-sans-ui font-bold">
            {progressPercent}%
          </span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BADGES_DATABASE.map((badge) => {
          const isUnlocked = unlockedBadgeIds.includes(badge.id);

          return (
            <div
              key={badge.id}
              className={`app-panel p-5 rounded-2xl relative flex flex-col justify-between transition-transform hover:scale-[1.02] ${
                isUnlocked
                  ? 'bg-white border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-gray-100 border-2 border-gray-300 opacity-60'
              }`}
            >
              {/* Badge Icon & Title */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-14 h-14 rounded-2xl border-3 border-black flex items-center justify-center shadow ${
                      isUnlocked ? badge.color : 'bg-gray-300 text-gray-500'
                    }`}
                  >
                    {isUnlocked ? getBadgeIcon(badge.iconName) : <Lock className="w-6 h-6" />}
                  </div>

                  <span
                    className={`font-app-header text-xs px-2.5 py-0.5 rounded border border-black ${
                      isUnlocked ? 'bg-emerald-400 text-black' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {isUnlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}
                  </span>
                </div>

                <div>
                  <h4 className="font-app-header text-xl text-black">{badge.title}</h4>
                  <p className="font-sans-ui text-xs text-gray-700 font-medium leading-relaxed mt-1">
                    {badge.description}
                  </p>
                </div>
              </div>

              {/* Unlock Condition */}
              <div className="mt-4 pt-2 border-t border-black/20 text-[11px] font-sans-ui font-bold text-gray-600">
                🎯 Condition: {badge.condition}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
