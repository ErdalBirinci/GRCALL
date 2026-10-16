import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { QuestMode } from './components/QuestMode';
import { AuditSimulator } from './components/AuditSimulator';
import { ClauseExplorer } from './components/ClauseExplorer';
import { CalculatorLab } from './components/CalculatorLab';
import { FlashcardsMode } from './components/FlashcardsMode';
import { ExamMode } from './components/ExamMode';
import { ProficiencyMap } from './components/ProficiencyMap';
import { CertificateModal } from './components/CertificateModal';
import { BadgeModal } from './components/BadgeModal';
import { DailyMissionModal } from './components/DailyMissionModal';
import { RankModal } from './components/RankModal';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { getUserRankInfo } from './utils/rankUtils';
import { AppMode, UserProgress } from './types';

const INITIAL_PROGRESS: UserProgress = {
  currentChapterId: 1,
  completedChapters: [],
  unlockedBadges: [],
  smsHealth: 75,
  auditReadiness: 60,
  examScore: null,
  examCompletedDate: null,
  userName: 'IT Service Hero',
  auditCasesCompleted: [],
  flashcardsMastered: [],
  timeSpentSeconds: 0,
  dailyMissionState: {
    lastCompletedDate: null,
    currentStreak: 0,
    completedToday: false,
    currentMissionId: 'dm-1',
    history: [],
  },
};

export default function App() {
  const [mode, setMode] = useState<AppMode>('quest');
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState<boolean>(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState<boolean>(false);
  const [isDailyMissionModalOpen, setIsDailyMissionModalOpen] = useState<boolean>(false);
  const [isRankModalOpen, setIsRankModalOpen] = useState<boolean>(false);
  const [isGlossaryDrawerOpen, setIsGlossaryDrawerOpen] = useState<boolean>(false);

  // Persistent user progress state
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem('iso20k_progress');
      return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  const rankInfo = getUserRankInfo(progress);

  // Save progress changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('iso20k_progress', JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to localStorage:', e);
    }
  }, [progress]);

  // Timer for tracking session engagement
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1,
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress(updater);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all ISO 20000-1 simulation progress?')) {
      setProgress(INITIAL_PROGRESS);
      localStorage.removeItem('iso20k_progress');
    }
  };

  const formatTimeSpent = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-[#fffdf0] text-black font-sans selection:bg-yellow-300 selection:text-black">
      {/* Top Header Navigation */}
      <Header
        mode={mode}
        setMode={setMode}
        progress={progress}
        onOpenBadges={() => setIsBadgeModalOpen(true)}
        onOpenDailyMission={() => setIsDailyMissionModalOpen(true)}
        onOpenRankModal={() => setIsRankModalOpen(true)}
        onOpenGlossary={() => setIsGlossaryDrawerOpen(true)}
        onResetProgress={handleResetProgress}
      />

      {/* Main Dynamic View */}
      <main className="pb-16">
        {mode === 'quest' && (
          <QuestMode progress={progress} onUpdateProgress={handleUpdateProgress} />
        )}

        {mode === 'audit' && (
          <AuditSimulator progress={progress} onUpdateProgress={handleUpdateProgress} />
        )}

        {mode === 'map' && (
          <ProficiencyMap
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            setMode={setMode}
          />
        )}

        {mode === 'clauses' && <ClauseExplorer />}

        {mode === 'calculators' && <CalculatorLab />}

        {mode === 'flashcards' && (
          <FlashcardsMode progress={progress} onUpdateProgress={handleUpdateProgress} />
        )}

        {mode === 'exam' && (
          <ExamMode
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onOpenCertificate={() => setIsCertificateModalOpen(true)}
          />
        )}
      </main>

      {/* Sticky Bottom Mini Progress Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-black text-white text-xs font-bold py-2 px-4 border-t-2 border-yellow-400 z-20 flex items-center justify-between shadow-[0_-4px_0_0_#000]">
        <div className="flex items-center gap-4">
          <span className="text-yellow-400 font-black">
            ⚡ Time In Simulation: {formatTimeSpent(progress.timeSpentSeconds)}
          </span>
          <span className="hidden sm:inline text-gray-300">
            Chapters: {progress.completedChapters.length}/10 Done
          </span>
          <button
            onClick={() => setIsRankModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 bg-yellow-400 text-black px-2.5 py-0.5 rounded font-black text-[11px] border border-white hover:bg-yellow-300"
          >
            <span>{rankInfo.currentRank.icon}</span>
            <span>{rankInfo.currentRank.shortTitle}</span>
            <span className="bg-black text-white px-1 rounded text-[9px]">Lvl {rankInfo.currentRank.level}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCertificateModalOpen(true)}
            className="bg-yellow-400 text-black px-3 py-1 rounded-lg font-black text-xs hover:bg-yellow-300 border border-black shadow-[1px_1px_0px_0px_#fff]"
          >
            🎓 View Hero Certificate
          </button>
        </div>
      </footer>

      {/* Modals */}
      {isRankModalOpen && (
        <RankModal
          progress={progress}
          onClose={() => setIsRankModalOpen(false)}
        />
      )}

      <DailyMissionModal
        isOpen={isDailyMissionModalOpen}
        onClose={() => setIsDailyMissionModalOpen(false)}
        progress={progress}
        onUpdateProgress={handleUpdateProgress}
      />

      <BadgeModal
        isOpen={isBadgeModalOpen}
        onClose={() => setIsBadgeModalOpen(false)}
        progress={progress}
      />

      <GlossaryDrawer
        isOpen={isGlossaryDrawerOpen}
        onClose={() => setIsGlossaryDrawerOpen(false)}
      />

      <CertificateModal
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        progress={progress}
        onUpdateUserName={(newName) => setProgress((p) => ({ ...p, userName: newName }))}
      />
    </div>
  );
}
