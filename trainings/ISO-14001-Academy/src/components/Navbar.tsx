import React from 'react';
import { BookOpen, Award, CheckSquare, BarChart2, Search, RotateCcw, Volume2, VolumeX, Moon, Sun, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  totalPoints: number;
  completedCount: number;
  soundEnabled: boolean;
  darkMode: boolean;
  onToggleSound: () => void;
  onToggleDarkMode: () => void;
  onOpenGlossary: () => void;
  onOpenChecklist: () => void;
  onOpenRootCause: () => void;
  onOpenAnalytics: () => void;
  onOpenCertificate: () => void;
  onResetProgress: () => void;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalPoints,
  completedCount,
  soundEnabled,
  darkMode,
  onToggleSound,
  onToggleDarkMode,
  onOpenGlossary,
  onOpenChecklist,
  onOpenRootCause,
  onOpenAnalytics,
  onOpenCertificate,
  onResetProgress,
  onGoHome
}) => {
  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b-4 border-black shadow-[0_4px_0_0_#000] px-4 py-3 transition-all ${
      darkMode ? 'bg-neutral-900/95 text-white' : 'bg-amber-50/95 text-neutral-900'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Logo / Title */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 bg-emerald-500 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] flex items-center justify-center text-xl font-black group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
            🌱
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest px-2 py-0.5 bg-yellow-300 text-black border border-black rounded-full shadow-[1px_1px_0_0_#000]">
                ISO 14001:2015
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                Interactive Academy
              </span>
            </div>
            <h1 className={`text-lg md:text-xl font-black tracking-tight group-hover:text-emerald-500 transition-colors ${
              darkMode ? 'text-white' : 'text-neutral-900'
            }`}>
              Eco-Corp Adventures
            </h1>
          </div>
        </button>

        {/* Stats & Quick Actions */}
        <div className="flex items-center flex-wrap gap-2 md:gap-3">
          {/* Points badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-200 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-black text-sm">
            <span>⭐</span>
            <span>{totalPoints} PTS</span>
          </div>

          {/* Progress badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-200 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-black text-sm">
            <span>🎯</span>
            <span>{completedCount}/8</span>
          </div>

          {/* Action buttons */}
          <button
            onClick={onOpenChecklist}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-200 hover:bg-emerald-300 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-bold text-xs transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="ISO 14001 Checklist"
          >
            <CheckSquare className="w-4 h-4" />
            <span className="hidden xl:inline">Checklist</span>
          </button>

          <button
            onClick={onOpenRootCause}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-purple-200 hover:bg-purple-300 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-bold text-xs transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="5 Whys Root Cause Sandbox"
          >
            <span>🕵️‍♂️</span>
            <span className="hidden xl:inline">5 Whys</span>
          </button>

          <button
            onClick={onOpenAnalytics}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-cyan-200 hover:bg-cyan-300 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-bold text-xs transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="Learning Analytics"
          >
            <BarChart2 className="w-4 h-4" />
            <span className="hidden xl:inline">Analytics</span>
          </button>

          <button
            onClick={onOpenGlossary}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-pink-200 hover:bg-pink-300 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-bold text-xs transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="ISO 14001 Glossary"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Glossary</span>
          </button>

          <button
            onClick={onOpenCertificate}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-300 hover:bg-amber-400 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] font-bold text-xs transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="View Certificate"
          >
            <Award className="w-4 h-4" />
            <span className="hidden sm:inline">Certificate</span>
          </button>

          <button
            onClick={onToggleSound}
            className={`p-2 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all active:translate-x-0.5 active:translate-y-0.5 ${
              soundEnabled ? 'bg-emerald-200 text-emerald-900' : 'bg-neutral-200 text-neutral-600'
            }`}
            title={soundEnabled ? 'Disable Sound FX' : 'Enable Sound FX'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleDarkMode}
            className="p-2 bg-neutral-200 hover:bg-neutral-300 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all active:translate-x-0.5 active:translate-y-0.5"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-neutral-900" />}
          </button>

          <button
            onClick={onResetProgress}
            className="p-2 bg-rose-200 hover:bg-rose-300 text-rose-900 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="Reset Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

