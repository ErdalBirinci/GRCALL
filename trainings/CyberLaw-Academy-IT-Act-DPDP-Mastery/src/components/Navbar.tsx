import React from 'react';
import { Shield, BookOpen, Award, Terminal, HelpCircle, FileText, CheckSquare, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'simulator' | 'quiz' | 'glossary' | 'badges';
  setActiveTab: (tab: 'home' | 'simulator' | 'quiz' | 'glossary' | 'badges') => void;
  totalXP: number;
  completedCount: number;
  unlockedBadgesCount: number;
  onOpenCertificate: () => void;
  canClaimCertificate: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  totalXP,
  completedCount,
  unlockedBadgesCount,
  onOpenCertificate,
  canClaimCertificate,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-amber-50 dark:bg-slate-900 border-b-4 border-black dark:border-amber-400 shadow-[0_4px_0_0_#000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Logo / Brand */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000] group-hover:rotate-6 transition-transform">
            <Shield className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest px-2 py-0.5 bg-black text-yellow-400 font-extrabold rounded">
                ISSUE #1-6
              </span>
              <span className="text-xs font-bold text-red-600 bg-red-100 dark:bg-red-950 px-2 py-0.5 rounded border border-red-500">
                IT ACT & DPDP
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase font-serif">
              CyberLaw <span className="text-amber-600 dark:text-yellow-400 underline decoration-wavy decoration-2">Academy</span>
            </h1>
          </div>
        </div>

        {/* Navigation Actions */}
        <nav className="flex items-center flex-wrap gap-2 md:gap-3">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3.5 py-2 font-bold text-sm rounded-lg border-2 border-black flex items-center gap-2 shadow-[2px_2px_0_0_#000] transition-all ${
              activeTab === 'home'
                ? 'bg-yellow-400 text-black translate-x-0.5 translate-y-0.5 shadow-none'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-yellow-100'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>Training Issues ({completedCount}/6)</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-3.5 py-2 font-bold text-sm rounded-lg border-2 border-black flex items-center gap-2 shadow-[2px_2px_0_0_#000] transition-all ${
              activeTab === 'simulator'
                ? 'bg-yellow-400 text-black translate-x-0.5 translate-y-0.5 shadow-none'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-yellow-100'
            }`}
          >
            <Terminal className="w-4 h-4 text-emerald-600" />
            <span>Audit Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3.5 py-2 font-bold text-sm rounded-lg border-2 border-black flex items-center gap-2 shadow-[2px_2px_0_0_#000] transition-all ${
              activeTab === 'quiz'
                ? 'bg-yellow-400 text-black translate-x-0.5 translate-y-0.5 shadow-none'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-yellow-100'
            }`}
          >
            <CheckSquare className="w-4 h-4 text-indigo-600" />
            <span>Quiz Arena</span>
          </button>

          <button
            onClick={() => setActiveTab('glossary')}
            className={`px-3.5 py-2 font-bold text-sm rounded-lg border-2 border-black flex items-center gap-2 shadow-[2px_2px_0_0_#000] transition-all ${
              activeTab === 'glossary'
                ? 'bg-yellow-400 text-black translate-x-0.5 translate-y-0.5 shadow-none'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-yellow-100'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-purple-600" />
            <span>Statute Lexicon</span>
          </button>

          <button
            onClick={() => setActiveTab('badges')}
            className={`px-3.5 py-2 font-bold text-sm rounded-lg border-2 border-black flex items-center gap-2 shadow-[2px_2px_0_0_#000] transition-all ${
              activeTab === 'badges'
                ? 'bg-yellow-400 text-black translate-x-0.5 translate-y-0.5 shadow-none'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-yellow-100'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>Badges ({unlockedBadgesCount}/8)</span>
          </button>

          {/* XP & Certificate */}
          <div className="flex items-center gap-2 pl-2 border-l-2 border-black dark:border-slate-700">
            <div className="bg-amber-100 dark:bg-amber-950/60 border-2 border-black px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-[2px_2px_0_0_#000]">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400 animate-pulse" />
              <span className="font-black text-xs md:text-sm text-slate-900 dark:text-white">{totalXP} XP</span>
            </div>

            {canClaimCertificate && (
              <button
                onClick={onOpenCertificate}
                className="bg-red-500 hover:bg-red-600 text-white font-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_#000] text-xs flex items-center gap-1.5 animate-bounce"
              >
                <FileText className="w-4 h-4" />
                <span>Certificate!</span>
              </button>
            )}
          </div>

        </nav>
      </div>
    </header>
  );
};

