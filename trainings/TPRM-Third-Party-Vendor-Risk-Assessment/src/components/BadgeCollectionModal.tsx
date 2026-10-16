import React from 'react';
import { Award, Lock, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/badgeDefinitions';
import { GameState } from '../types';

interface BadgeCollectionModalProps {
  isOpen: boolean;
  gameState: GameState;
  onClose: () => void;
}

export const BadgeCollectionModal: React.FC<BadgeCollectionModalProps> = ({
  isOpen,
  gameState,
  onClose,
}) => {
  if (!isOpen) return null;

  const earnedBadgeIds = new Set(gameState.badges || []);
  const totalBadges = BADGE_DEFINITIONS.length;
  const earnedCount = BADGE_DEFINITIONS.filter((b) => earnedBadgeIds.has(b.id)).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs">
      <div className="bg-amber-50 border-8 border-black rounded-3xl p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-2xl flex items-center justify-center text-2xl shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              🏆
            </div>
            <div>
              <span className="px-2 py-0.5 bg-black text-yellow-300 font-mono font-black text-[10px] uppercase rounded">
                TPRM SPECIALIST ACHIEVEMENTS
              </span>
              <h2 className="text-2xl font-black uppercase text-black tracking-tight leading-none mt-0.5">
                Title Badges & Trophy Case
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-black text-white rounded-xl border-2 border-black font-black text-xs hover:bg-zinc-800 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Badge Progress Stats Bar */}
        <div className="bg-white p-4 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs font-black uppercase text-zinc-500">Unlocked Titles Progress</div>
            <div className="text-xl font-black text-black font-mono">
              {earnedCount} / {totalBadges} Badges Earned
            </div>
          </div>

          <div className="w-full sm:w-1/2 space-y-1">
            <div className="w-full bg-zinc-200 h-4 rounded-full border-2 border-black overflow-hidden p-0.5">
              <div
                className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                style={{ width: `${(earnedCount / totalBadges) * 100}%` }}
              />
            </div>
            <div className="text-[10px] font-mono font-bold text-zinc-600 text-right">
              {Math.round((earnedCount / totalBadges) * 100)}% Complete
            </div>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BADGE_DEFINITIONS.map((b) => {
            const isUnlocked = earnedBadgeIds.has(b.id);

            return (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border-4 border-black transition-all space-y-2 flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-white shadow-[5px_5px_0_0_rgba(0,0,0,1)]'
                    : 'bg-zinc-100 opacity-75 shadow-[2px_2px_0_0_rgba(0,0,0,0.5)] grayscale-50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                        isUnlocked ? b.badgeBg : 'bg-zinc-300 text-zinc-600'
                      }`}>
                        {isUnlocked ? b.icon : '🔒'}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-black uppercase bg-black text-white px-1.5 py-0.2 rounded inline-block">
                          {b.moduleName}
                        </span>
                        <h3 className="font-black text-base uppercase text-black leading-tight">
                          {b.title}
                        </h3>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-black border uppercase shrink-0 ${
                      isUnlocked
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-500'
                        : 'bg-zinc-200 text-zinc-600 border-zinc-400'
                    }`}>
                      {isUnlocked ? 'UNLOCKED ✓' : 'LOCKED'}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-zinc-700 leading-snug">
                    {b.description}
                  </p>
                </div>

                <div className={`p-2 rounded-xl border text-[11px] font-mono font-bold flex items-center gap-2 ${
                  isUnlocked
                    ? 'bg-emerald-50 text-emerald-950 border-emerald-400'
                    : 'bg-amber-100/60 text-zinc-800 border-amber-300'
                }`}>
                  {isUnlocked ? (
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  ) : (
                    <Lock size={16} className="text-amber-700 shrink-0" />
                  )}
                  <span>Target: {b.thresholdDescription}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="bg-yellow-100 p-3 rounded-xl border-2 border-black text-center text-xs font-bold text-black">
          💡 <strong>Tip:</strong> Maintain a high Security Score (≥ 75-80%) and audit thoroughly across each module to earn all 8 Title Badges!
        </div>

      </div>
    </div>
  );
};
