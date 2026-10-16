import React from 'react';
import {
  Volume2,
  VolumeX,
  Award,
  BookOpen,
  Clock,
  RotateCcw,
  Layers,
  BarChart3,
  Palette,
} from 'lucide-react';
import { toggleAudio, isAudioEnabled, playComicPop } from '../utils/audio';

export type TabType = 'chapters' | 'generator' | 'audit' | 'rootCause' | 'exam' | 'certificate';
export type ComicTheme = 'popart' | 'noir' | 'cyber';

interface HeaderProps {
  timeSpentSeconds: number;
  unlockedBadgeCount: number;
  totalBadgeCount: number;
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  theme: ComicTheme;
  setTheme: (t: ComicTheme) => void;
  onOpenBadges: () => void;
  onOpenGlossary: () => void;
  onOpenClauseMatrix: () => void;
  onOpenFlashcards: () => void;
  onOpenCharacters: () => void;
  onOpenAnalytics: () => void;
  onResetProgress: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  timeSpentSeconds,
  unlockedBadgeCount,
  totalBadgeCount,
  currentTab,
  setCurrentTab,
  theme,
  setTheme,
  onOpenBadges,
  onOpenGlossary,
  onOpenClauseMatrix,
  onOpenFlashcards,
  onOpenCharacters,
  onOpenAnalytics,
  onResetProgress,
}) => {
  const [audioOn, setAudioOn] = React.useState(isAudioEnabled());

  const handleAudioToggle = () => {
    const nextState = toggleAudio();
    setAudioOn(nextState);
    if (nextState) playComicPop();
  };

  const cycleTheme = () => {
    playComicPop();
    if (theme === 'popart') setTheme('noir');
    else if (theme === 'noir') setTheme('cyber');
    else setTheme('popart');
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isFortyFiveMet = timeSpentSeconds >= 2700; // 45 minutes = 2700 seconds

  return (
    <header className="sticky top-0 z-40 bg-amber-300 border-b-4 border-black px-4 py-3 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 border-2 border-black flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            ISO
          </div>
          <div>
            <h1 className="font-black text-black text-lg md:text-xl tracking-tight leading-none uppercase">
              ISO 9001: QUALITY MASTERY
            </h1>
            <p className="text-xs font-bold text-gray-800 tracking-wider">
              COMIC SIMULATION & LEAD AUDITOR QUEST
            </p>
          </div>
        </div>

        {/* Center Tabs Navigation */}
        <nav className="flex items-center gap-1 bg-white p-1 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] overflow-x-auto max-w-full">
          <button
            onClick={() => {
              playComicPop();
              setCurrentTab('chapters');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
              currentTab === 'chapters'
                ? 'bg-amber-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'text-gray-700 hover:bg-amber-100'
            }`}
          >
            📚 8 Chapters
          </button>
          <button
            onClick={() => {
              playComicPop();
              setCurrentTab('generator');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
              currentTab === 'generator'
                ? 'bg-yellow-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'text-gray-700 hover:bg-yellow-100'
            }`}
          >
            🎨 Comic Generator
          </button>
          <button
            onClick={() => {
              playComicPop();
              setCurrentTab('audit');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
              currentTab === 'audit'
                ? 'bg-cyan-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'text-gray-700 hover:bg-cyan-100'
            }`}
          >
            🔍 Audit Lab
          </button>
          <button
            onClick={() => {
              playComicPop();
              setCurrentTab('rootCause');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
              currentTab === 'rootCause'
                ? 'bg-rose-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'text-gray-700 hover:bg-rose-100'
            }`}
          >
            ⚡ 5-Whys Lab
          </button>
          <button
            onClick={() => {
              playComicPop();
              setCurrentTab('exam');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
              currentTab === 'exam'
                ? 'bg-emerald-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'text-gray-700 hover:bg-emerald-100'
            }`}
          >
            🎓 Exam
          </button>
          <button
            onClick={() => {
              playComicPop();
              setCurrentTab('certificate');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
              currentTab === 'certificate'
                ? 'bg-purple-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'text-gray-700 hover:bg-purple-100'
            }`}
          >
            🏆 Certificate
          </button>
        </nav>

        {/* Right Action Tools: Clause Map, Flashcards, Cast, Analytics, Timer, Badges, Theme, Sound */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {/* Clause Matrix Map Modal Trigger */}
          <button
            onClick={() => {
              playComicPop();
              onOpenClauseMatrix();
            }}
            className="px-2.5 py-1.5 bg-blue-400 hover:bg-blue-300 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 transition-transform hover:scale-105"
            title="ISO 9001 Clause Matrix Navigator"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clause Map</span>
          </button>

          {/* Flashcards Modal Trigger */}
          <button
            onClick={() => {
              playComicPop();
              onOpenFlashcards();
            }}
            className="px-2.5 py-1.5 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 transition-transform hover:scale-105"
            title="30 ISO Study Flashcards"
          >
            <span>🎴</span>
            <span className="hidden sm:inline">Cards</span>
          </button>

          {/* Cast Gallery Trigger */}
          <button
            onClick={() => {
              playComicPop();
              onOpenCharacters();
            }}
            className="px-2.5 py-1.5 bg-purple-300 hover:bg-purple-200 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 transition-transform hover:scale-105"
            title="Comic Character Studio Roster"
          >
            <span>🎭</span>
            <span className="hidden sm:inline">Cast</span>
          </button>

          {/* Analytics Dashboard Trigger */}
          <button
            onClick={() => {
              playComicPop();
              onOpenAnalytics();
            }}
            className="px-2.5 py-1.5 bg-emerald-300 hover:bg-emerald-200 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 transition-transform hover:scale-105"
            title="Study Analytics & Clause Accuracy"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Analytics</span>
          </button>

          {/* Active Learning Timer */}
          <div
            title="Total Learning Time Spent (45+ mins recommended)"
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 border-black font-mono font-bold text-xs ${
              isFortyFiveMet ? 'bg-emerald-300 text-black animate-pulse' : 'bg-white text-black'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-black" />
            <span>{formatTime(timeSpentSeconds)}</span>
          </div>

          {/* Badges Button */}
          <button
            onClick={onOpenBadges}
            className="flex items-center gap-1 px-2 py-1.5 bg-yellow-400 hover:bg-yellow-300 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
          >
            <Award className="w-3.5 h-3.5 text-black" />
            <span>{unlockedBadgeCount}/{totalBadgeCount}</span>
          </button>

          {/* Theme Switcher Button */}
          <button
            onClick={cycleTheme}
            className="p-1.5 bg-cyan-300 hover:bg-cyan-200 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            title={`Comic Style: ${theme.toUpperCase()} (Click to change)`}
          >
            <Palette className="w-4 h-4 text-black" />
          </button>

          {/* Glossary Button */}
          <button
            onClick={onOpenGlossary}
            className="p-1.5 bg-yellow-300 hover:bg-yellow-200 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            title="ISO Handbook & Dictionary"
          >
            <BookOpen className="w-4 h-4 text-black" />
          </button>

          {/* Audio Toggle */}
          <button
            onClick={handleAudioToggle}
            className="p-1.5 bg-rose-300 hover:bg-rose-200 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            title={audioOn ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {audioOn ? <Volume2 className="w-4 h-4 text-black" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
          </button>

          {/* Reset Progress */}
          <button
            onClick={onResetProgress}
            className="p-1.5 bg-slate-200 hover:bg-rose-200 rounded-xl border-2 border-black font-black text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            title="Reset All Simulation Progress"
          >
            <RotateCcw className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </div>
    </header>
  );
};
