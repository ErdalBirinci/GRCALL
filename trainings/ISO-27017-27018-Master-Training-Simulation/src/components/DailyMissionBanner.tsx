import React from 'react';
import { IsoControl } from '../types';
import { DailyMissionState } from '../utils/dailyMissionManager';
import { soundFx } from '../utils/audioSynth';

interface DailyMissionBannerProps {
  missionData: { mission: DailyMissionState; control: IsoControl };
  onOpenModal: () => void;
  onOpenHandbook: (code: string) => void;
}

export const DailyMissionBanner: React.FC<DailyMissionBannerProps> = ({
  missionData,
  onOpenModal,
  onOpenHandbook,
}) => {
  const { mission, control } = missionData;
  const isCompleted = mission.completed;

  return (
    <div
      onClick={() => {
        soundFx.playPop();
        onOpenModal();
      }}
      className={`border-3 border-black p-4 rounded-2xl shadow-bold-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer hover:brightness-105 transition-all ${
        isCompleted
          ? 'bg-gradient-to-r from-emerald-200 via-teal-100 to-emerald-200'
          : 'bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-300'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-4xl">{isCompleted ? '🎯' : '⚡'}</span>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className="font-bebas text-xs font-bold bg-black text-white px-2 py-0.5 rounded">
              DAILY RESEARCH MISSION
            </span>
            <span className="font-bebas text-xs font-bold bg-white text-black border border-black px-2 py-0.5 rounded">
              {control.code} ({control.standard})
            </span>
            <span className="font-bebas text-xs font-bold bg-amber-400 text-black border border-black px-2 py-0.5 rounded">
              +{mission.xpReward} XP
            </span>
          </div>
          <h4 className="font-bangers text-xl md:text-2xl text-black leading-tight uppercase">
            {control.title}
          </h4>
          <p className="font-body text-xs font-bold text-slate-900 line-clamp-1">
            {isCompleted
              ? '✅ Completed for today! Click to review details.'
              : 'Research this clause in the handbook today to claim +150 XP!'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFx.playPop();
            onOpenHandbook(control.code);
          }}
          className="font-bebas text-xs sm:text-sm bg-white hover:bg-slate-100 text-black border-2 border-black px-3 py-1.5 rounded-xl font-bold shadow-bold-sm cursor-pointer"
        >
          📖 Research Clause
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFx.playPop();
            onOpenModal();
          }}
          className={`font-bangers text-base sm:text-lg border-2 border-black px-4 py-1.5 rounded-xl shadow-bold-sm cursor-pointer ${
            isCompleted
              ? 'bg-emerald-400 hover:bg-emerald-500 text-black'
              : 'bg-black text-white hover:bg-slate-800 animate-pulse'
          }`}
        >
          {isCompleted ? 'VIEW MISSION ✅' : 'CLAIM XP 🎯'}
        </button>
      </div>
    </div>
  );
};
