import React, { useState, useEffect } from 'react';
import { ALL_MODULES } from './data/modules';
import { BADGES } from './data/achievements';
import { UserProgress, ChoiceOption } from './types';
import { Navbar } from './components/Navbar';
import { SidebarNavigation } from './components/SidebarNavigation';
import { StoryPanel } from './components/StoryPanel';
import { DecisionPanel } from './components/DecisionPanel';
import { QuizPanel } from './components/QuizPanel';
import { MiniGameClassifier } from './components/MiniGameClassifier';
import { MiniGameDSRDesk } from './components/MiniGameDSRDesk';
import { MiniGameBreachSimulator } from './components/MiniGameBreachSimulator';
import { LawCodexModal } from './components/LawCodexModal';
import { AchievementsModal } from './components/AchievementsModal';
import { CertificateView } from './components/CertificateView';
import { ArrowLeft, ArrowRight, Play, BookOpen, Award, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';

const INITIAL_PROGRESS: UserProgress = {
  currentModuleId: 1,
  completedModules: [],
  complianceScore: 80,
  fineRiskSAR: 0,
  publicTrustScore: 85,
  unlockedBadges: [],
  totalTimeSpentSeconds: 0,
  quizScores: {},
  userName: '',
  userOrganization: '',
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem('pdpl_ksa_progress_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse progress from LocalStorage', e);
    }
    return INITIAL_PROGRESS;
  });

  const [currentModuleId, setCurrentModuleId] = useState<number>(progress.currentModuleId || 1);
  const [activePanelIndex, setActivePanelIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'story' | 'minigame' | 'quiz' | 'certificate'>('story');
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  
  const [isCodexOpen, setIsCodexOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Save progress to LocalStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem('pdpl_ksa_progress_v1', JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to LocalStorage', e);
    }
  }, [progress]);

  // Track time spent
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => ({
        ...prev,
        totalTimeSpentSeconds: (prev.totalTimeSpentSeconds || 0) + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentModule = ALL_MODULES.find(m => m.id === currentModuleId) || ALL_MODULES[0];
  const currentPanel = currentModule.panels[activePanelIndex] || currentModule.panels[0];

  const handleSelectChoice = (choice: ChoiceOption) => {
    setSelectedChoices(prev => ({ ...prev, [currentPanel.id]: choice.id }));

    setProgress(prev => {
      const newScore = Math.max(0, Math.min(100, prev.complianceScore + choice.impact.scoreChange));
      const newFine = Math.max(0, prev.fineRiskSAR + choice.impact.fineRiskChangeSAR);
      const newTrust = Math.max(0, Math.min(100, prev.publicTrustScore + choice.impact.trustChange));
      
      const newBadges = [...prev.unlockedBadges];
      if (choice.impact.badgeUnlock && !newBadges.includes(choice.impact.badgeUnlock)) {
        newBadges.push(choice.impact.badgeUnlock);
      }

      return {
        ...prev,
        complianceScore: newScore,
        fineRiskSAR: newFine,
        publicTrustScore: newTrust,
        unlockedBadges: newBadges,
      };
    });
  };

  const handleNextPanel = () => {
    if (activePanelIndex < currentModule.panels.length - 1) {
      setActivePanelIndex(prev => prev + 1);
    } else if (currentModule.hasMiniGame) {
      setViewMode('minigame');
    } else {
      setViewMode('quiz');
    }
  };

  const handlePrevPanel = () => {
    if (activePanelIndex > 0) {
      setActivePanelIndex(prev => prev - 1);
    }
  };

  const handleMiniGameComplete = (gameScore: number) => {
    setViewMode('quiz');
  };

  const handleQuizComplete = (quizScore: number) => {
    setProgress(prev => {
      const newCompleted = [...prev.completedModules];
      if (!newCompleted.includes(currentModuleId)) {
        newCompleted.push(currentModuleId);
      }

      const newBadges = [...prev.unlockedBadges];
      if (currentModule.badgeTitle) {
        const badgeKey = Object.keys(BADGES).find(k => BADGES[k].title === currentModule.badgeTitle);
        if (badgeKey && !newBadges.includes(badgeKey)) {
          newBadges.push(badgeKey);
        }
      }

      return {
        ...prev,
        completedModules: newCompleted,
        quizScores: { ...prev.quizScores, [currentModuleId]: quizScore },
        unlockedBadges: newBadges,
        finalExamScore: currentModuleId === 9 ? quizScore : prev.finalExamScore,
        finalExamPassed: currentModuleId === 9 && quizScore >= 75 ? true : prev.finalExamPassed,
      };
    });
  };

  const handleJumpToModule = (modId: number) => {
    setCurrentModuleId(modId);
    setActivePanelIndex(0);
    setViewMode('story');
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset all progress and start PDPL training from Chapter 1?')) {
      localStorage.removeItem('pdpl_ksa_progress_v1');
      setProgress(INITIAL_PROGRESS);
      setCurrentModuleId(1);
      setActivePanelIndex(0);
      setViewMode('story');
    }
  };

  const handleUpdateUserInfo = (name: string, org: string) => {
    setProgress(prev => ({
      ...prev,
      userName: name,
      userOrganization: org,
    }));
  };

  const isCertified = progress.completedModules.includes(9) || (progress.finalExamScore || 0) >= 75;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col halftone-bg">
      
      {/* Top Navbar */}
      <Navbar
        progress={progress}
        onOpenCodex={() => setIsCodexOpen(true)}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
        onResetProgress={handleResetProgress}
        onJumpToModule={handleJumpToModule}
      />

      {/* Main Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Drawer Sidebar */}
        <SidebarNavigation
          currentModuleId={currentModuleId}
          completedModules={progress.completedModules}
          onSelectModule={handleJumpToModule}
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          onOpenCodex={() => setIsCodexOpen(true)}
          onOpenAchievements={() => setIsAchievementsOpen(true)}
          onOpenCertificate={() => setViewMode('certificate')}
          isCertified={isCertified}
        />

        {/* Content Area */}
        <main className="flex-1 p-3 sm:p-6 max-w-4xl mx-auto w-full">
          
          {/* Top Mobile Chapter Toggle Bar */}
          <div className="flex items-center justify-between mb-4 lg:hidden bg-slate-900 text-white p-3 rounded-xl app-border-sm">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1.5 rounded app-border-sm uppercase"
            >
              ☰ CHAPTER MAP ({currentModuleId}/9)
            </button>
            <span className="text-xs font-bold text-amber-300 font-mono">
              {currentModule.shortCode}: {currentModule.title}
            </span>
          </div>

          {/* Render Mode Logic */}
          {viewMode === 'certificate' ? (
            <CertificateView
              score={progress.finalExamScore || 85}
              userName={progress.userName}
              userOrganization={progress.userOrganization}
              onBackToCourse={() => setViewMode('story')}
              onUpdateName={handleUpdateUserInfo}
            />
          ) : viewMode === 'minigame' ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setViewMode('story')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-1.5 rounded-lg app-border-sm flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Story Panels</span>
                </button>
              </div>

              {currentModule.miniGameType === 'classifier' && (
                <MiniGameClassifier onGameComplete={handleMiniGameComplete} />
              )}
              {currentModule.miniGameType === 'dsr_desk' && (
                <MiniGameDSRDesk onGameComplete={handleMiniGameComplete} />
              )}
              {currentModule.miniGameType === 'breach_crisis' && (
                <MiniGameBreachSimulator onGameComplete={handleMiniGameComplete} />
              )}
            </div>
          ) : viewMode === 'quiz' ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setViewMode('story')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-1.5 rounded-lg app-border-sm flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Re-read Chapter Story</span>
                </button>
              </div>

              <QuizPanel
                questions={currentModule.quizQuestions}
                moduleTitle={currentModule.title}
                onQuizComplete={handleQuizComplete}
              />

              <div className="flex justify-between items-center mt-6">
                {currentModuleId < 9 ? (
                  <button
                    onClick={() => handleJumpToModule(currentModuleId + 1)}
                    className="ml-auto bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm px-6 py-3 rounded-xl app-border app-shadow-sm uppercase flex items-center space-x-2"
                  >
                    <span>Proceed to Module {currentModuleId + 1}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setViewMode('certificate')}
                    className="ml-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm px-6 py-3 rounded-xl app-border app-shadow-sm uppercase flex items-center space-x-2"
                  >
                    <span>Claim PDPL Specialist Certificate 🎓</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Story Panel Mode */
            <div>
              {/* Story Panel Component */}
              <StoryPanel
                key={`${currentModuleId}-${activePanelIndex}`}
                panel={currentPanel}
                panelIndex={activePanelIndex}
                totalPanels={currentModule.panels.length}
              />

              {/* Decision Options if panel has branching choices */}
              {currentPanel.choices && currentPanel.choices.length > 0 && (
                <DecisionPanel
                  choices={currentPanel.choices}
                  selectedChoiceId={selectedChoices[currentPanel.id]}
                  onSelectChoice={handleSelectChoice}
                />
              )}

              {/* Story Navigation Controls */}
              <div className="flex items-center justify-between gap-3 mt-6">
                <button
                  onClick={handlePrevPanel}
                  disabled={activePanelIndex === 0}
                  className={`bg-slate-800 text-slate-200 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl app-border-sm flex items-center space-x-1.5 ${
                    activePanelIndex === 0 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-slate-700'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Panel</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleNextPanel}
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl app-border app-shadow-sm flex items-center space-x-1.5 uppercase transition-transform active:translate-y-0.5"
                  >
                    <span>
                      {activePanelIndex < currentModule.panels.length - 1
                        ? 'Next Panel'
                        : currentModule.hasMiniGame
                        ? 'Launch Interactive Mini-Game 🎮'
                        : 'Take Chapter Quiz 📝'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* Law Codex Modal */}
      <LawCodexModal
        isOpen={isCodexOpen}
        onClose={() => setIsCodexOpen(false)}
      />

      {/* Achievements Modal */}
      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        unlockedBadgeIds={progress.unlockedBadges}
      />

    </div>
  );
}
