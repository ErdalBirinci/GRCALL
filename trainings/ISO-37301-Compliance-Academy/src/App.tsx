import React, { useState, useEffect } from 'react';
import { AppView, UserProgress } from './types';
import { CHAPTERS } from './data/chaptersData';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ChapterView } from './components/ChapterView';
import { ExamView } from './components/ExamView';
import { CertificateModal } from './components/CertificateModal';
import { ClauseLibraryView } from './components/ClauseLibraryView';
import { CaseStudiesView } from './components/CaseStudiesView';
import { ToolsDashboardView } from './components/ToolsDashboardView';
import { Shield } from 'lucide-react';

const STORAGE_KEY = 'iso37301_compliance_progress_v1';

const defaultProgress: UserProgress = {
  completedChapters: [],
  chapterScores: {},
  xp: 0,
  badges: [],
  examPassed: false,
  examScore: 0,
  userName: ''
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  const updateProgress = (updated: Partial<UserProgress>, earnedXp = 0, badge?: string) => {
    setProgress(prev => {
      const newXp = prev.xp + earnedXp;
      let newBadges = [...prev.badges];
      if (badge && !newBadges.includes(badge)) {
        newBadges.push(badge);
      }
      return {
        ...prev,
        ...updated,
        xp: newXp,
        badges: newBadges
      };
    });
  };

  const handleUpdateExamResult = (score: number, passed: boolean) => {
    setProgress(prev => ({
      ...prev,
      examPassed: passed,
      examScore: score,
      completedAt: new Date().toISOString().split('T')[0],
      xp: passed ? prev.xp + 500 : prev.xp + 100,
      badges: passed && !prev.badges.includes('ISO 37301 Master Certified') 
        ? [...prev.badges, 'ISO 37301 Master Certified'] 
        : prev.badges
    }));
  };

  const activeChapter = CHAPTERS.find(c => c.id === selectedChapterId) || CHAPTERS[0];

  return (
    <div className="min-h-screen bg-amber-50/50 text-black flex flex-col font-sans">
      <Navbar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        progress={progress}
      />

      <main className="flex-1 py-6">
        {currentView === 'dashboard' && (
          <Dashboard 
            progress={progress}
            onSelectChapter={(id) => {
              setSelectedChapterId(id);
              setCurrentView('chapter');
            }}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'chapter' && (
          <ChapterView 
            chapter={activeChapter}
            progress={progress}
            onUpdateProgress={updateProgress}
            onReturnToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'exam' && (
          <ExamView 
            progress={progress}
            onUpdateExamResult={handleUpdateExamResult}
            onViewCertificate={() => setCurrentView('certificate')}
            onReturnToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'certificate' && (
          <CertificateModal 
            progress={progress}
            onUpdateUserName={(name) => updateProgress({ userName: name })}
            onReturnToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'clauses' && (
          <ClauseLibraryView />
        )}

        {currentView === 'cases' && (
          <CaseStudiesView />
        )}

        {currentView === 'tools' && (
          <ToolsDashboardView onNavigate={setCurrentView} />
        )}
      </main>

      <footer className="bg-white border-t-3 border-black py-4 px-6 text-center text-xs font-bold text-gray-700">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-black" />
            <span>ISO 37301 Compliance Academy • Fully Offline & Independent</span>
          </div>
          <p>© 2026 ISO 37301 Training Simulation. Designed for 45+ minute immersive learning.</p>
        </div>
      </footer>
    </div>
  );
}
