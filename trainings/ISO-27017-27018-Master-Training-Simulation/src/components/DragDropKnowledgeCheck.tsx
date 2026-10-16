import React, { useState } from 'react';
import { soundFx } from '../utils/audioSynth';

export interface MatchingPair {
  id: string;
  controlCode: string;
  controlTitle: string;
  scenarioText: string;
  category: 'IaaS' | 'PaaS' | 'SaaS' | 'Hypervisor' | 'Admin Governance';
  explanation: string;
}

export const KNOWLEDGE_CHECK_PAIRS: MatchingPair[] = [
  {
    id: 'kc-1',
    controlCode: 'CLD.6.3.1',
    controlTitle: 'Shared Responsibility & Guest OS Security',
    scenarioText: 'Patching OS kernel security updates and managing local firewall rules on a customer virtual machine (IaaS).',
    category: 'IaaS',
    explanation: 'Under ISO 27017 CLD.6.3.1, the Cloud Customer (CSC) retains full responsibility for guest OS patching and host security in IaaS.',
  },
  {
    id: 'kc-2',
    controlCode: 'CLD.8.1.5',
    controlTitle: 'Cloud Asset Removal & Data Erasure',
    scenarioText: 'Cryptographic wiping and zero-overwriting of shared multi-tenant SAN storage drives with Certificate of Destruction.',
    category: 'SaaS',
    explanation: 'ISO 27017 CLD.8.1.5 requires verified cryptographic sanitization when multi-tenant storage hardware is decommissioned.',
  },
  {
    id: 'kc-3',
    controlCode: 'CLD.9.5.1',
    controlTitle: 'Virtual Machine Segregation & Isolation',
    scenarioText: 'Hardening host hypervisors to prevent CPU side-channel attacks and cross-tenant memory snooping between adjacent VMs.',
    category: 'Hypervisor',
    explanation: 'ISO 27017 CLD.9.5.1 mandates hardware-assisted hypervisor boundary isolation to block tenant-to-tenant data leaks.',
  },
  {
    id: 'kc-4',
    controlCode: 'CLD.12.1.5',
    controlTitle: 'Admin Operation Protection & MFA Control',
    scenarioText: 'Enforcing Hardware MFA tokens, TLS 1.3 encryption, and session timeouts for cloud infrastructure control plane logins.',
    category: 'Admin Governance',
    explanation: 'ISO 27017 CLD.12.1.5 requires strong Multi-Factor Authentication and strict RBAC for administrative control planes.',
  },
  {
    id: 'kc-5',
    controlCode: 'CLD.13.1.4',
    controlTitle: 'Virtual Network Hardening & Segregation',
    scenarioText: 'Configuring Virtual Private Cloud (VPC) micro-segmentation and security groups to separate database subnets from web tiers.',
    category: 'PaaS',
    explanation: 'ISO 27017 CLD.13.1.4 mandates virtual network boundary defense and isolated subnets in cloud tenant deployments.',
  },
];

interface DragDropKnowledgeCheckProps {
  onComplete?: (earnedXp: number) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export const DragDropKnowledgeCheck: React.FC<DragDropKnowledgeCheckProps> = ({
  onComplete,
  onClose,
  isModal = true,
}) => {
  // Drag state & Tap fallback state
  const [draggedControlId, setDraggedControlId] = useState<string | null>(null);
  const [selectedControlId, setSelectedControlId] = useState<string | null>(null);

  // Map of scenarioId -> matched controlId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  // Shuffle control badges for display
  const [controls] = useState(() => {
    return [...KNOWLEDGE_CHECK_PAIRS].sort(() => 0.5 - Math.random());
  });

  const handleDragStart = (e: React.DragEvent, controlId: string) => {
    e.dataTransfer.setData('text/plain', controlId);
    setDraggedControlId(controlId);
    soundFx.playPop();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, scenarioId: string) => {
    e.preventDefault();
    const controlId = e.dataTransfer.getData('text/plain') || draggedControlId;
    if (!controlId || submitted) return;

    soundFx.playPop();
    setMatches((prev) => ({
      ...prev,
      [scenarioId]: controlId,
    }));
    setDraggedControlId(null);
    setSelectedControlId(null);
  };

  // Mobile / Click Fallback Selection
  const handleSelectControl = (controlId: string) => {
    if (submitted) return;
    soundFx.playPop();
    if (selectedControlId === controlId) {
      setSelectedControlId(null);
    } else {
      setSelectedControlId(controlId);
    }
  };

  const handleAssignToScenario = (scenarioId: string) => {
    if (submitted || !selectedControlId) return;
    soundFx.playPop();
    setMatches((prev) => ({
      ...prev,
      [scenarioId]: selectedControlId,
    }));
    setSelectedControlId(null);
  };

  const handleUnmatch = (scenarioId: string) => {
    if (submitted) return;
    soundFx.playPop();
    setMatches((prev) => {
      const updated = { ...prev };
      delete updated[scenarioId];
      return updated;
    });
  };

  const handleSubmit = () => {
    if (submitted) return;
    let correctCount = 0;
    KNOWLEDGE_CHECK_PAIRS.forEach((pair) => {
      if (matches[pair.id] === pair.id) {
        correctCount++;
      }
    });

    const isPerfect = correctCount === KNOWLEDGE_CHECK_PAIRS.length;
    const xp = correctCount * 40 + (isPerfect ? 60 : 0);
    setEarnedXp(xp);
    setSubmitted(true);

    if (isPerfect) {
      soundFx.playSuccess();
    } else {
      soundFx.playError();
    }

    if (onComplete) {
      onComplete(xp);
    }
  };

  const allMatched = KNOWLEDGE_CHECK_PAIRS.every((pair) => matches[pair.id]);

  const content = (
    <div className="bg-amber-50 border-4 border-black rounded-3xl w-full max-w-4xl shadow-bold-xl overflow-hidden flex flex-col relative bg-halftone">
      {/* Header */}
      <div className="bg-yellow-300 border-b-4 border-black p-4 sm:p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl animate-bounce">🎯</span>
          <div>
            <span className="font-bebas text-xs font-bold text-slate-800 tracking-wider bg-white/70 border border-black px-2 py-0.5 rounded">
              ISO 27017 DRAG & DROP KNOWLEDGE CHECK
            </span>
            <h2 className="font-bangers text-xl sm:text-2xl text-black leading-tight uppercase">
              Match Controls to Shared Responsibility Scenarios
            </h2>
          </div>
        </div>

        {onClose && (
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="bg-rose-500 hover:bg-rose-600 text-white border-2 border-black h-8 w-8 rounded-lg font-bangers text-base shadow-bold-sm flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* Instructions Bar */}
      <div className="bg-cyan-100 border-b-3 border-black p-3 px-5 flex flex-wrap items-center justify-between gap-2 text-xs font-body font-bold text-slate-900">
        <span>
          💡 <strong>How to Play:</strong> Drag an ISO 27017 Control Badge on the left, or tap to select, then drop/assign into the matching scenario drop zone on the right.
        </span>
        <span className="font-bebas text-sm bg-white border border-black px-2 py-0.5 rounded text-cyan-950">
          Matched: {Object.keys(matches).length} / {KNOWLEDGE_CHECK_PAIRS.length}
        </span>
      </div>

      <div className="p-4 sm:p-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start overflow-y-auto max-h-[75vh]">
        {/* LEFT COLUMN: ISO 27017 CONTROL BADGES (DRAGGABLE) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h3 className="font-bangers text-lg text-black uppercase flex items-center justify-between">
            <span>🏷️ ISO 27017 Control Badges</span>
            {selectedControlId && (
              <span className="font-bebas text-xs text-rose-600 bg-yellow-200 border border-black px-1.5 py-0.5 rounded animate-pulse">
                TAP TARGET SCENARIO ON RIGHT
              </span>
            )}
          </h3>

          <div className="space-y-3">
            {controls.map((ctrl) => {
              // Check if already placed
              const isAssigned = Object.values(matches).includes(ctrl.id);
              const isSelectedTap = selectedControlId === ctrl.id;

              return (
                <div
                  key={ctrl.id}
                  draggable={!isAssigned && !submitted}
                  onDragStart={(e) => handleDragStart(e, ctrl.id)}
                  onClick={() => !isAssigned && handleSelectControl(ctrl.id)}
                  className={`p-3.5 rounded-xl border-3 border-black transition-all shadow-bold-sm select-none ${
                    isAssigned
                      ? 'bg-slate-200 text-slate-400 opacity-50 border-dashed cursor-not-allowed'
                      : isSelectedTap
                      ? 'bg-yellow-300 ring-4 ring-rose-500 scale-105 shadow-bold cursor-pointer'
                      : 'bg-white hover:bg-yellow-100 cursor-grab active:cursor-grabbing hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bebas text-sm bg-cyan-400 border border-black px-2 py-0.5 rounded font-bold text-black">
                      {ctrl.controlCode}
                    </span>
                    <span className="font-bebas text-xs bg-slate-100 border border-black px-1.5 py-0.5 rounded text-slate-700">
                      {ctrl.category}
                    </span>
                  </div>
                  <h4 className="font-bangers text-base text-black leading-tight">
                    {ctrl.controlTitle}
                  </h4>
                  {isAssigned && (
                    <span className="font-body text-[10px] font-bold text-emerald-700 block mt-1">
                      ✓ Placed in Drop Zone
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: SCENARIO DROP ZONES */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <h3 className="font-bangers text-lg text-black uppercase">
            🎯 Cloud Responsibility Scenarios (Drop Zones)
          </h3>

          <div className="space-y-3">
            {KNOWLEDGE_CHECK_PAIRS.map((pair, index) => {
              const matchedControlId = matches[pair.id];
              const matchedControl = KNOWLEDGE_CHECK_PAIRS.find((c) => c.id === matchedControlId);
              const isCorrect = submitted && matchedControlId === pair.id;
              const isWrong = submitted && matchedControlId !== pair.id;

              return (
                <div
                  key={pair.id}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, pair.id)}
                  onClick={() => selectedControlId && handleAssignToScenario(pair.id)}
                  className={`p-4 rounded-xl border-3 border-black transition-all shadow-bold-sm flex flex-col justify-between gap-3 ${
                    submitted
                      ? isCorrect
                        ? 'bg-emerald-50 border-emerald-600'
                        : 'bg-rose-50 border-rose-600'
                      : matchedControl
                      ? 'bg-yellow-50 border-black'
                      : selectedControlId
                      ? 'bg-cyan-50 border-dashed border-cyan-600 animate-pulse cursor-pointer'
                      : 'bg-white border-slate-400'
                  }`}
                >
                  <div>
                    <span className="font-bebas text-xs bg-black text-yellow-300 px-2 py-0.5 rounded font-bold mr-2">
                      Scenario #{index + 1}
                    </span>
                    <p className="font-body font-bold text-xs sm:text-sm text-slate-800 mt-1.5 leading-relaxed">
                      "{pair.scenarioText}"
                    </p>
                  </div>

                  {/* DROP TARGET BOX */}
                  <div className="border-2 border-dashed border-black/40 rounded-lg p-2.5 bg-white/80 flex items-center justify-between gap-2 min-h-[46px]">
                    {matchedControl ? (
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-2">
                          <span className="font-bebas text-xs bg-cyan-400 border border-black px-2 py-0.5 rounded font-bold">
                            {matchedControl.controlCode}
                          </span>
                          <span className="font-bangers text-sm text-black">
                            {matchedControl.controlTitle}
                          </span>
                        </div>

                        {!submitted && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUnmatch(pair.id);
                            }}
                            className="text-xs bg-rose-200 hover:bg-rose-300 text-rose-900 border border-black px-2 py-0.5 rounded font-bold"
                          >
                            Remove ✕
                          </button>
                        )}
                      </div>
                    ) : (
                      <span className="font-body text-xs font-bold text-slate-400 italic">
                        {selectedControlId
                          ? '👉 Tap here to assign selected badge'
                          : '📥 Drag & Drop Control Badge Here'}
                      </span>
                    )}
                  </div>

                  {/* SUBMITTED FEEDBACK EXPLANATION */}
                  {submitted && (
                    <div
                      className={`p-2.5 rounded-lg border-2 border-black font-body text-xs ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-950 border-emerald-500'
                          : 'bg-rose-100 text-rose-950 border-rose-500'
                      }`}
                    >
                      <span className="font-bold block mb-0.5">
                        {isCorrect ? '✅ PERFECT MATCH!' : `❌ INCORRECT (Correct: ${pair.controlCode})`}
                      </span>
                      {pair.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FOOTER ACTIONS */}
      <div className="bg-yellow-200 border-t-3 border-black p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="font-body text-xs font-bold text-slate-800">
          {submitted ? (
            <span className="text-emerald-800 font-extrabold text-sm">
              🎉 Knowledge Check Complete! You earned +{earnedXp} XP!
            </span>
          ) : (
            <span>Match all 5 control scenarios to verify your Cloud Security knowledge.</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!submitted ? (
            <button
              disabled={!allMatched}
              onClick={handleSubmit}
              className={`font-bangers text-xl px-6 py-2 rounded-xl border-3 border-black shadow-bold transition-transform active:scale-95 ${
                allMatched
                  ? 'bg-emerald-400 hover:bg-emerald-300 text-black cursor-pointer animate-bounce'
                  : 'bg-slate-300 text-slate-500 opacity-50 cursor-not-allowed'
              }`}
            >
              Verify Matches & Claim XP 🏆
            </button>
          ) : (
            <button
              onClick={() => {
                soundFx.playPop();
                if (onClose) onClose();
              }}
              className="font-bangers text-xl bg-cyan-400 hover:bg-cyan-300 text-black border-3 border-black px-6 py-2 rounded-xl shadow-bold cursor-pointer"
            >
              Return to Simulation ➡️
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {content}
      </div>
    );
  }

  return content;
};
