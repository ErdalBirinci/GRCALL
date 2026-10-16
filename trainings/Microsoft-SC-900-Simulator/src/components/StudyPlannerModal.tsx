import React, { useState } from 'react';
import { X, Calendar, Target, CheckCircle2, Flame, Award, Sparkles, Clock, AlertCircle } from 'lucide-react';

interface StudyPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  dailyStreak: number;
  completedChaptersCount: number;
  totalChaptersCount: number;
}

export const StudyPlannerModal: React.FC<StudyPlannerModalProps> = ({
  isOpen,
  onClose,
  dailyStreak,
  completedChaptersCount,
  totalChaptersCount,
}) => {
  // Default target date: 14 days from today
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 14);
  const formattedDefault = defaultDate.toISOString().split('T')[0];

  const [targetDate, setTargetDate] = useState<string>(formattedDefault);
  const [dailyHoursGoal, setDailyHoursGoal] = useState<number>(1);

  if (!isOpen) return null;

  const today = new Date();
  const target = new Date(targetDate);
  const diffTime = Math.max(0, target.getTime() - today.getTime());
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const remainingChapters = Math.max(0, totalChaptersCount - completedChaptersCount);
  const chaptersPerDay = daysRemaining > 0 ? (remainingChapters / daysRemaining).toFixed(1) : remainingChapters;
  const recommendedFlashcardsPerDay = daysRemaining > 0 ? Math.ceil(50 / daysRemaining) : 50;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border-4 border-black rounded-3xl w-full max-w-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-cyan-300 border-b-4 border-black p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-black text-cyan-300 rounded-2xl border-2 border-black">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <span className="bg-black text-white font-black text-[10px] px-2 py-0.5 rounded uppercase">
                SC-900 CERTIFICATION GOAL
              </span>
              <h2 className="font-black text-xl sm:text-2xl text-black uppercase tracking-tight">
                PERSONALIZED STUDY PLANNER
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-red-400 hover:bg-red-500 text-black border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto max-h-[75vh]">
          
          {/* Target Date Picker & Days Left Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-amber-50 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
              <label className="font-black text-xs text-black uppercase flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-700" />
                TARGET EXAM DATE:
              </label>
              <input
                type="date"
                value={targetDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setTargetDate(e.target.value)}
                className="w-full bg-white border-2 border-black p-2 rounded-xl font-black text-sm text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              />
            </div>

            <div className="bg-emerald-300 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center flex flex-col justify-center">
              <span className="font-black text-xs text-slate-800 uppercase">COUNTDOWN TO EXAM</span>
              <div className="font-black text-3xl text-black tracking-tight my-0.5">
                {daysRemaining} {daysRemaining === 1 ? 'DAY' : 'DAYS'} LEFT
              </div>
              <span className="font-extrabold text-[11px] text-emerald-950">
                {daysRemaining > 7 ? '⚡ Ideal timeline for thorough prep!' : '🔥 Fast-track sprint mode active!'}
              </span>
            </div>
          </div>

          {/* Daily Goal Calculator */}
          <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <div className="flex items-center justify-between border-b-2 border-black pb-2">
              <h3 className="font-black text-base text-black uppercase flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-700" />
                DAILY RECOMMENDED TASKS
              </h3>
              <span className="font-black text-xs bg-purple-200 text-purple-950 border border-black px-2 py-0.5 rounded">
                AUTOMATICALLY CALCULATED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-slate-50 border-2 border-black p-3 rounded-xl text-center">
                <span className="font-black text-[10px] text-slate-500 uppercase block">CHAPTERS TO READ</span>
                <span className="font-black text-xl text-black">{chaptersPerDay} / day</span>
                <span className="font-extrabold text-[10px] text-slate-600 block mt-0.5">
                  ({remainingChapters} chapters left)
                </span>
              </div>

              <div className="bg-slate-50 border-2 border-black p-3 rounded-xl text-center">
                <span className="font-black text-[10px] text-slate-500 uppercase block">FLASHCARDS REVIEW</span>
                <span className="font-black text-xl text-black">{recommendedFlashcardsPerDay} cards / day</span>
                <span className="font-extrabold text-[10px] text-slate-600 block mt-0.5">
                  (50+ total glossary terms)
                </span>
              </div>

              <div className="bg-slate-50 border-2 border-black p-3 rounded-xl text-center">
                <span className="font-black text-[10px] text-slate-500 uppercase block">SIMULATED EXAM</span>
                <span className="font-black text-xl text-black">1 Exam / week</span>
                <span className="font-extrabold text-[10px] text-slate-600 block mt-0.5">
                  (Target 84+ score)
                </span>
              </div>
            </div>
          </div>

          {/* Current Streak & Motivation */}
          <div className="bg-purple-100 border-3 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-400 text-black border-2 border-black rounded-xl">
                <Flame className="w-6 h-6 fill-amber-400" />
              </div>
              <div>
                <span className="font-black text-xs text-purple-900 uppercase block">STREAK STATUS</span>
                <span className="font-black text-lg text-black">{dailyStreak} DAY STUDY STREAK</span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-black text-xs text-purple-900 uppercase block">TARGET PASS SCORE</span>
              <span className="font-black text-lg text-emerald-800">700 / 1000 (70%)</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black p-4 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-black hover:bg-slate-800 text-amber-300 font-black text-sm uppercase rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5"
          >
            LET'S STUDY NOW! →
          </button>
        </div>

      </div>
    </div>
  );
};
