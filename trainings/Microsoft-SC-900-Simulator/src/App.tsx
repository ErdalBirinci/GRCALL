/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppView, UserProgress } from './types';
import { CHAPTERS_DATA } from './data/chaptersData';
import { ComicHeader } from './components/ComicHeader';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { ChapterView } from './components/ChapterView';
import { LabsView } from './components/LabsView';
import { ExamView } from './components/ExamView';
import { FlashcardsView } from './components/FlashcardsView';
import { GlossaryView } from './components/GlossaryView';
import { AchievementsView } from './components/AchievementsView';
import { CheatSheetModal } from './components/CheatSheetModal';
import { StudyPlannerModal } from './components/StudyPlannerModal';
import { ambientEngine } from './utils/ambientAudio';

const STORAGE_KEY = 'sc900_comic_progress_v1';

const getTodayDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getYesterdayDateString = (date = new Date()) => {
  const yesterday = new Date(date);
  yesterday.setDate(yesterday.getDate() - 1);
  return getTodayDateString(yesterday);
};

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(null);
  const [activeLabTab, setActiveLabTab] = useState<'ca' | 'dlp' | 'xdr' | 'kql' | 'score'>('ca');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Modal & Ambient sound states
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);

  const handleToggleAmbient = () => {
    const playing = ambientEngine.togglePlay();
    setIsAmbientPlaying(playing);
  };

  // User Progress State with Daily Streak validation
  const [progress, setProgress] = useState<UserProgress>(() => {
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();

    let initialProgress: UserProgress = {
      completedChapterIds: [],
      labScores: {},
      quizScores: {},
      examHighScore: null,
      totalXp: 100,
      timeSpentSeconds: 0,
      unlockedAchievements: ['recruit'],
      bookmarkedFlashcards: [],
      dailyStreak: 1,
      lastActiveDate: today,
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        let streak = parsed.dailyStreak ?? 1;
        let lastActive = parsed.lastActiveDate ?? null;

        if (!lastActive) {
          streak = 1;
          lastActive = today;
        } else if (lastActive === today) {
          // Already visited today; keep current streak
          streak = Math.max(1, streak);
        } else if (lastActive === yesterday) {
          // Visited yesterday consecutively; increment streak!
          streak = Math.max(1, streak) + 1;
          lastActive = today;
        } else {
          // Missed one or more days; reset streak to 1 for today
          streak = 1;
          lastActive = today;
        }

        initialProgress = {
          ...parsed,
          dailyStreak: streak,
          lastActiveDate: lastActive,
        };
      }
    } catch (e) {
      console.warn('Failed to load progress from localStorage', e);
    }

    return initialProgress;
  });

  // Save progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  // Study timer effect (tracks time toward 45 min goal)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Web Audio Synth for retro sound effects without external files
  const playSound = (type: 'page' | 'sfx' | 'correct') => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'page') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'sfx') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'correct') {
        // Happy synth chord
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
        notes.forEach((freq, idx) => {
          const subOsc = ctx.createOscillator();
          const subGain = ctx.createGain();
          subOsc.type = 'triangle';
          subOsc.frequency.setValueAtTime(freq, now + idx * 0.06);
          subGain.gain.setValueAtTime(0.12, now + idx * 0.06);
          subGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.25);
          subOsc.connect(subGain);
          subGain.connect(ctx.destination);
          subOsc.start(now + idx * 0.06);
          subOsc.stop(now + idx * 0.06 + 0.25);
        });
      }
    } catch (e) {
      console.warn('Audio playback error', e);
    }
  };

  const handleCompleteChapter = (chapterId: number, xpReward: number) => {
    setProgress(prev => {
      const alreadyDone = prev.completedChapterIds.includes(chapterId);
      const updatedChapters = alreadyDone
        ? prev.completedChapterIds
        : [...prev.completedChapterIds, chapterId];

      return {
        ...prev,
        completedChapterIds: updatedChapters,
        totalXp: prev.totalXp + (alreadyDone ? 50 : xpReward),
      };
    });
  };

  const handleAwardLabXp = (amount: number, labId: string, scorePct: number) => {
    setProgress(prev => ({
      ...prev,
      totalXp: prev.totalXp + amount,
      labScores: { ...prev.labScores, [labId]: Math.max(prev.labScores[labId] || 0, scorePct) }
    }));
  };

  const handleRecordExamScore = (scorePct: number) => {
    setProgress(prev => ({
      ...prev,
      examHighScore: Math.max(prev.examHighScore || 0, scorePct),
      totalXp: prev.totalXp + (scorePct >= 70 ? 300 : 100),
    }));
  };

  const handleToggleBookmark = (cardId: string) => {
    setProgress(prev => {
      const isBookmarked = prev.bookmarkedFlashcards.includes(cardId);
      return {
        ...prev,
        bookmarkedFlashcards: isBookmarked
          ? prev.bookmarkedFlashcards.filter(id => id !== cardId)
          : [...prev.bookmarkedFlashcards, cardId],
      };
    });
  };

  const handleSelectChapter = (chapterId: number) => {
    setSelectedChapterId(chapterId);
    setActiveView('chapters');
    playSound('page');
  };

  const handleSelectLabTab = (labTab: 'ca' | 'dlp' | 'xdr' | 'kql' | 'score') => {
    setActiveLabTab(labTab);
    setActiveView('labs');
    playSound('page');
  };

  const currentChapter = selectedChapterId
    ? CHAPTERS_DATA.find(c => c.id === selectedChapterId) || CHAPTERS_DATA[0]
    : CHAPTERS_DATA[0];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-amber-300 selection:text-black pb-12">
      {/* Header Bar */}
      <ComicHeader
        totalXp={progress.totalXp}
        timeSpentSeconds={progress.timeSpentSeconds}
        dailyStreak={progress.dailyStreak}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        activeView={activeView}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        isAmbientPlaying={isAmbientPlaying}
        onToggleAmbient={handleToggleAmbient}
      />

      {/* Navigation Bar */}
      <Navbar
        currentView={activeView}
        onSelectView={(view) => {
          setActiveView(view);
          if (view !== 'chapters') setSelectedChapterId(null);
          playSound('page');
        }}
      />

      {/* Main Content Area */}
      <main className="transition-opacity duration-200">
        {activeView === 'dashboard' && (
          <DashboardView
            progress={progress}
            onSelectView={setActiveView}
            onSelectChapter={handleSelectChapter}
            onSelectLabTab={handleSelectLabTab}
          />
        )}

        {activeView === 'chapters' && (
          <ChapterView
            chapter={currentChapter}
            onCompleteChapter={handleCompleteChapter}
            onBackToChaptersList={() => setSelectedChapterId(null)}
            playSound={playSound}
          />
        )}

        {activeView === 'labs' && (
          <LabsView
            initialLabTab={activeLabTab}
            onAwardXp={handleAwardLabXp}
            playSound={playSound}
          />
        )}

        {activeView === 'exam' && (
          <ExamView
            onRecordExamScore={handleRecordExamScore}
            playSound={playSound}
          />
        )}

        {activeView === 'flashcards' && (
          <FlashcardsView
            bookmarkedIds={progress.bookmarkedFlashcards}
            onToggleBookmark={handleToggleBookmark}
            playSound={playSound}
          />
        )}

        {activeView === 'glossary' && (
          <GlossaryView />
        )}

        {activeView === 'achievements' && (
          <AchievementsView
            progress={progress}
            onSelectView={setActiveView}
            playSound={playSound}
          />
        )}
      </main>

      {/* Modals */}
      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />

      <StudyPlannerModal
        isOpen={isPlannerOpen}
        onClose={() => setIsPlannerOpen(false)}
        dailyStreak={progress.dailyStreak}
        completedChaptersCount={progress.completedChapterIds.length}
        totalChaptersCount={CHAPTERS_DATA.length}
      />
    </div>
  );
}
