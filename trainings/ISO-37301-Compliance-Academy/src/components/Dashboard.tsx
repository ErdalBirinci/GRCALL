import React from 'react';
import { CHAPTERS } from '../data/chaptersData';
import { UserProgress, AppView } from '../types';
import { Shield, BookOpen, Award, FileText, CheckCircle2, Play, Lock, Zap, ArrowRight, Star, Wrench, Briefcase, Search, PhoneCall, CheckSquare, Target } from 'lucide-react';

interface DashboardProps {
  progress: UserProgress;
  onSelectChapter: (chapterId: number) => void;
  setCurrentView: (view: AppView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onSelectChapter,
  setCurrentView
}) => {
  const completedCount = progress.completedChapters.length;
  const progressPercentage = Math.round((completedCount / CHAPTERS.length) * 100);
  const totalXp = progress.xp || (completedCount * 300);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      {/* Hero Banner */}
      <div className="bg-yellow-300 border-4 border-black rounded-3xl p-6 md:p-10 shadow-[8px_8px_0_0_#000] relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] opacity-15 pointer-events-none hidden md:block">
          <Shield className="w-64 h-64 text-black" />
        </div>

        <div className="max-w-3xl space-y-4">
          <span className="bg-black text-yellow-300 font-black text-xs px-3 py-1.5 rounded-lg uppercase tracking-wider">
            ISO 37301 Compliance Masterclass • 45+ Min Simulation
          </span>

          <h1 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tight font-sans leading-tight">
            Master Compliance <span className="underline decoration-black decoration-4">Academy</span>
          </h1>

          <p className="text-sm md:text-base font-bold text-gray-900 leading-relaxed">
            Step into the shoes of Chief Compliance Officer Alex at Apex Global. Navigate real-world ethical dilemmas, master ISO 37301 clauses 4 through 10, use professional compliance tools, survive the audit gauntlet, and earn your official certification!
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0_0_#000]">
              <span className="text-xs font-bold text-gray-600 uppercase block">Chapters Done</span>
              <span className="text-lg font-black text-black">{completedCount} / {CHAPTERS.length}</span>
            </div>
            <div className="bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0_0_#000]">
              <span className="text-xs font-bold text-gray-600 uppercase block">Total XP</span>
              <span className="text-lg font-black text-indigo-600">{totalXp} XP</span>
            </div>
            <div className="bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0_0_#000]">
              <span className="text-xs font-bold text-gray-600 uppercase block">Badges</span>
              <span className="text-lg font-black text-amber-600">{completedCount} Unlocked</span>
            </div>
            <div className="bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0_0_#000]">
              <span className="text-xs font-bold text-gray-600 uppercase block">Exam Status</span>
              <span className="text-lg font-black text-emerald-600">{progress.examPassed ? 'Passed 🏆' : 'Pending'}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="pt-2">
            <div className="flex justify-between items-center mb-1 text-xs font-black uppercase">
              <span>Overall Academy Progress</span>
              <span>{progressPercentage}% Completed</span>
            </div>
            <div className="w-full bg-white border-3 border-black h-5 rounded-full overflow-hidden shadow-[2px_2px_0_0_#000]">
              <div 
                className="bg-emerald-400 h-full transition-all duration-500 border-r-2 border-black" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2 flex-wrap">
            <button
              onClick={() => {
                const nextChapter = CHAPTERS.find(c => !progress.completedChapters.includes(c.id)) || CHAPTERS[0];
                onSelectChapter(nextChapter.id);
              }}
              className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-black text-yellow-300 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#ffeb3b] hover:bg-gray-800 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <Play className="w-4 h-4 fill-yellow-300" /> Continue Training
            </button>

            <button
              onClick={() => setCurrentView('tools')}
              className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-purple-300 text-black border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-purple-200 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <Wrench className="w-4 h-4" /> Compliance Tool Suite (20+ Tools)
            </button>

            <button
              onClick={() => setCurrentView('exam')}
              className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-white border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-gray-100 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <Award className="w-4 h-4" /> Certification Exam
            </button>
          </div>
        </div>
      </div>

      {/* Quick Access Featured Modules Bar */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-black uppercase tracking-tight flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500 fill-yellow-400" /> Featured Interactive Compliance Modules
          </h2>
          <button
            onClick={() => setCurrentView('tools')}
            className="text-xs font-black uppercase text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            View All Tools <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => setCurrentView('tools')}
            className="bg-indigo-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#000]">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-black group-hover:text-indigo-600 transition-colors mb-1">Risk Heatmap</h3>
            <p className="text-xs text-gray-700 font-medium">Calculate compliance risk severity and ISO treatment plans interactively.</p>
          </div>

          <div
            onClick={() => setCurrentView('tools')}
            className="bg-blue-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#000]">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-black group-hover:text-blue-600 transition-colors mb-1">Vendor Screener</h3>
            <p className="text-xs text-gray-700 font-medium">Vet third-party intermediaries for PEPs and anti-bribery compliance.</p>
          </div>

          <div
            onClick={() => setCurrentView('tools')}
            className="bg-emerald-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#000]">
              <PhoneCall className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-black group-hover:text-emerald-600 transition-colors mb-1">Whistleblower Sim</h3>
            <p className="text-xs text-gray-700 font-medium">Experience secure report intake and zero-retaliation protocols.</p>
          </div>

          <div
            onClick={() => setCurrentView('clauses')}
            className="bg-purple-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black mb-3 shadow-[2px_2px_0_0_#000]">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-black group-hover:text-purple-600 transition-colors mb-1">ISO 37301 Clauses</h3>
            <p className="text-xs text-gray-700 font-medium">Explore standard clauses 4 through 10 with practical tips.</p>
          </div>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-black uppercase tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-black" /> Training Chapters (45+ Min Curriculum)
          </h2>
          <span className="text-xs font-bold text-gray-700 bg-white px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_#000]">
            5 Comprehensive Modules
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHAPTERS.map((chapter) => {
            const isCompleted = progress.completedChapters.includes(chapter.id);
            const score = progress.chapterScores[chapter.id];

            return (
              <div
                key={chapter.id}
                onClick={() => onSelectChapter(chapter.id)}
                className={`bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0_0_#000] transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group`}
              >
                {isCompleted && (
                  <div className="absolute top-4 right-4 bg-emerald-300 border-2 border-black px-2.5 py-1 rounded-full text-xs font-black uppercase flex items-center gap-1 shadow-[2px_2px_0_0_#000]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-black" /> Completed {score !== undefined ? `(${score}/${chapter.quiz.length})` : ''}
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-yellow-300 border-2 border-black flex items-center justify-center font-black text-xs shadow-[2px_2px_0_0_#000]">
                      0{chapter.id}
                    </span>
                    <span className="text-xs font-black uppercase bg-gray-100 px-2.5 py-1 rounded border border-black">
                      Est. {chapter.estimatedMinutes} mins
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-black group-hover:text-blue-600 transition-colors">
                    {chapter.title}
                  </h3>

                  <p className="text-xs font-medium text-gray-700 line-clamp-2">
                    {chapter.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t-2 border-black flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-600">Badge: {chapter.badgeName}</span>
                  <div className="w-8 h-8 rounded-lg bg-black text-yellow-300 flex items-center justify-center font-black group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Final Exam Card */}
          <div
            onClick={() => setCurrentView('exam')}
            className="bg-emerald-100 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0_0_#000] transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="absolute top-4 right-4 bg-emerald-400 border-2 border-black px-2.5 py-1 rounded-full text-xs font-black uppercase flex items-center gap-1 shadow-[2px_2px_0_0_#000]">
              <Award className="w-3.5 h-3.5 text-black" /> Final Test
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-emerald-300 border-2 border-black flex items-center justify-center font-black text-xs shadow-[2px_2px_0_0_#000]">
                  EX
                </span>
                <span className="text-xs font-black uppercase bg-white px-2.5 py-1 rounded border border-black">
                  25 Questions
                </span>
              </div>

              <h3 className="text-lg font-black text-black group-hover:text-emerald-700 transition-colors">
                ISO 37301 Certification Exam
              </h3>

              <p className="text-xs font-medium text-gray-700">
                Complete all chapters and pass this rigorous 25-question exam to earn your official verifiable ISO 37301 Master Certificate.
              </p>
            </div>

            <div className="pt-6 mt-4 border-t-2 border-black flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-900">Passing Grade: 80%</span>
              <div className="w-8 h-8 rounded-lg bg-black text-emerald-300 flex items-center justify-center font-black group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

