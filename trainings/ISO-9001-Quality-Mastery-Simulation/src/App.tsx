import React, { useState, useEffect } from 'react';
import { CHAPTERS } from './data/chapters';
import { INITIAL_BADGES } from './data/charactersAndBadges';
import { UserProgress, Badge } from './types';
import { loadUserProgress, saveUserProgress, resetUserProgress } from './utils/storage';
import { playBadgeUnlockSound } from './utils/audio';

import { Header, TabType, ComicTheme } from './components/Header';
import { ChapterView } from './components/ChapterView';
import { ComicGeneratorView } from './components/ComicGeneratorView';
import { AuditLabView } from './components/AuditLabView';
import { RootCauseLabView } from './components/RootCauseLabView';
import { ExamView } from './components/ExamView';
import { CertificateView } from './components/CertificateView';
import { GlossaryModal } from './components/GlossaryModal';
import { BadgesModal } from './components/BadgesModal';

import { ClauseMatrixModal } from './components/ClauseMatrixModal';
import { FlashcardsModal } from './components/FlashcardsModal';
import { CharacterStudioModal } from './components/CharacterStudioModal';
import { AnalyticsModal } from './components/AnalyticsModal';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());
  const [currentTab, setCurrentTab] = useState<TabType>('chapters');
  const [theme, setTheme] = useState<ComicTheme>('popart');

  // Modals state
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState<boolean>(false);
  const [isClauseMatrixOpen, setIsClauseMatrixOpen] = useState<boolean>(false);
  const [isFlashcardsOpen, setIsFlashcardsOpen] = useState<boolean>(false);
  const [isCharactersOpen, setIsCharactersOpen] = useState<boolean>(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);

  // Synchronize badges state
  const [badges, setBadges] = useState<Badge[]>(() => {
    return INITIAL_BADGES.map((b) => ({
      ...b,
      unlocked: progress.unlockedBadges.includes(b.id),
    }));
  });

  // Save progress whenever progress state changes
  useEffect(() => {
    saveUserProgress(progress);
    setBadges(
      INITIAL_BADGES.map((b) => ({
        ...b,
        unlocked: progress.unlockedBadges.includes(b.id),
      }))
    );
  }, [progress]);

  // Active Learning Timer Interval (1 tick = 1 sec)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const nextTime = prev.totalTimeSpentSeconds + 1;
        const newUnlockedBadges = [...prev.unlockedBadges];

        // 45 Mins Badge Trigger (2700 seconds)
        if (nextTime >= 2700 && !newUnlockedBadges.includes('badge_time_45m')) {
          newUnlockedBadges.push('badge_time_45m');
          playBadgeUnlockSound();
        }

        return {
          ...prev,
          totalTimeSpentSeconds: nextTime,
          unlockedBadges: newUnlockedBadges,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Helper to unlock badge by ID
  const unlockBadge = (badgeId: string) => {
    if (!progress.unlockedBadges.includes(badgeId)) {
      playBadgeUnlockSound();
      setProgress((prev) => ({
        ...prev,
        unlockedBadges: [...prev.unlockedBadges, badgeId],
      }));
    }
  };

  // Chapter completion handler
  const handleCompleteChapter = (chapterId: number, scorePct: number) => {
    setProgress((prev) => {
      const completed = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId];

      const scores = { ...prev.chapterQuizScores, [chapterId]: scorePct };

      return {
        ...prev,
        completedChapters: completed,
        chapterQuizScores: scores,
      };
    });

    // Badge mappings per chapter
    const chapterBadgeMap: Record<number, string> = {
      1: 'badge_annex_sl',
      2: 'badge_context',
      3: 'badge_leadership',
      4: 'badge_risk',
      5: 'badge_support',
      6: 'badge_operations',
      7: 'badge_evaluator',
      8: 'badge_improvement',
    };

    if (chapterBadgeMap[chapterId]) {
      unlockBadge(chapterBadgeMap[chapterId]);
    }
  };

  // Audit lab completion handler
  const handleCompleteAuditLab = (scorePct: number) => {
    setProgress((prev) => ({
      ...prev,
      auditLabCompleted: true,
      auditScore: scorePct,
    }));
    unlockBadge('badge_auditor');
  };

  // Root cause lab completion handler
  const handleCompleteRootCause = () => {
    setProgress((prev) => ({
      ...prev,
      rootCauseCompleted: true,
    }));
    unlockBadge('badge_improvement');
  };

  // Certification exam completion handler
  const handleCompleteExam = (scorePct: number) => {
    setProgress((prev) => ({
      ...prev,
      examCompleted: true,
      examScore: scorePct,
    }));

    if (scorePct >= 75) {
      unlockBadge('badge_master_exam');
    }
  };

  // Reset all progress
  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all ISO 9001 simulation progress?')) {
      const fresh = resetUserProgress();
      setProgress(fresh);
      setCurrentTab('chapters');
    }
  };

  const unlockedBadgeCount = badges.filter((b) => b.unlocked).length;

  // Theme container classes
  let bgClass = 'bg-amber-100 text-black';
  if (theme === 'noir') bgClass = 'bg-slate-900 text-slate-100';
  if (theme === 'cyber') bgClass = 'bg-violet-950 text-emerald-200';

  return (
    <div className={`min-h-screen ${bgClass} font-sans selection:bg-rose-500 selection:text-white flex flex-col transition-colors duration-300`}>
      {/* Top Header */}
      <Header
        timeSpentSeconds={progress.totalTimeSpentSeconds}
        unlockedBadgeCount={unlockedBadgeCount}
        totalBadgeCount={badges.length}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        theme={theme}
        setTheme={setTheme}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenClauseMatrix={() => setIsClauseMatrixOpen(true)}
        onOpenFlashcards={() => setIsFlashcardsOpen(true)}
        onOpenCharacters={() => setIsCharactersOpen(true)}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onResetProgress={handleResetProgress}
      />

      {/* Main Body */}
      <main className="flex-1 pb-16">
        {currentTab === 'chapters' && (
          <ChapterView
            chapters={CHAPTERS}
            currentChapterId={progress.currentChapterId}
            onSelectChapter={(id) => setProgress((prev) => ({ ...prev, currentChapterId: id }))}
            completedChapterIds={progress.completedChapters}
            onCompleteChapter={handleCompleteChapter}
          />
        )}

        {currentTab === 'generator' && <ComicGeneratorView />}

        {currentTab === 'audit' && (
          <AuditLabView
            onCompleteAuditLab={handleCompleteAuditLab}
            isCompleted={progress.auditLabCompleted}
            score={progress.auditScore}
          />
        )}

        {currentTab === 'rootCause' && (
          <RootCauseLabView
            onCompleteRootCause={handleCompleteRootCause}
            isCompleted={progress.rootCauseCompleted}
          />
        )}

        {currentTab === 'exam' && (
          <ExamView
            userName={progress.userName}
            onCompleteExam={handleCompleteExam}
            isExamCompleted={progress.examCompleted}
            examScore={progress.examScore}
            onGoToCertificate={() => setCurrentTab('certificate')}
          />
        )}

        {currentTab === 'certificate' && (
          <CertificateView
            userName={progress.userName}
            onUpdateUserName={(name) => setProgress((prev) => ({ ...prev, userName: name }))}
            examScore={progress.examScore}
            timeSpentSeconds={progress.totalTimeSpentSeconds}
          />
        )}
      </main>

      {/* Modals */}
      <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
      <BadgesModal isOpen={isBadgesOpen} onClose={() => setIsBadgesOpen(false)} badges={badges} />
      <ClauseMatrixModal isOpen={isClauseMatrixOpen} onClose={() => setIsClauseMatrixOpen(false)} />
      <FlashcardsModal isOpen={isFlashcardsOpen} onClose={() => setIsFlashcardsOpen(false)} />
      <CharacterStudioModal isOpen={isCharactersOpen} onClose={() => setIsCharactersOpen(false)} />
      <AnalyticsModal isOpen={isAnalyticsOpen} onClose={() => setIsAnalyticsOpen(false)} progress={progress} />
    </div>
  );
}
