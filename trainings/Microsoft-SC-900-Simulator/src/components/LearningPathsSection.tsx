import React, { useState } from 'react';
import { UserProgress, AppView } from '../types';
import { LEARNING_PATHS, getPathProgress, isStepCompleted, LearningPath, PathStep } from '../data/learningPathsData';
import { 
  Compass, 
  Key, 
  Shield, 
  Lock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  PlayCircle, 
  Clock, 
  Zap, 
  Sparkles,
  BookOpen,
  Wrench
} from 'lucide-react';

interface LearningPathsSectionProps {
  progress: UserProgress;
  onSelectView: (view: AppView) => void;
  onSelectChapter: (chapterId: number) => void;
  onSelectLabTab: (labTab: 'ca' | 'dlp' | 'xdr' | 'kql' | 'score') => void;
}

export const LearningPathsSection: React.FC<LearningPathsSectionProps> = ({
  progress,
  onSelectView,
  onSelectChapter,
  onSelectLabTab,
}) => {
  const [selectedPathId, setSelectedPathId] = useState<string>('identity-path');

  const activePath = LEARNING_PATHS.find(p => p.id === selectedPathId) || LEARNING_PATHS[0];
  const { completedSteps, totalSteps, percentage, nextStep } = getPathProgress(activePath, progress);

  const getDomainIcon = (iconName: string) => {
    switch (iconName) {
      case 'Key': return <Key className="w-6 h-6 text-black" />;
      case 'Shield': return <Shield className="w-6 h-6 text-black" />;
      case 'Lock': return <Lock className="w-6 h-6 text-black" />;
      default: return <Award className="w-6 h-6 text-black" />;
    }
  };

  const handleStepClick = (step: PathStep) => {
    if (step.type === 'chapter' && step.targetChapterId) {
      onSelectChapter(step.targetChapterId);
    } else if (step.type === 'lab' && step.targetLabTab) {
      onSelectLabTab(step.targetLabTab);
    } else if (step.type === 'exam') {
      onSelectView('exam');
    }
  };

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 bg-black text-cyan-300 font-black text-xs px-3 py-1 rounded-lg uppercase">
            <Compass className="w-4 h-4 text-cyan-300" />
            <span>SC-900 SYLLABUS DIRECTED LEARNING PATHS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight">
            GUIDED DOMAIN LEARNING PATHS
          </h2>
          <p className="text-xs sm:text-sm font-bold text-slate-700">
            Follow structured chapter and hands-on lab sequences aligned directly with Microsoft SC-900 exam objectives.
          </p>
        </div>

        {/* Selected Path Quick Progress Dial */}
        <div className="bg-cyan-100 border-3 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4 shrink-0">
          <div className="text-center">
            <span className="text-[10px] font-black text-slate-500 uppercase block">TRACK COMPLETED</span>
            <span className="text-xl font-black text-black">{completedSteps} / {totalSteps} STEPS</span>
          </div>
          <div className="h-8 w-0.5 bg-black" />
          <div className="text-center">
            <span className="text-[10px] font-black text-slate-500 uppercase block">MASTERY</span>
            <span className="text-xl font-black text-cyan-800">{percentage}%</span>
          </div>
        </div>
      </div>

      {/* Path Domain Track Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LEARNING_PATHS.map(path => {
          const isSelected = path.id === selectedPathId;
          const pathStats = getPathProgress(path, progress);

          return (
            <button
              key={path.id}
              onClick={() => setSelectedPathId(path.id)}
              className={`p-4 rounded-2xl border-3 border-black text-left transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'bg-amber-300 text-black transform -translate-y-1 ring-2 ring-black'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase ${path.badgeColor}`}>
                  {path.examWeight}
                </span>
                <span className="font-black text-xs text-black">
                  {pathStats.percentage}%
                </span>
              </div>

              <div>
                <h4 className="font-black text-sm uppercase tracking-tight text-black line-clamp-1">
                  {path.title}
                </h4>
                <p className="text-[11px] font-bold text-slate-600 line-clamp-2 mt-0.5">
                  {path.description}
                </p>
              </div>

              {/* Progress mini bar */}
              <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden border border-black">
                <div
                  className="bg-black h-full transition-all duration-300"
                  style={{ width: `${pathStats.percentage}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Learning Path Detail Card */}
      <div className="bg-slate-50 border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-6">
        {/* Active Path Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border-2 border-black p-4 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-300 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {getDomainIcon(activePath.iconName)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xs text-black uppercase bg-black text-white px-2 py-0.5 rounded">
                  {activePath.badge}
                </span>
                <span className="font-black text-xs text-purple-800 uppercase">
                  WEIGHT: {activePath.examWeight}
                </span>
              </div>
              <h3 className="font-black text-xl text-black uppercase mt-0.5">
                {activePath.title}
              </h3>
            </div>
          </div>

          {nextStep ? (
            <button
              onClick={() => handleStepClick(nextStep)}
              className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs uppercase border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 shrink-0"
            >
              <PlayCircle className="w-4 h-4 fill-black text-cyan-400" />
              <span>CONTINUE PATH: {nextStep.title} →</span>
            </button>
          ) : (
            <div className="px-4 py-2 bg-emerald-300 text-black font-black text-xs uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
              🎉 TRACK FULLY MASTERED!
            </div>
          )}
        </div>

        {/* Step Sequence Timeline */}
        <div className="space-y-3">
          <h4 className="font-black text-xs text-black uppercase tracking-wider">
            RECOMMENDED LEARNING SEQUENCE ({activePath.steps.length} STEPS)
          </h4>

          <div className="space-y-3">
            {activePath.steps.map((step, idx) => {
              const completed = isStepCompleted(step, progress);
              const isNext = nextStep?.id === step.id;

              return (
                <div
                  key={step.id}
                  onClick={() => handleStepClick(step)}
                  className={`border-3 border-black p-4 rounded-xl cursor-pointer transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    completed
                      ? 'bg-emerald-50 border-emerald-700 hover:bg-emerald-100'
                      : isNext
                      ? 'bg-amber-200 border-black ring-2 ring-black hover:bg-amber-300'
                      : 'bg-white hover:bg-slate-100 opacity-90'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Step Index Badge */}
                    <span className={`w-8 h-8 rounded-lg border-2 border-black font-black text-xs flex items-center justify-center shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
                      completed ? 'bg-emerald-400 text-black' : isNext ? 'bg-black text-yellow-300' : 'bg-slate-200 text-slate-800'
                    }`}>
                      {completed ? '✓' : idx + 1}
                    </span>

                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase ${
                          step.type === 'chapter' ? 'bg-cyan-200 text-black' : step.type === 'lab' ? 'bg-emerald-200 text-black' : 'bg-red-300 text-black'
                        }`}>
                          {step.type === 'chapter' ? 'STORY CHAPTER' : step.type === 'lab' ? 'HANDS-ON LAB' : 'EXAM SIMULATOR'}
                        </span>

                        <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>~{step.estimatedMinutes} MINS</span>
                        </span>
                      </div>

                      <h5 className="font-black text-sm text-black uppercase">
                        {step.title}
                      </h5>
                      <p className="font-extrabold text-xs text-slate-600">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Status / Launch Button */}
                  <div className="shrink-0 w-full sm:w-auto text-right">
                    {completed ? (
                      <span className="inline-flex items-center gap-1 font-black text-xs text-emerald-800 bg-emerald-200 border border-black px-3 py-1.5 rounded-lg uppercase">
                        <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                        <span>COMPLETED</span>
                      </span>
                    ) : isNext ? (
                      <button className="w-full sm:w-auto px-4 py-1.5 bg-black text-yellow-300 font-black text-xs uppercase border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1">
                        <span>LAUNCH STEP</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="inline-block text-xs font-black text-slate-500 bg-slate-200 border border-slate-400 px-3 py-1.5 rounded-lg uppercase">
                        UPCOMING
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
