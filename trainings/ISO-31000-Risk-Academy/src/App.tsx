import React, { useState, useEffect } from 'react';
import { UserProgress, RiskRegisterItem } from './types';
import { ISO_CHAPTERS } from './data/simulationData';
import { StoryHeader } from './components/StoryHeader';
import { Dashboard } from './components/Dashboard';
import { ChapterView } from './components/ChapterView';
import { ExamView } from './components/ExamView';
import { GlossaryModal } from './components/GlossaryModal';
import { RiskRegisterModal } from './components/RiskRegisterModal';
import { ClauseExplorer } from './components/ClauseExplorer';
import { AnalyticsModal } from './components/AnalyticsModal';
import { FlashcardDeck } from './components/FlashcardDeck';
import { ExecutiveReportModal } from './components/ExecutiveReportModal';
import { MonteCarloModal } from './components/MonteCarloModal';
import { MaturityAuditModal } from './components/MaturityAuditModal';

const STORAGE_KEY = 'iso31000_risk_academy_progress_v2';
const RISK_REGISTER_STORAGE_KEY = 'iso31000_risk_register_v1';

const defaultProgress: UserProgress = {
  currentChapterId: 0,
  completedChapters: [],
  currentScenarioIndex: {},
  score: 0,
  badges: [],
  examAnswers: {},
  examSubmitted: false,
  examScore: 0,
  userName: 'Alex Rookie'
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
    }
    return defaultProgress;
  });

  const [riskRegisterItems, setRiskRegisterItems] = useState<RiskRegisterItem[]>(() => {
    try {
      const saved = localStorage.getItem(RISK_REGISTER_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load risk register', e);
    }
    return [];
  });

  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isRiskRegisterOpen, setIsRiskRegisterOpen] = useState(false);
  const [isClauseExplorerOpen, setIsClauseExplorerOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isFlashcardsOpen, setIsFlashcardsOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isMonteCarloOpen, setIsMonteCarloOpen] = useState(false);
  const [isMaturityAuditOpen, setIsMaturityAuditOpen] = useState(false);

  const [activeView, setActiveView] = useState<'dashboard' | 'chapter' | 'exam'>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<number>(1);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(RISK_REGISTER_STORAGE_KEY, JSON.stringify(riskRegisterItems));
    } catch (e) {
      console.error('Failed to save risk register', e);
    }
  }, [riskRegisterItems]);

  const handleUpdateUserName = (name: string) => {
    setProgress(prev => ({ ...prev, userName: name }));
  };

  const handleSelectChapter = (chapterId: number) => {
    setActiveChapterId(chapterId);
    setActiveView('chapter');
  };

  const handleCompleteChapter = (chapterId: number, xpEarned: number) => {
    setProgress(prev => {
      const alreadyCompleted = prev.completedChapters.includes(chapterId);
      const newCompleted = alreadyCompleted ? prev.completedChapters : [...prev.completedChapters, chapterId];
      const chapterObj = ISO_CHAPTERS.find(c => c.id === chapterId);
      const badgeName = chapterObj ? chapterObj.badgeName : '';
      const newBadges = badgeName && !prev.badges.includes(badgeName) ? [...prev.badges, badgeName] : prev.badges;

      return {
        ...prev,
        completedChapters: newCompleted,
        score: prev.score + (alreadyCompleted ? 50 : xpEarned),
        badges: newBadges
      };
    });
    setActiveView('dashboard');
  };

  const handleStartExam = () => {
    setActiveView('exam');
  };

  const handleSubmitExam = (examScore: number, examAnswers: Record<number, number>) => {
    setProgress(prev => ({
      ...prev,
      examSubmitted: true,
      examScore,
      examAnswers,
      score: prev.score + (examScore >= 70 ? 500 : 100)
    }));
    if (examScore >= 80) {
      setIsCertificateOpen(true);
    }
  };

  const handleResetExam = () => {
    setProgress(prev => ({
      ...prev,
      examSubmitted: false,
      examScore: 0,
      examAnswers: {}
    }));
  };

  const handleResetAll = () => {
    if (window.confirm('Are you sure you want to reset all training progress?')) {
      setProgress(defaultProgress);
      setActiveView('dashboard');
    }
  };

  const currentChapter = ISO_CHAPTERS.find(c => c.id === activeChapterId);

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-900">
      <StoryHeader
        score={progress.score}
        currentChapterTitle={activeView === 'chapter' ? currentChapter?.title : activeView === 'exam' ? 'Certification Exam' : undefined}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenRiskRegister={() => setIsRiskRegisterOpen(true)}
        onOpenClauseExplorer={() => setIsClauseExplorerOpen(true)}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onOpenFlashcards={() => setIsFlashcardsOpen(true)}
        onOpenCertificate={() => setIsCertificateOpen(true)}
        onOpenMonteCarlo={() => setIsMonteCarloOpen(true)}
        onOpenMaturityAudit={() => setIsMaturityAuditOpen(true)}
        onGoHome={() => setActiveView('dashboard')}
        onReset={handleResetAll}
        userName={progress.userName}
      />

      <main className="flex-1 py-6 px-4">
        {activeView === 'dashboard' && (
          <Dashboard
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onUpdateUserName={handleUpdateUserName}
            onStartExam={handleStartExam}
          />
        )}

        {activeView === 'chapter' && currentChapter && (
          <ChapterView
            chapter={currentChapter}
            onCompleteChapter={handleCompleteChapter}
            onBackToDashboard={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'exam' && (
          <ExamView
            progress={progress}
            onSubmitExam={handleSubmitExam}
            onBackToDashboard={() => setActiveView('dashboard')}
            onResetExam={handleResetExam}
          />
        )}
      </main>

      {/* Modals */}
      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

      <RiskRegisterModal
        isOpen={isRiskRegisterOpen}
        onClose={() => setIsRiskRegisterOpen(false)}
        items={riskRegisterItems}
        onSaveItems={setRiskRegisterItems}
      />

      <ClauseExplorer
        isOpen={isClauseExplorerOpen}
        onClose={() => setIsClauseExplorerOpen(false)}
      />

      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        progress={progress}
      />

      <FlashcardDeck
        isOpen={isFlashcardsOpen}
        onClose={() => setIsFlashcardsOpen(false)}
      />

      <ExecutiveReportModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        progress={progress}
      />

      <MonteCarloModal
        isOpen={isMonteCarloOpen}
        onClose={() => setIsMonteCarloOpen(false)}
      />

      <MaturityAuditModal
        isOpen={isMaturityAuditOpen}
        onClose={() => setIsMaturityAuditOpen(false)}
      />

      <footer className="bg-slate-900 text-amber-400 py-6 px-4 border-t-4 border-slate-900 mt-12 text-center text-xs font-mono font-bold">
        <p>ISO 31000 Risk Academy • 100% Self-Contained Offline Simulation • Zero External Paid APIs Required</p>
      </footer>
    </div>
  );
}
