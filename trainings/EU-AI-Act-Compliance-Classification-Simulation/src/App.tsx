import { useState, useEffect } from 'react';
import { GameStats } from './types';
import { MODULES_DATA } from './data/modulesData';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ModuleView } from './components/ModuleView';
import { ReportCard } from './components/ReportCard';
import { LexiconModal } from './components/LexiconModal';
import { FineCalculatorModal } from './components/FineCalculatorModal';
import { RiskSandboxModal } from './components/RiskSandboxModal';
import { TrophyRoomModal } from './components/TrophyRoomModal';
import { soundManager } from './components/SoundEffects';

export default function App() {
  const [stats, setStats] = useState<GameStats>(() => {
    const saved = localStorage.getItem('omniscorp_eu_ai_stats_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      complianceRating: 60,
      deploymentSpeed: 70,
      budget: 10.0,
      reputation: 80,
      currentModuleId: 1,
      currentStepIndex: 0,
      completedModules: [],
      decisionsHistory: [],
      bookmarkedArticles: [],
      articleNotes: {},
      purchasedUpgrades: [],
      isFinished: false,
    };
  });

  const [activeView, setActiveView] = useState<'dashboard' | 'module' | 'reportCard'>('dashboard');
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [isLexiconOpen, setIsLexiconOpen] = useState<boolean>(false);
  const [isFineCalcOpen, setIsFineCalcOpen] = useState<boolean>(false);
  const [isRiskSandboxOpen, setIsRiskSandboxOpen] = useState<boolean>(false);
  const [isTrophyRoomOpen, setIsTrophyRoomOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('omniscorp_eu_ai_stats_v1', JSON.stringify(stats));
  }, [stats]);

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundManager.soundEnabled = nextState;
  };

  const handleUpdateStats = (
    newStats: Partial<GameStats>,
    decision?: {
      moduleId: number;
      stepId: string;
      chosenOptionId: string;
      isCorrect: boolean;
      complianceDelta: number;
      speedDelta: number;
    }
  ) => {
    setStats((prev) => {
      const updatedHistory = decision ? [...prev.decisionsHistory, decision] : prev.decisionsHistory;
      return {
        ...prev,
        ...newStats,
        decisionsHistory: updatedHistory,
      };
    });
  };

  const handleCompleteModule = (moduleId: number) => {
    setStats((prev) => {
      const alreadyCompleted = prev.completedModules.includes(moduleId);
      const newCompleted = alreadyCompleted ? prev.completedModules : [...prev.completedModules, moduleId];
      return {
        ...prev,
        completedModules: newCompleted,
      };
    });
  };

  const handleSelectModule = (moduleId: number) => {
    soundManager.playClick();
    setActiveModuleId(moduleId);
    setActiveView('module');
  };

  const handleToggleBookmark = (number: string) => {
    soundManager.playClick();
    setStats((prev) => {
      const exists = prev.bookmarkedArticles.includes(number);
      const updatedBookmarks = exists
        ? prev.bookmarkedArticles.filter((n) => n !== number)
        : [...prev.bookmarkedArticles, number];
      return { ...prev, bookmarkedArticles: updatedBookmarks };
    });
  };

  const handleSaveNote = (number: string, note: string) => {
    soundManager.playClick();
    setStats((prev) => ({
      ...prev,
      articleNotes: { ...prev.articleNotes, [number]: note },
    }));
  };

  const handleResetGame = () => {
    if (window.confirm('Are you sure you want to restart the EU AI Act simulation? All progress will be reset.')) {
      soundManager.playClick();
      const fresh: GameStats = {
        complianceRating: 60,
        deploymentSpeed: 70,
        budget: 10.0,
        reputation: 80,
        currentModuleId: 1,
        currentStepIndex: 0,
        completedModules: [],
        decisionsHistory: [],
        bookmarkedArticles: [],
        articleNotes: {},
        purchasedUpgrades: [],
        isFinished: false,
      };
      setStats(fresh);
      localStorage.removeItem('omniscorp_eu_ai_stats_v1');
      setActiveView('dashboard');
    }
  };

  const currentModuleData = MODULES_DATA.find((m) => m.id === activeModuleId) || MODULES_DATA[0];

  return (
    <div className="min-h-screen bg-amber-50 text-black font-sans selection:bg-yellow-300 selection:text-black">
      {/* Top Navbar */}
      <Navbar
        stats={stats}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenLexicon={() => setIsLexiconOpen(true)}
        onOpenFineCalc={() => setIsFineCalcOpen(true)}
        onOpenRiskSandbox={() => setIsRiskSandboxOpen(true)}
        onOpenTrophyRoom={() => setIsTrophyRoomOpen(true)}
        onResetGame={handleResetGame}
      />

      {/* Main Content Area */}
      <main className="pb-16">
        {activeView === 'dashboard' && (
          <Dashboard
            stats={stats}
            onSelectModule={handleSelectModule}
            onOpenLexicon={() => setIsLexiconOpen(true)}
            onUpdateStats={handleUpdateStats}
          />
        )}

        {activeView === 'module' && (
          <ModuleView
            module={currentModuleData}
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onCompleteModule={handleCompleteModule}
            onBackToDashboard={() => {
              if (stats.completedModules.length === MODULES_DATA.length) {
                setActiveView('reportCard');
              } else {
                setActiveView('dashboard');
              }
            }}
          />
        )}

        {activeView === 'reportCard' && (
          <ReportCard
            stats={stats}
            onRestart={handleResetGame}
            onOpenLexicon={() => setIsLexiconOpen(true)}
          />
        )}

        {/* Floating trigger for report card if all completed and on dashboard */}
        {activeView === 'dashboard' && stats.completedModules.length === MODULES_DATA.length && (
          <div className="max-w-6xl mx-auto px-4 mt-6">
            <div className="bg-emerald-200 border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-4 animate-bounce-short">
              <div>
                <h3 className="text-xl font-black uppercase font-mono text-black">
                  🎉 All 5 Simulation Modules Completed!
                </h3>
                <p className="text-xs font-bold text-slate-800">
                  You are fully prepared to view your official AI Compliance Specialist Performance Report Card and Certificate.
                </p>
              </div>
              <button
                onClick={() => setActiveView('reportCard')}
                className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-6 py-3 rounded-xl font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm whitespace-nowrap"
              >
                View Performance Report Card
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <LexiconModal
        isOpen={isLexiconOpen}
        onClose={() => setIsLexiconOpen(false)}
        bookmarkedArticles={stats.bookmarkedArticles}
        articleNotes={stats.articleNotes}
        onToggleBookmark={handleToggleBookmark}
        onSaveNote={handleSaveNote}
      />

      <FineCalculatorModal isOpen={isFineCalcOpen} onClose={() => setIsFineCalcOpen(false)} />
      <RiskSandboxModal isOpen={isRiskSandboxOpen} onClose={() => setIsRiskSandboxOpen(false)} />
      <TrophyRoomModal
        isOpen={isTrophyRoomOpen}
        onClose={() => setIsTrophyRoomOpen(false)}
        completedModules={stats.completedModules}
      />
    </div>
  );
}

