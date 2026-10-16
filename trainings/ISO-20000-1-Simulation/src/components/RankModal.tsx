import React from 'react';
import { UserProgress } from '../types';
import { getUserRankInfo, RANK_LEVELS } from '../utils/rankUtils';
import { Trophy, Award, CheckCircle2, Lock, Sparkles, ShieldCheck, Swords, BookOpen, Flame, ArrowRight } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onClose: () => void;
}

export const RankModal: React.FC<Props> = ({ progress, onClose }) => {
  const rankInfo = getUserRankInfo(progress);
  const { currentRank, nextRank, totalXp, levelProgressPercent } = rankInfo;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white border-4 border-black rounded-3xl max-w-2xl w-full p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative my-8 overflow-hidden space-y-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-3 rounded-2xl border-2 border-black text-black shadow-pop-sm shrink-0">
              <Trophy className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-400 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  Progression System
                </span>
                <span className="text-xs font-black text-gray-600">Level {currentRank.level} Auditor</span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-black leading-tight">
                ISO Auditor Progression Rank
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-black font-black text-xs border-2 border-black px-3 py-1.5 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5"
          >
            ✕ Close
          </button>
        </div>

        {/* Current Rank Showcase Banner */}
        <div className="bg-slate-900 border-4 border-black rounded-2xl p-5 text-white shadow-pop relative overflow-hidden space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl bg-slate-800 p-3 rounded-2xl border-2 border-slate-700 shadow-inner shrink-0">
                {currentRank.icon}
              </div>
              <div>
                <span className={`inline-block text-[10px] font-black px-2.5 py-0.5 rounded border border-black uppercase mb-1 ${currentRank.badgeBg}`}>
                  Level {currentRank.level} Rank
                </span>
                <h3 className="text-xl md:text-2xl font-black text-yellow-300">
                  {currentRank.title}
                </h3>
                <p className="text-xs text-slate-300 font-medium mt-1 leading-relaxed">
                  {currentRank.description}
                </p>
              </div>
            </div>

            {/* Total XP Badge */}
            <div className="bg-slate-800 border-2 border-slate-700 px-4 py-3 rounded-xl text-center shrink-0 w-full md:w-auto">
              <span className="text-[10px] font-black text-slate-400 uppercase block">Cumulative XP</span>
              <span className="text-2xl font-black text-yellow-400">{totalXp} <span className="text-xs text-slate-300 font-bold">XP</span></span>
            </div>
          </div>

          {/* XP Progress Bar to Next Level */}
          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-300">
                Progress to Level {nextRank ? nextRank.level : currentRank.level} ({nextRank ? nextRank.shortTitle : 'Max Rank Achieved'})
              </span>
              <span className="text-yellow-400 font-black">
                {nextRank ? `${totalXp} / ${nextRank.minXp} XP (${levelProgressPercent}%)` : '100% (MAX RANK)'}
              </span>
            </div>

            <div className="w-full bg-slate-800 h-4 rounded-full border-2 border-slate-700 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 transition-all duration-500 rounded-full"
                style={{ width: `${levelProgressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* XP Source Breakdown Stats */}
        <div className="bg-yellow-50 border-3 border-black p-4 rounded-2xl shadow-pop-sm space-y-3">
          <h4 className="font-black text-xs uppercase tracking-wider text-black flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Cumulative XP Breakdown</span>
          </h4>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-white border-2 border-black p-2.5 rounded-xl text-center shadow-pop-sm">
              <BookOpen className="w-4 h-4 text-cyan-600 mx-auto mb-1" />
              <span className="text-[10px] font-black text-gray-500 block uppercase">Chapters</span>
              <span className="font-black text-black">{rankInfo.chaptersCompletedCount} / 10</span>
            </div>

            <div className="bg-white border-2 border-black p-2.5 rounded-xl text-center shadow-pop-sm">
              <Swords className="w-4 h-4 text-red-600 mx-auto mb-1" />
              <span className="text-[10px] font-black text-gray-500 block uppercase">Boss Battles</span>
              <span className="font-black text-black">{rankInfo.bossBattlesWonCount} / 4 Won</span>
            </div>

            <div className="bg-white border-2 border-black p-2.5 rounded-xl text-center shadow-pop-sm">
              <Award className="w-4 h-4 text-purple-600 mx-auto mb-1" />
              <span className="text-[10px] font-black text-gray-500 block uppercase">Badges</span>
              <span className="font-black text-black">{rankInfo.badgesUnlockedCount} Unlocked</span>
            </div>

            <div className="bg-white border-2 border-black p-2.5 rounded-xl text-center shadow-pop-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <span className="text-[10px] font-black text-gray-500 block uppercase">Audit Score</span>
              <span className="font-black text-black">{progress.auditReadiness}/100</span>
            </div>
          </div>
        </div>

        {/* Full Rank Ladder List */}
        <div className="space-y-3">
          <h4 className="font-black text-xs uppercase tracking-wider text-black flex items-center gap-2 border-b-2 border-black pb-2">
            <Trophy className="w-4 h-4 text-yellow-600" />
            <span>ISO Auditor Progression Ladder</span>
          </h4>

          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {RANK_LEVELS.map((rank) => {
              const isCurrent = rank.level === currentRank.level;
              const isUnlocked = totalXp >= rank.minXp;

              return (
                <div
                  key={rank.level}
                  className={`p-3.5 rounded-2xl border-3 transition-all flex items-center justify-between gap-3 shadow-pop-sm ${
                    isCurrent
                      ? 'bg-yellow-300 border-black ring-2 ring-black'
                      : isUnlocked
                      ? 'bg-emerald-50 border-black'
                      : 'bg-gray-100 border-gray-400 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{rank.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black px-2 py-0.2 rounded border border-black uppercase ${rank.badgeBg}`}>
                          Level {rank.level}
                        </span>
                        <h5 className="font-black text-xs md:text-sm text-black">{rank.title}</h5>
                      </div>
                      <p className="text-[11px] font-medium text-gray-700 mt-0.5">{rank.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-black text-black block">{rank.minXp} XP</span>
                    {isCurrent ? (
                      <span className="bg-black text-yellow-300 text-[9px] font-black px-2 py-0.5 rounded border border-black uppercase inline-block mt-0.5">
                        Active Rank
                      </span>
                    ) : isUnlocked ? (
                      <span className="text-emerald-700 font-black text-[10px] flex items-center justify-end gap-1 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" /> Unlocked
                      </span>
                    ) : (
                      <span className="text-gray-500 font-bold text-[10px] flex items-center justify-end gap-1 mt-0.5">
                        <Lock className="w-3 h-3 text-gray-500" /> Locked
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
