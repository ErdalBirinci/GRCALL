import React, { useState, useEffect } from 'react';
import { Shield, BookOpen, Award, Volume2, VolumeX, Clock, Sparkles, Radio, Flame, Compass } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';
import { ChapterId } from '../types';

interface NavbarProps {
  currentChapterId: ChapterId;
  timeSpentSeconds: number;
  totalScore: number;
  unlockedAchievementsCount: number;
  knowledgeStreak: number;
  onOpenHandbook: () => void;
  onOpenGlossary: () => void;
  onOpenAchievements: () => void;
  onOpenBriefing: () => void;
  onOpenMap: () => void;
  onSelectChapter: (chId: ChapterId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentChapterId,
  timeSpentSeconds,
  totalScore,
  unlockedAchievementsCount,
  knowledgeStreak,
  onOpenHandbook,
  onOpenGlossary,
  onOpenAchievements,
  onOpenBriefing,
  onOpenMap,
  onSelectChapter,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.setEnabled(next);
    if (next) soundFx.playClick();
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const chapters: { id: ChapterId; num: string; title: string }[] = [
    { id: 'ch1-breach', num: 'CH 1', title: 'The Breach' },
    { id: 'ch2-zones-conduits', num: 'CH 2', title: 'Zones & Conduits' },
    { id: 'ch3-foundational-reqs', num: 'CH 3', title: '7 Foundational Reqs' },
    { id: 'ch4-risk-sl', num: 'CH 4', title: 'Risk & SL 1-4' },
    { id: 'ch5-vendor-patch', num: 'CH 5', title: 'Patch & Vendors' },
    { id: 'ch6-component-security', num: 'CH 6', title: 'Component SDLC' },
    { id: 'ch7-incident-command', num: 'CH 7', title: 'Incident Command' },
    { id: 'ch8-final-exam', num: 'CH 8', title: 'Certification Exam' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-yellow-400 border-b-4 border-black px-4 py-3 shadow-[0_4px_0_#000]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Title / Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-black text-yellow-400 p-2 border-2 border-black rounded-lg shadow-[2px_2px_0px_#fff] flex items-center gap-2">
            <Shield className="w-6 h-6 animate-pulse" />
            <span className="font-black tracking-wider text-lg uppercase italic">IEC 62443 GUARDIAN</span>
          </div>
          <span className="hidden md:inline-block bg-white text-black text-xs font-extrabold px-2 py-1 border-2 border-black uppercase rounded shadow-[2px_2px_0px_#000]">
            INTERACTIVE SIMULATION
          </span>
        </div>

        {/* Chapter Quick Select */}
        <div className="hidden lg:flex items-center gap-1 bg-white border-2 border-black p-1 rounded-lg shadow-[2px_2px_0px_#000] overflow-x-auto">
          {chapters.map((ch) => {
            const isActive = ch.id === currentChapterId;
            return (
              <button
                key={ch.id}
                onClick={() => {
                  soundFx.playClick();
                  onSelectChapter(ch.id);
                }}
                className={`px-2 py-1 text-xs font-black uppercase rounded transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-black text-yellow-400 shadow-[1px_1px_0px_#000]'
                    : 'text-black hover:bg-yellow-200'
                }`}
              >
                {ch.num}
              </button>
            );
          })}
        </div>

        {/* Stats & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Timer Badge */}
          <div className="flex items-center gap-1 bg-cyan-300 border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black shadow-[2px_2px_0px_#000]">
            <Clock className="w-3.5 h-3.5 text-black" />
            <span>{formatTime(timeSpentSeconds)}</span>
          </div>

          {/* Score Badge */}
          <div className="flex items-center gap-1 bg-emerald-300 border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black shadow-[2px_2px_0px_#000]">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>{totalScore} PTS</span>
          </div>

          {/* Knowledge Streak Badge */}
          <div
            className={`flex items-center gap-1 border-2 border-black px-2.5 py-1 rounded text-xs font-black shadow-[2px_2px_0px_#000] transition-all ${
              knowledgeStreak > 0
                ? 'bg-amber-400 text-black animate-pulse'
                : 'bg-slate-200 text-slate-700'
            }`}
            title={knowledgeStreak > 0 ? `${knowledgeStreak} Correct Answers in a Row!` : 'Knowledge Streak Counter'}
          >
            <Flame className={`w-3.5 h-3.5 ${knowledgeStreak > 0 ? 'text-red-600 fill-red-500' : 'text-slate-500'}`} />
            <span>{knowledgeStreak} STREAK</span>
          </div>

          {/* Progress Map Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenMap();
            }}
            className="flex items-center gap-1 bg-cyan-300 border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black hover:bg-cyan-400 shadow-[2px_2px_0px_#000] transition-all"
            title="Visual Progress Roadmap"
          >
            <Compass className="w-3.5 h-3.5 text-black" />
            <span className="hidden sm:inline">ROADMAP</span>
          </button>

          {/* Daily Briefing Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenBriefing();
            }}
            className="flex items-center gap-1 bg-yellow-300 border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black hover:bg-yellow-400 shadow-[2px_2px_0px_#000] transition-all animate-pulse"
            title="Daily Mission Briefing & Security Tip"
          >
            <Radio className="w-3.5 h-3.5 text-black" />
            <span className="hidden sm:inline">BRIEFING</span>
          </button>

          {/* Achievements Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenAchievements();
            }}
            className="flex items-center gap-1 bg-purple-300 border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black hover:bg-purple-400 shadow-[2px_2px_0px_#000] transition-all"
            title="View Achievements"
          >
            <Award className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{unlockedAchievementsCount} BADGES</span>
          </button>

          {/* Glossary Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenGlossary();
            }}
            className="flex items-center gap-1 bg-cyan-200 border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black hover:bg-cyan-300 shadow-[2px_2px_0px_#000] transition-all"
            title="IEC 62443 Quick Glossary"
          >
            <BookOpen className="w-3.5 h-3.5 text-black" />
            <span className="hidden sm:inline">GLOSSARY</span>
          </button>

          {/* Handbook Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenHandbook();
            }}
            className="flex items-center gap-1 bg-white border-2 border-black px-2.5 py-1 rounded text-xs font-black text-black hover:bg-yellow-100 shadow-[2px_2px_0px_#000] transition-all"
            title="IEC 62443 Handbook & Glossary"
          >
            <BookOpen className="w-3.5 h-3.5 text-black" />
            <span className="hidden md:inline">HANDBOOK</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-1.5 border-2 border-black rounded shadow-[2px_2px_0px_#000] transition-all ${
              soundEnabled ? 'bg-emerald-400 hover:bg-emerald-500' : 'bg-red-400 hover:bg-red-500'
            }`}
            title={soundEnabled ? 'Mute FX' : 'Enable FX'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-black" /> : <VolumeX className="w-4 h-4 text-black" />}
          </button>
        </div>
      </div>
    </header>
  );
};
