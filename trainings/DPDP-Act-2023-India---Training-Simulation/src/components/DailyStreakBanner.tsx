import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Trophy, Sparkles, Check, FastForward, Info, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { UserProgress } from '../types';
import { calculateStreakBonus } from '../utils/streak';
import { comicAudio } from '../utils/audio';

interface DailyStreakBannerProps {
  progress: UserProgress;
  onSimulateNextDay: () => void;
  streakNotification: string | null;
}

export const DailyStreakBanner: React.FC<DailyStreakBannerProps> = ({
  progress,
  onSimulateNextDay,
  streakNotification,
}) => {
  const [showRules, setShowRules] = useState(false);

  const streakCount = progress.streakCount || 1;
  const longestStreak = progress.longestStreak || streakCount;
  const todayBonus = progress.todayBonusAwarded || calculateStreakBonus(streakCount);

  // 7-day reward schedule
  const days = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div className="bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-300 border-4 border-black p-5 md:p-6 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden space-y-4">
      {/* Background Visual Texture / Flame Accent */}
      <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
        <Flame className="w-48 h-48 text-black fill-current" />
      </div>

      {/* Notification Toast if bonus was awarded */}
      {streakNotification && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-black text-yellow-300 border-2 border-black font-black text-xs md:text-sm px-4 py-2 rounded-xl shadow-[3px_3px_0_0_rgba(255,255,255,1)] flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
          <span>{streakNotification}</span>
        </motion.div>
      )}

      {/* Top Main Row: Streak Badge & Info */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: Flame Icon + Streak Counter */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-orange-500 border-3 border-black flex items-center justify-center shadow-[3px_3px_0_0_rgba(0,0,0,1)] relative group">
            <Flame className="w-8 h-8 md:w-10 md:h-10 text-yellow-200 fill-current animate-bounce" />
            <div className="absolute -top-2 -right-2 bg-black text-yellow-300 font-black text-[10px] px-1.5 py-0.5 rounded border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
              ACTIVE
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-2xl md:text-3xl text-black uppercase tracking-tight flex items-center gap-1.5">
                {streakCount} Day Streak
              </span>
              <span className="bg-black text-orange-400 font-black text-xs px-2.5 py-0.5 rounded-full border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                🔥 Hot
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold text-slate-900 mt-0.5">
              <span>Best: <strong className="font-extrabold text-black">{longestStreak} Days</strong></span>
              <span>•</span>
              <span className="text-emerald-900 bg-emerald-200/80 px-2 py-0.5 rounded border border-emerald-900 font-black">
                +{todayBonus} XP Claimed Today
              </span>
            </div>
          </div>
        </div>

        {/* Right: Simulation Tester Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              comicAudio.playPop();
              onSimulateNextDay();
            }}
            className="bg-black hover:bg-slate-900 text-yellow-300 font-black text-xs md:text-sm uppercase px-4 py-2.5 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2 active:translate-y-0.5"
            title="Simulate returning tomorrow to test streak continuation & bonus XP accumulation"
          >
            <FastForward className="w-4 h-4 text-orange-400 animate-pulse" />
            <span>Simulate Next Day (+1 Day Return)</span>
          </button>

          <button
            onClick={() => {
              comicAudio.playPop();
              setShowRules(!showRules);
            }}
            className="p-2.5 bg-white hover:bg-yellow-100 text-black rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer"
            title="Streak Rules & Rewards breakdown"
          >
            {showRules ? <ChevronUp className="w-5 h-5" /> : <Info className="w-5 h-5 text-black" />}
          </button>
        </div>
      </div>

      {/* 7-Day Reward Progress Visual Bar */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-xs font-black text-black uppercase">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-black" />
            7-Day Simulation Mastery Track
          </span>
          <span className="text-[11px] text-slate-800">
            Day 7 = 150 XP Mega Reward!
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 md:gap-2">
          {days.map((dayNum) => {
            const isPassed = dayNum < streakCount;
            const isCurrent = dayNum === streakCount;
            const xpReward = calculateStreakBonus(dayNum);

            return (
              <div
                key={dayNum}
                className={`flex flex-col items-center justify-between p-1.5 md:p-2 rounded-xl border-2 border-black text-center transition-all ${
                  isCurrent
                    ? 'bg-yellow-300 border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] scale-105 z-10'
                    : isPassed
                    ? 'bg-amber-200 border-black opacity-90'
                    : 'bg-white/80 border-slate-400 text-slate-500'
                }`}
              >
                <span className="text-[10px] md:text-xs font-black uppercase tracking-tight text-black">
                  Day {dayNum}
                </span>

                <div className="my-1">
                  {isPassed ? (
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-emerald-500 border border-black flex items-center justify-center text-white">
                      <Check className="w-3.5 h-3.5 font-bold" />
                    </div>
                  ) : isCurrent ? (
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-orange-500 border border-black flex items-center justify-center text-yellow-200 animate-pulse">
                      <Flame className="w-3.5 h-3.5 fill-current" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-slate-200 border border-slate-400 flex items-center justify-center text-slate-400 font-bold text-[10px]">
                      {dayNum}
                    </div>
                  )}
                </div>

                <span
                  className={`text-[9px] md:text-[11px] font-black ${
                    isCurrent
                      ? 'text-black bg-orange-400 px-1 rounded border border-black'
                      : isPassed
                      ? 'text-slate-800'
                      : 'text-slate-500'
                  }`}
                >
                  +{xpReward} XP
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rules & Rewards Explanation Drawer */}
      <AnimatePresence>
        {showRules && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t-2 border-black pt-3 space-y-2 text-xs text-slate-900 font-medium"
          >
            <div className="bg-white/90 p-3.5 rounded-xl border-2 border-black space-y-2">
              <h4 className="font-black text-sm uppercase text-black flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-600" />
                How the DPDP Act Simulation Daily Streak Works
              </h4>
              <p className="leading-relaxed text-slate-800 font-semibold">
                Returning to the simulation every day builds statutory retention of the 44 sections of the DPDP Act 2023. Higher streaks yield increasing compliance XP rewards!
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-1 font-bold text-[11px]">
                <div className="bg-amber-100 p-2 rounded-lg border border-black">
                  <div className="text-black font-black uppercase">Day 1 Return</div>
                  <div className="text-amber-900">+50 XP Bonus</div>
                </div>
                <div className="bg-orange-100 p-2 rounded-lg border border-black">
                  <div className="text-black font-black uppercase">Day 2 - Day 6</div>
                  <div className="text-orange-900">+65 XP to +125 XP</div>
                </div>
                <div className="bg-yellow-200 p-2 rounded-lg border border-black">
                  <div className="text-black font-black uppercase">Day 7+ Mega</div>
                  <div className="text-yellow-900">+150 XP Daily</div>
                </div>
                <div className="bg-purple-100 p-2 rounded-lg border border-black">
                  <div className="text-black font-black uppercase">Missing a Day</div>
                  <div className="text-purple-900">Resets to Day 1</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
