import React from 'react';
import { BookOpen, Award, Volume2, VolumeX, RotateCcw, Home, ShieldCheck } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface NavbarProps {
  currentView: 'dashboard' | 'chapter' | 'exam';
  onNavigateHome: () => void;
  onOpenCodex: () => void;
  onOpenCertificate: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  totalXp: number;
  completedCount: number;
  onResetProgress: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigateHome,
  onOpenCodex,
  onOpenCertificate,
  soundEnabled,
  onToggleSound,
  totalXp,
  completedCount,
  onResetProgress
}) => {
  return (
    <header className="bg-amber-50 border-b-4 border-black px-4 py-3 shadow-[0_4px_0_0_rgba(0,0,0,1)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div 
          onClick={() => {
            soundManager.playClick();
            onNavigateHome();
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
            <ShieldCheck className="w-7 h-7 text-black" />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-wider text-black uppercase font-mono flex items-center gap-2">
              ISO 55001 <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded border border-black transform -rotate-2">SIMULATION ACADEMY</span>
            </h1>
            <p className="text-xs font-bold text-gray-700">Asset Management Masterclass Simulation</p>
          </div>
        </div>

        {/* Stats & Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* XP Badge */}
          <div className="bg-yellow-300 border-2 border-black px-3 py-1.5 rounded-md font-black text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
            <span>⚡</span>
            <span>{totalXp} XP</span>
          </div>

          {/* Chapters Completed */}
          <div className="bg-cyan-200 border-2 border-black px-3 py-1.5 rounded-md font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
            <span>🏆</span>
            <span>{completedCount}/6 Chapters</span>
          </div>

          {/* Codex Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenCodex();
            }}
            className="bg-purple-300 hover:bg-purple-400 border-2 border-black px-3 py-1.5 rounded-md font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 transition-transform active:translate-y-0.5 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>ISO Codex</span>
          </button>

          {/* Certificate Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenCertificate();
            }}
            className="bg-emerald-300 hover:bg-emerald-400 border-2 border-black px-3 py-1.5 rounded-md font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 transition-transform active:translate-y-0.5 cursor-pointer"
          >
            <Award className="w-4 h-4" />
            <span>Certificate</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleSound();
              soundManager.playClick();
            }}
            className="bg-white hover:bg-gray-100 border-2 border-black p-2 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-y-0.5 cursor-pointer"
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-black" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
          </button>

          {/* Home Button if not in dashboard */}
          {currentView !== 'dashboard' && (
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigateHome();
              }}
              className="bg-blue-300 hover:bg-blue-400 border-2 border-black px-3 py-1.5 rounded-md font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 transition-transform active:translate-y-0.5 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Map</span>
            </button>
          )}

          {/* Reset progress */}
          <button
            onClick={() => {
              if (window.confirm('Reset all progress and start over?')) {
                soundManager.playClick();
                onResetProgress();
              }
            }}
            className="bg-red-200 hover:bg-red-300 border-2 border-black p-2 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-y-0.5 cursor-pointer"
            title="Reset Progress"
          >
            <RotateCcw className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </header>
  );
};
