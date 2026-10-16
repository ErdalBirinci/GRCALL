import React, { useState } from 'react';
import { ChapterId, UserProgress } from '../types';
import { soundFx } from '../utils/sound';
import {
  BookOpen,
  Volume2,
  VolumeX,
  Award,
  RotateCcw,
  Zap,
  Calculator,
  ShieldCheck,
  Flame,
  CheckCircle2,
  Trophy
} from 'lucide-react';

interface HeaderNavbarProps {
  userProgress: UserProgress;
  setUserProgress: React.Dispatch<React.SetStateAction<UserProgress>>;
  onOpenHandbook: () => void;
  onOpenBadges: () => void;
  onOpenBiaTool: () => void;
  onOpenCrisisSim: () => void;
  currentChapterId: ChapterId;
  setCurrentChapterId: (id: ChapterId) => void;
  onOpenExam: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  userProgress,
  setUserProgress,
  onOpenHandbook,
  onOpenBadges,
  onOpenBiaTool,
  onOpenCrisisSim,
  currentChapterId,
  setCurrentChapterId,
  onOpenExam,
}) => {
  const [showChapterMenu, setShowChapterMenu] = useState(false);

  const toggleSound = () => {
    const nextState = !userProgress.soundEnabled;
    soundFx.enabled = nextState;
    setUserProgress((prev) => ({ ...prev, soundEnabled: nextState }));
    if (nextState) soundFx.pop();
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all training progress and scores?')) {
      const resetState: UserProgress = {
        userName: userProgress.userName || 'Alex Mercer',
        currentChapterId: ChapterId.CHAPTER_1,
        chapterScores: {
          [ChapterId.CHAPTER_1]: 0,
          [ChapterId.CHAPTER_2]: 0,
          [ChapterId.CHAPTER_3]: 0,
          [ChapterId.CHAPTER_4]: 0,
          [ChapterId.CHAPTER_5]: 0,
          [ChapterId.CHAPTER_6]: 0,
        },
        chapterCompleted: {
          [ChapterId.CHAPTER_1]: false,
          [ChapterId.CHAPTER_2]: false,
          [ChapterId.CHAPTER_3]: false,
          [ChapterId.CHAPTER_4]: false,
          [ChapterId.CHAPTER_5]: false,
          [ChapterId.CHAPTER_6]: false,
        },
        examScore: 0,
        examPassed: false,
        badges: userProgress.badges.map((b) => ({ ...b, unlocked: false })),
        totalPoints: 0,
        soundEnabled: userProgress.soundEnabled,
        bookmarks: [],
      };
      localStorage.removeItem('iso22301_Sim_progress');
      setUserProgress(resetState);
      setCurrentChapterId(ChapterId.CHAPTER_1);
      soundFx.wrongBuzz();
    }
  };

  const completedCount = Object.values(userProgress.chapterCompleted).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 6) * 100);

  return (
    <header className="sticky top-0 z-40 bg-yellow-400 border-b-4 border-black shadow-md px-3 py-2.5 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-sky-500 border-2 border-black rounded-lg shadow-md flex items-center justify-center text-white transform -rotate-3">
            <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bangers text-2xl sm:text-3xl tracking-wide text-black leading-none drop-shadow">
                RESILIENCE HEROES
              </span>
              <span className="bg-red-500 text-white font-black text-[10px] px-1.5 py-0.5 rounded border border-black uppercase tracking-wider shadow-md">
                ISO 22301
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-800 hidden sm:block">
              Business Continuity Sim Training Simulator
            </p>
          </div>
        </div>

        {/* Mode & Navigation Controls */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Handbook button */}
          <button
            onClick={() => {
              soundFx.pop();
              onOpenHandbook();
            }}
            className="flex items-center gap-1.5 bg-white text-black font-bold text-xs px-2.5 py-1.5 rounded-lg border-2 border-black shadow-md hover:bg-sky-100 transition"
            title="Open ISO 22301 Clause Reference & Glossary"
          >
            <BookOpen className="w-4 h-4 text-sky-600" />
            <span className="hidden md:inline font-sans">ISO Handbook</span>
          </button>

          {/* BIA Tool */}
          <button
            onClick={() => {
              soundFx.pop();
              onOpenBiaTool();
            }}
            className="flex items-center gap-1.5 bg-cyan-300 text-black font-bold text-xs px-2.5 py-1.5 rounded-lg border-2 border-black shadow-md hover:bg-cyan-200 transition"
            title="Open Interactive BIA & RTO Calculator"
          >
            <Calculator className="w-4 h-4 text-cyan-800" />
            <span className="hidden md:inline font-sans">BIA Lab</span>
          </button>

          {/* Crisis Simulator Sandbox */}
          <button
            onClick={() => {
              soundFx.alarmWarning();
              onOpenCrisisSim();
            }}
            className="flex items-center gap-1.5 bg-red-400 text-black font-bold text-xs px-2.5 py-1.5 rounded-lg border-2 border-black shadow-md hover:bg-red-300 transition animate-pulse"
            title="Play Crisis Command Sandbox Game"
          >
            <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
            <span className="hidden lg:inline font-sans">Crisis Command</span>
          </button>

          {/* Badges Modal */}
          <button
            onClick={() => {
              soundFx.pop();
              onOpenBadges();
            }}
            className="flex items-center gap-1.5 bg-amber-200 text-black font-bold text-xs px-2.5 py-1.5 rounded-lg border-2 border-black shadow-md hover:bg-amber-100 transition"
            title="View Earned Badges & Achievements"
          >
            <Award className="w-4 h-4 text-amber-700" />
            <span className="font-sans font-bold">{userProgress.totalPoints} pts</span>
          </button>

          {/* Audio toggle */}
          <button
            onClick={toggleSound}
            className="p-1.5 bg-white border-2 border-black rounded-lg shadow-md hover:bg-slate-100 text-black"
            title={userProgress.soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
          >
            {userProgress.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Reset progress */}
          <button
            onClick={handleResetProgress}
            className="p-1.5 bg-red-100 border-2 border-black rounded-lg shadow-md hover:bg-red-200 text-red-700"
            title="Reset All Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar & Chapter Quick Selector */}
      <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-black/20 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-sans font-bold text-black flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
            Progress: {progressPercent}% ({completedCount}/6 Chapters)
          </span>
          <div className="w-32 sm:w-48 bg-white h-3.5 rounded-full border border-black overflow-hidden p-0.5 shadow-inner">
            <div
              className="bg-gradient-to-r from-emerald-400 to-sky-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Quick Chapter Selector */}
        <div className="flex items-center gap-1 overflow-x-auto py-0.5 max-w-full">
          {[
            { id: ChapterId.CHAPTER_1, num: 'Ep 1', title: 'Context' },
            { id: ChapterId.CHAPTER_2, num: 'Ep 2', title: 'Leadership' },
            { id: ChapterId.CHAPTER_3, num: 'Ep 3', title: 'Support' },
            { id: ChapterId.CHAPTER_4, num: 'Ep 4', title: 'Operation' },
            { id: ChapterId.CHAPTER_5, num: 'Ep 5', title: 'Performance' },
            { id: ChapterId.CHAPTER_6, num: 'Ep 6', title: 'Exam' },
          ].map((ch) => {
            const isDone = userProgress.chapterCompleted[ch.id];
            const isCurrent = currentChapterId === ch.id;

            return (
              <button
                key={ch.id}
                onClick={() => {
                  soundFx.pageTurn();
                  if (ch.id === ChapterId.CHAPTER_6) {
                    onOpenExam();
                  } else {
                    setCurrentChapterId(ch.id);
                  }
                }}
                className={`px-2 py-0.5 rounded text-[11px] font-bold border border-black flex items-center gap-1 transition ${
                  isCurrent
                    ? 'bg-sky-600 text-white shadow-md'
                    : isDone
                    ? 'bg-emerald-300 text-black hover:bg-emerald-200'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-800" />}
                {ch.id === ChapterId.CHAPTER_6 && <Trophy className="w-3 h-3 text-amber-600" />}
                {ch.num}: {ch.title}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
