import React, { useState } from 'react';
import { GameMetrics, ModuleId, DialogueChoice, DecisionHistoryItem, ExceptionTicket, RiskAppetiteProfile } from './types';
import { MODULE_1_SALES_PRESSURE } from './data/scenariosModule1';
import { MODULE_2_RD_SPEED_TRAP } from './data/scenariosModule2';
import { MODULE_4_EXECUTIVE_WAIVER } from './data/scenariosModule4';
import { MODULE_5_AUDIT_AFTERMATH } from './data/scenariosModule5';
import { ComicHeader } from './components/ComicHeader';
import { ComicPanel } from './components/ComicPanel';
import { CompensatingControlLab } from './components/CompensatingControlLab';
import { ExceptionTicketBuilder } from './components/ExceptionTicketBuilder';
import { AuditDefenseTerminal } from './components/AuditDefenseTerminal';
import { GRCKnowledgeBase } from './components/GRCKnowledgeBase';
import { SandboxMode } from './components/SandboxMode';
import { ReportCard } from './components/ReportCard';
import { Achievements } from './components/Achievements';
import { CriticalRiskAlertOverlay } from './components/CriticalRiskAlertOverlay';
import { KnowledgeDrawer } from './components/KnowledgeDrawer';
import { GRCProTipWidget } from './components/GRCProTipWidget';
import { BookOpen } from 'lucide-react';
import { soundFX } from './utils/soundEffects';

const LOCAL_STORAGE_KEY = 'grc_simulation_state_v1';

function getSavedState() {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to parse saved state from localStorage:', e);
  }
  return null;
}

export default function App() {
  const initialSavedState = React.useMemo(() => getSavedState(), []);
  const [hasRestoredProgress, setHasRestoredProgress] = useState<boolean>(() => !!initialSavedState);

  const [metrics, setMetrics] = useState<GameMetrics>(() => {
    return initialSavedState?.metrics || {
      businessScore: 50,
      securityScore: 50,
      auditScore: 50,
      trustScore: 50
    };
  });

  const [activeModule, setActiveModule] = useState<ModuleId>(() => {
    return initialSavedState?.activeModule || 'module1';
  });

  const [currentStageId, setCurrentStageId] = useState<string>(() => {
    return initialSavedState?.currentStageId || MODULE_1_SALES_PRESSURE.initialStageId;
  });

  const [decisionHistory, setDecisionHistory] = useState<DecisionHistoryItem[]>(() => {
    return initialSavedState?.decisionHistory || [];
  });

  const [riskAppetite, setRiskAppetite] = useState<RiskAppetiteProfile>(() => {
    return initialSavedState?.riskAppetite || 'moderate';
  });

  const [isMuted, setIsMuted] = useState<boolean>(false);

  const [ticket, setTicket] = useState<ExceptionTicket | null>(() => {
    return initialSavedState?.ticket || null;
  });

  const [isKnowledgeDrawerOpen, setIsKnowledgeDrawerOpen] = useState<boolean>(false);

  // Auto-persist game state to localStorage
  React.useEffect(() => {
    try {
      const stateToSave = {
        metrics,
        activeModule,
        currentStageId,
        decisionHistory,
        riskAppetite,
        ticket
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Failed to save state to localStorage:', e);
    }
  }, [metrics, activeModule, currentStageId, decisionHistory, riskAppetite, ticket]);

  // Hide progress restored banner after 5 seconds
  React.useEffect(() => {
    if (hasRestoredProgress) {
      const timer = setTimeout(() => {
        setHasRestoredProgress(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [hasRestoredProgress]);

  const handleToggleMute = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
  };

  const handleRestart = () => {
    soundFX.playSound('CLICK');
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
    setHasRestoredProgress(false);
    setMetrics({
      businessScore: 50,
      securityScore: 50,
      auditScore: 50,
      trustScore: 50
    });
    setActiveModule('module1');
    setCurrentStageId(MODULE_1_SALES_PRESSURE.initialStageId);
    setDecisionHistory([]);
    setTicket(null);
  };

  // Choice Handler for Scenarios
  const handleChoiceSelected = (choice: DialogueChoice) => {
    // Apply Risk Appetite Profile multiplier scaling
    let scaledImpact = { ...choice.impact };
    if (riskAppetite === 'conservative') {
      scaledImpact = {
        businessScore: Math.round(choice.impact.businessScore > 0 ? choice.impact.businessScore * 0.8 : choice.impact.businessScore * 1.25),
        securityScore: Math.round(choice.impact.securityScore > 0 ? choice.impact.securityScore * 1.2 : choice.impact.securityScore * 1.4),
        auditScore: Math.round(choice.impact.auditScore > 0 ? choice.impact.auditScore * 1.2 : choice.impact.auditScore * 1.4),
        trustScore: Math.round(choice.impact.trustScore > 0 ? choice.impact.trustScore * 1.1 : choice.impact.trustScore * 1.25)
      };
    } else if (riskAppetite === 'aggressive') {
      scaledImpact = {
        businessScore: Math.round(choice.impact.businessScore > 0 ? choice.impact.businessScore * 1.4 : choice.impact.businessScore * 0.8),
        securityScore: Math.round(choice.impact.securityScore > 0 ? choice.impact.securityScore * 0.8 : choice.impact.securityScore * 1.4),
        auditScore: Math.round(choice.impact.auditScore > 0 ? choice.impact.auditScore * 0.8 : choice.impact.auditScore * 1.4),
        trustScore: Math.round(choice.impact.trustScore > 0 ? choice.impact.trustScore * 1.25 : choice.impact.trustScore * 1.4)
      };
    }

    // 1. Update Game Metrics
    setMetrics((prev) => ({
      businessScore: Math.max(0, Math.min(100, prev.businessScore + scaledImpact.businessScore)),
      securityScore: Math.max(0, Math.min(100, prev.securityScore + scaledImpact.securityScore)),
      auditScore: Math.max(0, Math.min(100, prev.auditScore + scaledImpact.auditScore)),
      trustScore: Math.max(0, Math.min(100, prev.trustScore + scaledImpact.trustScore))
    }));

    // 2. Append to Audit Traceability History
    const historyItem: DecisionHistoryItem = {
      moduleId: activeModule,
      stageId: currentStageId,
      choiceId: choice.id,
      choiceText: choice.text,
      approachType: choice.approachType,
      impact: scaledImpact,
      feedback: choice.feedback,
      frameworkNote: choice.frameworkNote,
      timestamp: Date.now()
    };
    setDecisionHistory((prev) => [...prev, historyItem]);

    // 3. Handle Inter-Module Transitions & Dynamic Endings
    if (choice.nextStageId === 'm2_eval_ending') {
      const updatedSecurity = Math.max(0, Math.min(100, metrics.securityScore + scaledImpact.securityScore));
      if (updatedSecurity >= 65) {
        setCurrentStageId('m2_stage3_red_team_scenario');
      } else {
        setCurrentStageId('m2_stage3_resolution');
      }
    } else if (choice.nextStageId === 'module2_init') {
      setActiveModule('module2');
      setCurrentStageId(MODULE_2_RD_SPEED_TRAP.initialStageId);
    } else if (choice.nextStageId === 'module3_init') {
      setActiveModule('module3');
    } else if (choice.nextStageId === 'module4_init') {
      setActiveModule('module4');
      setCurrentStageId(MODULE_4_EXECUTIVE_WAIVER.initialStageId);
    } else if (choice.nextStageId === 'module5_init') {
      setActiveModule('module5');
      setCurrentStageId(MODULE_5_AUDIT_AFTERMATH.initialStageId);
    } else if (choice.nextStageId === 'report_card_view') {
      setActiveModule('reportCard');
    } else {
      // Intra-Module Stage Transition
      setCurrentStageId(choice.nextStageId);
    }
  };

  // Get current scenario stage object
  const getCurrentStage = () => {
    if (activeModule === 'module1') {
      return MODULE_1_SALES_PRESSURE.stages[currentStageId];
    }
    if (activeModule === 'module2') {
      return MODULE_2_RD_SPEED_TRAP.stages[currentStageId];
    }
    if (activeModule === 'module4') {
      return MODULE_4_EXECUTIVE_WAIVER.stages[currentStageId];
    }
    if (activeModule === 'module5') {
      return MODULE_5_AUDIT_AFTERMATH.stages[currentStageId];
    }
    return null;
  };

  const currentStage = getCurrentStage();

  return (
    <div className="min-h-screen bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:16px_16px] bg-zinc-100 font-sans text-zinc-900 pb-16">
      {/* Critical Risk / Score Drop Alert Overlay */}
      <CriticalRiskAlertOverlay
        metrics={metrics}
        onNavigateToSandbox={() => setActiveModule('sandbox')}
      />

      {/* Slide-out GRC Knowledge Base Quick Reference Drawer */}
      <KnowledgeDrawer
        isOpen={isKnowledgeDrawerOpen}
        onClose={() => setIsKnowledgeDrawerOpen(false)}
      />

      {/* Top Comic Header & Status Bar */}
      <ComicHeader
        metrics={metrics}
        activeModule={activeModule}
        currentStageId={currentStageId}
        riskAppetite={riskAppetite}
        onSelectModule={(mod) => {
          setActiveModule(mod);
          if (mod === 'module1') setCurrentStageId(MODULE_1_SALES_PRESSURE.initialStageId);
          if (mod === 'module2') setCurrentStageId(MODULE_2_RD_SPEED_TRAP.initialStageId);
          if (mod === 'module4') setCurrentStageId(MODULE_4_EXECUTIVE_WAIVER.initialStageId);
          if (mod === 'module5') setCurrentStageId(MODULE_5_AUDIT_AFTERMATH.initialStageId);
        }}
        onRestart={handleRestart}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenKnowledgeDrawer={() => setIsKnowledgeDrawerOpen(true)}
      />

      {/* Restored Progress Toast Banner */}
      {hasRestoredProgress && (
        <div className="max-w-4xl mx-auto my-2 px-4">
          <div className="bg-emerald-400 border-3 border-black p-3 shadow-[4px_4px_0px_#000] flex items-center justify-between text-black font-black text-xs uppercase tracking-tight">
            <div className="flex items-center gap-2">
              <span className="p-1 bg-black text-emerald-400 font-extrabold text-[10px]">SAVED SESSION</span>
              <span>SIMULATION PROGRESS RESTORED FROM LOCAL STORAGE</span>
            </div>
            <button
              onClick={() => setHasRestoredProgress(false)}
              className="text-black font-extrabold hover:underline"
            >
              DISMISS
            </button>
          </div>
        </div>
      )}

      {/* Main Content View Switcher */}
      <main className="pt-6 px-2">
        {/* Scenario Module View (Modules 1, 2, 4, 5) */}
        {(activeModule === 'module1' ||
          activeModule === 'module2' ||
          activeModule === 'module4' ||
          activeModule === 'module5') &&
          currentStage && (
            <ComicPanel stage={currentStage} onChoiceSelected={handleChoiceSelected} />
          )}

        {/* Module 3: Compensating Control Laboratory */}
        {activeModule === 'module3' && (
          <CompensatingControlLab
            onCompleteModule3={(scoreImpact) => {
              setMetrics((prev) => ({
                businessScore: Math.min(100, prev.businessScore + scoreImpact.business),
                securityScore: Math.min(100, prev.securityScore + scoreImpact.security),
                auditScore: Math.min(100, prev.auditScore + scoreImpact.audit),
                trustScore: Math.min(100, prev.trustScore + scoreImpact.trust)
              }));
              setActiveModule('module4');
              setCurrentStageId(MODULE_4_EXECUTIVE_WAIVER.initialStageId);
            }}
          />
        )}

        {/* GRC Sandbox Mode */}
        {activeModule === 'sandbox' && (
          <SandboxMode
            riskAppetite={riskAppetite}
            onChangeRiskAppetite={setRiskAppetite}
          />
        )}

        {/* GRC Knowledge Base & Reference Library */}
        {activeModule === 'knowledge' && <GRCKnowledgeBase />}

        {/* GRC Achievements & Badges Hall */}
        {activeModule === 'achievements' && (
          <Achievements
            metrics={metrics}
            history={decisionHistory}
            onNavigate={(mod) => {
              setActiveModule(mod);
            }}
          />
        )}

        {/* Final Report Card View */}
        {activeModule === 'reportCard' && (
          <ReportCard metrics={metrics} history={decisionHistory} onRestart={handleRestart} />
        )}
      </main>

      {/* Persistent GRC Pro-Tip Corner Widget */}
      <GRCProTipWidget />

      {/* Floating Slide-out GRC Knowledge Drawer Toggle Button */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => {
            soundFX.playSound('CLICK');
            setIsKnowledgeDrawerOpen((prev) => !prev);
          }}
          className="bg-yellow-300 text-black font-black text-xs px-3.5 py-2.5 border-3 border-black rounded-full shadow-[4px_4px_0px_#000] hover:bg-yellow-400 hover:scale-105 transition-all flex items-center gap-2 uppercase cursor-pointer"
          title="Toggle Quick GRC Definitions Drawer"
        >
          <BookOpen className="w-4 h-4 text-black" />
          <span className="hidden sm:inline">QUICK GRC DEFINITIONS</span>
        </button>
      </div>
    </div>
  );
}
