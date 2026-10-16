import React from 'react';
import { Shield, Zap, Clock, Award, Volume2, VolumeX, Flame, FileText, Target, Music } from 'lucide-react';

interface ComicHeaderProps {
  totalXp: number;
  timeSpentSeconds: number;
  dailyStreak: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeView: string;
  onOpenCheatSheet: () => void;
  onOpenPlanner: () => void;
  isAmbientPlaying: boolean;
  onToggleAmbient: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  totalXp,
  timeSpentSeconds,
  dailyStreak,
  soundEnabled,
  onToggleSound,
  onOpenCheatSheet,
  onOpenPlanner,
  isAmbientPlaying,
  onToggleAmbient,
}) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isFortyFiveMins = timeSpentSeconds >= 2700; // 45 minutes = 2700s

  return (
    <div className="relative bg-amber-400 border-b-4 border-black p-3 sm:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
      {/* Halftone pop art background effect */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #000 2px, transparent 2.5px)`,
          backgroundSize: '12px 12px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Title & Badge */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-400 border-3 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transform -rotate-3 shrink-0">
            <Shield className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-xl sm:text-2xl text-black tracking-tight uppercase drop-shadow-[1px_1px_0px_rgba(255,255,255,1)]">
                MICROSOFT SC-900
              </h1>
              <span className="bg-red-500 text-white font-black text-xs px-2 py-0.5 rounded border-2 border-black uppercase shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transform rotate-2">
                COMIC SIM
              </span>
            </div>
            <p className="text-xs font-bold text-black uppercase tracking-wider">
              Security, Compliance & Identity Cyber Academy
            </p>
          </div>
        </div>

        {/* Stats & Quick Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {/* SC-900 Cram Sheet Trigger */}
          <button
            onClick={onOpenCheatSheet}
            className="px-3 py-1.5 bg-purple-300 hover:bg-purple-400 text-black border-2 border-black rounded-lg font-black text-xs uppercase flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-transform"
            title="Open High-Yield Exam Cram Sheet"
          >
            <FileText className="w-4 h-4 text-black" />
            <span>EXAM CRAM SHEET</span>
          </button>

          {/* Study Planner Trigger */}
          <button
            onClick={onOpenPlanner}
            className="px-3 py-1.5 bg-emerald-300 hover:bg-emerald-400 text-black border-2 border-black rounded-lg font-black text-xs uppercase flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-transform"
            title="Open Study Planner & Goal Countdown"
          >
            <Target className="w-4 h-4 text-black" />
            <span>STUDY PLANNER</span>
          </button>

          {/* Ambient Audio Focus Beat Toggle */}
          <button
            onClick={onToggleAmbient}
            className={`px-3 py-1.5 border-2 border-black rounded-lg font-black text-xs uppercase flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-transform ${
              isAmbientPlaying ? 'bg-cyan-300 text-black ring-2 ring-black' : 'bg-white hover:bg-slate-100 text-black'
            }`}
            title="Toggle Focus Synth Ambient Beats"
          >
            <Music className={`w-4 h-4 ${isAmbientPlaying ? 'animate-bounce text-purple-700' : 'text-slate-500'}`} />
            <span>{isAmbientPlaying ? 'FOCUS SOUND: ON' : 'FOCUS SOUND'}</span>
          </button>

          {/* Study Timer Badge */}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black font-extrabold text-xs sm:text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            isFortyFiveMins ? 'bg-emerald-300 text-emerald-950' : 'bg-white text-black'
          }`}>
            <Clock className="w-4 h-4 text-black animate-pulse" />
            <span>SESSION: {formatTime(timeSpentSeconds)}</span>
          </div>

          {/* Daily Streak Badge */}
          <div className="flex items-center gap-1.5 bg-orange-400 text-black px-2.5 py-1.5 rounded-lg border-2 border-black font-black text-xs sm:text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Flame className="w-4 h-4 text-black fill-red-600 animate-bounce" />
            <span>{dailyStreak}D STREAK</span>
          </div>

          {/* XP Gauge */}
          <div className="flex items-center gap-1.5 bg-yellow-300 px-2.5 py-1.5 rounded-lg border-2 border-black font-black text-xs sm:text-sm text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Zap className="w-4 h-4 text-black fill-black" />
            <span>{totalXp} XP</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className="p-1.5 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-100 transition-transform active:scale-95"
            title={soundEnabled ? 'Disable Sound FX' : 'Enable Sound FX'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-black" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
          </button>
        </div>
      </div>
    </div>
  );
};

