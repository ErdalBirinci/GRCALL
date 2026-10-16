import React, { useState } from 'react';
import { GameState, EvidenceDocument } from './types';
import { MODULE_1 } from './data/scenarios/module1_access';
import { MODULE_2 } from './data/scenarios/module2_change';
import { MODULE_3 } from './data/scenarios/module3_vendor';
import { MODULE_4 } from './data/scenarios/module4_incident';
import { MODULE_5 } from './data/scenarios/module5_management';
import { ComicHeader } from './components/ComicHeader';
import { HomeScreen } from './components/HomeScreen';
import { ScenarioScreen } from './components/ScenarioScreen';
import { EvidenceInspectorModal } from './components/EvidenceInspectorModal';
import { CodexModal } from './components/CodexModal';
import { CompensatingControlsModal } from './components/CompensatingControlsModal';
import { IsmsControlMatrixModal } from './components/IsmsControlMatrixModal';
import { AuditReportCard } from './components/AuditReportCard';
import { TisaxChallengeScreen } from './components/TisaxChallengeScreen';
import { EvidenceSandboxScreen } from './components/EvidenceSandboxScreen';
import { soundFx } from './utils/sound';

export default function App() {
  const modules = [MODULE_1, MODULE_2, MODULE_3, MODULE_4, MODULE_5];

  // Game State
  const [gameState, setGameState] = useState<GameState>({
    complianceScore: 500,
    credibilityMeter: 70,
    currentModuleIndex: 0,
    currentStepIndex: 0,
    selectedEvidenceId: null,
    selectedDefenseId: null,
    phase: 'interrogation',
    completedModules: [],
    findingsLog: [],
    soundEnabled: true,
    gameMode: 'home',
    pressureModeEnabled: false,
  });

  // Modal States
  const [inspectingEvidence, setInspectingEvidence] = useState<EvidenceDocument | null>(null);
  const [codexOpen, setCodexOpen] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [matrixOpen, setMatrixOpen] = useState(false);

  // Toggle Pressure Timer Mode
  const handleTogglePressureMode = () => {
    setGameState((prev) => ({
      ...prev,
      pressureModeEnabled: !prev.pressureModeEnabled,
    }));
  };

  // Sound Toggle Handler
  const handleToggleSound = () => {
    soundFx.enabled = !gameState.soundEnabled;
    setGameState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  // Reset Game Handler
  const handleResetGame = () => {
    setGameState({
      complianceScore: 500,
      credibilityMeter: 70,
      currentModuleIndex: 0,
      currentStepIndex: 0,
      selectedEvidenceId: null,
      selectedDefenseId: null,
      phase: 'interrogation',
      completedModules: [],
      findingsLog: [],
      soundEnabled: gameState.soundEnabled,
      gameMode: 'home',
      pressureModeEnabled: gameState.pressureModeEnabled,
    });
  };

  // Start Full Campaign
  const handleStartCampaign = () => {
    setGameState({
      complianceScore: 500,
      credibilityMeter: 70,
      currentModuleIndex: 0,
      currentStepIndex: 0,
      selectedEvidenceId: null,
      selectedDefenseId: null,
      phase: 'interrogation',
      completedModules: [],
      findingsLog: [],
      soundEnabled: gameState.soundEnabled,
      gameMode: 'campaign',
    });
  };

  // Select Single Module Drill
  const handleSelectModule = (index: number) => {
    setGameState((prev) => ({
      ...prev,
      currentModuleIndex: index,
      currentStepIndex: 0,
      selectedEvidenceId: null,
      selectedDefenseId: null,
      phase: 'interrogation',
      gameMode: 'module_select',
    }));
  };

  // Select Evidence Handler
  const handleSelectEvidence = (evidenceId: string) => {
    setGameState((prev) => ({
      ...prev,
      selectedEvidenceId: evidenceId,
      phase: 'evidence_select',
    }));
  };

  // Select Defense Handler
  const handleSelectDefense = (defenseId: string) => {
    setGameState((prev) => ({
      ...prev,
      selectedDefenseId: defenseId,
      phase: 'defense_select',
    }));
  };

  // Phase Navigation Handler
  const handleNextPhase = () => {
    const currentModule = modules[gameState.currentModuleIndex];
    const currentStep = currentModule?.steps[gameState.currentStepIndex];

    if (!currentStep) return;

    if (gameState.phase === 'interrogation' || gameState.phase === 'evidence_select') {
      if (!gameState.selectedEvidenceId) return;
      setGameState((prev) => ({ ...prev, phase: 'auditor_objection' }));
    } else if (gameState.phase === 'auditor_objection' || gameState.phase === 'defense_select') {
      if (!gameState.selectedDefenseId || !gameState.selectedEvidenceId) return;

      const objection = currentStep.objections[gameState.selectedEvidenceId];
      const defense = objection?.defenseOptions.find((d) => d.id === gameState.selectedDefenseId);

      if (defense) {
        setGameState((prev) => {
          const newScore = Math.max(0, Math.min(1000, prev.complianceScore + defense.scoreChange));
          const newCredibility = Math.max(0, Math.min(100, prev.credibilityMeter + defense.credibilityChange));

          const newLog = [
            ...prev.findingsLog,
            {
              moduleId: currentModule.id,
              moduleTitle: currentModule.title,
              clause: currentModule.clause,
              finding: defense.finding,
              scoreDelta: defense.scoreChange,
              credibilityDelta: defense.credibilityChange,
              evidenceUsed: prev.selectedEvidenceId || '',
              defenseStrategyUsed: defense.strategy,
              timestamp: new Date().toLocaleTimeString(),
            },
          ];

          return {
            ...prev,
            complianceScore: newScore,
            credibilityMeter: newCredibility,
            phase: 'ruling',
            findingsLog: newLog,
          };
        });
      }
    } else if (gameState.phase === 'ruling') {
      // Advance to next step or next module
      if (gameState.currentStepIndex + 1 < currentModule.steps.length) {
        setGameState((prev) => ({
          ...prev,
          currentStepIndex: prev.currentStepIndex + 1,
          selectedEvidenceId: null,
          selectedDefenseId: null,
          phase: 'interrogation',
        }));
      } else {
        // Module Completed
        const nextModuleIndex = gameState.currentModuleIndex + 1;
        const newCompleted = [...gameState.completedModules, currentModule.id];

        if (nextModuleIndex < modules.length && gameState.gameMode === 'campaign') {
          setGameState((prev) => ({
            ...prev,
            currentModuleIndex: nextModuleIndex,
            currentStepIndex: 0,
            selectedEvidenceId: null,
            selectedDefenseId: null,
            phase: 'interrogation',
            completedModules: newCompleted,
          }));
        } else {
          // Campaign or drill complete -> show report card
          setGameState((prev) => ({
            ...prev,
            completedModules: newCompleted,
            gameMode: 'report_card',
          }));
        }
      }
    }
  };

  const currentModule = modules[gameState.currentModuleIndex];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-rose-500 selection:text-white pb-12">
      {/* Top Header Navigation */}
      <ComicHeader
        score={gameState.complianceScore}
        credibility={gameState.credibilityMeter}
        soundEnabled={gameState.soundEnabled}
        pressureModeEnabled={gameState.pressureModeEnabled}
        onToggleSound={handleToggleSound}
        onTogglePressureMode={handleTogglePressureMode}
        onOpenCodex={() => setCodexOpen(true)}
        onOpenCalculator={() => setCalculatorOpen(true)}
        onOpenIsmsMatrix={() => setMatrixOpen(true)}
        onGoHome={() => setGameState((prev) => ({ ...prev, gameMode: 'home' }))}
        onResetGame={handleResetGame}
        currentGameMode={gameState.gameMode}
      />

      {/* Main View Router */}
      <main className="mt-4">
        {gameState.gameMode === 'home' && (
          <HomeScreen
            onStartCampaign={handleStartCampaign}
            onSelectModule={handleSelectModule}
            onOpenTisax={() => setGameState((prev) => ({ ...prev, gameMode: 'tisax_challenge' }))}
            onOpenSandbox={() => setGameState((prev) => ({ ...prev, gameMode: 'evidence_sandbox' }))}
            onOpenCodex={() => setCodexOpen(true)}
            onOpenCalculator={() => setCalculatorOpen(true)}
            onOpenIsmsMatrix={() => setMatrixOpen(true)}
          />
        )}

        {(gameState.gameMode === 'campaign' || gameState.gameMode === 'module_select') && currentModule && (
          <ScenarioScreen
            scenario={currentModule}
            gameState={gameState}
            onInspectEvidence={(evidence) => setInspectingEvidence(evidence)}
            onSelectEvidence={handleSelectEvidence}
            onSelectDefense={handleSelectDefense}
            onNextPhase={handleNextPhase}
            onGoHome={() => setGameState((prev) => ({ ...prev, gameMode: 'home' }))}
          />
        )}

        {gameState.gameMode === 'tisax_challenge' && (
          <TisaxChallengeScreen onGoHome={() => setGameState((prev) => ({ ...prev, gameMode: 'home' }))} />
        )}

        {gameState.gameMode === 'evidence_sandbox' && (
          <EvidenceSandboxScreen onGoHome={() => setGameState((prev) => ({ ...prev, gameMode: 'home' }))} />
        )}

        {gameState.gameMode === 'report_card' && (
          <AuditReportCard
            gameState={gameState}
            onRestart={handleStartCampaign}
            onGoHome={() => setGameState((prev) => ({ ...prev, gameMode: 'home' }))}
          />
        )}
      </main>

      {/* Global Modals */}
      <EvidenceInspectorModal
        evidence={inspectingEvidence}
        onClose={() => setInspectingEvidence(null)}
        onSelectAndSubmit={(evidenceId) => {
          handleSelectEvidence(evidenceId);
          setInspectingEvidence(null);
        }}
      />

      <CodexModal isOpen={codexOpen} onClose={() => setCodexOpen(false)} />

      <CompensatingControlsModal isOpen={calculatorOpen} onClose={() => setCalculatorOpen(false)} />

      <IsmsControlMatrixModal
        isOpen={matrixOpen}
        onClose={() => setMatrixOpen(false)}
        findingsLog={gameState.findingsLog}
      />
    </div>
  );
}
