import React, { useState } from 'react';
import { ScenarioModule, ScenarioStage, DialogueChoice, DecisionHistoryItem, ModuleId } from '../types';
import { MODULE_1_SALES_PRESSURE } from '../data/scenariosModule1';
import { MODULE_2_RD_SPEED_TRAP } from '../data/scenariosModule2';
import { MODULE_4_EXECUTIVE_WAIVER } from '../data/scenariosModule4';
import { MODULE_5_AUDIT_AFTERMATH } from '../data/scenariosModule5';
import { soundFX } from '../utils/soundEffects';
import { highlightGRCTerms } from './GRCTermHighlighter';
import {
  GitBranch,
  CheckCircle2,
  XCircle,
  Lock,
  Eye,
  Info,
  Shield,
  Briefcase,
  Award,
  Users,
  Sparkles,
  ChevronRight,
  Filter,
  Layers,
  ArrowRight
} from 'lucide-react';

interface ScenarioTreeFlowchartProps {
  history: DecisionHistoryItem[];
  currentModuleId?: ModuleId;
  onSelectStageChoice?: (stageId: string, choiceId: string) => void;
}

const ALL_SCENARIOS: ScenarioModule[] = [
  MODULE_1_SALES_PRESSURE,
  MODULE_2_RD_SPEED_TRAP,
  MODULE_4_EXECUTIVE_WAIVER,
  MODULE_5_AUDIT_AFTERMATH
];

export const ScenarioTreeFlowchart: React.FC<ScenarioTreeFlowchartProps> = ({
  history,
  currentModuleId
}) => {
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'taken' | 'missed'>('all');
  const [inspectedChoice, setInspectedChoice] = useState<{
    choice: DialogueChoice;
    stage: ScenarioStage;
    module: ScenarioModule;
    status: 'taken' | 'missed' | 'unreached';
    historyItem?: DecisionHistoryItem;
  } | null>(null);

  // Map choices made in decisionHistory for fast lookup
  const takenChoiceIds = new Set(history.map((h) => h.choiceId));
  const visitedStageIds = new Set(history.map((h) => h.stageId));

  // Determine approach breakdown
  const approachCounts = history.reduce(
    (acc, item) => {
      acc[item.approachType] = (acc[item.approachType] || 0) + 1;
      return acc;
    },
    { diplomatic: 0, strict: 0, capitulating: 0, innovative: 0 } as Record<string, number>
  );

  // Calculate total choices available across all scenarios
  let totalAvailableChoices = 0;
  ALL_SCENARIOS.forEach((mod) => {
    Object.values(mod.stages).forEach((stg) => {
      totalAvailableChoices += stg.choices.length;
    });
  });

  const choicesTakenCount = history.length;
  const explorationPercentage = Math.round((choicesTakenCount / totalAvailableChoices) * 100) || 0;

  const filteredModules = ALL_SCENARIOS.filter((mod) => {
    if (selectedModuleFilter === 'all') return true;
    return mod.id === selectedModuleFilter;
  });

  const getApproachBadge = (approach: DialogueChoice['approachType']) => {
    switch (approach) {
      case 'diplomatic':
        return { label: 'Strategic Diplomat', color: 'bg-emerald-400 text-black border-black' };
      case 'strict':
        return { label: 'Hardline Blocker', color: 'bg-red-500 text-white border-black' };
      case 'capitulating':
        return { label: 'Rubber Stamper', color: 'bg-amber-400 text-black border-black' };
      case 'innovative':
        return { label: 'Value Architect', color: 'bg-cyan-400 text-black border-black' };
      default:
        return { label: approach, color: 'bg-zinc-200 text-black border-black' };
    }
  };

  return (
    <div className="bg-zinc-950 border-4 border-black p-5 shadow-[8px_8px_0px_#000] text-white my-6">
      {/* Flowchart Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-zinc-800 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-yellow-300 text-black border-2 border-black shadow-[2px_2px_0px_#000]">
            <GitBranch className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-lg uppercase text-yellow-300 tracking-tight">
                SCENARIO DECISION TREE & BRANCHING FLOWCHART
              </h3>
              <span className="bg-emerald-400 text-black text-[10px] font-black px-2 py-0.5 border border-black uppercase">
                GRC TRACEABILITY MAP
              </span>
            </div>
            <p className="text-xs font-semibold text-zinc-400">
              Visualizes taken pathways vs. missed branching choices across all GRC simulation scenarios.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Module Filter */}
          <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-700 p-1">
            <span className="text-[10px] font-black text-zinc-400 uppercase px-1">Scenario:</span>
            <select
              value={selectedModuleFilter}
              onChange={(e) => {
                soundFX.playSound('CLICK');
                setSelectedModuleFilter(e.target.value);
              }}
              className="bg-zinc-950 text-yellow-300 text-xs font-black p-1 border border-zinc-700 uppercase focus:outline-none"
            >
              <option value="all">ALL SCENARIOS</option>
              <option value="module1">M1: Mega-Deal Sales</option>
              <option value="module2">M2: R&D Speed Trap</option>
              <option value="module4">M4: Executive Waiver</option>
              <option value="module5">M5: Audit Aftermath</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-700 p-1 text-[10px] font-black uppercase">
            {[
              { id: 'all', label: 'ALL BRANCHES' },
              { id: 'taken', label: 'PATH TAKEN' },
              { id: 'missed', label: 'MISSED BRANCHES' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setSelectedStatusFilter(btn.id as any);
                }}
                className={`px-2 py-1 border border-black transition-colors ${
                  selectedStatusFilter === btn.id
                    ? 'bg-yellow-300 text-black font-extrabold'
                    : 'bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exploration Metrics Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-900 p-3.5 border-2 border-zinc-800 mb-6 shadow-[4px_4px_0px_#000]">
        <div>
          <span className="text-[10px] font-black uppercase text-zinc-400 block">TREE EXPLORATION COVERAGE</span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-yellow-300">{explorationPercentage}%</span>
            <span className="text-[10px] text-zinc-400 font-bold">({choicesTakenCount} / {totalAvailableChoices} choices)</span>
          </div>
        </div>

        <div>
          <span className="text-[10px] font-black uppercase text-zinc-400 block">STRATEGIC DIPLOMAT</span>
          <span className="text-xl font-black text-emerald-400">{approachCounts.diplomatic} choices</span>
        </div>

        <div>
          <span className="text-[10px] font-black uppercase text-zinc-400 block">HARDLINE BLOCKER</span>
          <span className="text-xl font-black text-red-400">{approachCounts.strict} choices</span>
        </div>

        <div>
          <span className="text-[10px] font-black uppercase text-zinc-400 block">RUBBER STAMPER / VALUE ARCHITECT</span>
          <span className="text-xl font-black text-cyan-400">
            {approachCounts.capitulating} / {approachCounts.innovative}
          </span>
        </div>
      </div>

      {/* Main Flowchart Modules Container */}
      <div className="space-y-8">
        {filteredModules.map((module) => {
          const stagesList = Object.values(module.stages);

          return (
            <div
              key={module.id}
              className="bg-zinc-900/90 border-3 border-black p-4 shadow-[6px_6px_0px_#000] relative"
            >
              {/* Module Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-zinc-800 mb-5">
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-300 text-black font-black text-xs px-2.5 py-1 border border-black uppercase shadow-[2px_2px_0px_#000]">
                    {module.shortName}
                  </span>
                  <h4 className="font-black text-base text-white uppercase">{module.title}</h4>
                </div>
                <span className="text-xs font-bold text-zinc-400 italic">{module.subtitle}</span>
              </div>

              {/* Stages Visual Tree Flow */}
              <div className="space-y-6 relative">
                {stagesList.map((stage, stageIndex) => {
                  const isStageVisited = visitedStageIds.has(stage.id);
                  const stageHistoryItem = history.find((h) => h.stageId === stage.id);

                  return (
                    <div key={stage.id} className="relative pl-4 border-l-4 border-zinc-700">
                      {/* Vertical Connector Line */}
                      {stageIndex < stagesList.length - 1 && (
                        <div className="absolute top-8 bottom-0 -left-[18px] w-1 bg-yellow-300/40" />
                      )}

                      {/* Stage Node Box */}
                      <div className="bg-zinc-950 border-2 border-zinc-700 p-3 mb-3 flex flex-wrap items-center justify-between gap-2 shadow-[2px_2px_0px_#000]">
                        <div className="flex items-center gap-2">
                          <span
                            className={`p-1.5 border border-black font-black text-xs ${
                              isStageVisited ? 'bg-yellow-300 text-black' : 'bg-zinc-800 text-zinc-500'
                            }`}
                          >
                            STEP {stageIndex + 1}
                          </span>
                          <div>
                            <span className="text-[10px] font-black uppercase text-zinc-400 block">
                              {stage.chapterTitle}
                            </span>
                            <span className="text-xs font-black text-yellow-300">{stage.panelSubtitle}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-black uppercase">
                          {isStageVisited ? (
                            <span className="bg-emerald-500 text-white px-2 py-0.5 border border-black flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>DECISION COMPLETED</span>
                            </span>
                          ) : (
                            <span className="bg-zinc-800 text-zinc-400 px-2 py-0.5 border border-black flex items-center gap-1">
                              <Lock className="w-3 h-3" />
                              <span>UNREACHED STAGE</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Dialogue Choice Branch Cards Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {stage.choices.map((choice) => {
                          const isChoiceTaken = takenChoiceIds.has(choice.id);
                          const isMissedBranch = isStageVisited && !isChoiceTaken;
                          const isUnreached = !isStageVisited;

                          // Filter based on user selection
                          if (selectedStatusFilter === 'taken' && !isChoiceTaken) return null;
                          if (selectedStatusFilter === 'missed' && !isMissedBranch) return null;

                          const approachInfo = getApproachBadge(choice.approachType);

                          return (
                            <div
                              key={choice.id}
                              onClick={() => {
                                soundFX.playSound('CLICK');
                                setInspectedChoice({
                                  choice,
                                  stage,
                                  module,
                                  status: isChoiceTaken ? 'taken' : isMissedBranch ? 'missed' : 'unreached',
                                  historyItem: isChoiceTaken ? stageHistoryItem : undefined
                                });
                              }}
                              className={`p-3 border-3 border-black cursor-pointer transition-all relative flex flex-col justify-between shadow-[4px_4px_0px_#000] ${
                                isChoiceTaken
                                  ? 'bg-gradient-to-br from-yellow-300/20 via-zinc-900 to-emerald-950 border-yellow-300 ring-2 ring-yellow-300/60'
                                  : isMissedBranch
                                  ? 'bg-zinc-900/80 border-amber-600/60 hover:border-amber-400 border-dashed'
                                  : 'bg-zinc-950/60 border-zinc-800 opacity-60 hover:opacity-100'
                              }`}
                            >
                              <div>
                                {/* Status Header Badge */}
                                <div className="flex items-center justify-between gap-1 mb-2">
                                  {isChoiceTaken ? (
                                    <span className="bg-yellow-300 text-black font-black text-[9px] px-2 py-0.5 border border-black uppercase flex items-center gap-1 shadow-[1px_1px_0px_#000]">
                                      <CheckCircle2 className="w-3 h-3 text-black" />
                                      <span>PATH TAKEN</span>
                                    </span>
                                  ) : isMissedBranch ? (
                                    <span className="bg-amber-500/20 text-amber-400 font-black text-[9px] px-2 py-0.5 border border-amber-500/60 uppercase flex items-center gap-1">
                                      <Eye className="w-3 h-3" />
                                      <span>MISSED BRANCH</span>
                                    </span>
                                  ) : (
                                    <span className="bg-zinc-800 text-zinc-400 font-black text-[9px] px-2 py-0.5 border border-zinc-700 uppercase flex items-center gap-1">
                                      <Lock className="w-3 h-3" />
                                      <span>LOCKED BRANCH</span>
                                    </span>
                                  )}

                                  <span className={`text-[9px] font-black px-1.5 py-0.5 border ${approachInfo.color}`}>
                                    {approachInfo.label}
                                  </span>
                                </div>

                                {/* Choice Text Snippet */}
                                <p className="text-xs font-bold text-zinc-200 leading-snug line-clamp-3 mb-3">
                                  "{choice.text}"
                                </p>
                              </div>

                              {/* Impact Score Chips Footer */}
                              <div className="pt-2 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-1 text-[10px] font-black">
                                <div className="flex gap-1.5">
                                  <span
                                    className={
                                      choice.impact.securityScore >= 0
                                        ? 'text-emerald-400'
                                        : 'text-red-400'
                                    }
                                  >
                                    Sec: {choice.impact.securityScore > 0 ? '+' : ''}
                                    {choice.impact.securityScore}
                                  </span>
                                  <span
                                    className={
                                      choice.impact.businessScore >= 0
                                        ? 'text-emerald-400'
                                        : 'text-red-400'
                                    }
                                  >
                                    Biz: {choice.impact.businessScore > 0 ? '+' : ''}
                                    {choice.impact.businessScore}
                                  </span>
                                </div>

                                <span className="text-yellow-300 hover:underline flex items-center gap-0.5 text-[9px] uppercase">
                                  <span>INSPECT</span>
                                  <ChevronRight className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Choice Node Inspector Modal */}
      {inspectedChoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm pointer-events-auto">
          <div className="max-w-2xl w-full bg-zinc-950 border-4 border-yellow-300 shadow-[12px_12px_0px_#000] p-5 md:p-6 text-white relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b-2 border-zinc-800 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-yellow-300 text-black border border-black font-black">
                  <GitBranch className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-zinc-400 block">
                    {inspectedChoice.module.shortName} • {inspectedChoice.stage.chapterTitle}
                  </span>
                  <h3 className="font-black text-base text-yellow-300 uppercase">
                    BRANCH INSPECTOR & OUTCOME AUDIT
                  </h3>
                </div>
              </div>

              <button
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setInspectedChoice(null);
                }}
                className="px-2.5 py-1 bg-red-600 text-white font-black text-xs border border-black hover:bg-red-700 shadow-[1px_1px_0px_#000]"
              >
                CLOSE
              </button>
            </div>

            {/* Status Indicator */}
            <div className="mb-4">
              {inspectedChoice.status === 'taken' ? (
                <div className="bg-emerald-950/80 border-2 border-emerald-500 p-2.5 text-xs font-black text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>PATH TAKEN IN YOUR SIMULATION — Executed decision in your GRC audit trail.</span>
                </div>
              ) : inspectedChoice.status === 'missed' ? (
                <div className="bg-amber-950/80 border-2 border-amber-500 p-2.5 text-xs font-black text-amber-300 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>MISSED BRANCHING OPTION — Alternate path available in this scenario.</span>
                </div>
              ) : (
                <div className="bg-zinc-900 border-2 border-zinc-700 p-2.5 text-xs font-black text-zinc-400 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>UNREACHED SCENARIO BRANCH — Play further in scenario to unlock.</span>
                </div>
              )}
            </div>

            {/* Dialogue Choice Content */}
            <div className="bg-zinc-900 p-3.5 border-2 border-zinc-800 mb-4">
              <span className="text-[10px] font-black uppercase text-zinc-400 block mb-1">
                CHOICE & SUBTITLE:
              </span>
              <p className="font-extrabold text-sm text-yellow-300 leading-snug mb-2">
                "{highlightGRCTerms(inspectedChoice.choice.text)}"
              </p>
              {inspectedChoice.choice.subtitle && (
                <span className="text-xs font-bold text-zinc-400 italic">
                  {inspectedChoice.choice.subtitle}
                </span>
              )}
            </div>

            {/* Impact Metrics Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              <div className="bg-zinc-900 p-2 border border-zinc-800 text-center">
                <span className="text-[9px] font-black uppercase text-zinc-400 block">BUSINESS</span>
                <span
                  className={`font-black text-sm ${
                    inspectedChoice.choice.impact.businessScore >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {inspectedChoice.choice.impact.businessScore > 0 ? '+' : ''}
                  {inspectedChoice.choice.impact.businessScore}%
                </span>
              </div>

              <div className="bg-zinc-900 p-2 border border-zinc-800 text-center">
                <span className="text-[9px] font-black uppercase text-zinc-400 block">SECURITY</span>
                <span
                  className={`font-black text-sm ${
                    inspectedChoice.choice.impact.securityScore >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {inspectedChoice.choice.impact.securityScore > 0 ? '+' : ''}
                  {inspectedChoice.choice.impact.securityScore}%
                </span>
              </div>

              <div className="bg-zinc-900 p-2 border border-zinc-800 text-center">
                <span className="text-[9px] font-black uppercase text-zinc-400 block">AUDIT RIGOR</span>
                <span
                  className={`font-black text-sm ${
                    inspectedChoice.choice.impact.auditScore >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {inspectedChoice.choice.impact.auditScore > 0 ? '+' : ''}
                  {inspectedChoice.choice.impact.auditScore}%
                </span>
              </div>

              <div className="bg-zinc-900 p-2 border border-zinc-800 text-center">
                <span className="text-[9px] font-black uppercase text-zinc-400 block">TRUST</span>
                <span
                  className={`font-black text-sm ${
                    inspectedChoice.choice.impact.trustScore >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {inspectedChoice.choice.impact.trustScore > 0 ? '+' : ''}
                  {inspectedChoice.choice.impact.trustScore}%
                </span>
              </div>
            </div>

            {/* Scenario Feedback & Framework Note */}
            <div className="space-y-2 mb-4">
              <div className="bg-yellow-950/40 border border-yellow-600/50 p-3 text-xs font-bold text-yellow-200">
                <span className="font-black text-yellow-300 block uppercase mb-1">💬 Scenario Outcome Feedback:</span>
                <div>{highlightGRCTerms(inspectedChoice.choice.feedback)}</div>
              </div>

              <div className="bg-cyan-950/40 border border-cyan-600/50 p-3 text-xs font-bold text-cyan-200">
                <span className="font-black text-cyan-300 block uppercase mb-1">
                  📚 GRC Framework Guidance (NIST / ISO / ISACA):
                </span>
                <div>{highlightGRCTerms(inspectedChoice.choice.frameworkNote)}</div>
              </div>
            </div>

            <div className="text-right">
              <button
                onClick={() => {
                  soundFX.playSound('CLICK');
                  setInspectedChoice(null);
                }}
                className="bg-yellow-300 text-black font-black text-xs px-4 py-2 border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-yellow-400 uppercase"
              >
                CLOSE INSPECTOR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
