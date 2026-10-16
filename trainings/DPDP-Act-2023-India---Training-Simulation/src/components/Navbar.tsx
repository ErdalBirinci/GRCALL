import React, { useState, useEffect } from 'react';
import { Shield, BookOpen, Calculator, Award, Volume2, VolumeX, RotateCcw, Clock, Trophy, Flame } from 'lucide-react';
import { UserProgress } from '../types';
import { comicAudio } from '../utils/audio';

interface NavbarProps {
  progress: UserProgress;
  onOpenActExplorer: () => void;
  onOpenCalculator: () => void;
  onOpenBadges: () => void;
  onResetProgress: () => void;
  onNavigateHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  onOpenActExplorer,
  onOpenCalculator,
  onOpenBadges,
  onResetProgress,
  onNavigateHome,
}) => {
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Format seconds to mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    comicAudio.enabled = next;
    if (next) comicAudio.playPop();
  };

  return (
    <header className="sticky top-0 z-40 bg-yellow-300 border-b-4 border-black px-4 py-3 shadow-[0_4px_0_0_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand / Logo */}
        <button
          onClick={() => {
            comicAudio.playPop();
            onNavigateHome();
          }}
          className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-yellow-100 transition-transform active:translate-y-0.5 cursor-pointer text-left"
        >
          <div className="w-9 h-9 rounded-md bg-yellow-400 border-2 border-black flex items-center justify-center font-black text-xl text-black shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
            <Shield className="w-5 h-5 text-black fill-current" />
          </div>
          <div>
            <div className="font-black text-sm md:text-base leading-none text-black tracking-tight uppercase">
              DPDP ACT 2023
            </div>
            <div className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
              India Interactive Simulation
            </div>
          </div>
        </button>

        {/* Live Timer & XP / Stats */}
        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
          {/* Timer Badge */}
          <div className="flex items-center gap-1.5 bg-white border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black text-black">
            <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>{formatTime(progress.timeSpentSeconds)}</span>
          </div>

          {/* Daily Streak Badge */}
          <button
            onClick={() => {
              comicAudio.playPop();
              onNavigateHome();
            }}
            className="flex items-center gap-1.5 bg-orange-400 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black text-black hover:bg-orange-300 cursor-pointer"
            title="Active Daily Streak"
          >
            <Flame className="w-4 h-4 text-yellow-200 fill-current animate-pulse" />
            <span>{progress.streakCount || 1}d Streak</span>
          </button>

          {/* XP Badge */}
          <div className="flex items-center gap-1.5 bg-amber-400 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black text-black">
            <Trophy className="w-4 h-4 text-black" />
            <span>{progress.totalXp} XP</span>
          </div>

          {/* Badges Button */}
          <button
            onClick={() => {
              comicAudio.playPop();
              onOpenBadges();
            }}
            className="flex items-center gap-1.5 bg-purple-300 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black text-black hover:bg-purple-200 cursor-pointer"
            title="View Unlocked Badges"
          >
            <Award className="w-4 h-4 text-purple-900" />
            <span className="hidden sm:inline">Badges:</span>
            <span>{progress.unlockedBadges.length}/6</span>
          </button>
        </div>

        {/* Action Power Tools */}
        <div className="flex items-center gap-2">
          {/* Act Reference Guide */}
          <button
            onClick={() => {
              comicAudio.playPop();
              onOpenActExplorer();
            }}
            className="flex items-center gap-1 bg-cyan-200 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black text-black hover:bg-cyan-100 cursor-pointer"
            title="Searchable DPDP Act Manual"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">Act Explorer</span>
          </button>

          {/* Penalty Risk Calculator */}
          <button
            onClick={() => {
              comicAudio.playPop();
              onOpenCalculator();
            }}
            className="flex items-center gap-1 bg-rose-200 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black text-black hover:bg-rose-100 cursor-pointer"
            title="Schedule 1 Penalty Estimator"
          >
            <Calculator className="w-4 h-4" />
            <span className="hidden md:inline">Fine Estimator</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleAudio}
            className="p-1.5 bg-white border-2 border-black rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-black hover:bg-slate-100 cursor-pointer"
            title={audioEnabled ? 'Mute SFX' : 'Enable SFX'}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-red-600" />}
          </button>

          {/* Reset Progress */}
          <button
            onClick={() => {
              if (window.confirm('Reset all simulation progress and start fresh?')) {
                onResetProgress();
              }
            }}
            className="p-1.5 bg-red-100 border-2 border-black rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-red-700 hover:bg-red-200 cursor-pointer"
            title="Reset Simulation Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
