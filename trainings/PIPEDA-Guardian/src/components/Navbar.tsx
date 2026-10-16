import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Award, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  HelpCircle, 
  Calculator, 
  Clock, 
  ShieldCheck,
  ChevronRight,
  FileText,
  Search,
  GitMerge,
  Bookmark,
  Moon,
  Sun
} from 'lucide-react';
import { ChapterId, UserProgress } from '../types';
import { soundEffects } from '../utils/soundEffects';

interface NavbarProps {
  progress: UserProgress;
  currentChapterId: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  onOpenBadges: () => void;
  onOpenToolkit: () => void;
  onOpenGlossary: () => void;
  onOpenMindmap: () => void;
  onOpenNotes: () => void;
  onToggleNoirMode: () => void;
  isNoirMode: boolean;
  onResetProgress: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  currentChapterId,
  onSelectChapter,
  onOpenBadges,
  onOpenToolkit,
  onOpenGlossary,
  onOpenMindmap,
  onOpenNotes,
  onToggleNoirMode,
  isNoirMode,
  onResetProgress
}) => {
  const [isMuted, setIsMuted] = useState(soundEffects.getMuted());
  const [timerSeconds, setTimerSeconds] = useState(progress.timeSpentSeconds || 0);

  // Active time counter for the 45-minute training target
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    const newMuted = !isMuted;
    soundEffects.setMuted(newMuted);
    setIsMuted(newMuted);
    if (!newMuted) soundEffects.playPop();
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}m ${s < 10 ? '0' : ''}${s}s`;
  };

  const chapterTitles: Record<ChapterId, string> = {
    intro: 'Ep 1: 10 Sacred Principles',
    principles: 'Principles Explorer',
    consent_collection: 'Ep 2: Consent & Collection',
    breach_crisis: 'Ep 3: Breach Nightmare',
    cross_border: 'Ep 4: Cross-Border & Vendors',
    access_requests: 'Ep 5: Access & Redactions',
    final_boss: 'Ep 6: OPC Final Boss Audit',
    toolkit: 'Interactive Toolkit'
  };

  const percentComplete = Math.min(100, Math.round((progress.completedChapters.length / 6) * 100));

  return (
    <header className="sticky top-0 z-40 bg-yellow-300 border-b-4 border-black px-3 md:px-6 py-3 shadow-[0_4px_0_0_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        
        {/* Logo & Comic Title */}
        <div className="flex items-center gap-3">
          <div className="bg-black text-yellow-300 p-2 rounded-lg font-black text-xl tracking-wider border-2 border-yellow-400 transform -rotate-2 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            PIPEDA
          </div>
          <div>
            <h1 className="font-extrabold text-lg md:text-xl text-black leading-tight flex items-center gap-2">
              <span>GUARDIAN</span>
              <span className="hidden sm:inline-block bg-black text-white text-xs px-2 py-0.5 rounded font-mono uppercase tracking-widest">
                Graphic Simulator
              </span>
            </h1>
            <p className="text-xs font-bold text-gray-800 hidden md:block">
              Canada Privacy Compliance Training (45+ Min Deep Simulation)
            </p>
          </div>
        </div>

        {/* Chapter Navigation Selector */}
        <div className="flex items-center gap-2 bg-white border-2 border-black rounded-lg p-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <BookOpen className="w-4 h-4 text-black hidden sm:inline" />
          <select 
            value={currentChapterId} 
            onChange={(e) => {
              soundEffects.playPageFlip();
              onSelectChapter(e.target.value as ChapterId);
            }}
            className="bg-transparent font-extrabold text-xs sm:text-sm text-black outline-none cursor-pointer pr-1"
          >
            <option value="intro">Episode 1: 10 Sacred Principles</option>
            <option value="principles">Principles Explorer Deck</option>
            <option value="consent_collection">Episode 2: Consent & Collection</option>
            <option value="breach_crisis">Episode 3: Breach Crisis Room</option>
            <option value="cross_border">Episode 4: Cross-Border Transfers</option>
            <option value="access_requests">Episode 5: Subject Access Requests</option>
            <option value="final_boss">Episode 6: OPC Final Boss Audit</option>
            <option value="toolkit">Interactive PIPEDA Toolkit</option>
          </select>
        </div>

        {/* Action Controls & Session Stats */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Active Training Timer (Target: 45 min) */}
          <div className="flex items-center gap-1.5 bg-cyan-100 border-2 border-black px-2.5 py-1 rounded-md text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Clock className="w-3.5 h-3.5 text-black" />
            <span>{formatTime(timerSeconds)}</span>
            <span className="text-[10px] text-gray-600 font-normal hidden lg:inline">/ 45m Target</span>
          </div>

          {/* Badges Cabinet Button */}
          <button
            onClick={() => {
              soundEffects.playPop();
              onOpenBadges();
            }}
            className="flex items-center gap-1 bg-pink-400 hover:bg-pink-300 text-black border-2 border-black px-2 py-1 rounded-md text-xs font-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
            title="View Unlocked Badges"
          >
            <Award className="w-4 h-4 text-black" />
            <span className="hidden sm:inline">{progress.unlockedBadges.length} Badges</span>
          </button>

          {/* Toolkit Reference */}
          <button
            onClick={() => {
              soundEffects.playPop();
              onOpenToolkit();
            }}
            className="flex items-center gap-1 bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black px-2 py-1 rounded-md text-xs font-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
            title="PIPEDA Toolkit & Practice Center"
          >
            <FileText className="w-4 h-4 text-black" />
            <span className="hidden sm:inline">Toolkit</span>
          </button>

          {/* Legal Glossary */}
          <button
            onClick={() => {
              soundEffects.playPop();
              onOpenGlossary();
            }}
            className="flex items-center gap-1 bg-cyan-300 hover:bg-cyan-200 text-black border-2 border-black px-2 py-1 rounded-md text-xs font-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
            title="PIPEDA Legal Terms Glossary"
          >
            <Search className="w-4 h-4 text-black" />
            <span className="hidden md:inline">Glossary</span>
          </button>

          {/* Mindmap Flowchart */}
          <button
            onClick={() => {
              soundEffects.playPop();
              onOpenMindmap();
            }}
            className="flex items-center gap-1 bg-purple-300 hover:bg-purple-200 text-black border-2 border-black px-2 py-1 rounded-md text-xs font-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
            title="PIPEDA Statutory Flowchart Mindmap"
          >
            <GitMerge className="w-4 h-4 text-black" />
            <span className="hidden md:inline">Mindmap</span>
          </button>

          {/* CPO Study Notes */}
          <button
            onClick={() => {
              soundEffects.playPop();
              onOpenNotes();
            }}
            className="flex items-center gap-1 bg-amber-300 hover:bg-amber-200 text-black border-2 border-black px-2 py-1 rounded-md text-xs font-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
            title="CPO Study Notes & Bookmarks"
          >
            <Bookmark className="w-4 h-4 text-black" />
            <span className="hidden lg:inline">Notes</span>
          </button>

          {/* Noir Detective Theme Toggle */}
          <button
            onClick={() => {
              soundEffects.playPop();
              onToggleNoirMode();
            }}
            className="bg-black text-white border-2 border-yellow-300 p-1.5 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-800"
            title={isNoirMode ? "Switch to Vibrant Pop-Art Mode" : "Switch to High-Contrast Noir Detective Mode"}
          >
            {isNoirMode ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4 text-cyan-300" />}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="bg-white border-2 border-black p-1.5 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100"
            title={isMuted ? "Unmute Audio Effects" : "Mute Audio Effects"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4 text-black" />}
          </button>

          {/* Reset Progress */}
          <button
            onClick={() => {
              if (window.confirm("Reset all training simulator progress and scores?")) {
                onResetProgress();
              }
            }}
            className="bg-white border-2 border-black p-1.5 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-100 text-black"
            title="Reset Simulator"
          >
            <RotateCcw className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>

      {/* Comic Progress Bar */}
      <div className="max-w-7xl mx-auto mt-2 flex items-center gap-3">
        <div className="flex-1 bg-white border-2 border-black h-3 rounded-full overflow-hidden shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
          <div 
            className="bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400 h-full transition-all duration-500"
            style={{ width: `${percentComplete}%` }}
          />
        </div>
        <span className="text-[11px] font-black uppercase tracking-wider text-black">
          {percentComplete}% COMPLETED
        </span>
      </div>
    </header>
  );
};
