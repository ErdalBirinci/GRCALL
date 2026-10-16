import React, { useState, useEffect } from 'react';
import { ChapterId, UserProgress } from './types';
import { ISO_CHAPTERS } from './data/iso37001Data';
import { Navbar } from './components/Navbar';
import { ChapterListView } from './components/ChapterListView';
import { StoryChapterView } from './components/StoryChapterView';
import { CertificateView } from './components/CertificateView';
import { GlossaryModal } from './components/GlossaryModal';

const STORAGE_KEY = 'iso37001_simulation_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  currentChapterId: 1,
  completedChapters: [],
  chapterScores: {} as Record<ChapterId, number>,
  earnedBadges: [],
  totalComplianceScore: 0,
  totalRiskAwareness: 0,
  timeSpentSeconds: 0,
  userName: '',
  isCompleted: false
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load progress from localStorage", e);
    }
    return DEFAULT_PROGRESS;
  });

  const [currentView, setCurrentView] = useState<'list' | 'chapter' | 'certificate'>('list');
  const [activeChapterId, setActiveChapterId] = useState<ChapterId | null>(null);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Failed to save progress", e);
    }
  }, [progress]);

  // Timer to track overall time spent
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectChapter = (id: ChapterId) => {
    setActiveChapterId(id);
    setCurrentView('chapter');
  };

  const handleCompleteChapter = (chapterId: number, score: number) => {
    const chId = chapterId as ChapterId;
    const badge = ISO_CHAPTERS.find(c => c.id === chId)?.badgeReward.id;

    setProgress(prev => {
      const completedChapters = prev.completedChapters.includes(chId)
        ? prev.completedChapters
        : [...prev.completedChapters, chId];

      const earnedBadges = badge && !prev.earnedBadges.includes(badge)
        ? [...prev.earnedBadges, badge]
        : prev.earnedBadges;

      const chapterScores: Record<ChapterId, number> = {
        ...prev.chapterScores,
        [chId]: Math.max(prev.chapterScores[chId] || 0, score)
      };

      const totalComplianceScore = Object.values(chapterScores).reduce((a: number, b: number) => a + b, 0);

      return {
        ...prev,
        completedChapters,
        chapterScores,
        earnedBadges,
        totalComplianceScore,
        isCompleted: completedChapters.length === ISO_CHAPTERS.length
      };
    });
  };

  const handleAddScore = (points: number) => {
    setProgress(prev => ({
      ...prev,
      totalComplianceScore: prev.totalComplianceScore + points
    }));
  };

  const handleUpdateUserName = (name: string) => {
    setProgress(prev => ({ ...prev, userName: name }));
  };

  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all ISO 37001 simulation progress?")) {
      setProgress(DEFAULT_PROGRESS);
      setCurrentView('list');
      setActiveChapterId(null);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const activeChapter = ISO_CHAPTERS.find(c => c.id === activeChapterId);

  return (
    <div className="min-h-screen bg-amber-50/50 text-slate-900 font-sans selection:bg-yellow-300 selection:text-slate-900">
      
      <Navbar
        progress={progress}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onResetProgress={handleResetProgress}
        onGoHome={() => setCurrentView('list')}
      />

      <main>
        {currentView === 'list' && (
          <ChapterListView
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onViewCertificate={() => setCurrentView('certificate')}
            onAddScore={handleAddScore}
          />
        )}

        {currentView === 'chapter' && activeChapter && (
          <StoryChapterView
            chapter={activeChapter}
            onBackToList={() => setCurrentView('list')}
            onCompleteChapter={handleCompleteChapter}
          />
        )}

        {currentView === 'certificate' && (
          <CertificateView
            progress={progress}
            onBackToList={() => setCurrentView('list')}
            onUpdateUserName={handleUpdateUserName}
          />
        )}
      </main>

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

    </div>
  );
}
