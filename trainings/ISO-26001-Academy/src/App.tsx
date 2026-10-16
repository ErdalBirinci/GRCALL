import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';
import { chapters } from './data/chaptersData';
import { Dashboard } from './components/Dashboard';
import { ChapterView } from './components/ChapterView';
import { AuditSimulator } from './components/AuditSimulator';
import { GlossaryModal } from './components/GlossaryModal';
import { CertificateView } from './components/CertificateView';
import { OnboardingModal } from './components/OnboardingModal';
import { GapAnalysisView } from './components/GapAnalysisView';
import { ClauseLibraryView } from './components/ClauseLibraryView';
import { Shield, BookOpen, Award, Sparkles } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);

  const [currentView, setCurrentView] = useState<'dashboard' | 'chapter' | 'audit' | 'certificate' | 'gap' | 'clauses'>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<string>('ch-1');
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);

  const handleStartSimulation = (profile: Omit<UserProfile, 'startTime' | 'totalTimeSpentSeconds'>) => {
    const newUser: UserProfile = {
      ...profile,
      startTime: Date.now(),
      totalTimeSpentSeconds: 0,
    };
    setUser(newUser);
    setCurrentView('dashboard');
  };

  const handleUpdateUser = (updatedUser: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...updatedUser });
  };

  const handleCompleteChapter = (chapterId: string, score: number) => {
    if (!user) return;
    const completed = user.completedChapters.includes(chapterId)
      ? user.completedChapters
      : [...user.completedChapters, chapterId];

    setUser({
      ...user,
      completedChapters: completed,
      quizScores: {
        ...user.quizScores,
        [chapterId]: score,
      }
    });
  };

  const handleLogout = () => {
    if (window.confirm('Profili sıfırlayıp yeni isimle giriş yapmak istiyor musunuz?')) {
      localStorage.removeItem('iso26001_user');
      setUser(null);
    }
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all simulation progress?')) {
      if (user) {
        setUser({
          ...user,
          completedChapters: [],
          ethicalScore: 80,
          quizScores: {},
          decisionsMade: {},
        });
      }
    }
  };

  const activeChapter = chapters.find(c => c.id === activeChapterId) || chapters[0];

  return (
    <div className="min-h-screen bg-amber-50/40 text-gray-900 font-sans selection:bg-yellow-300 pb-16">
      {/* {!user && <OnboardingModal onStartSimulation={handleStartSimulation} />} */}
      {!user && <OnboardingModal onStartSimulation={handleStartSimulation} />}

      {/* Top Navigation Bar */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-40 px-4 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-yellow-300 border-3 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all">
              <Shield className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="font-black text-lg tracking-tight text-gray-900">ISO 26001 Academy</h1>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Social Responsibility Simulation</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsGlossaryOpen(true)}
              className="flex items-center space-x-1.5 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-black font-black rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer text-sm"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Glossary</span>
            </button>

            {user && (
              <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black">
                <span>{user.name}</span>
                <span className="bg-emerald-200 px-2 py-0.5 rounded-md border border-black text-emerald-900">
                  {user.ethicalScore} pts
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main View Router */}
      <main className="pt-6">
        {user && currentView === 'dashboard' && (
          <Dashboard
            user={user}
            onSelectChapter={(chId) => {
              setActiveChapterId(chId);
              if (chId === 'ch-7') {
                setCurrentView('audit');
              } else {
                setCurrentView('chapter');
              }
            }}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            onOpenCertificate={() => setCurrentView('certificate')}
            onOpenGapAnalysis={() => setCurrentView('gap')}
            onOpenClauseLibrary={() => setCurrentView('clauses')}
            onResetProgress={handleResetProgress}
            onLogout={handleLogout}
          />
        )}

        {user && currentView === 'chapter' && (
          <ChapterView
            chapter={activeChapter}
            user={user}
            onUpdateUser={handleUpdateUser}
            onBackToDashboard={() => setCurrentView('dashboard')}
            onCompleteChapter={handleCompleteChapter}
          />
        )}

        {user && currentView === 'audit' && (
          <AuditSimulator
            user={user}
            onUpdateUser={handleUpdateUser}
            onCompleteSimulation={() => setCurrentView('certificate')}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {user && currentView === 'certificate' && (
          <CertificateView
            user={user}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {user && currentView === 'gap' && (
          <GapAnalysisView onBack={() => setCurrentView('dashboard')} />
        )}

        {user && currentView === 'clauses' && (
          <ClauseLibraryView onBack={() => setCurrentView('dashboard')} />
        )}
      </main>

      {/* Glossary Modal */}
      {isGlossaryOpen && <GlossaryModal onClose={() => setIsGlossaryOpen(false)} />}
    </div>
  );
}
