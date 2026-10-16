import React, { useState } from 'react';
import { UserProgress } from '../types';
import { achievementsList, Achievement } from '../data/achievementsData';
import { Award, Lock, CheckCircle2, Sparkles, Trophy } from 'lucide-react';

interface AchievementsProps {
  progress: UserProgress;
}

export const Achievements: React.FC<AchievementsProps> = ({ progress }) => {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const unlockedCount = achievementsList.filter(ach => ach.isUnlocked(progress)).length;
  const totalCount = achievementsList.length;
  const percent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="bg-white border-3 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-black pb-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-300 text-black px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase border-2 border-black shadow-[2px_2px_0_0_#000] mb-2">
            <Trophy className="w-3.5 h-3.5 text-black" /> Milestone Hall of Fame
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-neutral-900">
            Achievements & Badges
          </h2>
          <p className="text-neutral-600 text-sm mt-1">
            Unlock elite environmental badges by mastering quizzes, mini-games, and simulation chapters.
          </p>
        </div>

        <div className="bg-amber-50 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-300 border-2 border-black rounded-xl flex items-center justify-center text-2xl font-black shadow-[2px_2px_0_0_#000]">
            🏅
          </div>
          <div>
            <div className="text-xs font-black uppercase text-neutral-500">Unlocked Badges</div>
            <div className="text-xl font-black text-neutral-900">{unlockedCount} / {totalCount} ({percent}%)</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-neutral-200 h-4 border-2 border-black rounded-full overflow-hidden p-0.5">
        <div
          className="bg-yellow-400 h-full rounded-full transition-all duration-500 border-r border-black"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievementsList.map((ach) => {
          const unlocked = ach.isUnlocked(progress);

          return (
            <div
              key={ach.id}
              onClick={() => setSelectedAchievement(ach)}
              className={`group relative border-3 border-black rounded-2xl p-5 shadow-[5px_5px_0_0_#000] transition-all cursor-pointer flex flex-col justify-between ${
                unlocked
                  ? 'bg-gradient-to-br from-amber-50 to-yellow-100 hover:translate-x-1 hover:translate-y-1'
                  : 'bg-neutral-100 opacity-80 hover:opacity-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center text-2xl shadow-[2px_2px_0_0_#000] ${
                    unlocked ? 'bg-yellow-300' : 'bg-neutral-300 grayscale'
                  }`}>
                    {ach.icon}
                  </div>
                  {unlocked ? (
                    <span className="flex items-center gap-1 text-xs font-black text-emerald-800 bg-emerald-200 px-2 py-1 rounded-md border border-black shadow-[1px_1px_0_0_#000]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-neutral-600 bg-neutral-200 px-2 py-1 rounded-md border border-black">
                      <Lock className="w-3.5 h-3.5" /> Locked
                    </span>
                  )}
                </div>

                <h3 className={`text-lg font-black mb-1 ${unlocked ? 'text-neutral-900' : 'text-neutral-600'}`}>
                  {ach.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-dashed border-neutral-300 flex items-center justify-between text-xs font-bold text-neutral-500">
                <span className="capitalize">Type: {ach.category}</span>
                <span className="group-hover:text-black transition-colors">Details →</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievement Detail Modal */}
      {selectedAchievement && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 max-w-md w-full shadow-[10px_10px_0_0_#000] space-y-6 relative animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b-2 border-black pb-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-yellow-300 border-2 border-black rounded-2xl flex items-center justify-center text-3xl shadow-[3px_3px_0_0_#000]">
                  {selectedAchievement.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-neutral-900">{selectedAchievement.title}</h3>
                  <span className="text-xs font-bold uppercase bg-neutral-200 px-2.5 py-0.5 rounded border border-black">
                    {selectedAchievement.category} milestone
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedAchievement(null)}
                className="w-8 h-8 bg-neutral-100 hover:bg-red-200 border-2 border-black rounded-lg font-black flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-neutral-700 leading-relaxed">
                {selectedAchievement.description}
              </p>

              <div className={`p-4 rounded-xl border-2 border-black font-bold text-sm ${
                selectedAchievement.isUnlocked(progress)
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-amber-100 text-amber-900'
              }`}>
                {selectedAchievement.isUnlocked(progress)
                  ? '🎉 Status: UNLOCKED! Outstanding job on achieving this ISO 14001 milestone.'
                  : '🔒 Status: Locked. Keep progressing through simulation chapters and mini-games to unlock this badge!'}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSelectedAchievement(null)}
                className="w-full py-3 bg-black hover:bg-neutral-800 text-yellow-300 font-black border-3 border-black rounded-xl shadow-[4px_4px_0_0_#eab308] active:translate-x-1 active:translate-y-1 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
