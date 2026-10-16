import React from 'react';
import { ShieldCheck, Award, BookOpen, Terminal, CheckCircle2, RotateCcw } from 'lucide-react';
import { UserProgress } from '../types';

interface NavbarProps {
  progress: UserProgress;
  activeTab: 'story' | 'labs' | 'exam' | 'glossary' | 'enhancements';
  setActiveTab: (tab: 'story' | 'labs' | 'exam' | 'glossary' | 'enhancements') => void;
  onReset: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ progress, activeTab, setActiveTab, onReset }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b-3 border-zinc-900 dark:border-zinc-100 px-4 py-3 shadow-[0_4px_0px_#18181b] dark:shadow-[0_4px_0px_#f4f4f5]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2 rounded-lg border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black text-xl">
            🛡️
          </div>
          <div>
            <h1 className="font-black text-lg md:text-xl tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              K-ISMS & ISMS-P <span className="bg-yellow-300 text-zinc-900 px-2 py-0.5 text-xs border border-zinc-900 rounded font-bold">STORY MASTERCLASS</span>
            </h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">Interactive Compliance & Audit Training Simulation (Offline Ready)</p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <div className="bg-emerald-100 dark:bg-emerald-950/60 border-2 border-zinc-900 dark:border-emerald-700 px-3 py-1 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-[2px_2px_0px_#18181b]">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Compliance: {progress.compliancePercentage}%</span>
          </div>
          <div className="bg-amber-100 dark:bg-amber-950/60 border-2 border-zinc-900 dark:border-amber-700 px-3 py-1 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-[2px_2px_0px_#18181b]">
            <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>XP: {progress.score} PTS</span>
          </div>
          <div className="bg-indigo-100 dark:bg-indigo-950/60 border-2 border-zinc-900 dark:border-indigo-700 px-3 py-1 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-[2px_2px_0px_#18181b]">
            <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Badges: {progress.unlockedBadges.length}/6</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('story')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] transition-all flex items-center gap-1.5 ${
              activeTab === 'story' ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-yellow-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Story Chapters
          </button>
          <button
            onClick={() => setActiveTab('labs')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] transition-all flex items-center gap-1.5 ${
              activeTab === 'labs' ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-yellow-100'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" /> Compliance Labs
          </button>
          <button
            onClick={() => setActiveTab('exam')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] transition-all flex items-center gap-1.5 ${
              activeTab === 'exam' ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-yellow-100'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> KISA Final Exam
          </button>
          <button
            onClick={() => setActiveTab('glossary')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] transition-all flex items-center gap-1.5 ${
              activeTab === 'glossary' ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-yellow-100'
            }`}
          >
            📖 Glossary
          </button>
          <button
            onClick={() => setActiveTab('enhancements')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] transition-all flex items-center gap-1.5 ${
              activeTab === 'enhancements' ? 'bg-yellow-300 text-zinc-900 translate-y-0.5 shadow-none' : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-yellow-100'
            }`}
          >
            ✨ Enhancements
          </button>
          <button
            onClick={onReset}
            title="Reset Simulation Progress"
            className="p-1.5 rounded-lg bg-rose-200 dark:bg-rose-950 text-rose-800 dark:text-rose-200 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] hover:bg-rose-300"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
