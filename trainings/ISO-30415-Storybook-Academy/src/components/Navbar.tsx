import React, { useState } from 'react';
import { BookOpen, Award, CheckSquare, Search, FileText, RotateCcw, Volume2, VolumeX, Menu, X } from 'lucide-react';
import { UserProgress } from '../types';

interface NavbarProps {
  currentView: 'dashboard' | 'module' | 'audit' | 'exam';
  setCurrentView: (view: 'dashboard' | 'module' | 'audit' | 'exam') => void;
  progress: UserProgress;
  onOpenGlossary: () => void;
  onOpenNotepad: () => void;
  onResetProgress: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  progress,
  onOpenGlossary,
  onOpenNotepad,
  onResetProgress,
  soundEnabled,
  setSoundEnabled,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const completedCount = progress.completedModules.length;
  const totalModules = 8;
  const progressPercent = Math.round((completedCount / totalModules) * 100);

  return (
    <header className="sticky top-0 z-50 bg-amber-100 border-b-4 border-black shadow-[0_4px_0_0_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 gap-2 flex-wrap xl:flex-nowrap">
          
          {/* Logo & Title */}
          <div 
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center space-x-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-400 border-3 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform">
              <span className="font-black text-lg sm:text-xl text-black">ISO</span>
            </div>
            <div>
              <h1 className="font-black text-base sm:text-xl text-black tracking-tight font-sans uppercase">
                ISO 30415 <span className="text-rose-600 bg-amber-300 px-1 border-2 border-black inline-block rotate-1 text-xs sm:text-sm">STORYBOOK ACADEMY</span>
              </h1>
              <p className="text-[11px] font-bold text-slate-700 hidden md:block">
                Diversity & Inclusion Simulation (45+ Min Deep Dive)
              </p>
            </div>
          </div>

          {/* Right side controls container */}
          <div className="flex items-center space-x-2 sm:space-x-3 ml-auto xl:ml-0 flex-wrap sm:flex-nowrap gap-y-2">
            
            {/* Progress Widget */}
            <div className="hidden sm:flex items-center space-x-3 bg-white px-3 py-1.5 border-3 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <div className="text-right">
                <div className="text-[10px] font-black uppercase text-slate-600">Progress</div>
                <div className="text-xs font-black text-rose-600">{completedCount}/{totalModules} ({progressPercent}%)</div>
              </div>
              <div className="w-20 bg-slate-200 border-2 border-black h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-400 h-full border-r-2 border-black transition-all duration-500" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Desktop Nav Actions */}
            <div className="hidden md:flex items-center space-x-1.5">
              <button
                onClick={() => setCurrentView('audit')}
                className={`px-2.5 py-1.5 border-2 border-black rounded-xl font-black text-xs sm:text-sm flex items-center space-x-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-0.5 ${
                  currentView === 'audit' ? 'bg-cyan-400 text-black' : 'bg-white text-black hover:bg-slate-100'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
                <span className="hidden lg:inline">Audit Mission</span>
                <span className="lg:hidden">Audit</span>
              </button>

              <button
                onClick={() => setCurrentView('exam')}
                className={`px-2.5 py-1.5 border-2 border-black rounded-xl font-black text-xs sm:text-sm flex items-center space-x-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-0.5 ${
                  currentView === 'exam' ? 'bg-purple-400 text-black' : 'bg-white text-black hover:bg-slate-100'
                }`}
              >
                <Award className="w-4 h-4" />
                <span className="hidden lg:inline">Final Exam</span>
                <span className="lg:hidden">Exam</span>
              </button>

              <button
                onClick={onOpenGlossary}
                className="px-2.5 py-1.5 bg-amber-300 border-2 border-black rounded-xl font-black text-xs sm:text-sm flex items-center space-x-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-amber-400 transition-all hover:-translate-y-0.5"
                title="ISO 30415 Glossary"
              >
                <Search className="w-4 h-4" />
                <span className="hidden lg:inline">Glossary</span>
              </button>

              <button
                onClick={onOpenNotepad}
                className="px-2.5 py-1.5 bg-rose-200 border-2 border-black rounded-xl font-black text-xs sm:text-sm flex items-center space-x-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-rose-300 transition-all hover:-translate-y-0.5"
                title="Study Notes"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden lg:inline">Notes</span>
              </button>

              <button
                onClick={onResetProgress}
                className="p-1.5 bg-slate-200 border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-300 transition-all text-red-600"
                title="Reset Academy Progress"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-1.5 bg-white border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-100 transition-all"
                title={soundEnabled ? "Mute Sound Effects" : "Enable Sound Effects"}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              </button>
            </div>

            {/* Mobile / Tablet Hamburger Toggle */}
            <div className="flex md:hidden items-center space-x-1.5">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 bg-white border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 bg-amber-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-amber-50 border-t-3 border-black p-4 space-y-3">
          <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <div className="text-xs font-black uppercase text-slate-600">Academy Progress</div>
            <div className="text-sm font-black text-rose-600 mb-2">{completedCount} / {totalModules} Modules ({progressPercent}%)</div>
            <div className="w-full bg-slate-200 border-2 border-black h-3 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setCurrentView('dashboard'); setMobileMenuOpen(false); }}
              className="p-3 bg-white border-2 border-black rounded-xl font-black text-sm flex items-center justify-center space-x-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Modules</span>
            </button>
            <button
              onClick={() => { setCurrentView('audit'); setMobileMenuOpen(false); }}
              className="p-3 bg-cyan-300 border-2 border-black rounded-xl font-black text-sm flex items-center justify-center space-x-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            >
              <CheckSquare className="w-4 h-4" />
              <span>Audit Mission</span>
            </button>
            <button
              onClick={() => { setCurrentView('exam'); setMobileMenuOpen(false); }}
              className="p-3 bg-purple-300 border-2 border-black rounded-xl font-black text-sm flex items-center justify-center space-x-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            >
              <Award className="w-4 h-4" />
              <span>Final Exam</span>
            </button>
            <button
              onClick={() => { onOpenGlossary(); setMobileMenuOpen(false); }}
              className="p-3 bg-amber-300 border-2 border-black rounded-xl font-black text-sm flex items-center justify-center space-x-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            >
              <Search className="w-4 h-4" />
              <span>Glossary</span>
            </button>
          </div>

          <div className="flex space-x-2 pt-2">
            <button
              onClick={() => { onOpenNotepad(); setMobileMenuOpen(false); }}
              className="flex-1 p-2 bg-rose-200 border-2 border-black rounded-xl font-black text-sm flex items-center justify-center space-x-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            >
              <FileText className="w-4 h-4" />
              <span>Study Notes</span>
            </button>
            <button
              onClick={() => { onResetProgress(); setMobileMenuOpen(false); }}
              className="p-2 bg-slate-200 border-2 border-black rounded-xl font-black text-sm flex items-center justify-center space-x-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-red-600"
              title="Reset Progress"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
