import React, { useState } from 'react';
import { Chapter, UserProgress } from '../types';
import { ISO_CHAPTERS } from '../data/simulationData';
import { Shield, BookOpen, Award, Play, CheckCircle2, Lock, Sparkles, User, GraduationCap, ArrowRight, Zap, Target, BookMarked } from 'lucide-react';
import { DashboardRiskMatrixPreview } from './DashboardRiskMatrixPreview';

interface DashboardProps {
  progress: UserProgress;
  onSelectChapter: (chapterId: number) => void;
  onUpdateUserName: (name: string) => void;
  onStartExam: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onSelectChapter,
  onUpdateUserName,
  onStartExam
}) => {
  const [nameInput, setNameInput] = useState(progress.userName || '');
  const [isEditingName, setIsEditingName] = useState(!progress.userName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateUserName(nameInput.trim());
      setIsEditingName(false);
    }
  };

  const totalChapters = ISO_CHAPTERS.length;
  const completedCount = progress.completedChapters.length;
  const progressPercentage = Math.round((completedCount / totalChapters) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Hero Comic Banner */}
      <div className="bg-amber-100 border-4 border-slate-900 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_#0f172a] relative overflow-hidden">
        {/* Comic halftone background pattern effect */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 bg-slate-900 text-amber-400 px-3 py-1 rounded-full text-xs font-black uppercase font-mono tracking-wider border-2 border-white">
              <Sparkles className="w-4 h-4 text-amber-400" />
              ISO 31000:2018 Certified Graphic Novel Simulation
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 font-mono tracking-tight leading-none">
              MASTER RISK MANAGEMENT <span className="text-amber-600 block mt-1">LIKE A SUPERHERO!</span>
            </h1>
            <p className="text-slate-700 text-base md:text-lg font-medium leading-relaxed">
              Join Captain Risk and Rookie Alex at NeoCorp. Master principles, frameworks, risk assessment, treatment strategies, and continuous monitoring through 6 immersive comic acts with zero AI or paid dependencies!
            </p>

            {/* Name Form or Badge */}
            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex flex-wrap items-center gap-3 pt-2">
                <div className="relative flex-1 min-w-[220px]">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name for Certificate..."
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border-3 border-slate-900 rounded-xl font-bold text-slate-900 focus:outline-hidden shadow-[3px_3px_0px_0px_#0f172a]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] transition-transform hover:scale-105 uppercase tracking-wide"
                >
                  Start Mission
                </button>
              </form>
            ) : (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="bg-white border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0px_0px_#0f172a] flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-600" />
                  <span className="font-black text-slate-900">Agent: {progress.userName}</span>
                  <button
                    onClick={() => setIsEditingName(true)}
                    className="text-xs font-bold text-amber-600 hover:underline ml-2"
                  >
                    (Edit)
                  </button>
                </div>
                <div className="bg-amber-400 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0px_0px_#0f172a] flex items-center gap-2">
                  <Award className="w-5 h-5 text-slate-900" />
                  <span className="font-black text-slate-900 font-mono">XP: {progress.score} PTS</span>
                </div>
              </div>
            )}
          </div>

          {/* Comic Avatar Card */}
          <div className="bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[6px_6px_0px_0px_#0f172a] text-center transform rotate-1 hover:rotate-0 transition-transform">
            <div className="w-20 h-20 bg-amber-400 rounded-2xl border-3 border-slate-900 mx-auto flex items-center justify-center text-4xl shadow-[3px_3px_0px_0px_#0f172a] mb-4">
              🦸‍♂️
            </div>
            <h3 className="font-black text-lg text-slate-900 font-mono">Captain Risk's Rule</h3>
            <p className="text-xs text-slate-600 font-medium mt-1 italic">
              "Risk is not merely a threat to avoid—it is the raw material of strategic value creation!"
            </p>
            <div className="mt-4 pt-4 border-t-2 border-slate-900 flex justify-between items-center text-xs font-black font-mono">
              <span>PROGRESS</span>
              <span className="text-amber-600">{progressPercentage}% COMPLETE</span>
            </div>
            <div className="w-full bg-slate-200 h-3 rounded-full border-2 border-slate-900 mt-1 overflow-hidden">
              <div
                className="bg-amber-500 h-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Feature Highlights Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-200 border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-black uppercase text-slate-500">Standard</div>
            <div className="text-xs font-black text-slate-900 font-mono">ISO 31000:2018</div>
          </div>
        </div>

        <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-200 border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-black uppercase text-slate-500">Interactive</div>
            <div className="text-xs font-black text-slate-900 font-mono">Risk Matrix & Monte Carlo</div>
          </div>
        </div>

        <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-200 border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
            <Target className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-black uppercase text-slate-500">Audit Ready</div>
            <div className="text-xs font-black text-slate-900 font-mono">Self-Assessment Tool</div>
          </div>
        </div>

        <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-400 border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
            <Award className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-black uppercase text-slate-500">Credential</div>
            <div className="text-xs font-black text-slate-900 font-mono">Executive Certificate</div>
          </div>
        </div>
      </div>

      {/* Chapters Grid Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 font-mono tracking-tight">
            TRAINING ACTS & MISSIONS
          </h2>
          <p className="text-slate-600 font-medium text-sm">
            Complete all 6 acts and pass the final exam to earn your official ISO 31000 Risk Professional Credential.
          </p>
        </div>

        {/* Final Exam Button */}
        <button
          onClick={onStartExam}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black uppercase text-sm border-4 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] transition-transform hover:scale-105 ${
            completedCount >= totalChapters
              ? 'bg-amber-400 text-slate-900 hover:bg-amber-300 animate-bounce'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
          disabled={completedCount < totalChapters}
        >
          <GraduationCap className="w-5 h-5" />
          {completedCount >= totalChapters ? 'Take Certification Exam!' : `Complete Acts (${completedCount}/${totalChapters})`}
        </button>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ISO_CHAPTERS.map((chapter) => {
          const isCompleted = progress.completedChapters.includes(chapter.id);
          const isUnlocked = chapter.id === 1 || progress.completedChapters.includes(chapter.id - 1);

          return (
            <div
              key={chapter.id}
              onClick={() => isUnlocked && onSelectChapter(chapter.id)}
              className={`bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_#0f172a] flex flex-col justify-between transition-all ${
                isUnlocked
                  ? 'cursor-pointer hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#0f172a] group'
                  : 'opacity-60 bg-slate-100 cursor-not-allowed'
              }`}
            >
              <div>
                {/* Top Badge & Number */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-amber-200 border-2 border-slate-900 text-xs font-black font-mono rounded-lg text-slate-900 shadow-[2px_2px_0px_0px_#0f172a]">
                    ACT {chapter.id}
                  </span>
                  {isCompleted ? (
                    <span className="flex items-center gap-1 bg-emerald-200 text-slate-900 border-2 border-slate-900 px-2.5 py-0.5 rounded-lg text-xs font-black font-mono shadow-[2px_2px_0px_0px_#0f172a]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Done
                    </span>
                  ) : isUnlocked ? (
                    <span className="flex items-center gap-1 bg-amber-400 text-slate-900 border-2 border-slate-900 px-2.5 py-0.5 rounded-lg text-xs font-black font-mono shadow-[2px_2px_0px_0px_#0f172a]">
                      <Play className="w-3.5 h-3.5 fill-current" /> Ready
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-slate-300 text-slate-600 border-2 border-slate-900 px-2.5 py-0.5 rounded-lg text-xs font-black font-mono">
                      <Lock className="w-3.5 h-3.5" /> Locked
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-black text-slate-900 font-mono mb-2 group-hover:text-amber-600 transition-colors">
                  {chapter.title}
                </h3>
                <p className="text-slate-600 text-xs font-medium mb-4 line-clamp-2">
                  {chapter.subtitle}
                </p>

                {/* Comic Quote Bubble */}
                <div className="bg-amber-50 border-2 border-slate-900 p-3 rounded-xl mb-4 italic text-xs text-slate-800 font-bold shadow-[2px_2px_0px_0px_#0f172a]">
                  "{chapter.comicCoverQuote}"
                </div>
              </div>

              <div className="pt-4 border-t-2 border-slate-900 flex items-center justify-between text-xs font-black font-mono">
                <span className="text-slate-500">⏱️ ~{chapter.estimatedMinutes} Mins</span>
                <span className="text-amber-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  {isUnlocked ? (isCompleted ? 'Review Act' : 'Start Mission') : 'Locked'}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Risk Matrix Preview Widget */}
      <div className="pt-4">
        <DashboardRiskMatrixPreview />
      </div>
    </div>
  );
};

