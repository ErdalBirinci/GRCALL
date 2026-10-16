import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ChapterView } from './components/ChapterView';
import { InteractiveLabs } from './components/InteractiveLabs';
import { AuditExamModal } from './components/AuditExamModal';
import { GlossaryModal } from './components/GlossaryModal';
import { EnhancementsView } from './components/EnhancementsView';
import { UserProgress } from './types';
import { CHAPTERS, BADGES } from './data/simulationData';

const INITIAL_PROGRESS: UserProgress = {
  currentChapterId: 1,
  completedChapters: [],
  score: 100,
  budget: 500000,
  compliancePercentage: 50,
  completedScenarios: [],
  quizAnswers: {},
  completedLabs: [],
  examCompleted: false,
  examScore: 0,
  unlockedBadges: ['rookie_ciso']
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('k_isms_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_PROGRESS;
  });

  const [activeTab, setActiveTab] = useState<'story' | 'labs' | 'exam' | 'glossary' | 'enhancements'>('story');

  useEffect(() => {
    localStorage.setItem('k_isms_progress', JSON.stringify(progress));
  }, [progress]);

  const handleCompleteScenario = (scenarioId: string, complianceDelta: number, budgetDelta: number) => {
    setProgress((prev) => {
      if (prev.completedScenarios.includes(scenarioId)) return prev;
      const newCompliance = Math.min(100, Math.max(0, prev.compliancePercentage + complianceDelta));
      const newScore = prev.score + Math.abs(complianceDelta) * 10;
      const newBudget = prev.budget + budgetDelta;
      const newCompletedScenarios = [...prev.completedScenarios, scenarioId];

      return {
        ...prev,
        compliancePercentage: newCompliance,
        score: newScore,
        budget: newBudget,
        completedScenarios: newCompletedScenarios
      };
    });
  };

  const handleCompleteChapter = (chapterId: number) => {
    setProgress((prev) => {
      const completedChapters = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId];

      const nextChapterId = Math.min(CHAPTERS.length, chapterId + 1);

      // Check badge unlocks
      const unlockedBadges = [...prev.unlockedBadges];
      if (chapterId === 1 && !unlockedBadges.includes('rookie_ciso')) unlockedBadges.push('rookie_ciso');
      if (chapterId === 2 && !unlockedBadges.includes('governance_master')) unlockedBadges.push('governance_master');
      if (chapterId === 3 && !unlockedBadges.includes('crypto_guardian')) unlockedBadges.push('crypto_guardian');
      if (chapterId === 4 && !unlockedBadges.includes('incident_commander')) unlockedBadges.push('incident_commander');
      if (chapterId === 5 && !unlockedBadges.includes('pipa_sage')) unlockedBadges.push('pipa_sage');

      return {
        ...prev,
        completedChapters,
        currentChapterId: nextChapterId,
        score: prev.score + 500,
        unlockedBadges
      };
    });

    alert(`Chapter ${chapterId} completed successfully! +500 XP earned.`);
  };

  const handleLabComplete = (labName: string) => {
    setProgress((prev) => {
      if (prev.completedLabs.includes(labName)) return prev;
      const newLabs = [...prev.completedLabs, labName];
      const unlockedBadges = [...prev.unlockedBadges];
      if (newLabs.length >= 3 && !unlockedBadges.includes('audit_master')) {
        // Lab expert badge
      }
      return {
        ...prev,
        completedLabs: newLabs,
        score: prev.score + 300,
        compliancePercentage: Math.min(100, prev.compliancePercentage + 10)
      };
    });
  };

  const handleUpdateExam = (examScoreXP: number, passed: boolean, percentage: number) => {
    setProgress((prev) => {
      const unlockedBadges = [...prev.unlockedBadges];
      if (passed && !unlockedBadges.includes('audit_master')) {
        unlockedBadges.push('audit_master');
      }
      return {
        ...prev,
        score: prev.score + examScoreXP,
        examCompleted: passed,
        examScore: percentage,
        unlockedBadges
      };
    });
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all training progress?')) {
      setProgress(INITIAL_PROGRESS);
      localStorage.removeItem('k_isms_progress');
    }
  };

  return (
    <div className="min-h-screen bg-amber-50/50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans antialiased bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px]">
      <Navbar progress={progress} activeTab={activeTab} setActiveTab={setActiveTab} onReset={handleReset} />

      <main className="py-6">
        {activeTab === 'story' && (
          <ChapterView
            currentChapterId={progress.currentChapterId}
            onCompleteScenario={handleCompleteScenario}
            onCompleteChapter={handleCompleteChapter}
            onSelectChapter={(id) => setProgress({ ...progress, currentChapterId: id })}
          />
        )}
        {activeTab === 'labs' && <InteractiveLabs onLabComplete={handleLabComplete} />}
        {activeTab === 'exam' && <AuditExamModal progress={progress} onUpdateProgress={handleUpdateExam} />}
        {activeTab === 'glossary' && <GlossaryModal />}
        {activeTab === 'enhancements' && <EnhancementsView />}
      </main>

      <footer className="border-t-3 border-zinc-900 dark:border-zinc-800 py-6 text-center text-xs font-bold text-zinc-600 dark:text-zinc-400 bg-white/80 dark:bg-zinc-900/80 mt-12">
        <p>K-ISMS & ISMS-P Masterclass Training Simulation • Built for Comprehensive Compliance Education (Offline Ready)</p>
      </footer>
    </div>
  );
}
