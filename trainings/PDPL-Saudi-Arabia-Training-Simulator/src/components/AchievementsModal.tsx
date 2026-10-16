import React from 'react';
import { BADGES } from '../data/achievements';
import { Award, X, CheckCircle2, Lock } from 'lucide-react';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedBadgeIds: string[];
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  unlockedBadgeIds,
}) => {
  if (!isOpen) return null;

  const allBadges = Object.values(BADGES);
  const unlockedCount = unlockedBadgeIds.length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-pop">
      <div className="bg-white app-border app-shadow-lg rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border-4 border-slate-950">
        
        {/* Modal Header */}
        <div className="bg-emerald-600 text-slate-950 p-4 sm:p-5 flex items-center justify-between border-b-4 border-slate-950">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-400 app-border-sm flex items-center justify-center text-slate-950 font-black text-xl rounded-lg rotate-[2deg]">
              🏆
            </div>
            <div>
              <h3 className="font-black text-lg sm:text-xl tracking-tight uppercase">
                BADGES & COMPLIANCE ACHIEVEMENTS
              </h3>
              <p className="text-xs font-bold text-emerald-950">
                Unlocked {unlockedCount} of {allBadges.length} PDPL Mastery Badges
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-slate-950 font-bold app-border-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-slate-50 halftone-bg">
          {allBadges.map((badge) => {
            const isUnlocked = unlockedBadgeIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl app-border border-2 flex items-start space-x-3 transition-all ${
                  isUnlocked
                    ? 'bg-amber-50 border-amber-900 app-shadow-sm'
                    : 'bg-slate-100 border-slate-300 opacity-60 grayscale'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl app-border-sm flex items-center justify-center text-2xl flex-shrink-0 ${
                    isUnlocked ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-400'
                  }`}
                >
                  {isUnlocked ? badge.icon : <Lock className="w-5 h-5 text-slate-500" />}
                </div>

                <div>
                  <div className="flex items-center space-x-1.5">
                    <h4 className="font-extrabold text-xs sm:text-sm text-slate-900">
                      {badge.title}
                    </h4>
                    {isUnlocked && <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {badge.description}
                  </p>
                  <span className="inline-block mt-1 text-[9px] font-black uppercase tracking-wider bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                    {badge.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
