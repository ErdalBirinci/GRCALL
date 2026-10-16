import React, { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { EPISODES } from './data/episodes';
import { playSound } from './utils/sound';
import { ComicHeader } from './components/ComicHeader';
import { ComicPanelViewer } from './components/ComicPanelViewer';
import { QuizSection } from './components/QuizSection';
import { GlossaryModal } from './components/GlossaryModal';
import { POAMCalculatorModal } from './components/POAMCalculatorModal';
import { CertificateModal } from './components/CertificateModal';
import { BadgesModal } from './components/BadgesModal';
import { BadgeUnlockToast } from './components/BadgeUnlockToast';
import { KnowledgeVaultModal } from './components/KnowledgeVaultModal';
import { DecisionTreeModal } from './components/DecisionTreeModal';
import { DailyMissionCard, getTodayDateString, getDailyEpisodeId, calculateNewStreak } from './components/DailyMissionCard';
import { PerformanceAnalyticsCard } from './components/PerformanceAnalyticsCard';

// Labs
import { BoundaryCanvasLab } from './components/labs/BoundaryCanvasLab';
import { SSPAndPOAMLab } from './components/labs/SSPAndPOAMLab';
import { AuditSimulatorLab } from './components/labs/AuditSimulatorLab';
import { ConMonSimulatorLab } from './components/labs/ConMonSimulatorLab';

import { Shield, BookOpen, Award, CheckCircle2, Play, Lock, Sparkles, User, RefreshCw, ChevronRight } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'fedramp_guardian_progress_v2';

const EPISODE_BADGE_MAP: Record<number, string> = {
  1: 'fedramp_categorizer',
  2: 'pathway_navigator',
  3: 'boundary_defender',
  4: 'ssp_architect',
  5: 'fips_cryptographer',
  6: 'audit_conqueror',
  7: 'conmon_master',
  8: 'ato_guardian'
};

const INITIAL_PROGRESS: UserProgress = {
  userName: '',
  agencyName: '',
  currentEpisodeId: 1,
  completedEpisodes: [],
  quizScores: {},
  badges: [],
  totalTimeSpentSeconds: 0,
  soundMuted: false,
  securityScore: 100,
  labCompleted: {},
  examCompleted: false
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return INITIAL_PROGRESS;
  });

  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'panel' | 'lab' | 'quiz'>('panel');
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isPOAMCalcOpen, setIsPOAMCalcOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [isDecisionTreeOpen, setIsDecisionTreeOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [toastBadgeId, setToastBadgeId] = useState<string | null>(null);
  const [isDailyMissionActive, setIsDailyMissionActive] = useState(false);

  const handleMakeDecision = (decisionId: string, optionId: string) => {
    setProgress(prev => ({
      ...prev,
      userDecisions: {
        ...(prev.userDecisions || {}),
        [decisionId]: optionId
      }
    }));
  };

  const handleResetDecisions = () => {
    if (window.confirm('Reset all security decision choices across story chapters?')) {
      setProgress(prev => ({
        ...prev,
        userDecisions: {}
      }));
    }
  };

  // Auto-save progress
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Timer counter
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => ({
        ...prev,
        totalTimeSpentSeconds: prev.totalTimeSpentSeconds + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentEpisode = EPISODES.find(e => e.id === progress.currentEpisodeId) || EPISODES[0];

  const handleNextPanel = () => {
    playSound('page', progress.soundMuted);
    if (currentPanelIndex < currentEpisode.panels.length - 1) {
      setCurrentPanelIndex(prev => prev + 1);
    }
  };

  const handlePrevPanel = () => {
    playSound('page', progress.soundMuted);
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex(prev => prev - 1);
    }
  };

  const handleScoreBonus = (bonus: number) => {
    setProgress(prev => {
      const newScore = prev.securityScore + bonus;
      let newBadges = [...prev.badges];
      if (newScore >= 1000 && !newBadges.includes('stance_centurion')) {
        newBadges.push('stance_centurion');
        setToastBadgeId('stance_centurion');
      }
      return {
        ...prev,
        securityScore: newScore,
        badges: Array.from(new Set(newBadges))
      };
    });
  };

  const handleSelectEpisode = (id: number) => {
    playSound('click', progress.soundMuted);
    setProgress(prev => ({ ...prev, currentEpisodeId: id }));
    setCurrentPanelIndex(0);
    setViewMode('panel');
    setIsDailyMissionActive(false);
  };

  const handleStartDailyMission = (episodeId: number) => {
    playSound('click', progress.soundMuted);
    setProgress(prev => ({ ...prev, currentEpisodeId: episodeId }));
    setCurrentPanelIndex(0);
    setViewMode('quiz');
    setIsDailyMissionActive(true);
  };

  const handleOpenGlossary = () => {
    setIsGlossaryOpen(true);
    setProgress(prev => {
      if (!prev.badges.includes('codex_scholar')) {
        setToastBadgeId('codex_scholar');
        return {
          ...prev,
          badges: Array.from(new Set([...prev.badges, 'codex_scholar']))
        };
      }
      return prev;
    });
  };

  const handleQuizComplete = (scorePercentage: number) => {
    playSound('fanfare', progress.soundMuted);
    const episodeBadge = EPISODE_BADGE_MAP[currentEpisode.id];
    let newBadges = [...progress.badges];
    let newlyUnlocked: string | null = null;

    if (episodeBadge && !newBadges.includes(episodeBadge)) {
      newBadges.push(episodeBadge);
      newlyUnlocked = episodeBadge;
    }

    if (scorePercentage === 100 && !newBadges.includes('perfect_inspector')) {
      newBadges.push('perfect_inspector');
      newlyUnlocked = 'perfect_inspector';
    }

    // DAILY MISSION EVALUATION
    const todayStr = getTodayDateString();
    const dailyEpId = getDailyEpisodeId(todayStr);
    let dailyBonusPts = 0;
    let updatedCompletedDate = progress.dailyMissionCompletedDate;
    let updatedStreak = progress.dailyMissionStreak || 0;
    let updatedHistory = { ...(progress.dailyMissionHistory || {}) };

    if (currentEpisode.id === dailyEpId && progress.dailyMissionCompletedDate !== todayStr) {
      dailyBonusPts = scorePercentage === 100 ? 300 : 250;
      updatedStreak = calculateNewStreak(progress.dailyMissionCompletedDate, progress.dailyMissionStreak);
      updatedCompletedDate = todayStr;
      updatedHistory[todayStr] = scorePercentage;

      if (!newBadges.includes('daily_reauditor')) {
        newBadges.push('daily_reauditor');
        newlyUnlocked = 'daily_reauditor';
      }
    }

    const newScore = progress.securityScore + Math.round(scorePercentage * 2.5) + dailyBonusPts;
    if (newScore >= 1000 && !newBadges.includes('stance_centurion')) {
      newBadges.push('stance_centurion');
      newlyUnlocked = 'stance_centurion';
    }

    if (newlyUnlocked) {
      setToastBadgeId(newlyUnlocked);
    }

    const newCompleted = Array.from(new Set([...progress.completedEpisodes, currentEpisode.id]));

    setProgress(prev => ({
      ...prev,
      completedEpisodes: newCompleted,
      badges: Array.from(new Set(newBadges)),
      securityScore: newScore,
      quizScores: {
        ...prev.quizScores,
        [currentEpisode.id]: scorePercentage
      },
      examCompleted: currentEpisode.id === 8 ? true : prev.examCompleted,
      examScore: currentEpisode.id === 8 ? scorePercentage : prev.examScore,
      dailyMissionCompletedDate: updatedCompletedDate,
      dailyMissionStreak: updatedStreak,
      dailyMissionHistory: updatedHistory
    }));

    setIsDailyMissionActive(false);

    if (currentEpisode.id === 8) {
      setIsCertificateOpen(true);
    } else if (currentEpisode.id < EPISODES.length && !isDailyMissionActive) {
      setTimeout(() => {
        handleSelectEpisode(currentEpisode.id + 1);
      }, 1000);
    }
  };

  const handleLabComplete = () => {
    playSound('fanfare', progress.soundMuted);
    const labKey = `lab_${currentEpisode.id}`;
    const episodeBadge = EPISODE_BADGE_MAP[currentEpisode.id];
    let newBadges = [...progress.badges];
    let newlyUnlocked: string | null = null;

    if (episodeBadge && !newBadges.includes(episodeBadge)) {
      newBadges.push(episodeBadge);
      newlyUnlocked = episodeBadge;
    }

    const newScore = progress.securityScore + 150;
    if (newScore >= 1000 && !newBadges.includes('stance_centurion')) {
      newBadges.push('stance_centurion');
      newlyUnlocked = 'stance_centurion';
    }

    if (newlyUnlocked) {
      setToastBadgeId(newlyUnlocked);
    }

    setProgress(prev => ({
      ...prev,
      labCompleted: { ...prev.labCompleted, [labKey]: true },
      badges: Array.from(new Set(newBadges)),
      securityScore: newScore
    }));
    setViewMode('quiz');
  };

  const handleReset = () => {
    if (window.confirm('Reset all FedRAMP simulation progress and start fresh?')) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setProgress(INITIAL_PROGRESS);
      setCurrentPanelIndex(0);
      setViewMode('panel');
    }
  };

  const renderActiveLab = () => {
    if (currentEpisode.labType === 'boundary') {
      return <BoundaryCanvasLab onComplete={handleLabComplete} soundMuted={progress.soundMuted} />;
    } else if (currentEpisode.labType === 'ssp_poam') {
      return <SSPAndPOAMLab onComplete={handleLabComplete} soundMuted={progress.soundMuted} />;
    } else if (currentEpisode.labType === 'audit') {
      return <AuditSimulatorLab onComplete={handleLabComplete} soundMuted={progress.soundMuted} />;
    } else if (currentEpisode.labType === 'conmon') {
      return <ConMonSimulatorLab onComplete={handleLabComplete} soundMuted={progress.soundMuted} />;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 font-sans flex flex-col selection:bg-yellow-300">
      {/* HEADER */}
      <ComicHeader
        progress={progress}
        onToggleMute={() => setProgress(prev => ({ ...prev, soundMuted: !prev.soundMuted }))}
        onOpenGlossary={handleOpenGlossary}
        onOpenPOAMCalculator={() => setIsPOAMCalcOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onOpenCertificate={() => setIsCertificateOpen(true)}
        onOpenVault={() => setIsVaultOpen(true)}
        onOpenDecisionTree={() => setIsDecisionTreeOpen(true)}
        onResetProgress={handleReset}
      />

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SIDEBAR: CHAPTER LIST & PROGRESS TRACKER */}
        <aside className="lg:col-span-4 space-y-4 font-sans">
          {/* USER PROFILE CARD */}
          <div className="bg-white rounded-xl border-3 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black pb-2">
              <span className="font-display font-bold text-base text-slate-900 flex items-center gap-1.5">
                <User className="w-4 h-4 text-cyan-600" /> GUARDIAN AGENT
              </span>
              <button
                onClick={() => setProfileModalOpen(true)}
                className="text-xs text-sky-700 font-bold hover:underline"
              >
                {progress.userName ? 'Edit Profile' : 'Set Name'}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-300 border-2 border-black rounded-full flex items-center justify-center font-comic text-xl">
                {progress.userName ? progress.userName.charAt(0).toUpperCase() : 'A'}
              </div>
              <div>
                <h4 className="font-comic text-lg text-slate-900 leading-none">
                  {progress.userName || 'Agent Candidate'}
                </h4>
                <p className="text-xs text-slate-600 font-bold mt-1">
                  {progress.agencyName || 'Federal Cloud Services'}
                </p>
              </div>
            </div>
          </div>

          {/* DAILY SECURITY MISSION CARD */}
          <DailyMissionCard
            progress={progress}
            onStartMission={handleStartDailyMission}
          />

          {/* PERFORMANCE ANALYTICS (NIST RADAR CHART) */}
          <PerformanceAnalyticsCard
            progress={progress}
            onSelectEpisode={handleSelectEpisode}
          />

          {/* EPISODE NAV LIST */}
          <div className="bg-white rounded-xl border-3 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black pb-2">
              <span className="font-comic text-xl text-slate-900">
                SAGA CHAPTERS ({progress.completedEpisodes.length}/8)
              </span>
              <span className="text-xs font-bold bg-amber-300 border border-black px-2 py-0.5 rounded">
                45+ MIN COURSE
              </span>
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {EPISODES.map(ep => {
                const isCurrent = ep.id === progress.currentEpisodeId;
                const isCompleted = progress.completedEpisodes.includes(ep.id);
                const score = progress.quizScores[ep.id];

                return (
                  <button
                    key={ep.id}
                    onClick={() => handleSelectEpisode(ep.id)}
                    className={`w-full text-left p-3 rounded-lg border-2 border-black transition-all flex items-center justify-between gap-2 ${
                      isCurrent
                        ? 'bg-yellow-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold'
                        : isCompleted
                        ? 'bg-emerald-100 hover:bg-emerald-200'
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      ) : (
                        <span className="w-5 h-5 rounded-full border border-black bg-white flex items-center justify-center text-[10px] font-bold shrink-0">
                          {ep.id}
                        </span>
                      )}
                      <div className="truncate">
                        <div className="font-comic text-base text-slate-900 truncate">
                          {ep.issueNumber}: {ep.title}
                        </div>
                        <div className="text-[11px] text-slate-600 truncate font-semibold">
                          {ep.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-1">
                      {score !== undefined && (
                        <span className="text-xs font-mono font-extrabold bg-black text-yellow-300 px-1.5 py-0.5 rounded">
                          {score}%
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-slate-700" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* MAIN DISPLAY AREA */}
        <section className="lg:col-span-8 space-y-6">
          {/* DAILY MISSION ACTIVE BANNER */}
          {isDailyMissionActive && (
            <div className="bg-rose-500 text-yellow-300 border-3 border-black p-3.5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-2 font-sans animate-pulse">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🔥</span>
                <div>
                  <span className="font-display font-extrabold text-sm uppercase block text-white tracking-wider">
                    DAILY RE-AUDIT MISSION ACTIVE
                  </span>
                  <span className="text-xs font-bold text-yellow-100">
                    Re-examine Chapter {currentEpisode.id} controls & earn up to +300 PTS bonus stance points!
                  </span>
                </div>
              </div>
              <span className="bg-black text-yellow-300 font-mono text-xs font-extrabold px-3 py-1 rounded-lg border border-yellow-300 shadow-[2px_2px_0px_0px_rgba(255,255,0,1)]">
                BONUS ELIGIBLE
              </span>
            </div>
          )}

          {/* VIEW MODE TOGGLE BAR */}
          <div className="bg-white rounded-xl border-3 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-2 font-sans">
            <div className="flex items-center gap-2">
              <span className="font-comic text-xl text-slate-900">
                CHAPTER {currentEpisode.id}: {currentEpisode.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('panel')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 border-black ${
                  viewMode === 'panel' ? 'bg-cyan-400 text-black' : 'bg-slate-100 text-slate-700'
                }`}
              >
                📖 STORY PANELS
              </button>

              {currentEpisode.labType && (
                <button
                  onClick={() => setViewMode('lab')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 border-black flex items-center gap-1 ${
                    viewMode === 'lab' ? 'bg-amber-400 text-black' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" /> PRACTICAL LAB
                </button>
              )}

              <button
                onClick={() => setViewMode('quiz')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 border-black ${
                  viewMode === 'quiz' ? 'bg-emerald-400 text-black' : 'bg-slate-100 text-slate-700'
                }`}
              >
                🎯 QUIZ
              </button>
            </div>
          </div>

          {/* MAIN STAGE RENDER */}
          {viewMode === 'panel' && (
            <ComicPanelViewer
              panel={currentEpisode.panels[currentPanelIndex]}
              currentEpisodeId={currentEpisode.id}
              currentPanelIndex={currentPanelIndex}
              totalPanels={currentEpisode.panels.length}
              soundMuted={progress.soundMuted}
              userDecisions={progress.userDecisions}
              onNextPanel={handleNextPanel}
              onPrevPanel={handlePrevPanel}
              onScoreBonus={handleScoreBonus}
              onMakeDecision={handleMakeDecision}
              onOpenDecisionTree={() => setIsDecisionTreeOpen(true)}
              onStartQuiz={() =>
                currentEpisode.labType ? setViewMode('lab') : setViewMode('quiz')
              }
            />
          )}

          {viewMode === 'lab' && renderActiveLab()}

          {viewMode === 'quiz' && (
            <QuizSection
              questions={currentEpisode.quiz}
              episodeTitle={currentEpisode.title}
              soundMuted={progress.soundMuted}
              onQuizComplete={handleQuizComplete}
            />
          )}
        </section>
      </main>

      {/* MODALS */}
      <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
      <POAMCalculatorModal isOpen={isPOAMCalcOpen} onClose={() => setIsPOAMCalcOpen(false)} />
      <BadgesModal isOpen={isBadgesOpen} progress={progress} onClose={() => setIsBadgesOpen(false)} />
      <KnowledgeVaultModal isOpen={isVaultOpen} progress={progress} onClose={() => setIsVaultOpen(false)} />
      <DecisionTreeModal
        isOpen={isDecisionTreeOpen}
        progress={progress}
        onClose={() => setIsDecisionTreeOpen(false)}
        onMakeDecision={handleMakeDecision}
        onResetDecisions={handleResetDecisions}
        onJumpToEpisode={(epId) => {
          handleSelectEpisode(epId);
          setIsDecisionTreeOpen(false);
        }}
      />
      <CertificateModal
        isOpen={isCertificateOpen}
        progress={progress}
        onClose={() => setIsCertificateOpen(false)}
      />

      {/* TOAST NOTIFICATION */}
      <BadgeUnlockToast badgeId={toastBadgeId} onClose={() => setToastBadgeId(null)} />

      {/* PROFILE MODAL */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm font-sans">
          <div className="bg-white w-full max-w-md rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 space-y-4">
            <h3 className="font-comic text-2xl text-slate-900">
              GUARDIAN AGENT PROFILE
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              Enter your name and organization to personalize your official FedRAMP Guardian Certificate.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Your Full Name:</label>
                <input
                  type="text"
                  placeholder="e.g. Agent Sarah Connor"
                  value={progress.userName}
                  onChange={e => setProgress(prev => ({ ...prev, userName: e.target.value }))}
                  className="w-full p-2.5 bg-slate-50 border-2 border-black rounded-lg font-bold text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">
                  Agency / Organization:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dept of Veterans Affairs / CyberSec SaaS Inc"
                  value={progress.agencyName}
                  onChange={e => setProgress(prev => ({ ...prev, agencyName: e.target.value }))}
                  className="w-full p-2.5 bg-slate-50 border-2 border-black rounded-lg font-bold text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setProfileModalOpen(false)}
                className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-2.5 rounded-lg text-base font-bold"
              >
                SAVE PROFILE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
