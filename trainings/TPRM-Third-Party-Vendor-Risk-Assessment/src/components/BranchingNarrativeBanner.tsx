import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BranchingNarrativeSummary } from '../data/branchingNarrative';
import { GitBranch, AlertTriangle, ShieldCheck, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { playComicSound } from '../utils/audio';

interface BranchingNarrativeBannerProps {
  summary: BranchingNarrativeSummary;
  audioEnabled: boolean;
  currentStage: 'module4' | 'module5' | 'reportCard';
}

export const BranchingNarrativeBanner: React.FC<BranchingNarrativeBannerProps> = ({
  summary,
  audioEnabled,
  currentStage,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Filter consequences relevant to the current stage
  const relevantConsequences = summary.consequences.filter((c) =>
    currentStage === 'reportCard' ? true : c.affectedModule === currentStage
  );

  return (
    <div className="bg-gradient-to-r from-amber-100 via-yellow-100 to-orange-100 rounded-2xl border-4 border-black p-4 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-3">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-black/10 pb-2">
        
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl border-2 border-black font-black text-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${summary.branchBadgeBg}`}>
            {summary.branchIcon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 font-mono font-black text-[10px] uppercase rounded border border-black shadow-[1px_1px_0_0_rgba(0,0,0,1)] ${summary.branchBadgeBg}`}>
                {summary.branchTitle}
              </span>
              <span className="font-mono font-black text-[10px] text-zinc-700 bg-white px-2 py-0.5 rounded border border-black">
                Difficulty: {summary.negotiationDifficultyModifier}
              </span>
            </div>
            <h3 className="font-black text-sm uppercase text-black mt-0.5">
              Branching Narrative System Active
            </h3>
          </div>
        </div>

        {/* Toggle Details Button */}
        {summary.consequences.length > 0 && (
          <button
            onClick={() => {
              playComicSound('pop', audioEnabled);
              setIsExpanded((prev) => !prev);
            }}
            className="px-3 py-1.5 bg-white hover:bg-yellow-200 text-black border-2 border-black rounded-lg font-black text-xs uppercase flex items-center gap-1.5 shadow-[2px_2px_0_0_rgba(0,0,0,1)] self-start sm:self-auto"
          >
            <GitBranch size={16} />
            <span>{isExpanded ? 'Hide Consequence Tree' : `View Consequence Effects (${relevantConsequences.length})`}</span>
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        )}
      </div>

      {/* Narrative Summary Text */}
      <div className="text-xs font-bold text-black leading-relaxed flex items-start gap-2 bg-white/80 p-2.5 rounded-xl border-2 border-black">
        <Sparkles size={18} className="text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span>{summary.summaryText}</span>
          {summary.overallAcceptanceProbabilityBonus !== 0 && (
            <span className={`ml-1 font-mono font-black px-1.5 py-0.2 rounded ${summary.overallAcceptanceProbabilityBonus > 0 ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'}`}>
              DPA Acceptance Rate: {summary.overallAcceptanceProbabilityBonus > 0 ? `+${summary.overallAcceptanceProbabilityBonus}%` : `${summary.overallAcceptanceProbabilityBonus}%`}
            </span>
          )}
        </div>
      </div>

      {/* Expanded Consequence Cards */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-2 pt-2 border-t-2 border-black/10 overflow-hidden"
          >
            <div className="font-mono font-black text-[10px] uppercase text-zinc-600 tracking-wider">
              ⚡ DIRECT CONSEQUENCES FROM MODULE 01 SELECTIONS:
            </div>

            {relevantConsequences.length === 0 ? (
              <div className="text-xs text-zinc-500 italic bg-white/60 p-2 rounded-lg border border-dashed border-black">
                No specific branching overrides triggered for this stage yet. Audit decisions made in Module 1 will update this tree.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {relevantConsequences.map((c) => (
                  <div
                    key={c.id}
                    className={`p-3 rounded-xl border-2 border-black text-xs space-y-1.5 shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${
                      c.isNegativeEffect ? 'bg-rose-50 text-rose-950' : 'bg-emerald-50 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-black text-[10px] uppercase bg-black text-white px-1.5 py-0.2 rounded">
                        From: {c.sourceItemTitle}
                      </span>
                      <span
                        className={`font-black text-[10px] uppercase px-1.5 py-0.2 rounded border ${
                          c.isNegativeEffect
                            ? 'bg-rose-500 text-white border-black'
                            : 'bg-emerald-500 text-white border-black'
                        }`}
                      >
                        {c.decisionType}
                      </span>
                    </div>

                    <div className="font-black text-xs text-black">
                      Target: {c.affectedTargetTitle}
                    </div>

                    <p className="text-[11px] font-bold text-zinc-800 leading-snug">
                      "{c.narrativeEffect}"
                    </p>

                    <div className="font-mono font-bold text-[10px] bg-white/90 p-1.5 rounded border border-black flex items-center gap-1">
                      {c.isNegativeEffect ? (
                        <AlertTriangle size={14} className="text-rose-600 shrink-0" />
                      ) : (
                        <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                      )}
                      <span>{c.gameplayModifierText}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
