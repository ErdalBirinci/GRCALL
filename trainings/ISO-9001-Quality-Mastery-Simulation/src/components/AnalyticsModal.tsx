import React from 'react';
import { X, Award, Clock, CheckCircle2, AlertCircle, BarChart3, Printer } from 'lucide-react';
import { UserProgress } from '../types';
import { playComicPop } from '../utils/audio';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  totalBadges: number;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  isOpen,
  onClose,
  progress,
  totalBadges,
}) => {
  if (!isOpen) return null;

  const formatTime = (totalSec: number) => {
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
    return `${mins}m ${secs}s`;
  };

  const completedChapterCount = progress.completedChapters.length;
  const chapterPct = Math.round((completedChapterCount / 8) * 100);
  const badgeCount = progress.unlockedBadges.length;
  const badgePct = Math.round((badgeCount / totalBadges) * 100);

  // Scores breakdown per chapter (1 to 8)
  const chaptersList = [
    { id: 1, name: 'C1: Annex SL & Principles', clause: 'General' },
    { id: 2, name: 'C2: Clause 4 Context', clause: '4' },
    { id: 3, name: 'C3: Clause 5 Leadership', clause: '5' },
    { id: 4, name: 'C4: Clause 6 Planning & Risk', clause: '6' },
    { id: 5, name: 'C5: Clause 7 Support & Calib', clause: '7' },
    { id: 6, name: 'C6: Clause 8 Operations', clause: '8' },
    { id: 7, name: 'C7: Clause 9 Performance', clause: '9' },
    { id: 8, name: 'C8: Clause 10 Improvement', clause: '10' },
  ];

  const handlePrintReport = () => {
    playComicPop();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-amber-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 border-2 border-black flex items-center justify-center font-black">
              <BarChart3 className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-xl font-black text-black tracking-tight uppercase">
                ISO 9001 LEARNING ANALYTICS & MASTERY
              </h2>
              <p className="text-xs font-bold text-gray-800">
                Performance Dashboard • Clause Mastery Breakdown • Progress Card
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintReport}
              className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 border-2 border-black rounded-xl font-black text-xs text-black flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <Printer className="w-4 h-4 text-black" />
              <span className="hidden sm:inline">Print Report</span>
            </button>
            <button
              onClick={() => {
                playComicPop();
                onClose();
              }}
              className="w-10 h-10 rounded-xl bg-rose-400 hover:bg-rose-300 border-2 border-black flex items-center justify-center font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 md:p-6 flex-1 overflow-y-auto space-y-6">
          {/* Top KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <span className="text-[10px] font-black uppercase text-gray-500">
                ACTIVE TIME SPENT
              </span>
              <div className="flex items-center gap-2 mt-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-xl font-black font-mono text-black">
                  {formatTime(progress.totalTimeSpentSeconds)}
                </span>
              </div>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <span className="text-[10px] font-black uppercase text-gray-500">
                CHAPTER MASTERY
              </span>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-xl font-black font-mono text-black">
                  {completedChapterCount}/8 ({chapterPct}%)
                </span>
              </div>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <span className="text-[10px] font-black uppercase text-gray-500">
                BADGES UNLOCKED
              </span>
              <div className="flex items-center gap-2 mt-2">
                <Award className="w-5 h-5 text-yellow-600" />
                <span className="text-xl font-black font-mono text-black">
                  {badgeCount}/{totalBadges} ({badgePct}%)
                </span>
              </div>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <span className="text-[10px] font-black uppercase text-gray-500">
                FINAL EXAM SCORE
              </span>
              <div className="flex items-center gap-2 mt-2">
                <AlertCircle className="w-5 h-5 text-purple-600" />
                <span className="text-xl font-black font-mono text-black">
                  {progress.examCompleted ? `${progress.examScore}%` : 'Not Taken'}
                </span>
              </div>
            </div>
          </div>

          {/* Chapter Quiz Accuracy Breakdown */}
          <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="text-lg font-black text-black uppercase tracking-tight">
              CHAPTER QUIZ ACCURACY BY CLAUSE
            </h3>

            <div className="space-y-3">
              {chaptersList.map((ch) => {
                const score = progress.chapterQuizScores[ch.id];
                const isCompleted = progress.completedChapters.includes(ch.id);
                const displayScore = score !== undefined ? `${score}%` : isCompleted ? '100%' : '0%';
                const scoreNum = score !== undefined ? score : isCompleted ? 100 : 0;

                return (
                  <div key={ch.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-black text-black">
                      <span>{ch.name}</span>
                      <span className="font-mono">{displayScore}</span>
                    </div>
                    <div className="w-full bg-gray-100 h-4 rounded-full border-2 border-black overflow-hidden flex">
                      <div
                        className={`h-full transition-all duration-500 ${
                          scoreNum >= 80
                            ? 'bg-emerald-400'
                            : scoreNum >= 60
                            ? 'bg-yellow-400'
                            : scoreNum > 0
                            ? 'bg-rose-400'
                            : 'bg-gray-300'
                        }`}
                        style={{ width: `${scoreNum}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practical Lab Performance Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-cyan-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div>
                <span className="font-black text-xs text-cyan-900 uppercase tracking-widest block mb-1">
                  🔍 AUDIT LAB STATUS
                </span>
                <p className="text-sm font-bold text-black">
                  {progress.auditLabCompleted
                    ? `Completed with score of ${progress.auditScore}%!`
                    : 'Pending simulation completion in Audit Lab.'}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t-2 border-black/20 flex items-center justify-between font-black text-xs text-black">
                <span>Auditor Rating:</span>
                <span className="px-2 py-0.5 rounded bg-cyan-300 border border-black">
                  {progress.auditLabCompleted ? 'IRCA Ready' : 'In Training'}
                </span>
              </div>
            </div>

            <div className="bg-rose-50 border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div>
                <span className="font-black text-xs text-rose-900 uppercase tracking-widest block mb-1">
                  ⚡ 5-WHYS ROOT CAUSE LAB STATUS
                </span>
                <p className="text-sm font-bold text-black">
                  {progress.rootCauseCompleted
                    ? 'Root Cause & Fishbone Analysis Mastered!'
                    : 'Pending completion in 5-Whys Lab.'}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t-2 border-black/20 flex items-center justify-between font-black text-xs text-black">
                <span>CAPA Competence:</span>
                <span className="px-2 py-0.5 rounded bg-rose-300 border border-black">
                  {progress.rootCauseCompleted ? 'Mastered ✓' : 'In Training'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
