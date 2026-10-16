import React from 'react';
import { StreakData, STREAK_BADGES, StreakBadge, saveStreakData } from '../utils/streakManager';
import { soundFx } from '../utils/audioSynth';

interface StudyStreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakData: StreakData;
  setStreakData: React.Dispatch<React.SetStateAction<StreakData>>;
  onAwardXp: (amount: number) => void;
  dailyBonusXpToClaim?: number;
}

export const StudyStreakModal: React.FC<StudyStreakModalProps> = ({
  isOpen,
  onClose,
  streakData,
  setStreakData,
  onAwardXp,
  dailyBonusXpToClaim = 0,
}) => {
  if (!isOpen) return null;

  const handleClaimMilestone = (badge: StreakBadge) => {
    if (streakData.claimedMilestones.includes(badge.daysRequired)) return;

    soundFx.playFanfare();
    onAwardXp(badge.xpBonus);

    const updated: StreakData = {
      ...streakData,
      claimedMilestones: [...streakData.claimedMilestones, badge.daysRequired],
    };
    setStreakData(updated);
    saveStreakData(updated);
  };

  // Generate last 7 days check-in dots
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    const isCheckedIn = streakData.history.includes(dateStr);
    const isToday = i === 6;

    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

    return { dateStr, isCheckedIn, isToday, dayName, dayNum: d.getDate() };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto pointer-events-auto">
      {/* Backdrop */}
      <div
        onClick={() => {
          soundFx.playPop();
          onClose();
        }}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Main Lead Container */}
      <div className="relative bg-white border-4 border-black rounded-3xl p-5 sm:p-8 max-w-xl w-full shadow-bold-xl z-10 overflow-hidden bg-halftone animate-scale-up">
        {/* Header Burst */}
        <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 border-4 border-black rounded-2xl p-4 mb-5 text-center shadow-bold-md relative overflow-hidden">
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="absolute top-2 right-2 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>

          <div className="inline-block bg-rose-500 text-white border-2 border-black px-3 py-0.5 rounded-full font-bebas text-xs font-bold uppercase tracking-wider mb-1 animate-pulse">
            🔥 CONTINUOUS COMPLIANCE TRACKER
          </div>

          <h2 className="font-bangers text-3xl sm:text-4xl text-black tracking-wide leading-tight uppercase flex items-center justify-center gap-2">
            <span>🔥</span>
            <span>{streakData.currentStreak}-DAY STUDY STREAK!</span>
          </h2>

          <p className="font-body font-bold text-xs sm:text-sm text-slate-800 mt-1">
            Log in daily to maintain your streak, sharpen your ISO 27017/27018 audit reflexes, and earn bonus XP!
          </p>
        </div>

        {/* Daily Bonus Claim Banner */}
        {dailyBonusXpToClaim > 0 && (
          <div className="bg-emerald-300 border-3 border-black rounded-2xl p-3.5 mb-5 shadow-bold flex items-center justify-between gap-3 animate-bounce">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🎁</span>
              <div>
                <h4 className="font-bangers text-lg text-black leading-tight">
                  DAILY STREAK BONUS READY!
                </h4>
                <p className="font-body text-xs font-bold text-slate-900">
                  Daily login check-in granted you +{dailyBonusXpToClaim} XP!
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                soundFx.playFanfare();
                onAwardXp(dailyBonusXpToClaim);
              }}
              className="font-bangers text-base bg-yellow-300 hover:bg-yellow-200 text-black border-2 border-black px-3 py-1.5 rounded-xl shadow-bold-sm shrink-0 cursor-pointer"
            >
              Claim +{dailyBonusXpToClaim} XP! ⭐
            </button>
          </div>
        )}

        {/* 7-Day Visual Activity Tracker */}
        <div className="bg-amber-50 border-3 border-black rounded-2xl p-4 mb-5 shadow-bold-md">
          <div className="flex items-center justify-between mb-3 border-b-2 border-black/10 pb-1.5">
            <span className="font-bebas text-sm font-bold text-slate-800 uppercase flex items-center gap-1.5">
              <span>📅</span> RECENT 7-DAY CHECK-IN LOG
            </span>
            <span className="font-body text-xs font-bold text-rose-700 bg-yellow-200 border border-black px-2 py-0.5 rounded">
              Active Streak: {streakData.currentStreak} Days
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center">
            {last7Days.map((day, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-xl border-2 border-black flex flex-col items-center justify-between transition-all ${
                  day.isCheckedIn
                    ? 'bg-amber-300 text-black shadow-bold-sm font-bold scale-105'
                    : 'bg-white text-slate-400 opacity-60'
                } ${day.isToday ? 'ring-2 ring-rose-600' : ''}`}
              >
                <span className="font-bebas text-xs">{day.dayName}</span>
                <span className="text-lg my-1">{day.isCheckedIn ? '🔥' : '⚪'}</span>
                <span className="font-body text-[10px] font-bold">{day.dayNum}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Streak Badges & Milestone Rewards List */}
        <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-1">
          <span className="font-bebas text-sm font-bold text-slate-800 uppercase block">
            🏆 UNLOCKED STREAK BADGES & BONUS REWARDS:
          </span>

          {STREAK_BADGES.map((badge) => {
            const isUnlocked = streakData.currentStreak >= badge.daysRequired;
            const isClaimed = streakData.claimedMilestones.includes(badge.daysRequired);

            return (
              <div
                key={badge.id}
                className={`p-3 rounded-2xl border-3 border-black shadow-bold-sm flex items-center justify-between gap-3 transition-all ${
                  isUnlocked ? badge.color : 'bg-slate-100 text-slate-400 border-slate-300 opacity-70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-3xl ${isUnlocked ? 'animate-pulse' : 'filter grayscale'}`}>
                    {badge.icon}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bangers text-lg text-black leading-none">
                        {badge.title}
                      </h4>
                      <span className="font-bebas text-xs bg-black text-white px-1.5 py-0.2 rounded font-bold">
                        {badge.daysRequired} Days
                      </span>
                    </div>
                    <p className="font-body text-xs font-bold leading-tight mt-0.5">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  {isUnlocked ? (
                    isClaimed ? (
                      <span className="font-bebas text-xs bg-emerald-500 text-white border border-black px-2 py-1 rounded-lg font-bold">
                        ✓ Claimed
                      </span>
                    ) : (
                      <button
                        onClick={() => handleClaimMilestone(badge)}
                        className="font-bangers text-xs sm:text-sm bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black px-2.5 py-1 rounded-xl shadow-bold-sm transition-transform active:scale-95 cursor-pointer animate-pulse"
                      >
                        Claim +{badge.xpBonus} XP! ⭐
                      </button>
                    )
                  ) : (
                    <span className="font-bebas text-xs bg-slate-200 text-slate-600 border border-slate-400 px-2 py-0.5 rounded font-bold">
                      🔒 Locked ({badge.daysRequired - streakData.currentStreak} days left)
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t-3 border-black pt-4">
          <span className="font-body text-xs font-bold text-slate-700">
            💡 Tip: Visit every 24 hours to keep your flame burning!
          </span>
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="font-bangers text-xl bg-cyan-400 hover:bg-cyan-300 text-black border-3 border-black px-6 py-2 rounded-xl shadow-bold transition-transform active:scale-95 cursor-pointer"
          >
            Keep Auditing! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};
