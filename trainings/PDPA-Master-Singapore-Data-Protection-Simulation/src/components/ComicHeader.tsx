import React from 'react';
import { Shield, BookOpen, Layers, Volume2, VolumeX, User, Award, Clock } from 'lucide-react';
import { UserProgress } from '../types';
import { soundManager } from '../utils/soundEffects';

interface ComicHeaderProps {
  progress: UserProgress;
  onOpenReference: () => void;
  onOpenFlashcards: () => void;
  onOpenProfile: () => void;
  onGoHome: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  progress,
  onOpenReference,
  onOpenFlashcards,
  onOpenProfile,
  onGoHome,
  isMuted,
  onToggleMute,
}) => {
  // Format time spent (HH:MM:SS)
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <header className="bg-amber-300 border-b-4 border-black p-3 sm:p-4 shadow-[0_4px_0_#000] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Logo & Home Button */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 border-2 border-black px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all text-left"
        >
          <div className="bg-red-500 text-white p-1.5 rounded border border-black shadow-[1px_1px_0_#000]">
            <Shield className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg sm:text-xl tracking-wide uppercase text-black leading-none font-mono">
              PDPA <span className="bg-red-500 text-white px-1.5 rounded transform -rotate-2 inline-block">HERO</span>
            </h1>
            <p className="text-[10px] font-bold text-black uppercase tracking-wider">
              Singapore Data Defender
            </p>
          </div>
        </button>

        {/* Live Metrics: Time Spent & Score */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold">
          {/* Time spent */}
          <div className="flex items-center gap-1.5 bg-white border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_#000]" title="Total simulation training time">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>{formatTime(progress.totalTimeSpentSeconds)}</span>
          </div>

          {/* Compliance Score */}
          <div className="flex items-center gap-1.5 bg-emerald-100 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_#000]" title="Compliance Score">
            <span className="bg-emerald-500 text-white text-[10px] px-1 rounded border border-black">PTS</span>
            <span className="text-emerald-900">{progress.score}</span>
          </div>

          {/* Unlocked Badges Count */}
          <div className="hidden md:flex items-center gap-1.5 bg-purple-100 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_#000]">
            <Award className="w-4 h-4 text-purple-600" />
            <span>{progress.unlockedBadges.length}/8 Badges</span>
          </div>
        </div>

        {/* Action Tools: Handbook, Flashcards, Profile, Mute */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Reference Handbook */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenReference();
            }}
            className="flex items-center gap-1 bg-cyan-300 hover:bg-cyan-200 text-black font-extrabold text-xs px-2.5 py-1.5 rounded-md border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
            title="Open PDPA Reference Handbook"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline uppercase">PDPA Handbook</span>
          </button>

          {/* Flashcards Deck */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenFlashcards();
            }}
            className="flex items-center gap-1 bg-pink-300 hover:bg-pink-200 text-black font-extrabold text-xs px-2.5 py-1.5 rounded-md border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
            title="Study Key PDPA Terms"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline uppercase">Flashcards</span>
          </button>

          {/* Sound FX Mute Toggle */}
          <button
            onClick={onToggleMute}
            className="p-1.5 bg-white hover:bg-slate-100 border-2 border-black rounded-md shadow-[2px_2px_0_#000]"
            title={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-emerald-700" />}
          </button>

          {/* User Profile */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenProfile();
            }}
            className="flex items-center gap-1 bg-amber-100 hover:bg-white text-black font-extrabold text-xs px-2 py-1.5 rounded-md border-2 border-black shadow-[2px_2px_0_#000]"
            title="Edit Trainee Profile Name"
          >
            <User className="w-4 h-4 text-slate-800" />
            <span className="hidden lg:inline max-w-[90px] truncate">{progress.userName}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
