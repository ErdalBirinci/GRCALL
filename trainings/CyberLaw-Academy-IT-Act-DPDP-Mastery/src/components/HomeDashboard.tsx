import React from 'react';
import { TrainingChapter } from '../types';
import { BookOpen, ShieldAlert, Award, ArrowRight, CheckCircle2, PlayCircle, Terminal, HelpCircle, CheckSquare, Sparkles, Flame } from 'lucide-react';

interface HomeDashboardProps {
  chapters: TrainingChapter[];
  onSelectChapter: (chapterId: string) => void;
  completedChapters: string[];
  totalXP: number;
  streakDays: number;
  onStartQuiz: () => void;
  onStartSimulator: () => void;
  onOpenGlossary: () => void;
  onOpenBadges: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  chapters,
  onSelectChapter,
  completedChapters,
  totalXP,
  streakDays,
  onStartQuiz,
  onStartSimulator,
  onOpenGlossary,
  onOpenBadges,
}) => {
  const progressPercentage = Math.round((completedChapters.length / chapters.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Hero Story Banner */}
      <div className="relative bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 border-4 border-black rounded-3xl p-6 md:p-10 shadow-[8px_8px_0_0_#000] overflow-hidden">
        {/* Halftone Dot pattern overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#000_2px,transparent_2px)] bg-[size:16px_16px]"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 bg-black text-yellow-400 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border-2 border-black shadow-[2px_2px_0_0_#fff]">
                <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span>45+ Minute Comprehensive Interactive Training</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_0_#000]">
                <Flame className="w-4 h-4 fill-white" />
                <span>{streakDays || 1} Day Streak 🔥</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black uppercase font-serif tracking-tight text-slate-900 drop-shadow-[2px_2px_0_#fff]">
              Master Indian Cyber Law <span className="text-red-600">&</span> DPDP Act 2023
            </h1>
            
            <p className="text-slate-900 font-bold text-base md:text-lg max-w-xl leading-relaxed">
              Step into Neo-Mumbai’s Cyber Cell! Join Inspector Sharma and Detective Priya as they crack data breaches, master IT Act Sections 43-79, and decode the DPDP Act 2023 through 6 illustrated graphic novel issues, rigorous case studies, and corporate audits.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onSelectChapter(chapters[0].id)}
                className="bg-black text-yellow-400 hover:bg-slate-800 font-black px-6 py-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#fff] flex items-center gap-3 text-base md:text-lg transition-transform active:translate-y-1"
              >
                <PlayCircle className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span>Start Issue #1 Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onStartSimulator}
                className="bg-white hover:bg-amber-50 text-slate-900 font-black px-5 py-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2 text-base transition-transform active:translate-y-1"
              >
                <Terminal className="w-5 h-5 text-emerald-600" />
                <span>Audit Simulator</span>
              </button>
            </div>
          </div>

          {/* Progress Card */}
          <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm uppercase text-slate-700 dark:text-slate-300">Mastery Progress</span>
              <span className="bg-yellow-300 text-black px-2.5 py-0.5 rounded border border-black font-black text-sm">
                {progressPercentage}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-5 rounded-full border-2 border-black overflow-hidden p-0.5">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="bg-amber-50 dark:bg-slate-800/80 border-2 border-black rounded-xl p-2.5 text-center">
                <div className="text-xl font-black text-slate-900 dark:text-white">{completedChapters.length}/6</div>
                <div className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">Issues</div>
              </div>
              <div className="bg-amber-50 dark:bg-slate-800/80 border-2 border-black rounded-xl p-2.5 text-center">
                <div className="text-xl font-black text-amber-600 dark:text-amber-400">{totalXP}</div>
                <div className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">XP</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-950/60 border-2 border-black rounded-xl p-2.5 text-center">
                <div className="text-xl font-black text-orange-600 dark:text-orange-400 flex items-center justify-center gap-0.5">
                  <Flame className="w-4 h-4 fill-orange-500 text-orange-600" />
                  <span>{streakDays || 1}</span>
                </div>
                <div className="text-[10px] font-bold text-orange-800 dark:text-orange-300 uppercase">Streak</div>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={onStartQuiz}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-3 rounded-lg border-2 border-black text-xs flex items-center justify-center gap-1 shadow-[2px_2px_0_0_#000]"
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Take Quiz</span>
              </button>
              <button
                onClick={onOpenBadges}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-2 px-3 rounded-lg border-2 border-black text-xs flex items-center justify-center gap-1 shadow-[2px_2px_0_0_#000]"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Badges</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Grid Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-3 border-black dark:border-slate-700 pb-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black uppercase font-serif tracking-tight text-slate-900 dark:text-white">
            Graphic Novel Issues & Modules
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
            Complete all 6 issues to achieve full certification in Indian Cyber Law & DPDP Act 2023.
          </p>
        </div>

        <button
          onClick={onOpenGlossary}
          className="self-start md:self-auto bg-purple-100 hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-200 text-purple-900 font-bold px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0_0_#000] flex items-center gap-2 text-sm"
        >
          <HelpCircle className="w-4 h-4 text-purple-700 dark:text-purple-400" />
          <span>Statute Lexicon (Glossary)</span>
        </button>
      </div>

      {/* Chapters List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chapters.map((chapter) => {
          const isCompleted = completedChapters.includes(chapter.id);
          return (
            <div
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.id)}
              className="group relative bg-white dark:bg-slate-900 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
            >
              {/* Badge for completion */}
              {isCompleted && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white p-1.5 rounded-full border-2 border-black shadow-[2px_2px_0_0_#000]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-black text-yellow-400 text-xs font-black px-2.5 py-1 rounded border border-black uppercase tracking-wider">
                    Issue #{chapter.issueNumber}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ⏱ {chapter.estimatedMinutes} mins
                  </span>
                </div>

                <h3 className="text-xl font-black font-serif text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">
                  {chapter.title}
                </h3>

                <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                  {chapter.subtitle}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                  {chapter.summary}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t-2 border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="text-xs font-bold text-slate-500">
                  {chapter.learningObjectives.length} Core Concepts
                </div>
                <div className="inline-flex items-center gap-1 font-black text-sm text-amber-600 dark:text-yellow-400 group-hover:underline">
                  <span>Read Issue</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        <div 
          onClick={onStartSimulator}
          className="bg-emerald-50 dark:bg-emerald-950/40 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex items-start gap-4"
        >
          <div className="w-14 h-14 bg-emerald-400 border-3 border-black rounded-xl flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_#000]">
            <Terminal className="w-7 h-7 text-black" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-black bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded border border-emerald-700 uppercase">
              Practical Training
            </span>
            <h3 className="text-xl font-black font-serif text-slate-900 dark:text-white">
              Boardroom Audit & Crisis Simulator
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Take charge of RupeeSwift FinTech as CTO. Handle live cloud data leaks, incident reporting, DPBI compliance inquiries, and child privacy safeguards.
            </p>
          </div>
        </div>

        <div 
          onClick={onStartQuiz}
          className="bg-indigo-50 dark:bg-indigo-950/40 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex items-start gap-4"
        >
          <div className="w-14 h-14 bg-indigo-400 border-3 border-black rounded-xl flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_#000]">
            <CheckSquare className="w-7 h-7 text-black" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-black bg-indigo-200 text-indigo-900 px-2 py-0.5 rounded border border-indigo-700 uppercase">
              Exam Arena
            </span>
            <h3 className="text-xl font-black font-serif text-slate-900 dark:text-white">
              15-Question Rigorous Legal Quiz
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Test your knowledge of Sections 43, 66, 79, and DPDP Act 2023 with instant explanations, statute references, and XP rewards.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
