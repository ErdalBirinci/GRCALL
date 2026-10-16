import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Award,
  X,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ChevronRight,
  User,
  Star,
  Flame,
} from 'lucide-react';
import {
  RANK_TIERS,
  getRankForScore,
  getNextRank,
  getLeaderboardEntries,
  RankTier,
} from '../data/rankingsData';
import { soundManager } from '../utils/audioUtils';
import { CharacterAvatar } from './CharacterAvatar';

interface RankingsModalProps {
  score: number;
  userName: string;
  onClose: () => void;
}

export const RankingsModal: React.FC<RankingsModalProps> = ({ score, userName, onClose }) => {
  const currentRank = getRankForScore(score);
  const { nextRank, pointsNeeded, progressPercent } = getNextRank(score);
  const leaderboard = getLeaderboardEntries(score, userName);

  return (
    <AnimatePresence>
      <motion.div
        key="rankings-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="rankings-card"
          initial={{ scale: 0.9, y: 35, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white border-4 border-black rounded-3xl shadow-[14px_14px_0px_0px_#FFD700] max-w-4xl w-full overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Header */}
          <div className="bg-yellow-400 p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-black">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-300 p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[3px_3px_0px_0px_#000]">
                <Trophy className="w-7 h-7 text-yellow-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-black text-white font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                    ISO 29151 RANKINGS & LEADERBOARD
                  </span>
                  <span className="bg-emerald-400 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                    LIVE AUDITOR TIERS
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-black mt-0.5">
                  Auditor Progression Ladder
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-white hover:bg-gray-100 p-2 rounded-2xl border-3 border-black text-black cursor-pointer shadow-[3px_3px_0px_0px_#000] self-end sm:self-auto"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current Rank Banner */}
          <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-4 sm:p-5 text-white border-b-3 border-black flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div
                className={`text-4xl p-3.5 rounded-2xl border-3 border-black ${currentRank.badgeBg} shadow-[4px_4px_0px_0px_#000] shrink-0`}
              >
                {currentRank.icon}
              </div>

              <div>
                <span className="text-[10px] font-black uppercase text-amber-300 tracking-wider block">
                  YOUR CURRENT AUDITOR RANK
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  <span>{currentRank.title}</span>
                  <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                </h3>
                <p className="text-xs font-bold text-gray-300 mt-1 max-w-md">
                  {currentRank.description}
                </p>
              </div>
            </div>

            {/* Score & Next Rank Progress */}
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-3.5 w-full md:w-72 text-center space-y-2">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-gray-300 uppercase">Total Score</span>
                <span className="text-yellow-300 text-base">{score} PTS</span>
              </div>

              {nextRank ? (
                <div>
                  <div className="flex items-center justify-between text-[10px] font-black text-gray-300 mb-1">
                    <span>Next: {nextRank.title}</span>
                    <span className="text-amber-300">+{pointsNeeded} pts needed</span>
                  </div>
                  <div className="h-3 bg-black/40 rounded-full border border-black p-0.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-yellow-400 to-amber-300 rounded-full"
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-amber-400 text-black text-xs font-black p-2 rounded-xl border border-black shadow-[2px_2px_0px_0px_#000]">
                  👑 APEX RANK ACHIEVED!
                </div>
              )}
            </div>
          </div>

          {/* Main Grid: Rank Tiers vs Global Leaderboard */}
          <div className="p-4 sm:p-6 bg-slate-100 overflow-y-auto space-y-6 flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column: All Rank Tiers */}
              <div className="space-y-3">
                <h3 className="text-sm font-black uppercase text-gray-800 flex items-center gap-2">
                  <Award className="w-4 h-4 text-purple-600" />
                  All Auditor Rank Tiers
                </h3>

                <div className="space-y-2.5">
                  {RANK_TIERS.map((tier) => {
                    const isUnlocked = score >= tier.minScore;
                    const isCurrent = currentRank.id === tier.id;

                    return (
                      <div
                        key={tier.id}
                        className={`border-3 border-black rounded-2xl p-3 flex items-center justify-between gap-3 transition-all ${
                          isCurrent
                            ? `${tier.badgeBg} shadow-[4px_4px_0px_0px_#000] scale-[1.02]`
                            : isUnlocked
                            ? 'bg-white opacity-90'
                            : 'bg-gray-200 border-gray-400 opacity-60 grayscale-[30%]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl p-2 rounded-xl bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] shrink-0">
                            {tier.icon}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className={`text-sm font-black ${isCurrent ? tier.textColor : 'text-black'}`}>
                                {tier.title}
                              </h4>
                              {isCurrent && (
                                <span className="bg-black text-yellow-300 font-black text-[8px] px-1.5 py-0.5 rounded uppercase">
                                  YOU ARE HERE
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-bold text-gray-700 line-clamp-1">
                              {tier.description}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-black bg-white px-2.5 py-1 rounded-lg border border-black shadow-[1px_1px_0px_0px_#000] block">
                            {tier.minScore} PTS
                          </span>
                          {isUnlocked ? (
                            <span className="text-[9px] font-black text-emerald-700 flex items-center justify-end gap-0.5 mt-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Unlocked
                            </span>
                          ) : (
                            <span className="text-[9px] font-black text-gray-500 flex items-center justify-end gap-0.5 mt-1">
                              <Lock className="w-3 h-3 text-gray-500" /> Locked
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Global ISO Leaderboard */}
              <div className="space-y-3">
                <h3 className="text-sm font-black uppercase text-gray-800 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  ISO Champions Leaderboard
                </h3>

                <div className="bg-white border-3 border-black rounded-2xl p-3 sm:p-4 shadow-[4px_4px_0px_0px_#000] space-y-2.5">
                  <p className="text-xs font-bold text-gray-600 border-b border-black/10 pb-2">
                    Compete against Nova Corp ISO auditors and elevate your compliance status!
                  </p>

                  <div className="space-y-2">
                    {leaderboard.map((entry) => (
                      <div
                        key={entry.name}
                        className={`border-2 border-black rounded-xl p-2.5 flex items-center justify-between gap-3 ${
                          entry.isUser
                            ? 'bg-amber-300 shadow-[3px_3px_0px_0px_#000] font-black'
                            : 'bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {/* Rank Position Badge */}
                          <div
                            className={`w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center font-black text-xs shadow-[1px_1px_0px_0px_#000] ${
                              entry.rankPosition === 1
                                ? 'bg-yellow-400 text-black'
                                : entry.rankPosition === 2
                                ? 'bg-slate-300 text-black'
                                : entry.rankPosition === 3
                                ? 'bg-amber-600 text-white'
                                : 'bg-white text-gray-800'
                            }`}
                          >
                            #{entry.rankPosition}
                          </div>

                          {/* Character / User Info */}
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm">{entry.avatarIcon}</span>
                              <span className="text-xs font-black text-black">
                                {entry.name} {entry.isUser && '(YOU)'}
                              </span>
                            </div>
                            <span className="text-[10px] font-extrabold text-gray-600 block">
                              {entry.title}
                            </span>
                          </div>
                        </div>

                        {/* Score */}
                        <div className="text-right">
                          <span className="text-xs font-black text-purple-900 bg-white px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                            {entry.score} PTS
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t-4 border-black flex items-center justify-between">
            <span className="text-xs font-black text-gray-700 flex items-center gap-1">
              <Zap className="w-4 h-4 text-amber-500" />
              Complete scenario choices & minigames to boost your auditor score!
            </span>

            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="bg-black hover:bg-gray-800 text-yellow-300 font-black text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              CLOSE RANKINGS
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
