import React from 'react';
import { Achievement } from '../types';
import { soundFx } from '../utils/audioSynth';

interface AchievementsModalProps {
  achievements: Achievement[];
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  achievements,
  onClose,
}) => {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-bold-xl overflow-hidden">
        {/* Header */}
        <div className="bg-yellow-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-bounce">🏆</span>
            <div>
              <h2 className="font-bangers text-2xl md:text-3xl text-black tracking-wide uppercase">
                Trophy Room & Badges
              </h2>
              <p className="font-body font-bold text-xs text-slate-800">
                Unlocked {unlockedCount} of {achievements.length} Badges
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="bg-rose-500 text-white border-2 border-black h-9 w-9 rounded-lg font-bangers text-lg shadow-bold-sm flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-4 md:p-6 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`border-3 border-black rounded-xl p-4 transition-all shadow-bold-sm flex items-start gap-3 ${
                ach.unlocked
                  ? 'bg-white border-emerald-600'
                  : 'bg-slate-100 opacity-60 grayscale'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full border-2 border-black flex items-center justify-center text-2xl shrink-0 ${
                  ach.unlocked ? 'bg-yellow-300 shadow-bold-sm' : 'bg-slate-300'
                }`}
              >
                {ach.icon}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bangers text-lg text-black leading-none">
                    {ach.title}
                  </h4>
                  {ach.unlocked && (
                    <span className="font-bebas text-[10px] bg-emerald-400 border border-black px-1.5 py-0.2 rounded font-bold">
                      UNLOCKED
                    </span>
                  )}
                </div>

                <p className="font-body text-xs text-slate-700">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
