import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DialogueLine, GameState } from '../types';
import { evaluateBranchingNarrative } from '../data/branchingNarrative';
import { BranchingNarrativeBanner } from './BranchingNarrativeBanner';
import { ComicPanel } from './ComicPanel';
import { playComicSound } from '../utils/audio';

interface RiskScoringBoardProps {
  gameState: GameState;
  m4RiskScores: Record<string, { likelihood: number; impact: number; mitigationId: string }>;
  onScoreRisk: (riskId: string, likelihood: number, impact: number, mitigationId: string, secDelta: number, velDelta: number) => void;
  onCompleteModule: () => void;
  audioEnabled: boolean;
}

export const RiskScoringBoard: React.FC<RiskScoringBoardProps> = ({
  gameState,
  m4RiskScores,
  onScoreRisk,
  onCompleteModule,
  audioEnabled,
}) => {
  const branchSummary = evaluateBranchingNarrative(gameState);
  const activeRisksList = branchSummary.m4RiskOverrides;

  const [selectedRiskId, setSelectedRiskId] = useState<string>(activeRisksList[0].id);

  const activeRisk = activeRisksList.find((r) => r.id === selectedRiskId) || activeRisksList[0];
  const currentState = m4RiskScores[activeRisk.id] || {
    likelihood: activeRisk.defaultLikelihood,
    impact: activeRisk.defaultImpact,
    mitigationId: '',
  };

  const completedCount = Object.keys(m4RiskScores).length;
  const totalCount = activeRisksList.length;

  const handleMitigationSelect = (mitigation: typeof activeRisk.mitigationOptions[0]) => {
    playComicSound('pop', audioEnabled);
    onScoreRisk(
      activeRisk.id,
      currentState.likelihood,
      currentState.impact,
      mitigation.id,
      mitigation.securityImpact,
      mitigation.velocityImpact
    );

    // Auto navigate to next uncompleted risk
    const nextUncompleted = activeRisksList.find((r) => r.id !== activeRisk.id && !m4RiskScores[r.id]);
    if (nextUncompleted) {
      setSelectedRiskId(nextUncompleted.id);
    }
  };

  const getIntroDialogue = (): DialogueLine => {
    if (completedCount >= totalCount) {
      return {
        characterId: 'marcus',
        text: "Outstanding risk calibration, Alex! You mapped findings into NIST SP 800-161 categories and established clear CAPA blockers. Procurement is ready to negotiate the DPA!",
        expression: 'pleased',
        soundFx: 'success',
        badgeText: 'NIST C-SCRM MATRIX SEALED!',
      };
    }
    return {
      characterId: 'elena',
      text: "Now we formalize our findings using the NIST SP 800-161 r1 Cyber Supply Chain Risk Management framework. Set the Threat Likelihood and Impact for each finding, then pick a CAPA remediation plan!",
      expression: 'confident',
      soundFx: 'page',
      badgeText: 'MODULE 04: NIST SP 800-161 RISK SCORING',
    };
  };

  // Helper to color 5x5 heatmap cells
  const getCellBg = (l: number, i: number) => {
    const score = l * i;
    if (score >= 15) return 'bg-rose-500 text-white';
    if (score >= 9) return 'bg-amber-400 text-black';
    if (score >= 4) return 'bg-yellow-300 text-black';
    return 'bg-emerald-300 text-black';
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Panel */}
      <ComicPanel dialogue={getIntroDialogue()} title="Module 4: NIST SP 800-161 Risk Matrix & CAPA Remediation Builder">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border-2 border-black">
          <div className="flex items-center gap-2">
            <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-1 rounded">
              Risks Evaluated: {completedCount} / {totalCount}
            </span>
            <span className="text-xs font-bold text-zinc-600">
              Calibrate Likelihood & Impact, then assign CAPA action plans!
            </span>
          </div>

          {completedCount >= totalCount && (
            <button
              onClick={() => {
                playComicSound('fanfare', audioEnabled);
                onCompleteModule();
              }}
              className="px-4 py-2 bg-emerald-500 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-emerald-600 flex items-center gap-2 animate-bounce"
            >
              <span>Proceed to Module 5: DPA Contract Negotiation</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </ComicPanel>

      {/* Branching Narrative Consequence Banner */}
      <BranchingNarrativeBanner
        summary={branchSummary}
        audioEnabled={audioEnabled}
        currentStage="module4"
      />

      {/* Main Grid: Heatmap + Risk Action Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 5x5 NIST Risk Heatmap & Risk Register */}
        <div className="lg:col-span-5 bg-white rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          
          <div className="border-b-2 border-black/10 pb-2 flex items-center justify-between">
            <h3 className="font-black text-xs uppercase text-black flex items-center gap-1.5">
              <ShieldAlert size={16} className="text-rose-600" />
              NIST 5x5 Threat Matrix
            </h3>
            <span className="text-[10px] font-mono bg-yellow-300 text-black px-1.5 py-0.5 rounded border border-black font-black">
              NIST SP 800-161 r1
            </span>
          </div>

          {/* 5x5 Grid Visualization */}
          <div className="space-y-1">
            <div className="text-[10px] font-black uppercase text-center text-zinc-600">
              ← THREAT LIKELIHOOD (1-5) →
            </div>
            <div className="grid grid-cols-5 gap-1.5 bg-black p-2 rounded-xl border-2 border-black">
              {[5, 4, 3, 2, 1].map((l) =>
                [1, 2, 3, 4, 5].map((i) => {
                  const isCurrentPosition =
                    currentState.likelihood === l && currentState.impact === i;

                  return (
                    <div
                      key={`${l}-${i}`}
                      className={`h-9 rounded-lg border border-black flex items-center justify-center font-mono font-black text-xs transition-transform ${getCellBg(
                        l,
                        i
                      )} ${isCurrentPosition ? 'ring-4 ring-black scale-110 z-10 font-extrabold' : 'opacity-80'}`}
                      title={`Likelihood ${l}, Impact ${i} (Score: ${l * i})`}
                    >
                      {isCurrentPosition ? '🎯' : l * i}
                    </div>
                  );
                })
              )}
            </div>
            <div className="text-[10px] font-black uppercase text-center text-zinc-600">
              ↑ BUSINESS IMPACT (1-5) ↑
            </div>
          </div>

          {/* Risk Findings Register List */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-black uppercase text-black">Unmitigated Risk Register:</h4>
            <div className="space-y-2">
              {activeRisksList.map((risk) => {
                const isSelected = risk.id === selectedRiskId;
                const isEvaluated = !!m4RiskScores[risk.id];

                return (
                  <div
                    key={risk.id}
                    onClick={() => {
                      playComicSound('click', audioEnabled);
                      setSelectedRiskId(risk.id);
                    }}
                    className={`p-3 rounded-xl border-2 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-yellow-300 shadow-[3px_3px_0_0_rgba(0,0,0,1)]'
                        : 'bg-zinc-50 hover:bg-yellow-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono font-black uppercase bg-black text-white px-1.5 py-0.2 rounded">
                        {risk.category}
                      </span>
                      {isEvaluated && <CheckCircle2 size={16} className="text-emerald-600" />}
                    </div>
                    <div className="text-xs font-black text-black leading-snug">
                      {risk.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Risk Calibration & CAPA Action Selector */}
        <div className="lg:col-span-7 bg-white rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          
          {/* Active Risk Details */}
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black space-y-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <span className="px-2.5 py-1 bg-black text-yellow-300 font-mono font-black text-xs uppercase rounded">
              {activeRisk.category}
            </span>
            <h3 className="text-base sm:text-lg font-black text-black uppercase">
              "{activeRisk.title}"
            </h3>
            <p className="text-xs font-bold text-zinc-700">
              Adjust Likelihood and Impact scores to align with audit evidence findings!
            </p>
          </div>

          {/* Likelihood & Impact Sliders / Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-amber-50 p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            
            {/* Likelihood Control */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-black flex items-center justify-between">
                <span>Threat Likelihood:</span>
                <span className="font-mono bg-black text-yellow-300 px-2 py-0.5 rounded text-xs">
                  Level {currentState.likelihood} / 5
                </span>
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => {
                      playComicSound('click', audioEnabled);
                      onScoreRisk(
                        activeRisk.id,
                        val,
                        currentState.impact,
                        currentState.mitigationId,
                        0,
                        0
                      );
                    }}
                    className={`flex-1 py-1.5 rounded border-2 border-black font-black text-xs ${
                      currentState.likelihood === val
                        ? 'bg-black text-yellow-300 shadow-[2px_2px_0_0_rgba(255,255,255,1)]'
                        : 'bg-white hover:bg-yellow-200'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Impact Control */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-black flex items-center justify-between">
                <span>Business Impact:</span>
                <span className="font-mono bg-black text-rose-300 px-2 py-0.5 rounded text-xs">
                  Level {currentState.impact} / 5
                </span>
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => {
                      playComicSound('click', audioEnabled);
                      onScoreRisk(
                        activeRisk.id,
                        currentState.likelihood,
                        val,
                        currentState.mitigationId,
                        0,
                        0
                      );
                    }}
                    className={`flex-1 py-1.5 rounded border-2 border-black font-black text-xs ${
                      currentState.impact === val
                        ? 'bg-rose-600 text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                        : 'bg-white hover:bg-rose-100'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* CAPA Remediation Action Selector */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
              <span>🛠️ Select CAPA (Corrective Action Plan) Mitigation Strategy:</span>
            </h4>

            <div className="grid grid-cols-1 gap-3">
              {activeRisk.mitigationOptions.map((opt) => {
                const isSelected = currentState.mitigationId === opt.id;

                return (
                  <motion.div
                    key={opt.id}
                    onClick={() => handleMitigationSelect(opt)}
                    className={`p-4 rounded-xl border-3 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-yellow-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] ring-2 ring-black'
                        : 'bg-zinc-50 hover:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border border-black ${
                        opt.type === 'Pre-Onboarding Blocker' ? 'bg-rose-500 text-white' : 'bg-amber-400 text-black'
                      }`}>
                        {opt.type}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-zinc-600">
                        Sec: +{opt.securityImpact}% | Vel: {opt.velocityImpact}%
                      </span>
                    </div>

                    <h5 className="font-black text-xs uppercase text-black mb-1">
                      {opt.label}
                    </h5>

                    <p className="text-xs font-medium text-zinc-800">
                      {opt.explanation}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
