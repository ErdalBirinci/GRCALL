import React from 'react';
import { Shield, BookOpen, Award, HelpCircle, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface NavbarProps {
  currentView: 'chapters' | 'story' | 'case_study' | 'quiz' | 'certificate' | 'tara_calc' | 'vsoc_sim' | 'audit_checklist' | 'arch_viz' | 'flashcards' | 'analytics' | 'notes' | 'timer' | 'resources' | 'practice_exam';
  onNavigate: (view: 'chapters' | 'story' | 'case_study' | 'quiz' | 'certificate' | 'tara_calc' | 'vsoc_sim' | 'audit_checklist' | 'arch_viz' | 'flashcards' | 'analytics' | 'notes' | 'timer' | 'resources' | 'practice_exam') => void;
  xp: number;
  badgesCount: number;
  completedChaptersCount: number;
  onOpenGlossary: () => void;
  onOpenAchievements: () => void;
  onOpenExam: () => void;
  onResetProgress: () => void;
  examPassed: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  xp,
  badgesCount,
  completedChaptersCount,
  onOpenGlossary,
  onOpenAchievements,
  onOpenExam,
  onResetProgress,
  examPassed
}) => {
  return (
    <header className="sticky top-0 z-50 bg-amber-50 border-b-4 border-slate-900 shadow-[0_4px_0_0_#0f172a] px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Logo / Title */}
        <div 
          onClick={() => { soundFX.playClick(); onNavigate('chapters'); }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 bg-yellow-400 border-3 border-slate-900 rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#0f172a] transform group-hover:rotate-6 transition-transform">
            <Shield className="w-7 h-7 text-slate-900 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-yellow-300 px-2 py-0.5 rounded-md border border-slate-900">ISO 21434</span>
              <span className="text-xs font-bold text-amber-700">STORY ACADEMY</span>
            </div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight font-sans drop-shadow-[1px_1px_0_#fff]">
              Automotive Cyber Masterclass
            </h1>
          </div>
        </div>

        {/* Stats & Controls */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3">
          {/* XP Badge */}
          <div className="flex items-center gap-1.5 bg-yellow-300 border-2 border-slate-900 px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#0f172a] font-black text-slate-900 text-sm">
            <Sparkles className="w-4 h-4 text-amber-800 fill-amber-400" />
            <span>{xp} XP</span>
          </div>

          {/* Badges Button */}
          <button
            onClick={() => { soundFX.playClick(); onOpenAchievements(); }}
            className="flex items-center gap-1.5 bg-sky-200 hover:bg-sky-300 border-2 border-slate-900 px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#0f172a] font-bold text-slate-900 text-sm transition-transform active:translate-y-0.5"
          >
            <Trophy className="w-4 h-4 text-sky-700" />
            <span>{badgesCount} Badges</span>
          </button>

          {/* Glossary Button */}
          <button
            onClick={() => { soundFX.playClick(); onOpenGlossary(); }}
            className="flex items-center gap-1.5 bg-emerald-200 hover:bg-emerald-300 border-2 border-slate-900 px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#0f172a] font-bold text-slate-900 text-sm transition-transform active:translate-y-0.5"
          >
            <HelpCircle className="w-4 h-4 text-emerald-800" />
            <span>Glossary</span>
          </button>

          {/* Exam / Certificate Button */}
          {completedChaptersCount >= 6 ? (
            <button
              onClick={() => { soundFX.playClick(); examPassed ? onNavigate('certificate') : onOpenExam(); }}
              className="flex items-center gap-1.5 bg-rose-400 hover:bg-rose-500 text-white border-2 border-slate-900 px-3 py-1 rounded-lg shadow-[2px_2px_0_0_#0f172a] font-black text-sm animate-pulse transition-transform active:translate-y-0.5"
            >
              <Award className="w-4 h-4" />
              <span>{examPassed ? 'View Certificate' : 'Final Exam!'}</span>
            </button>
          ) : (
            <div className="hidden md:flex items-center gap-1 text-xs font-bold bg-slate-200 border-2 border-slate-900 px-3 py-1 rounded-lg">
              <BookOpen className="w-3.5 h-3.5 text-slate-700" />
              <span>Chapters: {completedChaptersCount}/6</span>
            </div>
          )}

          {/* Reset progress */}
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to reset your progress?')) {
                onResetProgress();
              }
            }}
            title="Reset Progress"
            className="p-2 bg-slate-100 hover:bg-rose-100 border-2 border-slate-900 rounded-lg shadow-[2px_2px_0_0_#0f172a] text-slate-700 hover:text-rose-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
