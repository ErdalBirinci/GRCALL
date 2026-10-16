import React, { useState } from 'react';
import { ModuleId, GameState, BadgeDefinition } from './types';
import { ComicHeader } from './components/ComicHeader';
import { QuestionnaireInspector } from './components/QuestionnaireInspector';
import { Soc2Detective } from './components/Soc2Detective';
import { CloudResidencyInspector } from './components/CloudResidencyInspector';
import { RiskScoringBoard } from './components/RiskScoringBoard';
import { ContractNegotiator } from './components/ContractNegotiator';
import { PerformanceReportCard } from './components/PerformanceReportCard';
import { ReferenceLibrary } from './components/ReferenceLibrary';
import { SandboxMode } from './components/SandboxMode';
import { ComicPageTransition } from './components/ComicPageTransition';
import { BadgeUnlockModal } from './components/BadgeUnlockModal';
import { BadgeCollectionModal } from './components/BadgeCollectionModal';
import { RiskAlertPopup, RiskAlertData } from './components/RiskAlertPopup';
import { ThreatIntelFeedModal } from './components/ThreatIntelFeedModal';
import { CisoDialogueOverlay } from './components/CisoDialogueOverlay';
import { CisoIdleHintToast } from './components/CisoIdleHintToast';
import { useIdleTimer } from './hooks/useIdleTimer';
import { BADGE_DEFINITIONS, evaluateBadges } from './data/badgeDefinitions';
import { playComicSound } from './utils/audio';

const INITIAL_STATE: GameState = {
  currentModule: 'module1',
  securityScore: 65,
  velocityScore: 70,
  audioEnabled: true,
  userPlayerName: 'Alex Vance',
  completedModules: {
    module1: false,
    module2: false,
    module3: false,
    module4: false,
    module5: false,
    reportCard: false,
    sandbox: false,
  },
  scoreHistory: [
    { stageId: 'baseline', stageName: '0. Initial Baseline', shortLabel: 'Start', securityScore: 65, velocityScore: 70 },
  ],
  m1AuditedItems: {},
  m2FoundFindings: [],
  m2Decisions: {},
  m3ChosenOptions: {},
  m4RiskScores: {},
  m5ClauseChoices: {},
  badges: [],
  startTime: Date.now(),
};

const MODULE_STAGE_LABELS: Record<string, { stageName: string; shortLabel: string }> = {
  baseline: { stageName: '0. Initial Baseline', shortLabel: 'Start' },
  module1: { stageName: '1. SIG Questionnaire Audit', shortLabel: 'M1: SIG' },
  module2: { stageName: '2. SOC 2 Type II Detective', shortLabel: 'M2: SOC2' },
  module3: { stageName: '3. Cloud KMS & Data Residency', shortLabel: 'M3: Cloud' },
  module4: { stageName: '4. NIST SP 800-161 Risk Matrix', shortLabel: 'M4: Risk' },
  module5: { stageName: '5. DPA Contract Negotiation', shortLabel: 'M5: DPA' },
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [isReferenceOpen, setIsReferenceOpen] = useState<boolean>(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState<boolean>(true);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<BadgeDefinition[]>([]);
  const [isBadgeCollectionOpen, setIsBadgeCollectionOpen] = useState<boolean>(false);
  const [isThreatIntelOpen, setIsThreatIntelOpen] = useState<boolean>(false);
  const [activeRiskAlert, setActiveRiskAlert] = useState<RiskAlertData | null>(null);
  const [isCisoIntercomOpen, setIsCisoIntercomOpen] = useState<boolean>(false);
  const [cisoDialogueMode, setCisoDialogueMode] = useState<'briefing' | 'debrief' | 'hint'>('briefing');

  const isAnyModalOpen =
    isCisoIntercomOpen ||
    showWelcomeModal ||
    isReferenceOpen ||
    isBadgeCollectionOpen ||
    isThreatIntelOpen ||
    activeRiskAlert !== null ||
    newlyUnlockedBadges.length > 0;

  const { isIdle, dismissIdle } = useIdleTimer({
    timeoutMs: 30000,
    enabled: !isAnyModalOpen,
  });

  // Score Updater Helper & Badge Evaluator
  const applyScoreDeltas = (secDelta: number, velDelta: number) => {
    setGameState((prev) => {
      const nextSec = Math.min(100, Math.max(0, prev.securityScore + secDelta));
      const nextVel = Math.min(100, Math.max(0, prev.velocityScore + velDelta));

      // Trigger 'POW!' Risk Alert if score drops below 50% threshold or suffers a major drop (<= -8)
      const currentStageName = MODULE_STAGE_LABELS[prev.currentModule]?.stageName || 'Audit Module';
      if (secDelta <= -8 || (nextSec < 50 && prev.securityScore >= 50)) {
        setActiveRiskAlert({
          type: 'security',
          score: nextSec,
          delta: secDelta,
          threshold: 50,
          moduleName: currentStageName,
          message: nextSec < 50
            ? `Your Security Defense score dropped to ${nextSec}%—breaching the 50% critical baseline threshold! Unvetted vendor risk threatens enterprise assets.`
            : `Critical Security penalty incurred (${secDelta}%)! Flawed audit approval weakened your organizational security posture.`,
        });
      } else if (velDelta <= -8 || (nextVel < 50 && prev.velocityScore >= 50)) {
        setActiveRiskAlert({
          type: 'velocity',
          score: nextVel,
          delta: velDelta,
          threshold: 50,
          moduleName: currentStageName,
          message: nextVel < 50
            ? `Procurement Velocity Index plummeted to ${nextVel}%—stalling the 14-day vendor onboarding timeline!`
            : `Severe Procurement Velocity penalty (${velDelta}%)! Contract negotiation bottlenecks created friction with vendor leadership.`,
        });
      }

      const currentStageId = prev.currentModule;
      const stageInfo = MODULE_STAGE_LABELS[currentStageId] || {
        stageName: currentStageId,
        shortLabel: currentStageId,
      };

      const existingHistory = prev.scoreHistory || [
        { stageId: 'baseline', stageName: '0. Initial Baseline', shortLabel: 'Start', securityScore: 65, velocityScore: 70 },
      ];

      const filtered = existingHistory.filter((p) => p.stageId !== currentStageId);
      const updatedHistory = [
        ...filtered,
        {
          stageId: currentStageId,
          stageName: stageInfo.stageName,
          shortLabel: stageInfo.shortLabel,
          securityScore: nextSec,
          velocityScore: nextVel,
        },
      ];

      const updatedState: GameState = {
        ...prev,
        securityScore: nextSec,
        velocityScore: nextVel,
        scoreHistory: updatedHistory,
      };

      const { updatedBadges, newlyEarned } = evaluateBadges(updatedState);
      if (newlyEarned.length > 0) {
        setNewlyUnlockedBadges((existing) => [...existing, ...newlyEarned]);
      }

      return {
        ...updatedState,
        badges: updatedBadges,
      };
    });
  };

  // Module Progression Helper
  const navigateToModule = (m: ModuleId) => {
    setCisoDialogueMode('briefing');
    setIsCisoIntercomOpen(true);
    setGameState((prev) => {
      const updatedCompleted = {
        ...prev.completedModules,
        [prev.currentModule]: true,
        ...(m === 'reportCard' ? { reportCard: true } : {}),
      };
      const updatedState: GameState = {
        ...prev,
        currentModule: m,
        completedModules: updatedCompleted,
      };

      const { updatedBadges, newlyEarned } = evaluateBadges(updatedState);
      if (newlyEarned.length > 0) {
        setNewlyUnlockedBadges((existing) => [...existing, ...newlyEarned]);
      }

      return {
        ...updatedState,
        badges: updatedBadges,
      };
    });
  };

  // Module 1 Handler
  const handleAuditQuestionnaireItem = (
    itemId: string,
    userFlagged: boolean,
    chosenAction: 'Approve' | 'Require CAPA' | 'Reject Control',
    secDelta: number,
    velDelta: number
  ) => {
    setGameState((prev) => ({
      ...prev,
      m1AuditedItems: {
        ...prev.m1AuditedItems,
        [itemId]: { userFlagged, chosenAction },
      },
    }));
    applyScoreDeltas(secDelta, velDelta);
  };

  // Module 2 Handler
  const handleDetectSoc2Finding = (
    findingId: string,
    findingType: string,
    secDelta: number,
    velDelta: number
  ) => {
    setGameState((prev) => ({
      ...prev,
      m2FoundFindings: prev.m2FoundFindings.includes(findingId)
        ? prev.m2FoundFindings
        : [...prev.m2FoundFindings, findingId],
      m2Decisions: {
        ...prev.m2Decisions,
        [findingId]: findingType,
      },
    }));
    applyScoreDeltas(secDelta, velDelta);
  };

  // Module 3 Handler
  const handleSelectCloudOption = (
    issueId: string,
    optionId: string,
    secDelta: number,
    velDelta: number
  ) => {
    setGameState((prev) => ({
      ...prev,
      m3ChosenOptions: {
        ...prev.m3ChosenOptions,
        [issueId]: optionId,
      },
    }));
    applyScoreDeltas(secDelta, velDelta);
  };

  // Module 4 Handler
  const handleScoreRisk = (
    riskId: string,
    likelihood: number,
    impact: number,
    mitigationId: string,
    secDelta: number,
    velDelta: number
  ) => {
    setGameState((prev) => ({
      ...prev,
      m4RiskScores: {
        ...prev.m4RiskScores,
        [riskId]: { likelihood, impact, mitigationId },
      },
    }));
    if (secDelta !== 0 || velDelta !== 0) {
      applyScoreDeltas(secDelta, velDelta);
    }
  };

  // Module 5 Handler
  const handleNegotiateClause = (
    clauseId: string,
    optionId: string,
    secDelta: number,
    velDelta: number
  ) => {
    setGameState((prev) => ({
      ...prev,
      m5ClauseChoices: {
        ...prev.m5ClauseChoices,
        [clauseId]: optionId,
      },
    }));
    applyScoreDeltas(secDelta, velDelta);
  };

  const resetSimulation = () => {
    setGameState({ ...INITIAL_STATE, startTime: Date.now() });
    setShowWelcomeModal(false);
    setNewlyUnlockedBadges([]);
  };

  return (
    <div className="min-h-screen bg-amber-50 text-black font-sans selection:bg-yellow-400 selection:text-black">
      
      {/* Sticky Comic Header with Dual Score Meters */}
      <ComicHeader
        currentModule={gameState.currentModule}
        securityScore={gameState.securityScore}
        velocityScore={gameState.velocityScore}
        audioEnabled={gameState.audioEnabled}
        earnedBadgesCount={gameState.badges.length}
        totalBadgesCount={BADGE_DEFINITIONS.length}
        completedModules={gameState.completedModules}
        onToggleAudio={() =>
          setGameState((prev) => ({ ...prev, audioEnabled: !prev.audioEnabled }))
        }
        onOpenReference={() => setIsReferenceOpen(true)}
        onOpenBadges={() => setIsBadgeCollectionOpen(true)}
        onOpenThreatIntel={() => setIsThreatIntelOpen(true)}
        onOpenCisoIntercom={() => {
          setCisoDialogueMode('briefing');
          setIsCisoIntercomOpen(true);
        }}
        onSelectModule={(m) => navigateToModule(m)}
        onResetGame={resetSimulation}
      />

      {/* Main Game Container */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Animated Comic Module Transition */}
        <ComicPageTransition
          moduleKey={gameState.currentModule}
          audioEnabled={gameState.audioEnabled}
        >
          {gameState.currentModule === 'module1' && (
            <QuestionnaireInspector
              auditedItems={gameState.m1AuditedItems}
              onAuditItem={handleAuditQuestionnaireItem}
              onCompleteModule={() => navigateToModule('module2')}
              audioEnabled={gameState.audioEnabled}
            />
          )}

          {gameState.currentModule === 'module2' && (
            <Soc2Detective
              foundFindings={gameState.m2FoundFindings}
              m2Decisions={gameState.m2Decisions}
              onDetectFinding={handleDetectSoc2Finding}
              onCompleteModule={() => navigateToModule('module3')}
              audioEnabled={gameState.audioEnabled}
            />
          )}

          {gameState.currentModule === 'module3' && (
            <CloudResidencyInspector
              m3ChosenOptions={gameState.m3ChosenOptions}
              onSelectOption={handleSelectCloudOption}
              onCompleteModule={() => navigateToModule('module4')}
              audioEnabled={gameState.audioEnabled}
            />
          )}

          {gameState.currentModule === 'module4' && (
            <RiskScoringBoard
              gameState={gameState}
              m4RiskScores={gameState.m4RiskScores}
              onScoreRisk={handleScoreRisk}
              onCompleteModule={() => navigateToModule('module5')}
              audioEnabled={gameState.audioEnabled}
            />
          )}

          {gameState.currentModule === 'module5' && (
            <ContractNegotiator
              gameState={gameState}
              m5ClauseChoices={gameState.m5ClauseChoices}
              onNegotiateClause={handleNegotiateClause}
              onCompleteModule={() => navigateToModule('reportCard')}
              audioEnabled={gameState.audioEnabled}
            />
          )}

          {gameState.currentModule === 'reportCard' && (
            <PerformanceReportCard
              gameState={gameState}
              onResetGame={resetSimulation}
              onOpenReference={() => setIsReferenceOpen(true)}
              onOpenSandbox={() => navigateToModule('sandbox')}
            />
          )}

          {gameState.currentModule === 'sandbox' && (
            <SandboxMode
              audioEnabled={gameState.audioEnabled}
              onExitSandbox={() => setGameState((prev) => ({ ...prev, currentModule: 'module1' }))}
            />
          )}
        </ComicPageTransition>

      </main>

      {/* Slide-over Framework Reference Library Drawer */}
      <ReferenceLibrary
        isOpen={isReferenceOpen}
        onClose={() => setIsReferenceOpen(false)}
      />

      {/* Badge Unlocked Celebration Modal */}
      {newlyUnlockedBadges.length > 0 && (
        <BadgeUnlockModal
          badges={newlyUnlockedBadges}
          audioEnabled={gameState.audioEnabled}
          onClose={() => setNewlyUnlockedBadges([])}
          onViewCollection={() => setIsBadgeCollectionOpen(true)}
        />
      )}

      {/* Badge Collection / Trophy Case Modal */}
      <BadgeCollectionModal
        isOpen={isBadgeCollectionOpen}
        gameState={gameState}
        onClose={() => setIsBadgeCollectionOpen(false)}
      />

      {/* Threat Intelligence Feed Modal */}
      <ThreatIntelFeedModal
        isOpen={isThreatIntelOpen}
        audioEnabled={gameState.audioEnabled}
        currentModule={gameState.currentModule}
        onClose={() => setIsThreatIntelOpen(false)}
        onNavigateModule={(m) => {
          navigateToModule(m);
          setIsThreatIntelOpen(false);
        }}
      />

      {/* Risk Alert POW! Modal */}
      <RiskAlertPopup
        alertData={activeRiskAlert}
        audioEnabled={gameState.audioEnabled}
        onClose={() => setActiveRiskAlert(null)}
      />

      {/* CISO Comic Overlay Dialogue Intercom */}
      <CisoDialogueOverlay
        currentModule={gameState.currentModule}
        gameState={gameState}
        audioEnabled={gameState.audioEnabled}
        isOpen={isCisoIntercomOpen}
        mode={cisoDialogueMode}
        onClose={() => setIsCisoIntercomOpen(false)}
      />

      {/* 30s Idle Tutorial Hint Bubble Toast */}
      <CisoIdleHintToast
        currentModule={gameState.currentModule}
        gameState={gameState}
        isOpen={isIdle}
        onClose={dismissIdle}
        onOpenFullIntercom={() => {
          setCisoDialogueMode('hint');
          setIsCisoIntercomOpen(true);
        }}
      />

      {/* Floating CISO Intercom Launcher Widget */}
      {!isCisoIntercomOpen && !showWelcomeModal && (
        <button
          onClick={() => {
            playComicSound('pop', gameState.audioEnabled);
            setCisoDialogueMode('briefing');
            setIsCisoIntercomOpen(true);
          }}
          className="fixed bottom-5 right-5 z-40 px-4 py-3 bg-amber-400 hover:bg-amber-300 text-black rounded-2xl border-3 border-black shadow-[5px_5px_0_0_rgba(0,0,0,1)] hover:shadow-[7px_7px_0_0_rgba(0,0,0,1)] transition-all font-black text-xs uppercase flex items-center gap-2 cursor-pointer group active:translate-y-0.5"
          title="Open CISO Evelyn Sterling Intercom"
        >
          <div className="w-8 h-8 rounded-xl bg-black text-yellow-300 border-2 border-black flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
            🕵️‍♀️
          </div>
          <div className="text-left leading-tight">
            <span className="block font-mono text-[9px] text-zinc-800 font-bold uppercase">CISO Direct Line</span>
            <span className="block font-black text-xs text-black">Ask CISO Evelyn</span>
          </div>
        </button>
      )}

      {/* Welcome Story Modal on First Launch */}
      {showWelcomeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-yellow-50 border-8 border-black rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative space-y-5">
            
            <div className="flex items-center gap-3 border-b-4 border-black pb-3">
              <div className="w-14 h-14 bg-yellow-400 border-3 border-black rounded-2xl flex items-center justify-center text-3xl shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                ⚡
              </div>
              <div>
                <span className="px-2 py-0.5 bg-black text-yellow-300 font-mono font-black text-xs uppercase rounded">
                  COMIC SIMULATION BRIEFING
                </span>
                <h2 className="text-xl sm:text-2xl font-black uppercase text-black leading-tight">
                  TPRM & Vendor Risk Simulator
                </h2>
              </div>
            </div>

            {/* Narrative Context Briefing */}
            <div className="bg-white p-4 rounded-xl border-3 border-black space-y-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              <p className="text-xs sm:text-sm font-bold text-black leading-relaxed">
                Welcome, <strong>Alex Vance</strong>! You have just been appointed <strong>Lead Third-Party Risk Management (TPRM) Specialist</strong>.
              </p>
              <p className="text-xs font-bold text-zinc-700 leading-relaxed">
                Procurement is rushing to onboard <strong>AuraCloud AI</strong>, a fast-growing cloud analytics vendor handling customer PII and financial records. The deal must close in 14 days! Your mission is evaluating the vendor across 5 interactive audit modules:
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-black uppercase text-black pt-1">
                <li className="bg-yellow-100 p-2 rounded border border-black">01. SIG / CAIQ Audit Cross-Examination</li>
                <li className="bg-yellow-100 p-2 rounded border border-black">02. SOC 2 Type II Detective Scanner</li>
                <li className="bg-yellow-100 p-2 rounded border border-black">03. AWS KMS Key Governance & GDPR</li>
                <li className="bg-yellow-100 p-2 rounded border border-black">04. NIST SP 800-161 Risk Matrix</li>
                <li className="bg-yellow-100 p-2 rounded border border-black col-span-1 sm:col-span-2">05. DPA & Security Addendum Negotiation</li>
              </ul>
            </div>

            {/* Player Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-black block">Enter Your Specialist Name:</label>
              <input
                type="text"
                value={gameState.userPlayerName}
                onChange={(e) => setGameState((prev) => ({ ...prev, userPlayerName: e.target.value }))}
                placeholder="Alex Vance"
                className="w-full px-4 py-2.5 bg-white border-3 border-black rounded-xl text-sm font-black text-black focus:bg-yellow-100 focus:outline-hidden shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
              />
            </div>

            {/* Launch Button */}
            <button
              onClick={() => {
                playComicSound('fanfare', gameState.audioEnabled);
                setShowWelcomeModal(false);
              }}
              className="w-full py-4 bg-black text-yellow-300 font-black text-base uppercase rounded-2xl border-4 border-black shadow-[5px_5px_0_0_rgba(255,255,255,1)] hover:bg-zinc-900 transition-transform active:translate-y-1"
            >
              🚀 Begin TPRM Audit Simulation
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
