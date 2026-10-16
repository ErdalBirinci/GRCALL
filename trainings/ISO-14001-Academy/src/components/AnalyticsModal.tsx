import React from 'react';
import { UserProgress, Chapter } from '../types';
import { BarChart2, Clock, Trophy, Target, Award, Sparkles, CheckCircle2 } from 'lucide-react';

interface AnalyticsModalProps {
  progress: UserProgress;
  chapters: Chapter[];
  onClose: () => void;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ progress, chapters, onClose }) => {
  const { completedChapters, chapterScores, totalPoints, timeSpentSeconds } = progress;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs}s`;
  };

  const scoresList = Object.values(chapterScores) as number[];
  const avgQuizScore = scoresList.length > 0 ? Math.round(scoresList.reduce((a, b) => a + b, 0) / scoresList.length) : 0;
  const completionRate = Math.round((completedChapters.length / chapters.length) * 100);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-[10px_10px_0_0_#000] space-y-6 relative my-8 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b-2 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-sky-300 border-2 border-black rounded-2xl flex items-center justify-center text-2xl shadow-[2px_2px_0_0_#000]">
              📊
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                Learning Analytics & Progress
              </h2>
              <p className="text-xs text-neutral-600">
                Comprehensive performance metrics across ISO 14001 training.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-neutral-100 hover:bg-rose-200 border-2 border-black rounded-lg font-black flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Bento Grid Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-yellow-100 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] space-y-1">
            <div className="text-xs font-black uppercase text-neutral-600 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-700" /> Total Points
            </div>
            <div className="text-2xl font-black text-neutral-900">{totalPoints}</div>
          </div>

          <div className="bg-emerald-100 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] space-y-1">
            <div className="text-xs font-black uppercase text-neutral-600 flex items-center gap-1">
              <Target className="w-3.5 h-3.5 text-emerald-700" /> Chapters Done
            </div>
            <div className="text-2xl font-black text-neutral-900">{completedChapters.length} / {chapters.length}</div>
          </div>

          <div className="bg-purple-100 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] space-y-1">
            <div className="text-xs font-black uppercase text-neutral-600 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-purple-700" /> Avg Quiz Score
            </div>
            <div className="text-2xl font-black text-neutral-900">{avgQuizScore}%</div>
          </div>

          <div className="bg-sky-100 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0_0_#000] space-y-1">
            <div className="text-xs font-black uppercase text-neutral-600 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-sky-700" /> Training Time
            </div>
            <div className="text-2xl font-black text-neutral-900">{formatTime(timeSpentSeconds)}</div>
          </div>
        </div>

        {/* Chapter Completion Breakdown */}
        <div className="space-y-3">
          <div className="text-xs font-black uppercase text-neutral-500">Chapter Breakdown & Scores</div>
          <div className="space-y-2 max-h-[40vh] overflow-y-auto pr-2">
            {chapters.map((ch) => {
              const isDone = completedChapters.includes(ch.id);
              const score = chapterScores[ch.id];
              return (
                <div key={ch.id} className="bg-neutral-50 border-2 border-black rounded-xl p-3 flex items-center justify-between shadow-[2px_2px_0_0_#000]">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg border border-black flex items-center justify-center font-black text-xs ${
                      isDone ? 'bg-emerald-300' : 'bg-neutral-200'
                    }`}>
                      {ch.id}
                    </div>
                    <div>
                      <h4 className="font-black text-xs md:text-sm text-neutral-900">{ch.title}</h4>
                      <span className="text-[11px] text-neutral-500">{ch.clauseRange}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {score !== undefined && (
                      <span className="text-xs font-black bg-yellow-200 px-2 py-1 rounded border border-black">
                        Quiz: {score}%
                      </span>
                    )}
                    {isDone ? (
                      <span className="flex items-center gap-1 text-xs font-black text-emerald-800 bg-emerald-200 px-2 py-1 rounded border border-black">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-neutral-500 bg-neutral-200 px-2 py-1 rounded border border-black">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-yellow-300 font-black border-2 border-black rounded-xl shadow-[3px_3px_0_0_#eab308] transition-all"
          >
            Close Analytics
          </button>
        </div>
      </div>
    </div>
  );
};
