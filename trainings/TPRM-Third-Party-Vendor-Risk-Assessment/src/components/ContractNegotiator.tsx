import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck, AlertTriangle } from 'lucide-react';
import { DialogueLine, GameState } from '../types';
import { evaluateBranchingNarrative } from '../data/branchingNarrative';
import { BranchingNarrativeBanner } from './BranchingNarrativeBanner';
import { ComicPanel } from './ComicPanel';
import { playComicSound } from '../utils/audio';

interface ContractNegotiatorProps {
  gameState: GameState;
  m5ClauseChoices: Record<string, string>;
  onNegotiateClause: (clauseId: string, optionId: string, secDelta: number, velDelta: number) => void;
  onCompleteModule: () => void;
  audioEnabled: boolean;
}

export const ContractNegotiator: React.FC<ContractNegotiatorProps> = ({
  gameState,
  m5ClauseChoices,
  onNegotiateClause,
  onCompleteModule,
  audioEnabled,
}) => {
  const branchSummary = evaluateBranchingNarrative(gameState);
  const activeClausesList = branchSummary.m5ClauseOverrides;

  const [selectedClauseId, setSelectedClauseId] = useState<string>(activeClausesList[0].id);

  const activeClause = activeClausesList.find((c) => c.id === selectedClauseId) || activeClausesList[0];
  const chosenOptionId = m5ClauseChoices[activeClause.id];
  const chosenOption = activeClause.counterOptions.find((o) => o.id === chosenOptionId);

  const completedCount = Object.keys(m5ClauseChoices).length;
  const totalCount = activeClausesList.length;

  const handleSelectClauseOption = (option: typeof activeClause.counterOptions[0]) => {
    playComicSound('pop', audioEnabled);
    onNegotiateClause(activeClause.id, option.id, option.securityImpact, option.velocityImpact);

    // Auto navigate to next clause
    const nextUncompleted = activeClausesList.find((c) => c.id !== activeClause.id && !m5ClauseChoices[c.id]);
    if (nextUncompleted) {
      setSelectedClauseId(nextUncompleted.id);
    }
  };

  const getIntroDialogue = (): DialogueLine => {
    if (completedCount >= totalCount) {
      return {
        characterId: 'arthur',
        text: "Well played, Alex! Your team drives a tough bargain, but we agree to your ironclad DPA and Security Annex terms. The contract is executed—welcome onboard AuraCloud AI!",
        expression: 'pleased',
        soundFx: 'fanfare',
        badgeText: 'DPA NEGOTIATION COMPLETE!',
      };
    }
    return {
      characterId: 'marcus',
      text: "Alex! Procurement and Legal are in the final negotiation room with Arthur Pendelton. We need ironclad DPA clauses—24-hour breach notice, 30-day subprocessor veto, and NIST 800-88 deletion certs. Finalize the contract terms!",
      expression: 'confident',
      soundFx: 'page',
      badgeText: 'MODULE 05: DPA & SECURITY ANNEX NEGOTIATION',
    };
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Panel */}
      <ComicPanel dialogue={getIntroDialogue()} title="Module 5: Data Processing Addendum (DPA) & Security Annex Negotiation Board">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border-2 border-black">
          <div className="flex items-center gap-2">
            <span className="font-black text-xs uppercase bg-black text-yellow-300 px-2 py-1 rounded">
              Clauses Negotiated: {completedCount} / {totalCount}
            </span>
            <span className="text-xs font-bold text-zinc-600">
              Select counter-proposals to lock in ironclad legal security safeguards!
            </span>
          </div>

          {completedCount >= totalCount && (
            <button
              onClick={() => {
                playComicSound('fanfare', audioEnabled);
                onCompleteModule();
              }}
              className="px-4 py-2 bg-purple-600 text-white font-black text-xs uppercase rounded-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-purple-700 flex items-center gap-2 animate-bounce"
            >
              <span>Generate TPRM Analyst Performance Report</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </ComicPanel>

      {/* Branching Narrative Consequence Banner */}
      <BranchingNarrativeBanner
        summary={branchSummary}
        audioEnabled={audioEnabled}
        currentStage="module5"
      />

      {/* Main Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Clause Register Tabs */}
        <div className="lg:col-span-4 bg-white rounded-2xl border-4 border-black p-4 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-3">
          <div className="border-b-2 border-black/10 pb-2">
            <h3 className="font-black text-xs uppercase text-black flex items-center gap-1.5">
              📜 DPA Legal Register
            </h3>
          </div>

          <div className="space-y-2">
            {activeClausesList.map((clause) => {
              const isSelected = clause.id === selectedClauseId;
              const isNegotiated = !!m5ClauseChoices[clause.id];

              return (
                <div
                  key={clause.id}
                  onClick={() => {
                    playComicSound('click', audioEnabled);
                    setSelectedClauseId(clause.id);
                  }}
                  className={`p-3 rounded-xl border-2 border-black cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-yellow-300 shadow-[3px_3px_0_0_rgba(0,0,0,1)]'
                      : 'bg-zinc-50 hover:bg-yellow-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-black uppercase bg-black text-white px-1.5 py-0.2 rounded">
                      {clause.category}
                    </span>
                    {isNegotiated && <CheckCircle2 size={16} className="text-emerald-600" />}
                  </div>
                  <div className="text-xs font-black text-black leading-snug">
                    {clause.clauseName}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Clause Negotiation Room */}
        <div className="lg:col-span-8 bg-white rounded-2xl border-4 border-black p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4">
          
          {/* Vendor Proposed Clause Box */}
          <div className="bg-amber-50 p-4 rounded-xl border-3 border-black space-y-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
            <span className="px-2.5 py-1 bg-black text-yellow-300 font-mono font-black text-xs uppercase rounded">
              Vendor Proposed Wording
            </span>
            <h3 className="text-base sm:text-lg font-black text-black uppercase">
              {activeClause.clauseName}
            </h3>
            <div className="bg-white p-3 rounded-lg border-2 border-black text-xs font-mono text-zinc-900 font-bold leading-relaxed">
              "{activeClause.vendorProposedText}"
            </div>
          </div>

          {/* Enterprise Counter Options */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
              <span>⚖️ Select Enterprise Counter-Proposal Clause:</span>
            </h4>

            <div className="grid grid-cols-1 gap-3">
              {activeClause.counterOptions.map((opt) => {
                const isSelected = chosenOptionId === opt.id;

                return (
                  <motion.div
                    key={opt.id}
                    onClick={() => handleSelectClauseOption(opt)}
                    className={`p-4 rounded-xl border-3 border-black cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-yellow-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] ring-2 ring-black'
                        : 'bg-zinc-50 hover:bg-yellow-100 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border border-black ${
                        opt.strictnessLevel === 'Ironclad Enterprise' ? 'bg-purple-600 text-white' : 'bg-blue-500 text-white'
                      }`}>
                        {opt.strictnessLevel}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-zinc-700">
                        Vendor Acceptance Prob: {opt.vendorAcceptanceProbability}%
                      </span>
                    </div>

                    <h5 className="font-black text-xs uppercase text-black mb-1">
                      {opt.optionLabel}
                    </h5>

                    <p className="text-xs font-mono font-bold text-zinc-800 bg-white p-2.5 rounded-lg border border-zinc-300">
                      "{opt.clauseText}"
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Vendor Reaction Feedback Box */}
          {chosenOption && (
            <div className="bg-emerald-100 p-4 rounded-xl border-3 border-emerald-600 text-emerald-950 font-bold text-xs space-y-1 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              <div className="font-black uppercase flex items-center gap-1">
                <ShieldCheck size={18} className="text-emerald-700" />
                COUNTER-PARTY REACTION:
              </div>
              <p className="font-sans italic">{chosenOption.vendorReactionText}</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
