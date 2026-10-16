import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { UserProgress, DailyMission } from '../types';
import { getTodayMission } from '../data/dailyMissionsData';
import { Flame, X, CheckCircle2, AlertTriangle, Sparkles, Clock, Award, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const DailyMissionModal: React.FC<Props> = ({
  isOpen,
  onClose,
  progress,
  onUpdateProgress,
}) => {
  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const missionState = progress.dailyMissionState || {
    lastCompletedDate: null,
    currentStreak: 0,
    completedToday: false,
    currentMissionId: 'dm-1',
    history: [],
  };

  const isCompletedToday = missionState.completedToday && missionState.lastCompletedDate === todayStr;
  const currentMission: DailyMission = getTodayMission(missionState.currentMissionId);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const streak = missionState.currentStreak || 0;

  const handleSelectOption = (index: number) => {
    if (isCompletedToday || hasSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setHasSubmitted(true);

    const option = currentMission.options[selectedOption];
    if (option.isCorrect) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });

      const newStreak = isCompletedToday ? streak : streak + 1;

      onUpdateProgress((prev) => {
        const prevSms = prev.smsHealth;
        const prevAudit = prev.auditReadiness;

        return {
          ...prev,
          smsHealth: Math.min(100, prevSms + currentMission.smsImpact),
          auditReadiness: Math.min(100, prevAudit + currentMission.auditImpact),
          dailyMissionState: {
            lastCompletedDate: todayStr,
            currentStreak: newStreak,
            completedToday: true,
            currentMissionId: currentMission.id,
            history: [...(prev.dailyMissionState?.history || []), currentMission.id],
          },
        };
      });
    }
  };

  const handleTryAgain = () => {
    setSelectedOption(null);
    setHasSubmitted(false);
  };

  const chosenOption = selectedOption !== null ? currentMission.options[selectedOption] : null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-pop-xl relative bg-dots space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-400 hover:bg-red-500 text-black border-2 border-black p-2 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-orange-400 text-black p-3 rounded-2xl border-2 border-black shadow-pop-sm animate-pulse">
              <Flame className="w-8 h-8 fill-yellow-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-400 font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                  ISO 20000-1 DAILY
                </span>
                <span className="text-xs font-black text-gray-600">
                  {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <h2 className="text-2xl font-black text-black uppercase tracking-tight">
                Daily Hero Mission
              </h2>
            </div>
          </div>

          {/* Daily Streak Counter Badge */}
          <div className="bg-yellow-300 border-3 border-black px-4 py-2 rounded-2xl shadow-pop-sm flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-600 fill-orange-500 animate-bounce" />
            <div>
              <span className="text-[10px] font-black uppercase text-black block leading-none">
                Daily Streak
              </span>
              <span className="text-lg font-black text-black">
                {streak} {streak === 1 ? 'Day' : 'Days'} 🔥
              </span>
            </div>
          </div>
        </div>

        {/* Completed Today Banner View */}
        {isCompletedToday ? (
          <div className="bg-emerald-100 border-4 border-black p-6 rounded-2xl shadow-pop text-center space-y-4 animate-hero-pop bg-theme-yellow">
            <div className="inline-flex p-4 bg-emerald-400 border-3 border-black rounded-full shadow-pop-sm">
              <Sparkles className="w-10 h-10 text-black" />
            </div>

            <h3 className="text-2xl md:text-3xl font-black text-black uppercase">
              TODAY'S MISSION ACCOMPLISHED!
            </h3>

            <p className="text-sm font-bold text-black max-w-md mx-auto leading-relaxed">
              You passed today's ISO 20000-1 challenge! You maintained your{' '}
              <span className="bg-black text-yellow-400 px-2 py-0.5 rounded font-black">
                {streak}-Day Streak
              </span>{' '}
              and boosted your Service Management System!
            </p>

            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto pt-2">
              <div className="bg-white p-3 rounded-xl border-2 border-black shadow-pop-sm">
                <span className="text-[10px] font-black uppercase text-gray-500 block">SMS Boost</span>
                <span className="text-lg font-black text-emerald-600">+{currentMission.smsImpact}%</span>
              </div>
              <div className="bg-white p-3 rounded-xl border-2 border-black shadow-pop-sm">
                <span className="text-[10px] font-black uppercase text-gray-500 block">Audit Boost</span>
                <span className="text-lg font-black text-cyan-600">+{currentMission.auditImpact} PTS</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-2 text-xs font-black text-gray-700">
              <Clock className="w-4 h-4 text-black" />
              <span>Next Daily Challenge unlocks at midnight local time!</span>
            </div>
          </div>
        ) : (
          /* Active Daily Mission Challenge Form */
          <div className="space-y-5">
            {/* Clause & Scenario Card */}
            <div className="bg-yellow-200 border-3 border-black p-5 rounded-2xl shadow-pop bg-theme-yellow space-y-2">
              <div className="flex items-center justify-between">
                <span className="bg-black text-cyan-300 font-black text-xs px-2.5 py-0.5 rounded-md border border-white uppercase">
                  📌 {currentMission.clauseRef}
                </span>
                <span className="text-xs font-black text-black uppercase bg-white/80 px-2 py-0.5 rounded border border-black">
                  {currentMission.title}
                </span>
              </div>

              <p className="text-sm font-bold text-black leading-relaxed pt-1">
                {currentMission.scenario}
              </p>
            </div>

            {/* Question Prompt */}
            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-pop-sm">
              <h4 className="text-sm font-black text-black">
                {currentMission.question}
              </h4>
            </div>

            {/* Options List */}
            <div className="space-y-2.5">
              {currentMission.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                let style = 'bg-white hover:bg-yellow-100 border-black';

                if (isSelected) {
                  style = 'bg-black text-yellow-400 border-black';
                }

                if (hasSubmitted) {
                  if (opt.isCorrect) {
                    style = 'bg-emerald-200 border-emerald-600 text-black font-black';
                  } else if (isSelected && !opt.isCorrect) {
                    style = 'bg-red-200 border-red-600 text-black';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={hasSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border-3 font-bold text-xs md:text-sm transition-all flex items-center justify-between shadow-pop-sm ${style}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-black text-xs px-2 py-0.5 bg-black/10 rounded">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt.text}</span>
                    </div>

                    {isSelected && !hasSubmitted && (
                      <span className="text-[11px] font-black text-cyan-400 uppercase">
                        Selected
                      </span>
                    )}

                    {hasSubmitted && opt.isCorrect && (
                      <span className="text-[11px] font-black text-emerald-800 uppercase flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback / Result Block */}
            {hasSubmitted && chosenOption && (
              <div
                className={`p-4 rounded-xl border-3 shadow-pop-sm space-y-2 ${
                  chosenOption.isCorrect ? 'bg-emerald-100 border-emerald-700' : 'bg-red-100 border-red-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  {chosenOption.isCorrect ? (
                    <>
                      <Award className="w-5 h-5 text-emerald-800" />
                      <span className="font-black text-sm text-emerald-900 uppercase">
                        CAPTAIN ISO APPROVES!
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5 text-red-800" />
                      <span className="font-black text-sm text-red-900 uppercase">
                        NON-CONFORMITY DETECTED!
                      </span>
                    </>
                  )}
                </div>

                <p className="text-xs font-bold text-black leading-relaxed">
                  {chosenOption.feedback}
                </p>

                {chosenOption.isCorrect && (
                  <div className="pt-2 border-t border-emerald-400 text-xs font-bold text-emerald-950">
                    <span className="font-black">Clause Explanation: </span>
                    {currentMission.explanation}
                  </div>
                )}
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-3">
              {!hasSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={selectedOption === null}
                  className="bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 text-black font-black border-3 border-black rounded-xl px-6 py-3 shadow-pop text-xs uppercase tracking-wider transition-transform active:translate-y-0.5"
                >
                  Confirm Answer
                </button>
              ) : chosenOption && !chosenOption.isCorrect ? (
                <button
                  onClick={handleTryAgain}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black border-3 border-black rounded-xl px-5 py-2.5 shadow-pop text-xs uppercase"
                >
                  Try Again
                </button>
              ) : (
                <button
                  onClick={onClose}
                  className="bg-black hover:bg-gray-800 text-yellow-400 font-black border-3 border-white rounded-xl px-6 py-2.5 shadow-pop text-xs uppercase"
                >
                  Claim & Close
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
