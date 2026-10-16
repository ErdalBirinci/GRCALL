import React from 'react';
import { INITIAL_ACHIEVEMENTS } from '../data/glossaryData';
import { X, Award, CheckCircle2, Lock } from 'lucide-react';

interface AchievementsModalProps {
  unlockedIds: string[];
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  unlockedIds,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-white border-4 border-black rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 border-2 border-black"
        >
          <X className="w-5 h-5 text-slate-800" />
        </button>

        <div className="flex items-center gap-3 border-b-2 border-black pb-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-600 border-2 border-black flex items-center justify-center text-white">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 uppercase">
              COMPLIANCE BADGES & ACHIEVEMENTS
            </h2>
            <p className="text-xs text-slate-600 font-bold">
              Unlocked {unlockedIds.length} of {INITIAL_ACHIEVEMENTS.length} milestones
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INITIAL_ACHIEVEMENTS.map((ach) => {
            const isUnlocked = unlockedIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border-3 border-black flex items-start gap-3 transition-all ${
                  isUnlocked
                    ? 'bg-yellow-200 shadow-[3px_3px_0_0_rgba(0,0,0,1)]'
                    : 'bg-slate-100 opacity-60'
                }`}
              >
                <div className="text-2xl shrink-0 p-1.5 bg-white border-2 border-black rounded-xl">
                  {ach.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-xs text-slate-900">{ach.title}</span>
                    {isUnlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight mt-0.5">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
