import React, { useState, useEffect } from 'react';
import { Shield, Award, Clock, BookOpen, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { UserProgress } from '../types';

interface NavbarProps {
  progress: UserProgress;
  onOpenGlossary: () => void;
  onResetProgress: () => void;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  onOpenGlossary,
  onResetProgress,
  onGoHome
}) => {
  const [seconds, setSeconds] = useState(progress.timeSpentSeconds || 0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const completedCount = progress.completedChapters.length;
  const totalChapters = 7;
  const percent = Math.round((completedCount / totalChapters) * 100);

  return (
    <header className="sticky top-0 z-50 bg-amber-100 border-b-4 border-slate-900 shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div 
          onClick={onGoHome}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="bg-yellow-400 p-2 rounded-xl story-border-sm group-hover:rotate-6 transition-transform">
            <Shield className="w-7 h-7 text-slate-900" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded story-border-sm uppercase tracking-wider">
                ISO 37001
              </span>
              <span className="text-xs font-black bg-blue-600 text-white px-2 py-0.5 rounded story-border-sm">
                MASTERCLASS
              </span>
            </div>
            <h1 className="text-lg font-black text-slate-900 tracking-tight leading-none mt-1">
              Anti-Bribery Simulation
            </h1>
          </div>
        </div>

        {/* Stats & Progress */}
        <div className="flex flex-wrap items-center gap-3 md:gap-6 text-sm font-bold text-slate-800">
          
          {/* Timer */}
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg story-border-sm shadow-sm">
            <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>Time: <strong className="text-slate-900 font-mono">{formatTime(seconds)}</strong></span>
          </div>

          {/* Compliance Score */}
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg story-border-sm shadow-sm">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Compliance: <strong className="text-emerald-700">{progress.totalComplianceScore} pts</strong></span>
          </div>

          {/* Badges Earned */}
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg story-border-sm shadow-sm">
            <Award className="w-4 h-4 text-purple-600" />
            <span>Badges: <strong className="text-purple-700">{progress.earnedBadges.length}/7</strong></span>
          </div>

          {/* Overall Progress Bar */}
          <div className="hidden lg:flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg story-border-sm shadow-sm">
            <span className="text-xs">Progress: {percent}%</span>
            <div className="w-24 bg-slate-200 h-3 rounded-full overflow-hidden border border-slate-900">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenGlossary}
            className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-900 font-bold px-3.5 py-2 rounded-xl story-button text-xs uppercase tracking-wider cursor-pointer"
            title="ISO 37001 Glossary"
          >
            <BookOpen className="w-4 h-4 text-indigo-600" /> Glossary
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="flex items-center justify-center bg-white hover:bg-slate-50 text-slate-900 w-10 h-10 rounded-xl story-button cursor-pointer"
            title={soundEnabled ? "Mute Ambient Sound FX" : "Enable Ambient Sound FX"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to reset all training progress?")) {
                onResetProgress();
              }
            }}
            className="flex items-center justify-center bg-white hover:bg-rose-50 text-rose-600 w-10 h-10 rounded-xl story-button cursor-pointer"
            title="Reset Simulation Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
