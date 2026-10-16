import React, { useState, useEffect } from 'react';
import { TRAINING_CHAPTERS, INITIAL_BADGES } from './data/trainingData';
import { UserProgress, Badge } from './types';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { ChapterView } from './components/ChapterView';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { QuizArena } from './components/QuizArena';
import { BadgesView } from './components/BadgesView';
import { GlossaryModal } from './components/GlossaryModal';
import { CertificateModal } from './components/CertificateModal';

const STORAGE_KEY = 'cyberlaw_training_progress_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'chapter' | 'simulator' | 'quiz' | 'glossary' | 'badges'>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(TRAINING_CHAPTERS[0].id);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          streakDays: parsed.streakDays || 1,
          lastStreakClaimDate: parsed.lastStreakClaimDate || new Date().toISOString(),
        };
      }
    } catch {
      // fallback
    }
    return {
      completedChapters: [],
      chapterScores: {},
      completedQuizzes: {},
      completedScenarios: [],
      unlockedBadges: [],
      totalXP: 100,
      lastActiveDate: new Date().toISOString(),
      streakDays: 1,
      lastStreakClaimDate: new Date().toISOString(),
    };
  });

  useEffect(() => {
    // Daily streak tracking system
    const todayStr = new Date().toDateString();
    setProgress(prev => {
      const lastClaim = prev.lastStreakClaimDate ? new Date(prev.lastStreakClaimDate).toDateString() : '';
      if (lastClaim === todayStr) {
        return prev;
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      let newStreak = prev.streakDays || 1;
      let bonusXP = 0;

      if (!prev.lastStreakClaimDate) {
        newStreak = 1;
      } else if (lastClaim === yesterdayStr) {
        newStreak += 1;
        bonusXP = 50; // Extra XP bonus for consecutive training streak!
      } else {
        newStreak = 1;
      }

      return {
        ...prev,
        streakDays: newStreak,
        lastStreakClaimDate: new Date().toISOString(),
        totalXP: prev.totalXP + bonusXP,
      };
    });
  }, []);

  const [badges, setBadges] = useState<Badge[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.unlockedBadges) {
          return INITIAL_BADGES.map(b => ({
            ...b,
            unlocked: parsed.unlockedBadges.includes(b.id)
          }));
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_BADGES;
  });

  useEffect(() => {
    const unlockedIds = badges.filter(b => b.unlocked).map(b => b.id);
    const updatedProgress = { ...progress, unlockedBadges: unlockedIds };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProgress));
  }, [progress, badges]);

  const unlockBadge = (badgeId: string) => {
    setBadges(prev => prev.map(b => b.id === badgeId ? { ...b, unlocked: true } : b));
  };

  const addXP = (amount: number) => {
    setProgress(prev => ({ ...prev, totalXP: prev.totalXP + amount }));
  };

  const handleCompleteChapter = (chapterId: string, earnedXP: number) => {
    setProgress(prev => {
      const alreadyCompleted = prev.completedChapters.includes(chapterId);
      const newCompleted = alreadyCompleted ? prev.completedChapters : [...prev.completedChapters, chapterId];
      return {
        ...prev,
        completedChapters: newCompleted,
        totalXP: alreadyCompleted ? prev.totalXP : prev.totalXP + earnedXP,
      };
    });

    // Unlock chapter badges
    if (chapterId === 'issue-1') unlockBadge('badge-novice');
    if (chapterId === 'issue-2') unlockBadge('badge-hacker-hunter');
    if (chapterId === 'issue-3') unlockBadge('badge-intermediary');
    if (chapterId === 'issue-4') unlockBadge('badge-dpdp-guardian');
    if (chapterId === 'issue-5') unlockBadge('badge-consent-master');
    if (chapterId === 'issue-6') unlockBadge('badge-board-pro');

    // Check master
    setTimeout(() => {
      if (progress.completedChapters.length >= 5) {
        unlockBadge('badge-supreme-master');
      }
    }, 200);
  };

  const handleCompleteQuiz = () => {
    unlockBadge('badge-quiz-ace');
    addXP(200);
  };

  const selectedChapter = TRAINING_CHAPTERS.find(c => c.id === selectedChapterId) || TRAINING_CHAPTERS[0];
  const unlockedBadgesCount = badges.filter(b => b.unlocked).length;
  const canClaimCertificate = progress.completedChapters.length >= 6;

  return (
    <div className="min-h-screen bg-amber-50/40 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      
      <Navbar
        activeTab={activeTab === 'chapter' ? 'home' : activeTab}
        setActiveTab={(tab) => {
          if (tab === 'glossary') {
            setIsGlossaryOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        totalXP={progress.totalXP}
        completedCount={progress.completedChapters.length}
        unlockedBadgesCount={unlockedBadgesCount}
        onOpenCertificate={() => setIsCertificateOpen(true)}
        canClaimCertificate={canClaimCertificate}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'home' && (
          <HomeDashboard
            chapters={TRAINING_CHAPTERS}
            onSelectChapter={(id) => {
              setSelectedChapterId(id);
              setActiveTab('chapter');
            }}
            completedChapters={progress.completedChapters}
            totalXP={progress.totalXP}
            streakDays={progress.streakDays}
            onStartQuiz={() => setActiveTab('quiz')}
            onStartSimulator={() => setActiveTab('simulator')}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            onOpenBadges={() => setActiveTab('badges')}
          />
        )}

        {activeTab === 'chapter' && (
          <ChapterView
            chapter={selectedChapter}
            onBackToHome={() => setActiveTab('home')}
            onCompleteChapter={handleCompleteChapter}
            isCompleted={progress.completedChapters.includes(selectedChapter.id)}
          />
        )}

        {activeTab === 'simulator' && (
          <ScenarioSimulator
            onBackToHome={() => setActiveTab('home')}
            onAddXP={addXP}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizArena
            onBackToHome={() => setActiveTab('home')}
            onAddXP={addXP}
            onCompleteQuiz={handleCompleteQuiz}
          />
        )}

        {activeTab === 'badges' && (
          <BadgesView
            badges={badges}
            onBackToHome={() => setActiveTab('home')}
          />
        )}
      </main>

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        totalXP={progress.totalXP}
      />

      <footer className="bg-white dark:bg-slate-900 border-t-3 border-black dark:border-slate-800 py-6 text-center text-xs font-bold text-slate-600 dark:text-slate-400">
        <p>CyberLaw Academy: IT Act & DPDP Mastery Simulation © 2026. Designed for comprehensive, self-contained interactive learning.</p>
      </footer>

    </div>
  );
}
