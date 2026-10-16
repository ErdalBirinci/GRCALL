import React from 'react';
import { Chapter, UserProgress } from '../types';
import { Play, CheckCircle2, Award, ShieldAlert, Wrench, Flame, BookMarked, Sparkles } from 'lucide-react';
import { Achievements } from './Achievements';

interface DashboardProps {
  chapters: Chapter[];
  progress: UserProgress;
  onSelectChapter: (chapterId: number) => void;
  onOpenMiniGame: (gameType: 'aspect' | 'audit' | 'emergency') => void;
  onOpenCertificate: () => void;
  onOpenGlossary: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  chapters,
  progress,
  onSelectChapter,
  onOpenMiniGame,
  onOpenCertificate,
  onOpenGlossary
}) => {
  const { completedChapters, chapterScores, totalPoints, timeSpentSeconds } = progress;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs}s`;
  };

  const allCompleted = completedChapters.length === chapters.length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Hero Banner / Interactive Header */}
      <div className="relative bg-gradient-to-br from-amber-200 via-yellow-100 to-emerald-200 border-4 border-black rounded-3xl p-6 md:p-10 shadow-[8px_8px_0_0_#000] mb-12 overflow-hidden">
        {/* Halftone dots background effect */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 bg-black text-yellow-300 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase border-2 border-black shadow-[2px_2px_0_0_#eab308]">
              <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
              ISO 14001:2015 Interactive Masterclass • 45+ Min Simulation
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-neutral-900 tracking-tight leading-none drop-shadow-[2px_2px_0_#fff]">
              ECO-CORP <span className="text-emerald-700 underline decoration-wavy decoration-yellow-400">ADVENTURES</span>
            </h1>

            <p className="text-neutral-800 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
              Step into Apex Industrial Ltd. as the new Environmental Officer! Master Clauses 4 through 10, solve environmental aspects, ace internal audits, and save Blue River in this vibrant interactive simulation.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  const nextChap = chapters.find(c => !completedChapters.includes(c.id)) || chapters[0];
                  onSelectChapter(nextChap.id);
                }}
                className="flex items-center gap-3 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-neutral-900 font-black text-lg border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] active:translate-x-1 active:translate-y-1 transition-all"
              >
                <Play className="w-6 h-6 fill-black" />
                {completedChapters.length > 0 ? 'Continue Simulation' : 'Start Simulation'}
              </button>

              <button
                onClick={onOpenCertificate}
                className={`flex items-center gap-2 px-5 py-3.5 font-bold border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] transition-all active:translate-x-1 active:translate-y-1 ${
                  allCompleted ? 'bg-amber-400 hover:bg-amber-500 text-neutral-900 animate-bounce' : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                }`}
              >
                <Award className="w-5 h-5" />
                {allCompleted ? 'Claim Master Certificate' : 'View Certificate Status'}
              </button>
            </div>
          </div>

          {/* Quick Stats Box */}
          <div className="bg-white/90 backdrop-blur border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] space-y-4">
            <h3 className="text-lg font-black text-neutral-900 uppercase tracking-wide border-b-2 border-black pb-2 flex items-center justify-between">
              <span>Commander Stats</span>
              <span>📈</span>
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center font-bold text-sm">
                <span className="text-neutral-600">Chapters Completed:</span>
                <span className="px-2.5 py-1 bg-sky-200 border border-black rounded-md">{completedChapters.length} / 8</span>
              </div>
              <div className="w-full bg-neutral-200 h-4 border-2 border-black rounded-full overflow-hidden p-0.5">
                <div
                  className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(completedChapters.length / 8) * 100}%` }}
                />
              </div>

              <div className="flex justify-between items-center font-bold text-sm">
                <span className="text-neutral-600">Total Points:</span>
                <span className="px-2.5 py-1 bg-yellow-200 border border-black rounded-md">⭐ {totalPoints} PTS</span>
              </div>

              <div className="flex justify-between items-center font-bold text-sm">
                <span className="text-neutral-600">Study Time:</span>
                <span className="px-2.5 py-1 bg-purple-200 border border-black rounded-md">⏱️ {formatTime(timeSpentSeconds)}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-dashed border-neutral-400">
              <p className="text-xs text-neutral-500 text-center font-medium">
                Complete all 8 chapters and pass quizzes with 80%+ to unlock the ISO 14001 Master Certificate!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mini-Games Quick Hub */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-black text-neutral-900 flex items-center gap-3">
            <span>🎮</span> ISO 14001 Interactive Training Hub & Simulators
          </h2>
          <span className="text-xs font-bold bg-amber-200 border border-black px-3 py-1 rounded-full">
            Hands-on Practice
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Aspect & Impact Matrix Builder */}
          <div
            onClick={() => onOpenMiniGame('aspect')}
            className="group bg-emerald-50 hover:bg-emerald-100 border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-emerald-300 border-2 border-black rounded-xl flex items-center justify-center text-2xl font-black mb-4 shadow-[2px_2px_0_0_#000]">
                🌱
              </div>
              <h3 className="text-xl font-black text-neutral-900 group-hover:text-emerald-800 transition-colors mb-2">
                Aspect & Impact Matrix
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                Evaluate factory activities, score severity and probability, and determine significant environmental aspects (Clause 6.1).
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-black uppercase text-emerald-900 bg-emerald-200/80 px-3 py-1.5 rounded-lg border border-black w-fit">
              <Wrench className="w-4 h-4" /> Launch Mini-Game
            </div>
          </div>

          {/* Internal Audit Detective */}
          <div
            onClick={() => onOpenMiniGame('audit')}
            className="group bg-purple-50 hover:bg-purple-100 border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-purple-300 border-2 border-black rounded-xl flex items-center justify-center text-2xl font-black mb-4 shadow-[2px_2px_0_0_#000]">
                🕵️‍♂️
              </div>
              <h3 className="text-xl font-black text-neutral-900 group-hover:text-purple-800 transition-colors mb-2">
                Internal Audit Detective
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                Inspect department findings, spot non-conformities against ISO 14001 clauses, and formulate corrective actions (Clause 9.2 & 10.1).
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-black uppercase text-purple-900 bg-purple-200/80 px-3 py-1.5 rounded-lg border border-black w-fit">
              <ShieldAlert className="w-4 h-4" /> Launch Mini-Game
            </div>
          </div>

          {/* Emergency Spill Drill */}
          <div
            onClick={() => onOpenMiniGame('emergency')}
            className="group bg-amber-50 hover:bg-amber-100 border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-amber-300 border-2 border-black rounded-xl flex items-center justify-center text-2xl font-black mb-4 shadow-[2px_2px_0_0_#000]">
                🚨
              </div>
              <h3 className="text-xl font-black text-neutral-900 group-hover:text-amber-800 transition-colors mb-2">
                Emergency Spill Drill
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                Handle an unexpected chemical solvent leak in the warehouse. Test your spill kit deployment and emergency response skills (Clause 8.2).
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-900 bg-amber-200/80 px-3 py-1.5 rounded-lg border border-black w-fit">
              <Flame className="w-4 h-4" /> Launch Simulator
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-black text-neutral-900 flex items-center gap-3">
            <span>📚</span> Simulation Chapters (Clauses 1 to 10)
          </h2>
          <button
            onClick={onOpenGlossary}
            className="flex items-center gap-1.5 text-sm font-bold bg-neutral-200 hover:bg-neutral-300 border-2 border-black px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#000]"
          >
            <BookMarked className="w-4 h-4" /> ISO Glossary
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chapters.map((chapter) => {
            const isCompleted = completedChapters.includes(chapter.id);
            const score = chapterScores[chapter.id];

            return (
              <div
                key={chapter.id}
                onClick={() => onSelectChapter(chapter.id)}
                className={`group relative bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer flex flex-col justify-between ${
                  isCompleted ? 'bg-emerald-50/70 border-emerald-900' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-yellow-200 border-2 border-black rounded-full shadow-[2px_2px_0_0_#000]">
                      Chapter {chapter.id}
                    </span>
                    {isCompleted ? (
                      <span className="flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-200 px-2.5 py-1 rounded-full border-2 border-black shadow-[2px_2px_0_0_#000]">
                        <CheckCircle2 className="w-4 h-4" /> {score !== undefined ? `${score}%` : 'Done'}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-full border border-neutral-300">
                        ⏱️ ~{chapter.estimatedMinutes}m
                      </span>
                    )}
                  </div>

                  <div className="text-3xl mb-3">{chapter.badgeIcon}</div>

                  <h3 className="text-lg font-black text-neutral-900 group-hover:text-emerald-700 transition-colors mb-1 line-clamp-2">
                    {chapter.title}
                  </h3>

                  <p className="text-xs font-bold text-emerald-700 mb-2">
                    {chapter.clauseRange}
                  </p>

                  <p className="text-neutral-600 text-xs leading-relaxed mb-4 line-clamp-3">
                    {chapter.summary}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-dashed border-neutral-300 flex items-center justify-between">
                  <div className="text-xs font-black text-neutral-800">
                    Badge: <span className="text-amber-700">{chapter.badgeName}</span>
                  </div>
                  <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    →
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements & Badges Section */}
      <Achievements progress={progress} />
    </div>
  );
};
