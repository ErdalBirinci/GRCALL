import React, { useState, useEffect } from 'react';
import { UserProgress, EpisodeId } from './types';
import { ALL_EPISODES } from './data/episodes';
import { soundManager } from './utils/soundEffects';
import { ComicHeader } from './components/ComicHeader';
import { ProgressDashboard } from './components/ProgressDashboard';
import { EpisodeView } from './components/EpisodeView';
import { ExamView } from './components/ExamView';
import { PdpaReferenceModal } from './components/PdpaReferenceModal';
import { FlashcardsModal } from './components/FlashcardsModal';
import { UserProfileModal } from './components/UserProfileModal';
import { CertificateModal } from './components/CertificateModal';
import { PenaltyCalculatorModal } from './components/PenaltyCalculatorModal';
import { BreachSimulatorModal } from './components/BreachSimulatorModal';
import { DncSimulatorModal } from './components/DncSimulatorModal';
import { RedactionLabModal } from './components/RedactionLabModal';
import { DpiaGeneratorModal } from './components/DpiaGeneratorModal';
import { AnalyticsModal } from './components/AnalyticsModal';

const STORAGE_KEY = 'pdpa_hero_progress_v1';

export default function App() {
  // Load initial progress from localStorage or default
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return {
      userName: 'Maya Tan',
      companyName: 'Lion City Enterprise',
      completedEpisodes: [],
      unlockedBadges: [],
      totalTimeSpentSeconds: 0,
      score: 100,
      examCompleted: false,
    };
  });

  const [viewState, setViewState] = useState<'dashboard' | 'episode' | 'exam'>('dashboard');
  const [currentEpisodeId, setCurrentEpisodeId] = useState<EpisodeId>('episode-1');
  const [activeModal, setActiveModal] = useState<
    | 'reference'
    | 'flashcards'
    | 'profile'
    | 'certificate'
    | 'calculator'
    | 'breachSimulator'
    | 'dncSimulator'
    | 'redactionLab'
    | 'dpiaWizard'
    | 'analytics'
    | null
  >(null);
  const [isMuted, setIsMuted] = useState(false);

  // Save progress to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  // Live Timer: increment total training seconds every second
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        totalTimeSpentSeconds: prev.totalTimeSpentSeconds + 1,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleToggleMute = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
  };

  const handleSelectEpisode = (id: EpisodeId) => {
    setCurrentEpisodeId(id);
    setViewState('episode');
  };

  const handleCompleteEpisode = (
    episodeId: EpisodeId,
    bonusScore: number,
    newBadgeId?: string
  ) => {
    setProgress((prev) => {
      const updatedCompleted = prev.completedEpisodes.includes(episodeId)
        ? prev.completedEpisodes
        : [...prev.completedEpisodes, episodeId];

      const updatedBadges =
        newBadgeId && !prev.unlockedBadges.includes(newBadgeId)
          ? [...prev.unlockedBadges, newBadgeId]
          : prev.unlockedBadges;

      return {
        ...prev,
        completedEpisodes: updatedCompleted,
        unlockedBadges: updatedBadges,
        score: prev.score + bonusScore,
      };
    });
  };

  const handleCompleteExam = (scorePercent: number) => {
    const certId = `PDPA-SG-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const dateStr = new Date().toLocaleDateString('en-SG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    setProgress((prev) => ({
      ...prev,
      examCompleted: true,
      examScore: scorePercent,
      examCompletedAt: dateStr,
      certificateId: certId,
      completedEpisodes: prev.completedEpisodes.includes('episode-8')
        ? prev.completedEpisodes
        : [...prev.completedEpisodes, 'episode-8'],
      unlockedBadges: prev.unlockedBadges.includes('pdpa-certified')
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, 'pdpa-certified'],
    }));

    setViewState('dashboard');
    setActiveModal('certificate');
  };

  const handleSaveProfile = (name: string, company: string) => {
    setProgress((prev) => ({
      ...prev,
      userName: name,
      companyName: company,
    }));
  };

  const currentEpisodeObj = ALL_EPISODES.find((e) => e.id === currentEpisodeId) || ALL_EPISODES[0];

  return (
    <div className="min-h-screen bg-amber-100/60 font-sans text-slate-900 selection:bg-yellow-300 selection:text-black pb-12">
      {/* Top Bar Header */}
      <ComicHeader
        progress={progress}
        onOpenReference={() => setActiveModal('reference')}
        onOpenFlashcards={() => setActiveModal('flashcards')}
        onOpenProfile={() => setActiveModal('profile')}
        onGoHome={() => setViewState('dashboard')}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Main View Router */}
      <main className="mt-4">
        {viewState === 'dashboard' && (
          <ProgressDashboard
            progress={progress}
            onSelectEpisode={handleSelectEpisode}
            onOpenExam={() => setViewState('exam')}
            onOpenReference={() => setActiveModal('reference')}
            onOpenFlashcards={() => setActiveModal('flashcards')}
            onOpenCertificate={() => setActiveModal('certificate')}
            onOpenCalculator={() => setActiveModal('calculator')}
            onOpenBreachSimulator={() => setActiveModal('breachSimulator')}
            onOpenDncSimulator={() => setActiveModal('dncSimulator')}
            onOpenRedactionLab={() => setActiveModal('redactionLab')}
            onOpenDpiaWizard={() => setActiveModal('dpiaWizard')}
            onOpenAnalytics={() => setActiveModal('analytics')}
          />
        )}

        {viewState === 'episode' && (
          <EpisodeView
            episode={currentEpisodeObj}
            onBackToDashboard={() => setViewState('dashboard')}
            onCompleteEpisode={handleCompleteEpisode}
          />
        )}

        {viewState === 'exam' && (
          <ExamView
            onBackToDashboard={() => setViewState('dashboard')}
            onCompleteExam={handleCompleteExam}
          />
        )}
      </main>

      {/* Modals & Interactive Tools */}
      <PdpaReferenceModal
        isOpen={activeModal === 'reference'}
        onClose={() => setActiveModal(null)}
      />

      <FlashcardsModal
        isOpen={activeModal === 'flashcards'}
        onClose={() => setActiveModal(null)}
      />

      <UserProfileModal
        isOpen={activeModal === 'profile'}
        onClose={() => setActiveModal(null)}
        userName={progress.userName}
        companyName={progress.companyName}
        onSave={handleSaveProfile}
      />

      <CertificateModal
        isOpen={activeModal === 'certificate'}
        onClose={() => setActiveModal(null)}
        userName={progress.userName}
        companyName={progress.companyName}
        examScore={progress.examScore || 100}
        completedAt={progress.examCompletedAt}
        certificateId={progress.certificateId}
      />

      <PenaltyCalculatorModal
        isOpen={activeModal === 'calculator'}
        onClose={() => setActiveModal(null)}
      />

      <BreachSimulatorModal
        isOpen={activeModal === 'breachSimulator'}
        onClose={() => setActiveModal(null)}
      />

      <DncSimulatorModal
        isOpen={activeModal === 'dncSimulator'}
        onClose={() => setActiveModal(null)}
      />

      <RedactionLabModal
        isOpen={activeModal === 'redactionLab'}
        onClose={() => setActiveModal(null)}
      />

      <DpiaGeneratorModal
        isOpen={activeModal === 'dpiaWizard'}
        onClose={() => setActiveModal(null)}
        companyName={progress.companyName}
      />

      <AnalyticsModal
        isOpen={activeModal === 'analytics'}
        onClose={() => setActiveModal(null)}
        progress={progress}
      />
    </div>
  );
}
