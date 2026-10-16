/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { Navbar } from './components/Navbar';
import { ChapterView } from './components/ChapterView';
import { CaseSimulator } from './components/CaseSimulator';
import { TransferCalculator } from './components/TransferCalculator';
import { PipiaBuilder } from './components/PipiaBuilder';
import { GdprMatrix } from './components/GdprMatrix';
import { GlossaryView } from './components/GlossaryView';
import { ExamView } from './components/ExamView';
import { CertificateModal } from './components/CertificateModal';
import { AchievementsModal } from './components/AchievementsModal';
import { PenaltyCalculator } from './components/PenaltyCalculator';
import { ComplianceKanban } from './components/ComplianceKanban';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { soundFx } from './utils/audio';

const STORAGE_KEY = 'pipl_quest_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  currentChapterId: 1,
  completedChapters: [],
  xp: 100,
  complianceScore: 75,
  timeSpentSeconds: 0,
  completedScenarios: [],
  quizAnswers: {},
  examScore: null,
  examCompletedAt: null,
  unlockedAchievements: [],
  bookmarks: [],
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to load progress from storage', e);
    }
    return DEFAULT_PROGRESS;
  });

  const [activeTab, setActiveTab] = useState<string>('chapters');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [showAchievements, setShowAchievements] = useState<boolean>(false);

  // Save progress to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress', e);
    }
  }, [progress]);

  // Active Simulation Timer: increment seconds spent every second
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Update progress helper
  const handleUpdateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      // Auto unlock chapter achievements
      const unlocked = new Set(next.unlockedAchievements);
      if (next.completedChapters.length >= 1) unlocked.add('ach_1');
      if (next.completedChapters.length >= 2) unlocked.add('ach_2');
      if (next.completedChapters.length >= 3) unlocked.add('ach_3');
      if (next.completedChapters.length >= 4) unlocked.add('ach_4');
      if (next.completedChapters.length >= 5) unlocked.add('ach_5');
      if (next.completedChapters.length >= 6) unlocked.add('ach_6');
      if (next.completedScenarios.length >= 8) unlocked.add('ach_7');

      return { ...next, unlockedAchievements: Array.from(unlocked) };
    });
  };

  const handleToggleSound = () => {
    const nextState = soundFx.toggleSound();
    setSoundEnabled(nextState);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-yellow-300 selection:text-black">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        xp={progress.xp}
        complianceScore={progress.complianceScore}
        timeSpentSeconds={progress.timeSpentSeconds}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenAchievements={() => setShowAchievements(true)}
      />

      {/* Main Content View Switcher */}
      <main className="pb-16 pt-2">
        {activeTab === 'chapters' && (
          <ChapterView
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onOpenExam={() => setActiveTab('exam')}
          />
        )}

        {activeTab === 'cases' && (
          <CaseSimulator
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {activeTab === 'calculator' && <TransferCalculator />}

        {activeTab === 'pipia' && <PipiaBuilder />}

        {activeTab === 'penalties' && <PenaltyCalculator />}

        {activeTab === 'kanban' && <ComplianceKanban />}

        {activeTab === 'analytics' && <AnalyticsDashboard progress={progress} />}

        {activeTab === 'gdpr' && <GdprMatrix />}

        {activeTab === 'articles' && <GlossaryView />}

        {activeTab === 'exam' && (
          <ExamView
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onOpenCertificate={() => setShowCertificate(true)}
          />
        )}
      </main>

      {/* Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          score={progress.examScore || 80}
          completedAt={progress.examCompletedAt || new Date().toISOString()}
          onClose={() => setShowCertificate(false)}
        />
      )}

      {/* Achievements Modal */}
      {showAchievements && (
        <AchievementsModal
          unlockedIds={progress.unlockedAchievements}
          onClose={() => setShowAchievements(false)}
        />
      )}
    </div>
  );
}
