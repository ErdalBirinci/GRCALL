import React, { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { ISO_CHAPTERS } from './data/isoContent';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ChapterView } from './components/ChapterView';
import { CodexModal } from './components/CodexModal';
import { CertificateModal } from './components/CertificateModal';
import { soundManager } from './utils/sound';

const STORAGE_KEY = 'iso55001_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  chapterScores: {},
  unlockedBadges: [],
  totalXp: 0,
  timeSpentSeconds: 0,
  quizAnswers: {}
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return DEFAULT_PROGRESS;
  });

  const [currentView, setCurrentView] = useState<'dashboard' | 'chapter'>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Modals
  const [isCodexOpen, setIsCodexOpen] = useState<boolean>(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
  }, [progress]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.enabled = next;
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    setCurrentView('dashboard');
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleSelectChapter = (chapterId: number) => {
    setActiveChapterId(chapterId);
    setCurrentView('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteChapter = (chapterId: number, score: number, xpEarned: number) => {
    setProgress(prev => {
      const completed = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId];

      const existingScore = prev.chapterScores[chapterId] || 0;
      const bestScore = Math.max(existingScore, score);

      return {
        ...prev,
        completedChapters: completed,
        chapterScores: {
          ...prev.chapterScores,
          [chapterId]: bestScore
        },
        totalXp: prev.totalXp + xpEarned
      };
    });
  };

  const activeChapter = ISO_CHAPTERS.find(c => c.id === activeChapterId) || ISO_CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#fcfbf7] font-sans text-gray-900 selection:bg-yellow-300 selection:text-black">
      
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigateHome={() => setCurrentView('dashboard')}
        onOpenCodex={() => setIsCodexOpen(true)}
        onOpenCertificate={() => setIsCertificateOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        totalXp={progress.totalXp}
        completedCount={progress.completedChapters.length}
        onResetProgress={handleResetProgress}
      />

      {/* Main Content View */}
      <main className="pb-16">
        {currentView === 'dashboard' ? (
          <Dashboard
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onOpenCertificate={() => setIsCertificateOpen(true)}
          />
        ) : (
          <ChapterView
            chapter={activeChapter}
            onBackToDashboard={() => setCurrentView('dashboard')}
            onCompleteChapter={handleCompleteChapter}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-amber-100 border-t-4 border-black py-6 text-center text-xs font-bold text-gray-700">
        <p className="font-mono uppercase tracking-wider">ISO 55001 Simulation Academy — Standalone Interactive Simulation</p>
        <p className="mt-1 text-gray-500">Zero AI or Paid API Dependencies • Fully Offline-Ready Asset Management Masterclass</p>
      </footer>

      {/* Codex Modal */}
      <CodexModal
        isOpen={isCodexOpen}
        onClose={() => setIsCodexOpen(false)}
      />

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        totalXp={progress.totalXp}
        completedChaptersCount={progress.completedChapters.length}
      />

    </div>
  );
}
