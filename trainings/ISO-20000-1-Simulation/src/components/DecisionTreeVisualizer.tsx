import React from 'react';
import { Chapter, ChoiceOption } from '../types';
import { GitBranch, CheckCircle2, AlertOctagon, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

interface Props {
  chapter: Chapter;
  selectedOptions: Record<string, ChoiceOption>;
  onResetChapterDecisions: () => void;
  onSelectOption: (panelId: string, option: ChoiceOption) => void;
}

export const DecisionTreeVisualizer: React.FC<Props> = ({
  chapter,
  selectedOptions,
  onResetChapterDecisions,
  onSelectOption,
}) => {
  const decisionPanels = chapter.panels.filter((p) => p.options && p.options.length > 0);
  const totalDecisions = decisionPanels.length;
  const choicesMadeCount = decisionPanels.filter((p) => selectedOptions[p.id]).length;

  // Calculate chapter path rating
  const correctChoices = decisionPanels.filter((p) => selectedOptions[p.id]?.isCorrect).length;
  const isMasterPath = totalDecisions > 0 && correctChoices === totalDecisions;
  const isHasFailures = decisionPanels.some((p) => selectedOptions[p.id] && !selectedOptions[p.id].isCorrect);

  return (
    <div className="bg-slate-900 border-4 border-black text-white rounded-2xl p-5 shadow-pop-lg my-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b-2 border-slate-700 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-400 p-2 rounded-xl text-black border-2 border-black">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-base md:text-lg text-yellow-400 uppercase tracking-wide">
              Branching Narrative Pathway: Chapter {chapter.id}
            </h3>
            <p className="text-xs text-slate-300 font-medium">
              Simulation decisions shape TechCorp's SMS Health and operational outcomes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {choicesMadeCount > 0 && (
            <button
              onClick={onResetChapterDecisions}
              className="bg-red-500 hover:bg-red-400 text-white font-black text-xs border-2 border-black px-3 py-1.5 rounded-lg shadow-pop-sm transition-transform active:translate-y-0.5"
            >
              Reset Chapter Branches
            </button>
          )}
          <span className="bg-slate-800 text-yellow-300 border border-slate-600 font-bold text-xs px-3 py-1.5 rounded-lg">
            {choicesMadeCount} / {totalDecisions} Decision Nodes Decided
          </span>
        </div>
      </div>

      {/* Path Status Rating Banner */}
      {choicesMadeCount > 0 && (
        <div
          className={`p-3.5 rounded-xl border-2 mb-4 flex items-center justify-between font-bold text-xs md:text-sm ${
            isMasterPath
              ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300'
              : isHasFailures
              ? 'bg-amber-950/80 border-amber-400 text-amber-300'
              : 'bg-blue-950/80 border-blue-400 text-blue-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {isMasterPath ? (
              <Sparkles className="w-5 h-5 text-yellow-400 animate-spin" />
            ) : isHasFailures ? (
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-blue-400" />
            )}
            <span>
              {isMasterPath
                ? '🏆 GOLD COMPLIANCE BRANCH: Perfect ISO 20000-1 Execution! Maximum SMS Health Achieved!'
                : isHasFailures
                ? '⚠️ AT-RISK SIMULATION BRANCH: Non-conformities detected in decision flow!'
                : '⚡ IN PROGRESS: Complete all decision nodes to finalize chapter path rating.'}
            </span>
          </div>
        </div>
      )}

      {/* Decision Node Flow Map */}
      <div className="space-y-4">
        {decisionPanels.map((panel, idx) => {
          const selected = selectedOptions[panel.id];

          return (
            <div
              key={panel.id}
              className="bg-slate-800 border-2 border-slate-700 rounded-xl p-4 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-cyan-400">
                  Node {idx + 1}: {panel.isoClauseRef || `Decision ${panel.id}`}
                </span>
                {selected ? (
                  <span
                    className={`text-[11px] font-black px-2 py-0.5 rounded border ${
                      selected.isCorrect
                        ? 'bg-emerald-500 text-black border-emerald-300'
                        : 'bg-red-500 text-white border-red-300'
                    }`}
                  >
                    {selected.isCorrect ? '✅ COMPLIANT CHOICE' : '❌ DEFECT / RISK'}
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-slate-400 italic">
                    Pending Decision...
                  </span>
                )}
              </div>

              <p className="text-xs md:text-sm font-bold text-white mb-3">"{panel.text}"</p>

              {/* Branch Choice Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {panel.options?.map((opt) => {
                  const isChoiceMade = selected?.id === opt.id;
                  const isBranchSuccess = opt.branchOutcome?.consequenceLevel === 'success';

                  return (
                    <button
                      key={opt.id}
                      onClick={() => onSelectOption(panel.id, opt)}
                      className={`text-left p-3 rounded-lg border-2 text-xs transition-all flex flex-col justify-between ${
                        isChoiceMade
                          ? isChoiceMade && opt.isCorrect
                            ? 'bg-emerald-900/90 border-emerald-400 text-emerald-100 ring-2 ring-emerald-400'
                            : 'bg-red-900/90 border-red-400 text-red-100 ring-2 ring-red-400'
                          : 'bg-slate-900/80 hover:bg-slate-700 border-slate-600 text-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-extrabold flex items-center justify-between mb-1">
                          <span>{opt.text}</span>
                          {isChoiceMade && <ArrowRight className="w-3.5 h-3.5 text-yellow-300 shrink-0" />}
                        </div>
                        {opt.branchOutcome && (
                          <div className="text-[11px] text-slate-300 mt-1 italic">
                            ➔ {opt.branchOutcome.branchTitle}
                          </div>
                        )}
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-700/80 flex items-center justify-between text-[10px] font-mono">
                        <span className={opt.smsHealthImpact >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                          SMS: {opt.smsHealthImpact >= 0 ? `+${opt.smsHealthImpact}` : opt.smsHealthImpact}%
                        </span>
                        <span className={opt.auditReadinessImpact >= 0 ? 'text-cyan-400' : 'text-amber-400'}>
                          Audit: {opt.auditReadinessImpact >= 0 ? `+${opt.auditReadinessImpact}` : opt.auditReadinessImpact}%
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
