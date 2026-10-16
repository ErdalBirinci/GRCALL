import React, { useState } from 'react';
import { UserProgress } from '../types';
import {
  DECISION_NODES,
  DecisionNode,
  DecisionOption,
  calculateDecisionMetrics
} from '../data/decisionTree';
import { CHARACTERS } from '../data/characters';
import {
  GitFork,
  X,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Play,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Info
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  progress: UserProgress;
  onClose: () => void;
  onMakeDecision: (decisionId: string, optionId: string) => void;
  onResetDecisions: () => void;
  onJumpToEpisode: (episodeId: number) => void;
}

export const DecisionTreeModal: React.FC<Props> = ({
  isOpen,
  progress,
  onClose,
  onMakeDecision,
  onResetDecisions,
  onJumpToEpisode
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'optimal' | 'warnings'>('all');

  if (!isOpen) return null;

  const userDecisions = progress.userDecisions || {};
  const metrics = calculateDecisionMetrics(userDecisions);

  const filteredNodes = DECISION_NODES.filter(node => {
    const chosenOptId = userDecisions[node.id] || node.defaultOptionId;
    const chosenOpt = node.options.find(o => o.id === chosenOptId) || node.options[0];

    if (activeFilter === 'optimal') return chosenOpt.complianceImpact === 'optimal';
    if (activeFilter === 'warnings') return chosenOpt.complianceImpact === 'suboptimal' || chosenOpt.complianceImpact === 'critical_failure';
    return true;
  });

  const getImpactBadge = (impact: DecisionOption['complianceImpact']) => {
    switch (impact) {
      case 'optimal':
        return {
          label: 'OPTIMAL COMPLIANCE',
          bg: 'bg-emerald-400 text-black border-black',
          icon: <CheckCircle2 className="w-3.5 h-3.5" />
        };
      case 'acceptable':
        return {
          label: 'ACCEPTABLE PATH',
          bg: 'bg-yellow-300 text-black border-black',
          icon: <Sparkles className="w-3.5 h-3.5" />
        };
      case 'suboptimal':
        return {
          label: 'AUDIT DELAY WARNING',
          bg: 'bg-amber-400 text-black border-black',
          icon: <Clock className="w-3.5 h-3.5" />
        };
      case 'critical_failure':
        return {
          label: 'CRITICAL AUDIT FINDING',
          bg: 'bg-rose-500 text-white border-black',
          icon: <AlertTriangle className="w-3.5 h-3.5" />
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm font-sans animate-fade-in">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        
        {/* MODAL HEADER */}
        <div className="bg-black text-white p-4 sm:p-5 border-b-4 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 text-black p-3 rounded-xl border-2 border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
              <GitFork className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-yellow-300 uppercase tracking-wide leading-none">
                  COMPLIANCE DECISION TREE
                </h2>
                <span className="bg-rose-600 text-white font-mono text-[10px] px-2 py-0.5 rounded font-extrabold uppercase border border-white">
                  BRANCHING NARRATIVE
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium mt-1">
                Visualizing Security Decision Consequences & Mission Trajectory across Chapters
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="self-end sm:self-auto p-2 bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl border-2 border-black font-extrabold shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-transform active:translate-y-0.5"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* METRICS & HEALTH BANNER */}
        <div className="bg-amber-200 border-b-3 border-black p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold text-slate-900">
          <div className="bg-white/90 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-600 uppercase block">
                MISSION HEALTH
              </span>
              <span className="font-display font-extrabold text-base text-slate-900">
                {metrics.healthPercentage}% OPTIMAL
              </span>
            </div>
          </div>

          <div className="bg-white/90 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Clock className="w-6 h-6 text-amber-600 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-600 uppercase block">
                AUDIT DELAY IMPACT
              </span>
              <span className="font-display font-extrabold text-base text-slate-900">
                +{metrics.totalDelayDays} DAYS
              </span>
            </div>
          </div>

          <div className="bg-white/90 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-600 uppercase block">
                DECISION SCORE BONUS
              </span>
              <span className="font-display font-extrabold text-base text-slate-900">
                +{metrics.totalBonus} PTS
              </span>
            </div>
          </div>

          <div className="bg-white/90 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <GitFork className="w-6 h-6 text-rose-600 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-600 uppercase block">
                DECISIONS MADE
              </span>
              <span className="font-display font-extrabold text-base text-slate-900">
                {metrics.decidedNodesCount} / {metrics.totalNodes} NODES
              </span>
            </div>
          </div>
        </div>

        {/* CONTROLS & FILTER BAR */}
        <div className="bg-amber-50 p-3 sm:p-4 border-b-3 border-black flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-700 font-bold mr-1">Filter Nodes:</span>
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1 rounded-lg border-2 border-black text-xs font-bold transition-all ${
                activeFilter === 'all'
                  ? 'bg-black text-yellow-300 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-white text-slate-900 hover:bg-yellow-100'
              }`}
            >
              All Decisions ({DECISION_NODES.length})
            </button>
            <button
              onClick={() => setActiveFilter('optimal')}
              className={`px-3 py-1 rounded-lg border-2 border-black text-xs font-bold transition-all ${
                activeFilter === 'optimal'
                  ? 'bg-black text-yellow-300 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-white text-slate-900 hover:bg-yellow-100'
              }`}
            >
              ✅ Optimal Paths
            </button>
            <button
              onClick={() => setActiveFilter('warnings')}
              className={`px-3 py-1 rounded-lg border-2 border-black text-xs font-bold transition-all ${
                activeFilter === 'warnings'
                  ? 'bg-black text-yellow-300 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-white text-slate-900 hover:bg-yellow-100'
              }`}
            >
              ⚠️ Audit Warnings & Delays
            </button>
          </div>

          <button
            onClick={onResetDecisions}
            className="text-xs bg-white hover:bg-rose-100 text-rose-700 font-bold px-2.5 py-1 rounded-lg border-2 border-black flex items-center gap-1 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Decisions
          </button>
        </div>

        {/* DECISION TREE FLOW CONTAINER */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-amber-100/60 custom-scrollbar">
          <div className="relative space-y-6">
            {/* VERTICAL TREE CONNECTOR LINE */}
            <div className="absolute left-6 sm:left-8 top-6 bottom-6 w-1 bg-black/40 z-0 border-r border-amber-300" />

            {filteredNodes.map((node, index) => {
              const chosenOptId = userDecisions[node.id] || node.defaultOptionId;
              const chosenOpt = node.options.find(o => o.id === chosenOptId) || node.options[0];
              const isDecided = Boolean(userDecisions[node.id]);
              const character = CHARACTERS[node.speakerId];
              const impact = getImpactBadge(chosenOpt.complianceImpact);
              const isSelectedForEdit = selectedNodeId === node.id;

              return (
                <div key={node.id} className="relative z-10 pl-12 sm:pl-16 space-y-3">
                  {/* NODE NODE NUMBER BADGE ON CONNECTOR LINE */}
                  <div className="absolute left-3 sm:left-5 top-4 -translate-x-1/2 w-8 h-8 rounded-full bg-yellow-400 border-2 border-black flex items-center justify-center font-mono font-extrabold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {node.episodeId}
                  </div>

                  {/* MAIN DECISION CARD */}
                  <div className="bg-white rounded-2xl border-3 border-black p-4 sm:p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
                    {/* NODE HEADER ROW */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="bg-black text-yellow-300 font-mono text-xs px-2.5 py-0.5 rounded font-extrabold">
                          CHAPTER {node.episodeId}
                        </span>
                        <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 leading-tight">
                          {node.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-md border flex items-center gap-1 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${impact.bg}`}>
                          {impact.icon} {impact.label}
                        </span>

                        <button
                          onClick={() => onJumpToEpisode(node.episodeId)}
                          className="bg-sky-200 hover:bg-sky-300 text-black text-xs font-bold px-2.5 py-1 rounded-md border border-black flex items-center gap-1 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                          title="Jump to story panel"
                        >
                          <Play className="w-3 h-3 fill-black" /> Story
                        </button>
                      </div>
                    </div>

                    {/* DILEMMA & CHARACTER SPEECH */}
                    <div className="bg-amber-50 p-3 rounded-xl border-2 border-black flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full border-2 border-black bg-white p-0.5 shrink-0">
                        <div
                          dangerouslySetInnerHTML={{ __html: character?.avatarSvg || '' }}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-display font-bold text-xs text-slate-900 block">
                          {character?.name} ({node.subtitle}):
                        </span>
                        <p className="text-xs text-slate-800 font-medium">
                          "{node.dilemma}"
                        </p>
                      </div>
                    </div>

                    {/* CHOSEN BRANCH RESULT CARD */}
                    <div className="bg-slate-900 text-white rounded-xl p-3.5 border-2 border-black space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-comic text-yellow-300 font-bold uppercase tracking-wider flex items-center gap-1">
                          ⚡ ACTIVE CHOICE BRANCH:
                        </span>
                        <span className="font-mono text-amber-300 font-extrabold">
                          +{chosenOpt.scoreBonus} PTS | {chosenOpt.timeImpactDays > 0 ? `+${chosenOpt.timeImpactDays} Days Delay` : 'Zero Delay'}
                        </span>
                      </div>

                      <h4 className="font-sans font-extrabold text-sm text-white">
                        🔹 {chosenOpt.label}
                      </h4>

                      <div className="bg-black/80 rounded-lg p-2.5 border border-slate-700 space-y-1">
                        <span className="font-display font-bold text-xs text-yellow-300 block">
                          {chosenOpt.consequenceTitle}
                        </span>
                        <p className="text-xs text-slate-300 font-medium leading-relaxed">
                          {chosenOpt.consequenceDetails}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-slate-400">
                        <span>Ref: {chosenOpt.nistRef}</span>
                        <button
                          onClick={() => setSelectedNodeId(isSelectedForEdit ? null : node.id)}
                          className="text-yellow-300 hover:underline font-bold flex items-center gap-1"
                        >
                          {isSelectedForEdit ? 'Hide Alternative Branches' : 'Explore Alternative Choices ▾'}
                        </button>
                      </div>
                    </div>

                    {/* ALTERNATIVE BRANCH SELECTION DRAWER */}
                    {isSelectedForEdit && (
                      <div className="bg-amber-200 border-2 border-black p-3.5 rounded-xl space-y-3 animate-fade-in">
                        <h4 className="font-display font-bold text-sm text-slate-900 flex items-center gap-1.5 uppercase">
                          <GitFork className="w-4 h-4 text-rose-600" /> TEST ALTERNATIVE BRANCHES FOR THIS DECISION:
                        </h4>

                        <div className="grid grid-cols-1 gap-2">
                          {node.options.map((option) => {
                            const isCurrent = option.id === chosenOpt.id;
                            const optImpact = getImpactBadge(option.complianceImpact);

                            return (
                              <div
                                key={option.id}
                                onClick={() => onMakeDecision(node.id, option.id)}
                                className={`p-3 rounded-lg border-2 border-black cursor-pointer transition-all space-y-1.5 ${
                                  isCurrent
                                    ? 'bg-yellow-300 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                                    : 'bg-white hover:bg-yellow-50 text-slate-900'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-xs font-sans">
                                    {isCurrent ? '✔ ACTIVE: ' : '👉 '} {option.label}
                                  </span>
                                  <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded border ${optImpact.bg}`}>
                                    {optImpact.label}
                                  </span>
                                </div>

                                <p className="text-xs text-slate-800 font-medium">
                                  {option.summary}
                                </p>

                                <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-700 pt-1 border-t border-black/10">
                                  <span>Impact: {option.consequenceTitle}</span>
                                  <span>Score: +{option.scoreBonus} PTS | Delay: +{option.timeImpactDays}d</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MODAL FOOTER */}
        <div className="bg-amber-200 border-t-4 border-black p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-900">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-slate-800" />
            <span>Changing decision options dynamically updates your overall FedRAMP Mission Health and Security Score!</span>
          </div>

          <button
            onClick={onClose}
            className="comic-btn bg-black text-yellow-300 px-5 py-2 rounded-xl font-comic text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            CLOSE DECISION TREE
          </button>
        </div>

      </div>
    </div>
  );
};
