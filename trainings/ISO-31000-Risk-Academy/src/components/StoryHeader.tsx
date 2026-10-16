import React, { useState } from 'react';
import { Shield, BookOpen, Award, RotateCcw, Home, FileSpreadsheet, BarChart2, Sparkles, Volume2, VolumeX, Calculator, CheckSquare } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface StoryHeaderProps {
  score: number;
  currentChapterTitle?: string;
  onOpenGlossary: () => void;
  onOpenRiskRegister: () => void;
  onOpenClauseExplorer: () => void;
  onOpenAnalytics: () => void;
  onOpenFlashcards: () => void;
  onOpenCertificate: () => void;
  onOpenMonteCarlo: () => void;
  onOpenMaturityAudit: () => void;
  onGoHome: () => void;
  onReset: () => void;
  userName: string;
}

export const StoryHeader: React.FC<StoryHeaderProps> = ({
  score,
  currentChapterTitle,
  onOpenGlossary,
  onOpenRiskRegister,
  onOpenClauseExplorer,
  onOpenAnalytics,
  onOpenFlashcards,
  onOpenCertificate,
  onOpenMonteCarlo,
  onOpenMaturityAudit,
  onGoHome,
  onReset,
  userName
}) => {
  const [soundEnabled, setSoundEnabled] = useState(soundFX.enabled);

  const toggleSound = () => {
    soundFX.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
    if (!soundEnabled) soundFX.playClick();
  };

  return (
    <header className="bg-amber-400 border-b-4 border-slate-900 sticky top-0 z-40 shadow-[0px_4px_0px_0px_#0f172a]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onGoHome}>
          <div className="w-12 h-12 bg-slate-900 rounded-xl border-3 border-white flex items-center justify-center shadow-[3px_3px_0px_0px_#fff] transform -rotate-3 hover:rotate-0 transition-transform">
            <Shield className="w-7 h-7 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-black text-slate-900 font-mono tracking-tight uppercase">
                ISO 31000 <span className="bg-slate-900 text-amber-400 px-2 py-0.5 rounded-md text-sm ml-1">RISK ACADEMY</span>
              </h1>
            </div>
            <p className="text-xs font-bold text-slate-800 hidden sm:block">
              Interactive Simulation • Trainee: <span className="underline">{userName || 'Rookie Agent'}</span>
            </p>
          </div>
        </div>

        {/* Center info */}
        {currentChapterTitle && (
          <div className="hidden lg:flex items-center bg-white border-2 border-slate-900 px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#0f172a]">
            <span className="text-xs font-black uppercase text-amber-600 bg-amber-100 px-2 py-0.5 rounded mr-2 font-mono">Active</span>
            <span className="text-sm font-bold text-slate-900 truncate max-w-xs">{currentChapterTitle}</span>
          </div>
        )}

        {/* Right tools & XP */}
        <div className="flex items-center flex-wrap gap-2">
          {/* XP Badge */}
          <div className="flex items-center gap-1.5 bg-slate-900 text-amber-400 px-3 py-1.5 rounded-xl border-2 border-white shadow-[2px_2px_0px_0px_#fff]">
            <Award className="w-5 h-5 text-amber-400 animate-pulse" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono text-slate-400 leading-none">Risk XP</div>
              <div className="text-sm font-black font-mono leading-none">{score} PTS</div>
            </div>
          </div>

          {/* Tools Menu Buttons */}
          <button
            onClick={() => { soundFX.playClick(); onOpenRiskRegister(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Interactive Risk Register"
          >
            <FileSpreadsheet className="w-4 h-4 text-slate-900" />
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenClauseExplorer(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="ISO Clause Library"
          >
            <Shield className="w-4 h-4 text-amber-600" />
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenAnalytics(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Performance Analytics"
          >
            <BarChart2 className="w-4 h-4 text-slate-900" />
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenFlashcards(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Flashcard Review Deck"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenMonteCarlo(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Monte Carlo Risk Estimator"
          >
            <Calculator className="w-4 h-4 text-slate-900" />
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenMaturityAudit(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="ISO 31000 Maturity Audit"
          >
            <CheckSquare className="w-4 h-4 text-amber-600" />
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenGlossary(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Glossary Terms"
          >
            <BookOpen className="w-4 h-4 text-slate-900" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-700" /> : <VolumeX className="w-4 h-4 text-rose-700" />}
          </button>

          {/* Home Button */}
          <button
            onClick={() => { soundFX.playClick(); onGoHome(); }}
            className="p-2 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Dashboard Menu"
          >
            <Home className="w-4 h-4 text-slate-900" />
          </button>

          {/* Reset */}
          <button
            onClick={() => { soundFX.playClick(); onReset(); }}
            className="p-2 bg-rose-200 text-slate-900 hover:bg-rose-300 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]"
            title="Reset Progress"
          >
            <RotateCcw className="w-4 h-4 text-slate-900" />
          </button>
        </div>
      </div>
    </header>
  );
};
