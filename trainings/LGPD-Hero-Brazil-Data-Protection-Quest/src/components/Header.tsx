import React, { useState } from 'react';
import { Shield, BookOpen, Award, Zap, Volume2, VolumeX, Music, Sun, Moon, Trophy } from 'lucide-react';
import { UserProfile } from '../types';
import { soundFX } from '../utils/sound';

interface HeaderProps {
  user: UserProfile;
  onOpenGlossary: () => void;
  onOpenExam: () => void;
  onOpenBadges: () => void;
  onResetUser: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onOpenGlossary,
  onOpenExam,
  onOpenBadges,
  onResetUser,
  isDarkMode,
  onToggleTheme,
}) => {
  const [muted, setMuted] = useState(soundFX.getMuted());
  const [bgmPlaying, setBgmPlaying] = useState(soundFX.getBgmPlaying());

  const handleToggleMute = () => {
    const isM = soundFX.toggleMute();
    setMuted(isM);
    soundFX.playClick();
  };

  const handleToggleBgm = () => {
    const isB = soundFX.toggleBgm();
    setBgmPlaying(isB);
    soundFX.playClick();
  };

  return (
    <header className={`${isDarkMode ? 'bg-zinc-900 text-yellow-300 border-yellow-500' : 'bg-amber-50 text-black border-black'} border-b-4 px-4 py-3 shadow-[0_4px_0_0_rgba(0,0,0,1)] sticky top-0 z-30 transition-colors`}>
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => { soundFX.playClick(); onResetUser(); }}>
          <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0_0_rgba(0,0,0,1)] rotate-[-3deg] hover:rotate-0 transition-transform">
            <Shield className="w-7 h-7 text-black fill-yellow-200" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs bg-black text-yellow-300 font-bold px-2 py-0.5 rounded uppercase tracking-wider">LGPD Law 13.709</span>
              <span className="text-xs bg-emerald-500 text-white font-bold px-2 py-0.5 rounded">Brazil</span>
            </div>
            <h1 className={`text-xl font-black tracking-tight font-mono uppercase ${isDarkMode ? 'text-yellow-300' : 'text-black'}`}>LGPD Hero Quest</h1>
          </div>
        </div>

        {/* User Status / XP */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div 
            onClick={() => { soundFX.playClick(); onOpenBadges(); }}
            className="flex items-center gap-2 bg-white text-black border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer hover:bg-yellow-100 transition-colors"
            title="Click to view Badge Cabinet"
          >
            <span className="text-2xl">{user.avatar}</span>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold text-gray-500">{user.title}</div>
              <div className="text-sm font-black text-black">{user.name}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-yellow-300 text-black border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] font-black">
            <Zap className="w-4 h-4 fill-black text-black animate-bounce" />
            <span>{user.xp} XP</span>
          </div>
        </div>

        {/* Audio & Visual Controls & Action Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Mute Button */}
          <button
            onClick={handleToggleMute}
            title={muted ? "Unmute Sound FX" : "Mute Sound FX"}
            className="w-10 h-10 bg-white hover:bg-amber-100 text-black font-bold rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center"
          >
            {muted ? <VolumeX className="w-5 h-5 text-rose-600" /> : <Volume2 className="w-5 h-5 text-emerald-600" />}
          </button>

          {/* BGM Ambient Music Button */}
          <button
            onClick={handleToggleBgm}
            title={bgmPlaying ? "Stop Ambient Music" : "Play Ambient Music"}
            className={`w-10 h-10 font-bold rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center ${
              bgmPlaying ? 'bg-yellow-300 text-black animate-pulse' : 'bg-white hover:bg-amber-100 text-black'
            }`}
          >
            <Music className="w-5 h-5" />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={() => { soundFX.playClick(); onToggleTheme(); }}
            title={isDarkMode ? "Switch to Sunny São Paulo Mode" : "Switch to Hacker Night Mode"}
            className="w-10 h-10 bg-white hover:bg-amber-100 text-black font-bold rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-700" />}
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenGlossary(); }}
            className="flex items-center gap-1.5 bg-white hover:bg-amber-100 text-black font-bold px-3 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">Glossary</span>
          </button>

          <button
            onClick={() => { soundFX.playClick(); onOpenExam(); }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-yellow-400 to-amber-400 hover:from-yellow-300 hover:to-amber-300 text-black font-black px-3 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm"
          >
            <Award className="w-4 h-4" />
            <span>Exam & Cert</span>
          </button>
        </div>

      </div>
    </header>
  );
};
