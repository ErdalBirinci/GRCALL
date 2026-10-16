import React from 'react';
import { Badge, UserProgress } from '../types';
import { soundFx } from '../utils/sound';
import { Award, Lock, CheckCircle2, ShieldCheck, X, Sparkles } from 'lucide-react';

interface BadgesModalProps {
  userProgress: UserProgress;
  onClose: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ userProgress, onClose }) => {
  const unlockedCount = userProgress.badges.filter((b) => b.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative animate-fade-in">
        {/* Header */}
        <div className="bg-yellow-400 border-b-3 border-black p-4 sm:p-5 sticky top-0 z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-amber-500 border-2 border-black rounded-xl shadow-md flex items-center justify-center text-white">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bangers text-2xl sm:text-3xl text-black tracking-wide uppercase">
                  RESILIENCE HERO TROPHY CASE
                </h2>
                <span className="bg-black text-yellow-300 font-bangers text-xs px-2 py-0.5 rounded uppercase">
                  {unlockedCount} / {userProgress.badges.length} UNLOCKED
                </span>
              </div>
              <p className="text-xs font-bold text-slate-800">
                Earn ISO badges by completing scenario episodes, BIA lab tools, and the Lead Implementer exam.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.pop();
              onClose();
            }}
            className="p-2 bg-white hover:bg-red-100 text-black border-2 border-black rounded-lg shadow-md font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {userProgress.badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-xl border-3 border-black shadow-md flex items-start gap-4 transition ${
                badge.unlocked
                  ? 'bg-white hover:bg-yellow-50 text-slate-900'
                  : 'bg-slate-100 opacity-60 text-slate-500 grayscale'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl border-2 border-black flex items-center justify-center shrink-0 shadow-md ${
                  badge.unlocked ? 'bg-yellow-400 text-black' : 'bg-slate-300 text-slate-500'
                }`}
              >
                {badge.unlocked ? (
                  <Sparkles className="w-8 h-8 text-amber-900" />
                ) : (
                  <Lock className="w-6 h-6" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bangers text-lg text-black leading-tight">
                    {badge.title}
                  </h4>
                  {badge.unlocked && (
                    <span className="bg-emerald-300 text-black font-bold text-[10px] px-2 py-0.5 rounded border border-black uppercase flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-800" /> Earned
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-600 mt-1 leading-normal">
                  {badge.description}
                </p>
                {badge.unlockedAt && (
                  <span className="inline-block mt-2 text-[10px] text-emerald-800 font-mono font-bold">
                    Unlocked: {badge.unlockedAt}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black p-4 flex justify-between items-center">
          <span className="font-sans font-bold text-xs text-slate-600">
            Total Score: {userProgress.totalPoints} PTS
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-base rounded-lg border-2 border-black shadow-md"
          >
            CLOSE TROPHY CASE
          </button>
        </div>
      </div>
    </div>
  );
};
