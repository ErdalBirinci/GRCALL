import React from 'react';
import { Shield, BookOpen, Award, FileText, Home, Zap } from 'lucide-react';
import { AppView, UserProgress } from '../types';
import { CHAPTERS } from '../data/chaptersData';

interface NavbarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  progress: UserProgress;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, progress }) => {
  return (
    <header className="sticky top-0 z-50 bg-amber-50 border-b-3 border-black shadow-[0_4px_0_0_#000] px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo / Brand */}
        <div 
          onClick={() => setCurrentView('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000] group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[5px_5px_0_0_#000] transition-all">
            <Shield className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-black font-sans uppercase">
              ISO 37301 <span className="bg-yellow-300 px-1 border border-black rounded">Compliance Academy</span>
            </h1>
            <p className="text-xs font-bold text-gray-700">Interactive Training Simulation</p>
          </div>
        </div>

        {/* Stats & Badges */}
        <div className="flex items-center gap-3 bg-white border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0_0_#000]">
          <div className="flex items-center gap-1.5 text-amber-600 font-black text-sm whitespace-nowrap">
            <Zap className="w-4 h-4 fill-amber-400 text-black stroke-[2]" />
            <span>{progress.xp} XP</span>
          </div>
          <div className="h-4 w-0.5 bg-black shrink-0"></div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 whitespace-nowrap">
            <span>Badges:</span> 
            <span className="inline-flex items-center justify-center bg-emerald-200 px-1.5 py-0.5 rounded border border-black text-black font-black">
              {progress.badges.length}
            </span>
          </div>
          <div className="h-4 w-0.5 bg-black shrink-0"></div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 whitespace-nowrap">
            <span>Chapters:</span> 
            <span className="inline-flex items-center justify-center bg-blue-200 px-1.5 py-0.5 rounded border border-black text-black font-black">
              {progress.completedChapters.length}/{CHAPTERS.length}
            </span>
          </div>
        </div>

        {/* Navigation Actions */}
        <nav className="flex items-center gap-2 flex-wrap justify-center">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-black uppercase border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all ${
              currentView === 'dashboard' ? 'bg-yellow-400 translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' : 'bg-white hover:bg-yellow-100'
            }`}
          >
            <Home className="w-3.5 h-3.5" /> Hub
          </button>

          <button
            onClick={() => setCurrentView('clauses')}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-black uppercase border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all ${
              currentView === 'clauses' ? 'bg-yellow-400 translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' : 'bg-white hover:bg-yellow-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Clauses
          </button>

          <button
            onClick={() => setCurrentView('cases')}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-black uppercase border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all ${
              currentView === 'cases' ? 'bg-yellow-400 translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' : 'bg-white hover:bg-yellow-100'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Cases
          </button>

          <button
            onClick={() => setCurrentView('tools')}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-black uppercase border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all ${
              currentView === 'tools' ? 'bg-yellow-400 translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' : 'bg-white hover:bg-yellow-100'
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> Tool Suite
          </button>

          <button
            onClick={() => setCurrentView('exam')}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-black uppercase border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all ${
              currentView === 'exam' ? 'bg-yellow-400 translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' : 'bg-white hover:bg-yellow-100'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> Exam
          </button>

          {progress.examPassed && (
            <button
              onClick={() => setCurrentView('certificate')}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-black uppercase border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] bg-emerald-400 hover:bg-emerald-300 animate-pulse"
            >
              <Award className="w-3.5 h-3.5" /> Certificate
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
