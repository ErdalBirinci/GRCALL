import React from 'react';
import { ISO_CHAPTERS } from '../data/isoContent';
import { UserProgress } from '../types';
import { Building2, Compass, Wrench, Activity, BarChart3, Award, Play, CheckCircle2, Lock } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface DashboardProps {
  progress: UserProgress;
  onSelectChapter: (chapterId: number) => void;
  onOpenCertificate: () => void;
}

const ICONS: Record<string, any> = {
  Building2,
  Compass,
  Wrench,
  Activity,
  BarChart3,
  Award
};

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onSelectChapter,
  onOpenCertificate
}) => {
  const completedCount = progress.completedChapters.length;
  const progressPercent = Math.round((completedCount / ISO_CHAPTERS.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 border-4 border-black rounded-2xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        
        {/* Halftone dots overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-block bg-red-600 text-white font-black text-xs px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-4 transform -rotate-1 uppercase tracking-wider">
            ⚡ ISO 55001 Asset Management Simulation
          </div>
          
          <h1 className="font-black text-3xl md:text-5xl text-black font-mono tracking-tight uppercase leading-none mb-4">
            Master ISO 55001 with Simulation!
          </h1>
          
          <p className="font-medium text-sm md:text-base text-gray-900 mb-6 leading-relaxed">
            Welcome to Apex Industries! Step into the shoes of Lead Asset Manager Alex Rivera. Navigate equipment breakdowns, audit interrogations, risk assessments, and master every single clause from Clause 4 to Clause 10 in this 45+ minute immersive simulation.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                soundManager.playClick();
                // Find first uncompleted or chapter 1
                const nextId = ISO_CHAPTERS.find(c => !progress.completedChapters.includes(c.id))?.id || 1;
                onSelectChapter(nextId);
              }}
              className="bg-black text-white hover:bg-gray-800 border-3 border-black px-6 py-3 rounded-xl font-black text-base shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] flex items-center gap-2 cursor-pointer transition-transform active:translate-y-0.5"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{completedCount === 0 ? 'Start Chapter 1' : 'Continue Training'}</span>
            </button>

            {completedCount === 6 && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenCertificate();
                }}
                className="bg-emerald-300 hover:bg-emerald-400 text-black border-3 border-black px-6 py-3 rounded-xl font-black text-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 cursor-pointer transition-transform active:translate-y-0.5"
              >
                <Award className="w-5 h-5" />
                <span>View Certificate</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar in Hero */}
        <div className="mt-8 pt-6 border-t-2 border-black/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {progressPercent}%
            </div>
            <div>
              <span className="font-black text-xs uppercase block text-black">Overall Completion</span>
              <span className="font-bold text-xs text-gray-800">{completedCount} of 6 Chapters Completed</span>
            </div>
          </div>

          <div className="flex-1 max-w-xs bg-white/80 border-2 border-black h-4 rounded-full overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <div 
              className="bg-emerald-400 h-full border-r-2 border-black transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* Chapters Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-black text-2xl uppercase tracking-wide font-mono text-black">Training Chapters</h2>
            <p className="text-sm font-bold text-gray-600">Complete each chapter to unlock the next and master ISO 55001</p>
          </div>
          <span className="bg-purple-200 border-2 border-black px-3 py-1 rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            ⚡ 6 Comprehensive Acts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ISO_CHAPTERS.map((chapter, index) => {
            const isCompleted = progress.completedChapters.includes(chapter.id);
            const isUnlocked = chapter.id === 1 || progress.completedChapters.includes(chapter.id - 1);
            const score = progress.chapterScores[chapter.id] || 0;
            const IconComponent = ICONS[chapter.iconName] || Building2;

            return (
              <div
                key={chapter.id}
                onClick={() => {
                  if (isUnlocked) {
                    soundManager.playClick();
                    onSelectChapter(chapter.id);
                  } else {
                    soundManager.playError();
                    alert('Please complete the preceding chapters first!');
                  }
                }}
                className={`bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-all ${
                  isUnlocked ? 'cursor-pointer hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]' : 'opacity-60 cursor-not-allowed bg-gray-50'
                }`}
              >
                <div>
                  {/* Top tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-yellow-200 border-2 border-black px-2.5 py-1 rounded-md font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-mono">
                      {chapter.clauseRef}
                    </span>

                    {isCompleted ? (
                      <span className="bg-emerald-300 border-2 border-black px-2.5 py-1 rounded-md font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Completed ({score}%)</span>
                      </span>
                    ) : isUnlocked ? (
                      <span className="bg-blue-200 border-2 border-black px-2.5 py-1 rounded-md font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        Ready
                      </span>
                    ) : (
                      <span className="bg-gray-200 border-2 border-black px-2.5 py-1 rounded-md font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Locked</span>
                      </span>
                    )}
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-amber-100 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
                      <IconComponent className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-gray-500 uppercase block">Act 0{chapter.id}</span>
                      <h3 className="font-black text-lg text-black leading-tight font-mono">{chapter.title.split(':')[1] || chapter.title}</h3>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-gray-700 mb-6 leading-relaxed">
                    {chapter.description}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="pt-4 border-t-2 border-dashed border-gray-300 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-500">
                    {chapter.steps.length} Scenes + Quiz
                  </span>
                  <div className={`font-black text-xs px-4 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    isUnlocked ? 'bg-yellow-300 text-black hover:bg-yellow-400' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {isUnlocked ? (isCompleted ? 'Review Chapter' : 'Play Chapter') : 'Locked'}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
