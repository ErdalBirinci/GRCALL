import React, { useState, useEffect } from 'react';
import { ShieldCheck, BookOpen, Award, AlertTriangle, Clock, RefreshCw } from 'lucide-react';
import { UserProgress } from '../types';

interface NavbarProps {
  progress: UserProgress;
  onOpenCodex: () => void;
  onOpenAchievements: () => void;
  onResetProgress: () => void;
  onJumpToModule: (id: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  onOpenCodex,
  onOpenAchievements,
  onResetProgress,
  onJumpToModule,
}) => {
  const [seconds, setSeconds] = useState(progress.totalTimeSpentSeconds || 0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  const fineFormatted = new Intl.NumberFormat('en-US').format(progress.fineRiskSAR);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white app-border-sm border-b-4 border-slate-950 shadow-md">
      <div className="max-w-7xl mx-auto px-3 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-2">
        
        {/* Brand Title */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onJumpToModule(1)}>
          <div className="w-10 h-10 bg-emerald-500 app-border-sm flex items-center justify-center font-black text-xl text-slate-900 app-shadow-sm rounded-lg rotate-[-2deg]">
            🛡️
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-emerald-400 font-mono">PDPL KSA</span>
              <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-1.5 py-0.5 rounded app-border-sm uppercase">TRAINING SIMULATOR</span>
            </div>
            <p className="text-xs text-slate-300 hidden sm:block">Saudi Personal Data Protection Law (Royal Decree M/19)</p>
          </div>
        </div>

        {/* Real-time Compliance Metrics */}
        <div className="flex items-center space-x-2 sm:space-x-4 text-xs font-bold">
          
          {/* Compliance Score */}
          <div className="bg-slate-800 border-2 border-slate-700 rounded-lg px-2.5 py-1 flex items-center space-x-1.5 shadow-inner">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase leading-none">Compliance</span>
              <span className="text-emerald-400 font-extrabold text-sm leading-tight">{progress.complianceScore}%</span>
            </div>
          </div>

          {/* Fine Risk Meter */}
          <div className={`border-2 rounded-lg px-2.5 py-1 flex items-center space-x-1.5 shadow-inner ${
            progress.fineRiskSAR > 0 ? 'bg-rose-950/80 border-rose-600 text-rose-300' : 'bg-slate-800 border-slate-700 text-emerald-300'
          }`}>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase leading-none">Fine Risk</span>
              <span className="font-extrabold text-xs sm:text-sm leading-tight">{fineFormatted} SAR</span>
            </div>
          </div>

          {/* Time Counter */}
          <div className="bg-slate-800 border-2 border-slate-700 rounded-lg px-2.5 py-1 hidden md:flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-amber-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase leading-none">Study Time</span>
              <span className="text-amber-300 font-mono text-xs">{formatTime(seconds)}</span>
            </div>
          </div>

        </div>

        {/* Action Buttons: Codex, Badges, Reset */}
        <div className="flex items-center space-x-2">
          
          <button
            onClick={onOpenCodex}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg app-border-sm app-shadow-sm flex items-center space-x-1.5 transition-transform active:translate-y-0.5"
            title="Open Law Codex"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Law Codex</span>
          </button>

          <button
            onClick={onOpenAchievements}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg app-border-sm app-shadow-sm flex items-center space-x-1.5 transition-transform active:translate-y-0.5"
            title="Badges & Achievements"
          >
            <Award className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Badges ({progress.unlockedBadges.length})</span>
          </button>

          <button
            onClick={onResetProgress}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white p-1.5 rounded-lg app-border-sm"
            title="Reset Simulation Progress"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </header>
  );
};
