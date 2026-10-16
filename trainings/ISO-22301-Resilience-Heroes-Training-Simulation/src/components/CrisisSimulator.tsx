import React, { useState, useEffect } from 'react';
import { CharacterId } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { soundFx } from '../utils/sound';
import {
  Flame,
  Zap,
  Clock,
  ShieldCheck,
  AlertOctagon,
  TrendingDown,
  RotateCcw,
  CheckCircle,
  X
} from 'lucide-react';

interface ScenarioEvent {
  id: string;
  title: string;
  threatType: string;
  initialDescription: string;
  targetRtoMinutes: number;
  targetRpoMinutes: number;
  hourlyLossRate: number;
  steps: {
    id: string;
    prompt: string;
    options: {
      id: string;
      label: string;
      healthDelta: number;
      lossDelta: number;
      timeMinutes: number;
      isOptimal: boolean;
      feedbackText: string;
      clauseRef: string;
    }[];
  }[];
}

const CRISIS_SCENARIOS: ScenarioEvent[] = [
  {
    id: 'scen-1',
    title: 'Disaster Dan’s Ransomware Siege',
    threatType: 'Cyberattack & Data Corruption',
    initialDescription: 'At 03:00 AM, Disaster Dan launches a multi-stage ransomware attack encrypting the main customer database cluster!',
    targetRtoMinutes: 120, // 2 hours
    targetRpoMinutes: 15, // 15 mins
    hourlyLossRate: 60000,
    steps: [
      {
        id: 'step-1',
        prompt: 'The intrusion detection system triggers red sirens! System health drops to 40%. What is your immediate Incident Response action under Clause 8.4?',
        options: [
          {
            id: 'opt-1a',
            label: 'Isolate infected network segments immediately, activate Incident Management Team, and notify CISO.',
            healthDelta: +15,
            lossDelta: 15000,
            timeMinutes: 15,
            isOptimal: true,
            feedbackText: 'Great move! Immediate isolation prevented lateral infection across backup clusters.',
            clauseRef: 'Clause 8.4.2 Incident Response'
          },
          {
            id: 'opt-1b',
            label: 'Wait 2 hours until the morning shift arrives to see if it fixes itself.',
            healthDelta: -30,
            lossDelta: 120000,
            timeMinutes: 120,
            isOptimal: false,
            feedbackText: 'Disaster! Waiting allowed the ransomware to encrypt secondary storage targets!',
            clauseRef: 'Clause 8.4 Incident Failure'
          }
        ]
      },
      {
        id: 'step-2',
        prompt: 'Disaster Dan demands 50 Bitcoin ransom in 60 minutes or threatens to delete keys. What is your BC Recovery decision under Clause 8.3?',
        options: [
          {
            id: 'opt-2a',
            label: 'Initiate Clause 8.3 Failover Strategy: Mount Air-Gapped Immutable Backups (RPO < 15m) on clean Cloud Region B.',
            healthDelta: +35,
            lossDelta: 20000,
            timeMinutes: 45,
            isOptimal: true,
            feedbackText: 'Bullseye! Immutable backups restored operational state within RTO targets without paying ransom!',
            clauseRef: 'Clause 8.3 Recovery Strategy'
          },
          {
            id: 'opt-2b',
            label: 'Pay the ransom using company credit cards.',
            healthDelta: -10,
            lossDelta: 500000,
            timeMinutes: 90,
            isOptimal: false,
            feedbackText: 'Huge loss! The key failed to decrypt 50% of the databases, causing massive financial loss.',
            clauseRef: 'Non-compliant Strategy'
          }
        ]
      }
    ]
  },
  {
    id: 'scen-2',
    title: 'Main Transformer Explosion & Power Grid Fail',
    threatType: 'Infrastructure & Power Loss',
    initialDescription: 'A violent thunderstorm explodes the regional power substation, killing all main grid lines at GlobalTech Primary Datacenter.',
    targetRtoMinutes: 60,
    targetRpoMinutes: 5,
    hourlyLossRate: 40000,
    steps: [
      {
        id: 'step-1',
        prompt: 'UPS batteries kick in with 15 minutes of remaining emergency power! How do you execute emergency operational control?',
        options: [
          {
            id: 'opt-1a',
            label: 'Trigger automated generator startup and initiate live workload migration to secondary datacenter.',
            healthDelta: +25,
            lossDelta: 10000,
            timeMinutes: 10,
            isOptimal: true,
            feedbackText: 'Smooth failover! Power transfer completed seamlessly before battery depletion.',
            clauseRef: 'Clause 8.1 Operational Control'
          },
          {
            id: 'opt-1b',
            label: 'Let the batteries drain completely and hope city power returns in 10 minutes.',
            healthDelta: -40,
            lossDelta: 80000,
            timeMinutes: 60,
            isOptimal: false,
            feedbackText: 'Abrupt server power cut led to file system corruptions and extended outage!',
            clauseRef: 'Clause 8.4 Fail'
          }
        ]
      }
    ]
  }
];

interface CrisisSimulatorProps {
  onClose: () => void;
}

export const CrisisSimulator: React.FC<CrisisSimulatorProps> = ({ onClose }) => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioEvent>(CRISIS_SCENARIOS[0]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);

  // Live Stats State
  const [systemHealth, setSystemHealth] = useState(50);
  const [financialLoss, setFinancialLoss] = useState(0);
  const [elapsedMinutes, setElapsedMinutes] = useState(0);
  const [logMessages, setLogMessages] = useState<string[]>([
    '00:00 - CRISIS DECLARED: Incident Command Center Activated.'
  ]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const activeStep = selectedScenario.steps[currentStepIdx];

  const handleChooseOption = (opt: ScenarioEvent['steps'][0]['options'][0]) => {
    if (gameOver) return;

    if (opt.isOptimal) {
      soundFx.successChime();
    } else {
      soundFx.wrongBuzz();
    }

    const nextHealth = Math.min(100, Math.max(0, systemHealth + opt.healthDelta));
    const nextLoss = financialLoss + opt.lossDelta;
    const nextTime = elapsedMinutes + opt.timeMinutes;

    setSystemHealth(nextHealth);
    setFinancialLoss(nextLoss);
    setElapsedMinutes(nextTime);

    setLogMessages((prev) => [
      `${nextTime}m - ${opt.feedbackText} [${opt.clauseRef}]`,
      ...prev
    ]);

    // Check next step or finish
    if (currentStepIdx < selectedScenario.steps.length - 1) {
      setCurrentStepIdx((prev) => prev + 1);
    } else {
      // Game ended
      setGameOver(true);
      const isVictory = nextHealth >= 50 && nextTime <= selectedScenario.targetRtoMinutes;
      setWon(isVictory);
      if (isVictory) soundFx.badgeUnlock();
    }
  };

  const handleRestart = () => {
    soundFx.pop();
    setSystemHealth(50);
    setFinancialLoss(0);
    setElapsedMinutes(0);
    setCurrentStepIdx(0);
    setGameOver(false);
    setWon(false);
    setLogMessages(['00:00 - CRISIS DECLARED: Incident Command Center Activated.']);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 text-white border-4 border-yellow-400 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto relative animate-fade-in font-sans">
        {/* Header */}
        <div className="bg-red-600 border-b-3 border-yellow-400 p-4 sm:p-5 sticky top-0 z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-yellow-400 border-2 border-black rounded-xl shadow-md flex items-center justify-center text-black">
              <Zap className="w-7 h-7 fill-red-600 text-red-600 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bangers text-2xl sm:text-3xl text-yellow-300 tracking-wide uppercase">
                  INCIDENT COMMAND CENTER
                </h2>
                <span className="bg-yellow-400 text-black font-black text-xs px-2 py-0.5 rounded border border-black uppercase shadow-md">
                  SANDBOX
                </span>
              </div>
              <p className="text-xs text-yellow-100 font-bold">
                Clause 8.4 Incident Response Simulator — Make split-second BC choices!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black rounded-lg shadow-md font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Scenario Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <span className="text-xs font-bold text-yellow-300 uppercase shrink-0">SCENARIO:</span>
            {CRISIS_SCENARIOS.map((scen) => (
              <button
                key={scen.id}
                onClick={() => {
                  soundFx.pop();
                  setSelectedScenario(scen);
                  handleRestart();
                }}
                className={`px-3 py-1.5 rounded-lg border-2 border-black font-bangers text-xs tracking-wider transition ${
                  selectedScenario.id === scen.id
                    ? 'bg-yellow-400 text-black shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {scen.title}
              </button>
            ))}
          </div>

          {/* Live Crisis HUD Dashboard */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 border-2 border-yellow-400/50 p-4 rounded-xl shadow-inner">
            <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase">SYSTEM HEALTH</span>
              <div
                className={`font-bangers text-2xl mt-0.5 ${
                  systemHealth >= 70
                    ? 'text-emerald-400'
                    : systemHealth >= 40
                    ? 'text-yellow-400'
                    : 'text-red-500 animate-pulse'
                }`}
              >
                {systemHealth}%
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase">ELAPSED TIME</span>
              <div
                className={`font-bangers text-2xl mt-0.5 ${
                  elapsedMinutes <= selectedScenario.targetRtoMinutes
                    ? 'text-sky-400'
                    : 'text-red-500'
                }`}
              >
                {elapsedMinutes}m / {selectedScenario.targetRtoMinutes}m RTO
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase">FINANCIAL LOSS</span>
              <div className="font-bangers text-2xl text-red-400 mt-0.5">
                ${financialLoss.toLocaleString()}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase">THREAT LEVEL</span>
              <div className="font-bangers text-xl text-yellow-300 mt-0.5 truncate">
                {selectedScenario.threatType}
              </div>
            </div>
          </div>

          {/* Active Step Scenario Box */}
          {!gameOver ? (
            <div className="bg-slate-800 border-3 border-yellow-400 p-5 rounded-xl shadow-md space-y-4">
              <div className="flex items-center gap-2">
                <CharacterAvatar characterId={CharacterId.DISASTER_DAN} size="sm" />
                <span className="font-bangers text-lg text-yellow-300">
                  CRISIS STEP #{currentStepIdx + 1} OF {selectedScenario.steps.length}
                </span>
              </div>

              <p className="font-sans font-bold text-base text-white leading-relaxed">
                {activeStep.prompt}
              </p>

              <div className="space-y-3 pt-2">
                {activeStep.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleChooseOption(opt)}
                    className="w-full text-left p-4 rounded-xl border-2 border-black bg-slate-900 hover:bg-slate-700 text-white font-sans font-bold text-sm sm:text-base shadow-md transition flex items-start justify-between gap-3 group"
                  >
                    <span>{opt.label}</span>
                    <span className="text-xs bg-yellow-400 text-black px-2 py-1 rounded font-bangers group-hover:bg-yellow-300 shrink-0">
                      +{opt.timeMinutes}m Time
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Game Over / Victory Summary */
            <div className="bg-slate-800 border-3 border-yellow-400 p-6 sm:p-8 rounded-xl text-center space-y-4">
              <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border-2 border-black bg-yellow-400 text-black shadow-md">
                {won ? <CheckCircle className="w-10 h-10 text-emerald-800" /> : <AlertOctagon className="w-10 h-10 text-red-800" />}
              </div>

              <h3 className="font-bangers text-3xl sm:text-4xl text-yellow-300 uppercase">
                {won ? 'CRISIS RECOVERY SUCCESSFUL! 🛡️' : 'CRISIS ESCALATED TO DISASTER 💥'}
              </h3>

              <p className="text-sm sm:text-base font-bold text-slate-200 max-w-md mx-auto">
                {won
                  ? `Incredible leadership! You restored systems within ${elapsedMinutes} minutes (under ${selectedScenario.targetRtoMinutes}m RTO) and kept system health at ${systemHealth}%.`
                  : `Systems exceeded acceptable downtime thresholds. Review BIA RTO limits and re-examine Clause 8.3 strategies!`}
              </p>

              <div className="pt-2">
                <button
                  onClick={handleRestart}
                  className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-lg rounded-xl border-2 border-black shadow-md"
                >
                  <RotateCcw className="w-5 h-5 inline mr-1" /> RESTART INCIDENT COMMAND
                </button>
              </div>
            </div>
          )}

          {/* Incident Command Log Feed */}
          <div className="bg-black border border-slate-700 p-3 rounded-lg font-mono text-xs text-emerald-400 max-h-36 overflow-y-auto">
            <div className="text-slate-500 font-bold mb-1">INCIDENT RESPONSE COMMAND LOGS:</div>
            {logMessages.map((msg, i) => (
              <div key={i} className="py-0.5">
                &gt; {msg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
