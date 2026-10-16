import React, { useState } from 'react';
import { X, CheckSquare, Square, Target, Clock, Award, Sparkles, BookOpen, PenTool, CheckCircle2 } from 'lucide-react';
import { DAILY_MISSIONS, DailyMission } from '../data/dailyMissionsData';
import { soundManager } from '../utils/audioUtils';

interface DailyMissionModalProps {
  completedMissionIds: string[];
  reflectionNotes: Record<string, string>;
  onToggleMission: (missionId: string, completed: boolean, pointsReward: number) => void;
  onSaveReflection: (missionId: string, note: string) => void;
  onClose: () => void;
}

export const DailyMissionModal: React.FC<DailyMissionModalProps> = ({
  completedMissionIds,
  reflectionNotes,
  onToggleMission,
  onSaveReflection,
  onClose,
}) => {
  const [selectedMissionId, setSelectedMissionId] = useState<string>(DAILY_MISSIONS[0].id);

  const selectedMission = DAILY_MISSIONS.find((m) => m.id === selectedMissionId) || DAILY_MISSIONS[0];
  const isCompleted = completedMissionIds.includes(selectedMission.id);

  const totalCompleted = completedMissionIds.length;
  const totalMissions = DAILY_MISSIONS.length;
  const totalEarnedPoints = DAILY_MISSIONS.filter((m) => completedMissionIds.includes(m.id)).reduce(
    (acc, m) => acc + m.pointsReward,
    0
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-[10px_10px_0px_0px_#00E5FF] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-cyan-300 text-black p-4 sm:p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#FF3366]">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                  45-MIN SIMULATION PLAN
                </span>
                <span className="bg-white text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">
                  +{totalEarnedPoints} XP EARNED
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-black mt-0.5">
                DAILY PRIVACY MISSION LOG
              </h2>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-white hover:bg-gray-100 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div className="bg-yellow-100 border-b-3 border-black px-5 py-2.5 flex items-center justify-between gap-4 text-xs font-black">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-900" />
            <span>Mission Progress: {totalCompleted} / {totalMissions} Completed ({Math.round((totalCompleted / totalMissions) * 100)}%)</span>
          </div>
          <div className="w-48 h-3.5 bg-white border-2 border-black rounded-full overflow-hidden p-0.5 shadow-[1px_1px_0px_0px_#000]">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-600 rounded-full transition-all duration-300"
              style={{ width: `${(totalCompleted / totalMissions) * 100}%` }}
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Mission List Sidebar */}
          <div className="w-full md:w-80 bg-amber-50/70 border-b-4 md:border-b-0 md:border-r-4 border-black p-4 overflow-x-auto md:overflow-y-auto space-y-2 flex md:flex-col gap-2 md:gap-0 flex-shrink-0">
            <p className="text-[11px] font-black uppercase tracking-wider text-purple-900 hidden md:block mb-1">
              Select Mission Task
            </p>

            {DAILY_MISSIONS.map((m) => {
              const done = completedMissionIds.includes(m.id);
              const isSelected = selectedMissionId === m.id;

              return (
                <button
                  key={m.id}
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedMissionId(m.id);
                  }}
                  className={`w-full text-left p-3 rounded-2xl border-3 border-black transition-all cursor-pointer flex items-center gap-3 flex-shrink-0 ${
                    isSelected
                      ? 'bg-cyan-300 shadow-[4px_4px_0px_0px_#000] scale-[1.02] ring-2 ring-black'
                      : done
                      ? 'bg-emerald-100 text-black shadow-[2px_2px_0px_0px_#000]'
                      : 'bg-white hover:bg-yellow-100 text-black shadow-[2px_2px_0px_0px_#000]'
                  }`}
                >
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playSuccess();
                      onToggleMission(m.id, !done, m.pointsReward);
                    }}
                    className="cursor-pointer hover:scale-110 transition-transform"
                  >
                    {done ? (
                      <CheckSquare className="w-5 h-5 text-emerald-800" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-500" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-black uppercase text-purple-950 bg-purple-200 px-1.5 py-0.2 rounded border border-black truncate">
                        Ch {m.chapterNumber} • {m.isoClause}
                      </span>
                      <span className="text-[10px] font-black text-amber-900 bg-amber-200 px-1 rounded border border-black flex-shrink-0">
                        +{m.pointsReward} XP
                      </span>
                    </div>
                    <h3 className={`text-xs font-black mt-1 truncate ${done ? 'line-through text-gray-600' : 'text-black'}`}>
                      {m.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mission Detail View */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-5 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/20 pb-3">
              <div>
                <span className="bg-purple-900 text-yellow-300 font-black text-[10px] px-2.5 py-0.5 rounded border border-black uppercase tracking-wider">
                  {selectedMission.isoClause}
                </span>
                <h3 className="text-xl font-black text-black mt-1">{selectedMission.title}</h3>
              </div>

              <button
                onClick={() => {
                  if (isCompleted) {
                    soundManager.playPop();
                  } else {
                    soundManager.playSuccess();
                  }
                  onToggleMission(selectedMission.id, !isCompleted, selectedMission.pointsReward);
                }}
                className={`px-4 py-2 rounded-xl border-3 border-black font-black text-xs shadow-[3px_3px_0px_0px_#000] flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${
                  isCompleted
                    ? 'bg-emerald-400 text-black'
                    : 'bg-yellow-300 hover:bg-yellow-400 text-black'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-black" />
                    <span>MISSION COMPLETED (+{selectedMission.pointsReward} XP)</span>
                  </>
                ) : (
                  <>
                    <Square className="w-4 h-4 text-black" />
                    <span>MARK AS COMPLETED (+{selectedMission.pointsReward} XP)</span>
                  </>
                )}
              </button>
            </div>

            {/* Objective & Time */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2 bg-blue-50 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-1">
                <span className="text-[10px] font-black uppercase text-blue-900 flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" />
                  PRACTICAL OBJECTIVE
                </span>
                <p className="text-xs font-extrabold text-black leading-relaxed">{selectedMission.objective}</p>
              </div>

              <div className="bg-purple-50 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_#000] flex flex-col justify-between">
                <span className="text-[10px] font-black uppercase text-purple-900 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  RECOMMENDED TIME
                </span>
                <p className="text-lg font-black text-black">{selectedMission.estimatedMinutes} Minutes</p>
                <p className="text-[10px] font-bold text-gray-700">Part of 45-min master plan</p>
              </div>
            </div>

            {/* Key ISO 29151 Takeaway */}
            <div className="bg-yellow-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-1">
              <span className="text-[10px] font-black uppercase text-black flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-purple-900" />
                GOLDEN ISO 29151 RULE
              </span>
              <p className="text-xs font-black text-black leading-snug">{selectedMission.keyTakeaway}</p>
            </div>

            {/* Champion Reflection Notebook */}
            <div className="bg-amber-50 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-amber-950 flex items-center gap-1.5">
                  <PenTool className="w-4 h-4 text-purple-900" />
                  <span>CHAMPION REFLECTION NOTEBOOK</span>
                </span>
                <span className="text-[10px] font-bold text-gray-600 bg-white px-2 py-0.5 rounded border border-black">
                  Auto-saved to local state
                </span>
              </div>

              <p className="text-xs font-bold text-gray-800 italic bg-white p-2.5 rounded-xl border-2 border-black">
                "{selectedMission.reflectionPrompt}"
              </p>

              <textarea
                value={reflectionNotes[selectedMission.id] || ''}
                onChange={(e) => onSaveReflection(selectedMission.id, e.target.value)}
                placeholder="Type your reflection, thoughts, or real-world application notes here..."
                rows={3}
                className="w-full bg-white border-2 border-black rounded-xl p-3 text-xs font-bold text-black focus:outline-none focus:ring-2 focus:ring-purple-900 shadow-[inset_2px_2px_0px_0px_rgba(0,0,0,0.1)] resize-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
