import { Check, Lock, Play, ChevronRight, RotateCcw } from 'lucide-react';
import React from 'react';
import { chapters } from '../data/chapters';

interface Props {
  completedChapters: string[];
  chapterScores: Record<string, number>;
  onSelectChapter: (id: string) => void;
  onReset: () => void;
}

export function ProgressMap({ completedChapters, chapterScores, onSelectChapter, onReset }: Props) {
  return (
    <div className="min-h-screen bg-indigo-50 p-4 md:p-8 font-sans relative"
         style={{ backgroundImage: 'radial-gradient(#c7d2fe 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
      
      {/* Reset Button */}
      <button 
        onClick={onReset}
        className="absolute top-6 right-6 flex items-center gap-2 bg-white/80 hover:bg-white text-slate-500 hover:text-red-600 px-4 py-2 rounded-full shadow-sm border border-slate-200 transition-colors font-semibold text-sm"
        title="Reset all progress"
      >
        <RotateCcw className="w-4 h-4" /> Reset
      </button>

      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center mt-8">
          <span className="bg-white border-2 border-slate-800 text-slate-800 rounded-full px-5 py-1.5 font-bold text-sm tracking-widest uppercase shadow-sm">
            Campaign Map
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-6 tracking-tight">Simulation Chapters</h1>
          <p className="text-slate-600 mt-4 text-lg font-medium">Complete all issues to achieve NIS2 compliance certification.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chapters.map((chapter, index) => {
            const isCompleted = completedChapters.includes(chapter.id);
            const isUnlocked = index === 0 || completedChapters.includes(chapters[index - 1].id);
            const score = chapterScores[chapter.id];
            
            return (
              <div 
                key={chapter.id} 
                onClick={() => isUnlocked && onSelectChapter(chapter.id)}
                className={`relative flex flex-col bg-white rounded-3xl border-2 ${isUnlocked ? 'border-slate-800 shadow-lg hover:-translate-y-1 hover:shadow-xl cursor-pointer' : 'border-slate-300 opacity-60'} transition-all p-8 group`}
              >
                {/* Status Badge */}
                <div className={`absolute -top-5 -right-5 w-14 h-14 rounded-full border-2 border-slate-800 flex items-center justify-center shadow-sm ${isCompleted ? 'bg-green-400' : isUnlocked ? 'bg-yellow-300' : 'bg-slate-100'}`}>
                  {isCompleted ? <Check className="w-7 h-7 text-slate-900" strokeWidth={2.5} /> : isUnlocked ? <Play className="w-7 h-7 text-slate-900 ml-1" strokeWidth={2.5} /> : <Lock className="w-6 h-6 text-slate-400" strokeWidth={2.5} />}
                </div>

                <div className="flex justify-between items-center mb-3">
                  <div className="text-slate-400 font-bold uppercase tracking-wider text-sm">Issue #{index + 1}</div>
                  {isCompleted && score !== undefined && (
                    <div className="bg-slate-100 text-slate-700 text-xs font-bold px-2 py-1 rounded-md">
                      Score: {score}/{chapter.quiz.length}
                    </div>
                  )}
                </div>
                
                <h3 className="font-extrabold text-2xl text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">{chapter.title.split(': ')[1] || chapter.title}</h3>
                <p className="text-slate-600 font-medium flex-grow leading-relaxed">{chapter.description}</p>
                
                {isUnlocked && !isCompleted && (
                  <div className="mt-8 flex items-center text-blue-600 font-bold text-sm uppercase tracking-wider group-hover:gap-2 transition-all">
                    Start Chapter <ChevronRight className="w-5 h-5" />
                  </div>
                )}
                {isCompleted && (
                  <div className="mt-8 flex items-center justify-between text-green-600 font-bold text-sm uppercase tracking-wider group-hover:gap-2 transition-all">
                    <span>Completed</span>
                    <span className="text-blue-600 group-hover:underline">Replay <ChevronRight className="w-4 h-4 inline" /></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
