/**
 * NESA UAE Cybersecurity Training Simulation
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PlayerState, ScenarioChoice } from './types';
import { EPISODES_DATABASE } from './data/episodesData';
import { HeaderNavbar } from './components/HeaderNavbar';
import { StoryPanelViewer } from './components/StoryPanelViewer';
import { ScenarioCard } from './components/ScenarioCard';
import { TierCalculatorModal } from './components/TierCalculatorModal';
import { RiskMatrixMiniGame } from './components/RiskMatrixMiniGame';
import { NetworkTopologyMiniGame } from './components/NetworkTopologyMiniGame';
import { IncidentClockMiniGame } from './components/IncidentClockMiniGame';
import { NesaControlMatrix } from './components/NesaControlMatrix';
import { BadgesGallery } from './components/BadgesGallery';
import { FinalExamView } from './components/FinalExamView';
import { CertificateModal } from './components/CertificateModal';
import { PlayerProfileModal } from './components/PlayerProfileModal';
import { DailyMissionWidget } from './components/DailyMissionWidget';
import { QuickReferenceLibrary } from './components/QuickReferenceLibrary';
import { CareerPathsView } from './components/CareerPathsView';
import { getTodayDateString } from './data/dailyMissionsData';
import { Shield, BookOpen, Award, CheckCircle2, Play, Sparkles, ArrowRight, Zap, RefreshCw, Flame } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'NESA_UAE_SIMULATOR_STATE_V1';

const INITIAL_PLAYER_STATE: PlayerState = {
  name: 'Cyber Guardian Saeed',
  title: 'Chief Information Security Officer',
  organization: 'Emirates Critical Infrastructure Entity',
  selectedCharacter: 'saeed',
  assignedTier: 'T1',
  level: 1,
  xp: 150,
  complianceScore: 85,
  securityScore: 80,
  timeSpentSeconds: 0,
  currentEpisodeId: 0,
  completedScenarioIds: [],
  completedEpisodeIds: [],
  unlockedBadgeIds: ['nesa_rookie'],
  examCompleted: false,
  examScore: 0,
  examTotal: 25,
  examAnswers: {},
};

export default function App() {
  const [playerState, setPlayerState] = useState<PlayerState>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load saved state', e);
    }
    return INITIAL_PLAYER_STATE;
  });

  const [activeTab, setActiveTab] = useState<string>('episodes');
  const [activeEpisodeId, setActiveEpisodeId] = useState<number>(0);
  const [activeScenarioIndex, setActiveScenarioIndex] = useState<number>(0);
  const [storyStep, setStoryStep] = useState<'intro' | 'scenarios' | 'minigame' | 'complete'>('intro');

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [inspectedControlIds, setInspectedControlIds] = useState<string[]>([]);

  // Save State to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(playerState));
    } catch (e) {
      console.error('Failed to save state', e);
    }
  }, [playerState]);

  // Main Timer (Tracks 45+ Minutes Session Duration)
  useEffect(() => {
    const timer = setInterval(() => {
      setPlayerState((prev) => {
        const newTime = prev.timeSpentSeconds + 1;
        const newUnlockedBadges = [...prev.unlockedBadgeIds];

        // Unlock 45-min marathon badge at 2700s
        if (newTime >= 2700 && !newUnlockedBadges.includes('marathon_defender')) {
          newUnlockedBadges.push('marathon_defender');
        }

        return {
          ...prev,
          timeSpentSeconds: newTime,
          unlockedBadgeIds: newUnlockedBadges,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const unlockBadge = (badgeId: string) => {
    setPlayerState((prev) => {
      if (prev.unlockedBadgeIds.includes(badgeId)) return prev;
      return {
        ...prev,
        unlockedBadgeIds: [...prev.unlockedBadgeIds, badgeId],
        xp: prev.xp + 100,
        level: Math.floor((prev.xp + 100) / 200) + 1,
      };
    });
  };

  const handleScenarioAnswer = (choice: ScenarioChoice) => {
    setPlayerState((prev) => ({
      ...prev,
      complianceScore: Math.min(100, Math.max(0, prev.complianceScore + choice.complianceScoreDelta)),
      securityScore: Math.min(100, Math.max(0, prev.securityScore + choice.securityScoreDelta)),
      xp: prev.xp + (choice.isOptimal ? 50 : 20),
      level: Math.floor((prev.xp + (choice.isOptimal ? 50 : 20)) / 200) + 1,
    }));
  };

  const activeEpisode = EPISODES_DATABASE.find((e) => e.id === activeEpisodeId) || EPISODES_DATABASE[0];
  const activeScenario = activeEpisode.scenarios[activeScenarioIndex];

  const handleNextScenarioInEpisode = () => {
    if (activeScenarioIndex < activeEpisode.scenarios.length - 1) {
      setActiveScenarioIndex((prev) => prev + 1);
    } else if (activeEpisode.hasMiniGame) {
      setStoryStep('minigame');
    } else {
      finishEpisode();
    }
  };

  const finishEpisode = () => {
    setStoryStep('complete');
    setPlayerState((prev) => {
      const completedEpIds = prev.completedEpisodeIds.includes(activeEpisodeId)
        ? prev.completedEpisodeIds
        : [...prev.completedEpisodeIds, activeEpisodeId];

      return {
        ...prev,
        completedEpisodeIds: completedEpIds,
        xp: prev.xp + 150,
      };
    });

    // Check Badge Triggers
    if (activeEpisodeId === 0) unlockBadge('tier_architect');
    if (activeEpisodeId === 1) unlockBadge('governance_master');
    if (activeEpisodeId === 2) unlockBadge('network_shield');
    if (activeEpisodeId === 3) unlockBadge('incident_first_responder');
    if (activeEpisodeId === 4) unlockBadge('audit_defender');
  };

  const handleControlInspected = (controlId: string) => {
    if (!inspectedControlIds.includes(controlId)) {
      const updated = [...inspectedControlIds, controlId];
      setInspectedControlIds(updated);
      if (updated.length >= 5) {
        unlockBadge('knowledge_vault');
      }
    }
  };

  const handleExamAnswer = (questionId: number, answerIndex: number) => {
    setPlayerState((prev) => ({
      ...prev,
      examAnswers: {
        ...prev.examAnswers,
        [questionId]: answerIndex,
      },
    }));
  };

  const handleExamSubmitted = (score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    setPlayerState((prev) => ({
      ...prev,
      examCompleted: true,
      examScore: score,
      examTotal: total,
      certificateHash: `NESA-UAE-IAS-${Date.now().toString(36).toUpperCase()}`,
      certificateDate: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    }));

    if (percentage >= 80) {
      unlockBadge('certified_guardian');
    }
    if (percentage === 100) {
      unlockBadge('perfect_score');
    }
  };

  const handleEarnXp = (amount: number) => {
    setPlayerState((prev) => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 200) + 1;
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
      };
    });
  };

  const handleCompleteDailyMission = (rewardXp: number) => {
    const todayStr = getTodayDateString();
    setPlayerState((prev) => {
      const completedDates = prev.dailyCompletedDates || [];
      if (completedDates.includes(todayStr)) return prev;

      const newCompletedDates = [...completedDates, todayStr];
      const currentStreak = prev.dailyStreak || 0;
      const newStreak = currentStreak + 1;
      const newXp = prev.xp + rewardXp;
      const newLevel = Math.floor(newXp / 200) + 1;

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        dailyStreak: newStreak,
        lastCompletedDailyDate: todayStr,
        dailyCompletedDates: newCompletedDates,
      };
    });

    unlockBadge('daily_champion');
  };

  const handleSelectTrack = (trackId: string) => {
    setPlayerState((prev) => ({
      ...prev,
      selectedTrackId: trackId,
    }));
  };

  const handleCompleteElective = (electiveId: string, rewardXp: number) => {
    setPlayerState((prev) => {
      const completedElectiveIds = prev.completedElectiveIds || [];
      if (completedElectiveIds.includes(electiveId)) return prev;

      const newCompleted = [...completedElectiveIds, electiveId];
      const newXp = prev.xp + rewardXp;
      const newLevel = Math.floor(newXp / 200) + 1;

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        completedElectiveIds: newCompleted,
      };
    });

    unlockBadge('daily_champion');
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all NESA training simulation progress?')) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setPlayerState(INITIAL_PLAYER_STATE);
      setActiveEpisodeId(0);
      setActiveScenarioIndex(0);
      setStoryStep('intro');
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 text-black font-sans-ui flex flex-col selection:bg-yellow-300 selection:text-black">
      {/* Top Header Navbar */}
      <HeaderNavbar
        playerState={playerState}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab === 'episodes') {
            setActiveScenarioIndex(0);
            setStoryStep('intro');
          }
        }}
        onOpenProfile={() => setShowProfileModal(true)}
        onResetProgress={handleResetProgress}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* TAB: CAREER PATHS & ELECTIVES */}
        {activeTab === 'career_paths' && (
          <CareerPathsView
            playerState={playerState}
            onSelectTrack={handleSelectTrack}
            onCompleteElective={handleCompleteElective}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {/* TAB: QUICK REFERENCE LIBRARY */}
        {activeTab === 'quick_ref' && (
          <QuickReferenceLibrary onNavigateTab={(tab) => setActiveTab(tab)} />
        )}

        {/* TAB: DAILY MISSION */}
        {activeTab === 'daily_mission' && (
          <DailyMissionWidget
            playerState={playerState}
            onCompleteDailyMission={handleCompleteDailyMission}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {/* TAB 1: STORY EPISODES */}
        {activeTab === 'episodes' && (
          <div className="space-y-6">
            {/* Daily Mission Banner on Episodes Tab */}
            <DailyMissionWidget
              playerState={playerState}
              onCompleteDailyMission={handleCompleteDailyMission}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />

            {/* Episode Selector Bar */}
            <div className="app-panel bg-white p-4 rounded-2xl bg-halftone-dots space-y-3">
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <h3 className="font-app-header text-xl text-black flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-yellow-500" />
                  NESA TRAINING CAMPAIGN — CHAPTER SELECT
                </h3>
                <span className="font-app-header text-xs bg-yellow-300 text-black px-2.5 py-0.5 rounded border border-black">
                  {playerState.completedEpisodeIds.length} / {EPISODES_DATABASE.length} COMPLETED
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {EPISODES_DATABASE.map((ep) => {
                  const isCompleted = playerState.completedEpisodeIds.includes(ep.id);
                  const isActive = ep.id === activeEpisodeId;

                  return (
                    <button
                      key={ep.id}
                      onClick={() => {
                        setActiveEpisodeId(ep.id);
                        setActiveScenarioIndex(0);
                        setStoryStep('intro');
                      }}
                      className={`p-3 rounded-xl text-left border-2 border-black font-sans-ui text-xs transition app-panel ${
                        isActive
                          ? 'bg-black text-yellow-300 font-bold scale-[1.02] shadow-[3px_3px_0px_0px_rgba(234,179,8,1)]'
                          : isCompleted
                          ? 'bg-emerald-100 text-black font-semibold'
                          : 'bg-white text-black hover:bg-yellow-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1 font-app-header text-sm">
                        <span>EPISODE #{ep.id}</span>
                        {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      </div>
                      <div className="line-clamp-1 font-bold">{ep.title}</div>
                      <div className="text-[10px] opacity-80 mt-1">⏱️ ~{ep.estimatedMinutes} Mins</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Episode Header */}
            <div className={`app-panel ${activeEpisode.bannerColor} p-5 rounded-2xl border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-3`}>
              <div>
                <span className="font-app-header text-xs bg-black text-yellow-300 px-3 py-1 rounded border border-yellow-400">
                  {activeEpisode.nesaFocus}
                </span>
                <h2 className="font-app-header text-3xl text-black mt-2">{activeEpisode.title}</h2>
                <p className="font-app-body text-xl font-bold text-black">{activeEpisode.subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setStoryStep('intro')}
                  className={`app-btn px-4 py-1.5 rounded-xl text-xs font-bold ${
                    storyStep === 'intro' ? 'bg-black text-yellow-300' : 'bg-white text-black'
                  }`}
                >
                  Story View
                </button>
                <button
                  onClick={() => setStoryStep('scenarios')}
                  className={`app-btn px-4 py-1.5 rounded-xl text-xs font-bold ${
                    storyStep === 'scenarios' ? 'bg-black text-yellow-300' : 'bg-white text-black'
                  }`}
                >
                  Scenarios ({activeEpisode.scenarios.length})
                </button>
                {activeEpisode.hasMiniGame && (
                  <button
                    onClick={() => setStoryStep('minigame')}
                    className={`app-btn px-4 py-1.5 rounded-xl text-xs font-bold ${
                      storyStep === 'minigame' ? 'bg-black text-yellow-300' : 'bg-white text-black'
                    }`}
                  >
                    Mini-Game 🎯
                  </button>
                )}
              </div>
            </div>

            {/* Story Step Renders */}
            {storyStep === 'intro' && (
              <StoryPanelViewer
                panels={activeEpisode.introPanels}
                onComplete={() => setStoryStep('scenarios')}
                onEarnXp={handleEarnXp}
              />
            )}

            {storyStep === 'scenarios' && activeScenario && (
              <ScenarioCard
                scenario={activeScenario}
                onAnswerSelected={handleScenarioAnswer}
                onNextScenario={handleNextScenarioInEpisode}
                isLastInEpisode={
                  activeScenarioIndex === activeEpisode.scenarios.length - 1 && !activeEpisode.hasMiniGame
                }
              />
            )}

            {storyStep === 'minigame' && (
              <div>
                {activeEpisode.miniGameType === 'tier_calc' && (
                  <TierCalculatorModal
                    onTierAssigned={(tier) => {
                      setPlayerState((prev) => ({ ...prev, assignedTier: tier }));
                      finishEpisode();
                    }}
                  />
                )}
                {activeEpisode.miniGameType === 'risk_matrix' && (
                  <RiskMatrixMiniGame
                    onGameComplete={(score) => {
                      if (score >= 75) unlockBadge('risk_strategist');
                      finishEpisode();
                    }}
                  />
                )}
                {activeEpisode.miniGameType === 'network_seg' && (
                  <NetworkTopologyMiniGame
                    onGameComplete={(score) => {
                      if (score >= 80) unlockBadge('firewall_master');
                      finishEpisode();
                    }}
                  />
                )}
                {activeEpisode.miniGameType === 'incident_clock' && (
                  <IncidentClockMiniGame
                    onGameComplete={(score) => {
                      if (score >= 75) unlockBadge('incident_first_responder');
                      finishEpisode();
                    }}
                  />
                )}
              </div>
            )}

            {storyStep === 'complete' && (
              <div className="app-panel bg-emerald-100 p-8 rounded-2xl border-3 border-black text-center space-y-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] app-pop">
                <Sparkles className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-app-header text-3xl text-black">
                  🎉 EPISODE #{activeEpisodeId} COMPLETED!
                </h3>
                <p className="font-sans-ui text-base font-semibold text-gray-800 max-w-md mx-auto">
                  You have mastered key concepts in {activeEpisode.title}. +150 XP Earned!
                </p>

                <div className="flex justify-center gap-3 pt-2">
                  {activeEpisodeId < EPISODES_DATABASE.length - 1 ? (
                    <button
                      onClick={() => {
                        setActiveEpisodeId((prev) => prev + 1);
                        setActiveScenarioIndex(0);
                        setStoryStep('intro');
                      }}
                      className="app-btn bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-3 rounded-xl text-xl font-bold flex items-center gap-2 shadow"
                    >
                      Advance to Episode #{activeEpisodeId + 1} <ArrowRight className="w-6 h-6" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveTab('final_exam')}
                      className="app-btn bg-emerald-400 hover:bg-emerald-300 text-black px-8 py-3 rounded-xl text-xl font-bold flex items-center gap-2 shadow"
                    >
                      Take Final Certification Exam 🎓
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TIER CALCULATOR */}
        {activeTab === 'tier_calc' && (
          <TierCalculatorModal
            onTierAssigned={(tier) => {
              setPlayerState((prev) => ({ ...prev, assignedTier: tier }));
              unlockBadge('tier_architect');
            }}
          />
        )}

        {/* TAB 3: RISK MATRIX */}
        {activeTab === 'risk_matrix' && (
          <RiskMatrixMiniGame
            onGameComplete={(score) => {
              if (score >= 75) unlockBadge('risk_strategist');
            }}
          />
        )}

        {/* TAB 4: NETWORK SEGMENTER */}
        {activeTab === 'network_seg' && (
          <NetworkTopologyMiniGame
            onGameComplete={(score) => {
              if (score >= 80) unlockBadge('firewall_master');
            }}
          />
        )}

        {/* TAB 5: CONTROL MATRIX */}
        {activeTab === 'control_matrix' && (
          <NesaControlMatrix onControlInspected={handleControlInspected} />
        )}

        {/* TAB 6: BADGES */}
        {activeTab === 'badges' && (
          <BadgesGallery unlockedBadgeIds={playerState.unlockedBadgeIds} />
        )}

        {/* TAB 7: FINAL EXAM */}
        {activeTab === 'final_exam' && (
          <FinalExamView
            userAnswers={playerState.examAnswers}
            onAnswerQuestion={handleExamAnswer}
            onExamSubmitted={handleExamSubmitted}
            onViewCertificate={() => setShowCertificateModal(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}
      </main>

      {/* Modals */}
      {showProfileModal && (
        <PlayerProfileModal
          playerState={playerState}
          onUpdateProfile={(name, org) => {
            setPlayerState((prev) => ({ ...prev, name, organization: org }));
          }}
          onResetProgress={handleResetProgress}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showCertificateModal && (
        <CertificateModal
          playerName={playerState.name}
          organization={playerState.organization}
          score={playerState.examScore}
          total={playerState.examTotal}
          date={playerState.certificateDate || new Date().toLocaleDateString()}
          hash={playerState.certificateHash || 'NESA-UAE-IAS-DEFAULT'}
          onClose={() => setShowCertificateModal(false)}
        />
      )}
    </div>
  );
}
