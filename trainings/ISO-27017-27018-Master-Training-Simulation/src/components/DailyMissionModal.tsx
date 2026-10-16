import React, { useState } from 'react';
import { IsoControl } from '../types';
import { DailyMissionState, completeDailyMission } from '../utils/dailyMissionManager';
import { soundFx } from '../utils/audioSynth';

interface DailyMissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  missionData: { mission: DailyMissionState; control: IsoControl };
  onClaimXp: (amount: number) => void;
  onOpenHandbookControl: (code: string) => void;
}

export const DailyMissionModal: React.FC<DailyMissionModalProps> = ({
  isOpen,
  onClose,
  missionData,
  onClaimXp,
  onOpenHandbookControl,
}) => {
  const [currentMission, setCurrentMission] = useState<DailyMissionState>(missionData.mission);
  const [isJustClaimed, setIsJustClaimed] = useState(false);

  if (!isOpen) return null;

  const { control } = missionData;
  const isCompleted = currentMission.completed;

  const handleClaimReward = () => {
    if (isCompleted) return;

    soundFx.playFanfare();
    const { mission: updated } = completeDailyMission();
    setCurrentMission(updated);
    onClaimXp(updated.xpReward);
    setIsJustClaimed(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto pointer-events-auto">
      {/* Backdrop */}
      <div
        onClick={() => {
          soundFx.playPop();
          onClose();
        }}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Main Comic/Pop Card */}
      <div className="relative bg-white border-4 border-black rounded-3xl p-5 sm:p-8 max-w-2xl w-full shadow-bold-xl z-10 overflow-hidden bg-halftone animate-scale-up">
        {/* Header Burst */}
        <div className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 border-4 border-black rounded-2xl p-4 mb-5 text-center shadow-bold-md relative">
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="absolute top-2 right-2 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>

          <div className="inline-block bg-black text-white px-3 py-0.5 rounded-full font-bebas text-xs font-bold uppercase tracking-wider mb-1">
            🎯 DAILY RESEARCH MISSION
          </div>

          <h2 className="font-bangers text-3xl sm:text-4xl text-black tracking-wide leading-tight uppercase">
            TODAY'S ISO CLAUSE CHALLENGE
          </h2>

          <p className="font-body font-bold text-xs sm:text-sm text-slate-900 mt-1 max-w-md mx-auto">
            Research today's featured ISO clause in the handbook, learn its key auditor takeaways, and claim daily bonus XP!
          </p>

          <div className="mt-3 inline-flex items-center gap-2 bg-white border-2 border-black px-3 py-1 rounded-xl shadow-bold-sm">
            <span className="text-xl">⭐</span>
            <span className="font-bangers text-lg text-amber-950">
              REWARD: +{currentMission.xpReward} BONUS XP
            </span>
          </div>
        </div>

        {/* Clause Details Card */}
        <div className="bg-amber-50 border-3 border-black rounded-2xl p-4 sm:p-5 shadow-bold-sm mb-5 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b-2 border-black pb-2">
            <div className="flex items-center gap-2">
              <span className="font-bangers text-2xl text-rose-600">
                {control.code}
              </span>
              <span
                className={`font-bebas text-xs px-2 py-0.5 rounded border border-black font-bold ${
                  control.standard === 'ISO27017' ? 'bg-cyan-300 text-black' : 'bg-emerald-300 text-black'
                }`}
              >
                {control.standard}
              </span>
            </div>

            <span className="font-bebas text-xs bg-purple-200 text-purple-950 border border-black px-2.5 py-0.5 rounded font-bold shadow-bold-sm">
              📁 {control.clauseCategory}
            </span>
          </div>

          <h3 className="font-body font-bold text-lg text-slate-900 leading-snug">
            {control.title}
          </h3>

          <p className="font-body text-xs sm:text-sm text-slate-800 bg-white border border-black p-3 rounded-xl leading-relaxed">
            {control.summary}
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body pt-1">
            <div className="bg-cyan-100 border border-black p-2 rounded-lg">
              <span className="font-bold text-cyan-900 block">☁️ CSP Duty:</span>
              <p className="font-semibold text-slate-800 line-clamp-2">{control.cspResponsibility}</p>
            </div>
            <div className="bg-yellow-100 border border-black p-2 rounded-lg">
              <span className="font-bold text-amber-900 block">👤 Customer Duty:</span>
              <p className="font-semibold text-slate-800 line-clamp-2">{control.cscResponsibility}</p>
            </div>
          </div>
        </div>

        {/* Just Claimed Celebration Banner */}
        {isJustClaimed && (
          <div className="bg-emerald-300 border-3 border-black rounded-2xl p-3 mb-4 shadow-bold-sm text-center animate-bounce">
            <span className="font-bangers text-xl text-black">
              🎉 EXCELLENT WORK! +{currentMission.xpReward} XP ADDED TO YOUR PROGRESS!
            </span>
          </div>
        )}

        {/* Actions Bar */}
        <div className="space-y-3">
          <button
            onClick={() => {
              soundFx.playPop();
              onOpenHandbookControl(control.code);
              onClose();
            }}
            className="w-full font-bebas text-base sm:text-lg bg-cyan-300 hover:bg-cyan-200 text-black border-3 border-black py-2.5 rounded-2xl shadow-bold-sm transition-transform active:scale-95 cursor-pointer font-bold flex items-center justify-center gap-2"
          >
            <span>📖 Research Full Guidance in Handbook</span>
          </button>

          {!isCompleted ? (
            <button
              onClick={handleClaimReward}
              className="w-full font-bangers text-xl bg-amber-400 hover:bg-amber-300 text-black border-3 border-black py-3 rounded-2xl shadow-bold transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2 animate-pulse"
            >
              <span>✅ Confirm Research & Claim +{currentMission.xpReward} XP</span>
            </button>
          ) : (
            <div className="bg-emerald-100 border-3 border-black rounded-2xl p-3 text-center shadow-bold-sm">
              <span className="font-bangers text-xl text-emerald-900 flex items-center justify-center gap-2">
                <span>🎯</span> TODAY'S MISSION COMPLETED! (+{currentMission.xpReward} XP CLAIMED)
              </span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="border-t-2 border-black/20 pt-3 mt-4 text-center">
          <span className="font-body text-xs font-bold text-slate-600">
            A new daily mission resets automatically every midnight! 🌟
          </span>
        </div>
      </div>
    </div>
  );
};
