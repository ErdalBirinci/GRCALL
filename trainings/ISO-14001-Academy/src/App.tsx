import React, { useState, useEffect } from 'react';
import { simulationChapters } from './data/simulationData';
import { UserProgress } from './types';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ChapterView } from './components/ChapterView';
import { AspectMatrixGame } from './components/MiniGames/AspectMatrixGame';
import { InternalAuditGame } from './components/MiniGames/InternalAuditGame';
import { EmergencyDrillGame } from './components/MiniGames/EmergencyDrillGame';
import { CertificateModal } from './components/CertificateModal';
import { GlossaryModal } from './components/GlossaryModal';
import { ChecklistModal } from './components/ChecklistModal';
import { RootCauseSandboxModal } from './components/RootCauseSandboxModal';
import { AnalyticsModal } from './components/AnalyticsModal';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('iso14001_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved progress', e);
      }
    }
    return {
      completedChapters: [],
      chapterScores: {},
      earnedBadges: [],
      totalPoints: 0,
      timeSpentSeconds: 0,
      currentChapterId: null,
      currentSceneIndex: 0,
      quizAnswers: {},
      scenarioDecisions: {},
      notes: {}
    };
  });

  const [currentView, setCurrentView] = useState<'dashboard' | 'chapter' | 'aspect-game' | 'audit-game' | 'emergency-game'>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showRootCause, setShowRootCause] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Timer effect for tracking study time
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('iso14001_progress', JSON.stringify(progress));
  }, [progress]);

  // Audio synthesizer chime helper
  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.2); // A5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {
      // AudioContext not allowed or supported without user gesture
    }
  };

  const handleSelectChapter = (chapterId: number) => {
    setActiveChapterId(chapterId);
    setCurrentView('chapter');
    playChime();
  };

  const handleCompleteChapter = (chapterId: number, score: number) => {
    setProgress(prev => {
      const alreadyCompleted = prev.completedChapters.includes(chapterId);
      const newCompleted = alreadyCompleted ? prev.completedChapters : [...prev.completedChapters, chapterId];
      const bonusPoints = alreadyCompleted ? 50 : 200;

      return {
        ...prev,
        completedChapters: newCompleted,
        chapterScores: { ...prev.chapterScores, [chapterId]: Math.max(prev.chapterScores[chapterId] || 0, score) },
        totalPoints: prev.totalPoints + bonusPoints
      };
    });
    playChime();
  };

  const handleAddPoints = (pts: number) => {
    setProgress(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + pts
    }));
    playChime();
  };

  const handleCompleteMiniGame = (gameKey: 'aspect' | 'audit' | 'emergency') => {
    setProgress(prev => ({
      ...prev,
      minigamesCompleted: {
        ...(prev.minigamesCompleted || {}),
        [gameKey]: true
      }
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all progress and start over?")) {
      const fresh: UserProgress = {
        completedChapters: [],
        chapterScores: {},
        earnedBadges: [],
        totalPoints: 0,
        timeSpentSeconds: 0,
        currentChapterId: null,
        currentSceneIndex: 0,
        quizAnswers: {},
        scenarioDecisions: {},
        notes: {}
      };
      setProgress(fresh);
      setCurrentView('dashboard');
      setActiveChapterId(null);
      localStorage.removeItem('iso14001_progress');
    }
  };

  const activeChapter = simulationChapters.find(c => c.id === activeChapterId);

  return (
    <div className={`min-h-screen font-sans selection:bg-yellow-300 selection:text-black pb-16 transition-colors ${
      darkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-amber-50/60 text-neutral-900'
    }`}>
      {/* Navigation Header */}
      <Navbar
        totalPoints={progress.totalPoints}
        completedCount={progress.completedChapters.length}
        soundEnabled={soundEnabled}
        darkMode={darkMode}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onOpenGlossary={() => setShowGlossary(true)}
        onOpenChecklist={() => setShowChecklist(true)}
        onOpenRootCause={() => setShowRootCause(true)}
        onOpenAnalytics={() => setShowAnalytics(true)}
        onOpenCertificate={() => setShowCertificate(true)}
        onResetProgress={handleResetProgress}
        onGoHome={() => setCurrentView('dashboard')}
      />

      {/* Main View Router */}
      <main className="pt-4">
        {currentView === 'dashboard' && (
          <Dashboard
            chapters={simulationChapters}
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onOpenMiniGame={(gameType) => {
              if (gameType === 'aspect') setCurrentView('aspect-game');
              if (gameType === 'audit') setCurrentView('audit-game');
              if (gameType === 'emergency') setCurrentView('emergency-game');
            }}
            onOpenCertificate={() => setShowCertificate(true)}
            onOpenGlossary={() => setShowGlossary(true)}
          />
        )}

        {currentView === 'chapter' && activeChapter && (
          <ChapterView
            chapter={activeChapter}
            onCompleteChapter={handleCompleteChapter}
            onGoBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'aspect-game' && (
          <AspectMatrixGame
            onBack={() => setCurrentView('dashboard')}
            onAddPoints={handleAddPoints}
            onComplete={() => handleCompleteMiniGame('aspect')}
          />
        )}

        {currentView === 'audit-game' && (
          <InternalAuditGame
            onBack={() => setCurrentView('dashboard')}
            onAddPoints={handleAddPoints}
            onComplete={() => handleCompleteMiniGame('audit')}
          />
        )}

        {currentView === 'emergency-game' && (
          <EmergencyDrillGame
            onBack={() => setCurrentView('dashboard')}
            onAddPoints={handleAddPoints}
            onComplete={() => handleCompleteMiniGame('emergency')}
          />
        )}
      </main>

      {/* Modals */}
      {showGlossary && (
        <GlossaryModal onClose={() => setShowGlossary(false)} />
      )}

      {showChecklist && (
        <ChecklistModal onClose={() => setShowChecklist(false)} />
      )}

      {showRootCause && (
        <RootCauseSandboxModal onClose={() => setShowRootCause(false)} />
      )}

      {showAnalytics && (
        <AnalyticsModal progress={progress} chapters={simulationChapters} onClose={() => setShowAnalytics(false)} />
      )}

      {showCertificate && (
        <CertificateModal
          completedCount={progress.completedChapters.length}
          totalChapters={simulationChapters.length}
          totalPoints={progress.totalPoints}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
}

