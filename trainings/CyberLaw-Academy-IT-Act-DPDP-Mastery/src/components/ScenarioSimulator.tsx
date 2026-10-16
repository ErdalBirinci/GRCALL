import React, { useState } from 'react';
import { INTERACTIVE_SCENARIOS } from '../data/trainingData';
import { Terminal, Shield, ArrowRight, RotateCcw, Award, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ScenarioSimulatorProps {
  onBackToHome: () => void;
  onAddXP: (xp: number) => void;
}

export const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({
  onBackToHome,
  onAddXP,
}) => {
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [complianceScore, setComplianceScore] = useState(100);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isStageSubmitted, setIsStageSubmitted] = useState(false);
  const [isScenarioFinished, setIsScenarioFinished] = useState(false);

  const scenario = INTERACTIVE_SCENARIOS[activeScenarioIndex];
  const stage = scenario.stages[currentStageIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isStageSubmitted) return;
    setSelectedOptionIndex(optionIndex);
    setIsStageSubmitted(true);

    const option = stage.options[optionIndex];
    setComplianceScore(prev => Math.max(0, Math.min(100, prev + option.complianceScoreDelta)));
  };

  const handleNextStage = () => {
    if (currentStageIndex < scenario.stages.length - 1) {
      setCurrentStageIndex(prev => prev + 1);
      setSelectedOptionIndex(null);
      setIsStageSubmitted(false);
    } else {
      setIsScenarioFinished(true);
      onAddXP(300);
    }
  };

  const handleRestart = () => {
    setCurrentStageIndex(0);
    setComplianceScore(100);
    setSelectedOptionIndex(null);
    setIsStageSubmitted(false);
    setIsScenarioFinished(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0_0_#000] flex items-center gap-2 hover:bg-amber-100 transition-colors text-sm"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="bg-emerald-400 text-black font-black px-3 py-1 rounded-lg border-2 border-black text-xs uppercase shadow-[2px_2px_0_0_#000]">
            Boardroom Audit Simulation
          </span>
          <span className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black px-3 py-1 rounded-lg border-2 border-black text-xs uppercase shadow-[2px_2px_0_0_#000]">
            Compliance Score: {complianceScore}%
          </span>
        </div>
      </div>

      {!isScenarioFinished ? (
        <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-black text-yellow-400 text-xs font-black px-3 py-1 rounded border border-black uppercase">
                {scenario.companyName} — Stage {currentStageIndex + 1} of {scenario.stages.length}
              </span>
              <span className="text-xs font-bold text-slate-500">
                Difficulty: {scenario.difficulty}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-black font-serif text-slate-900 dark:text-white">
              {scenario.title}
            </h2>

            {currentStageIndex === 0 && (
              <div className="bg-amber-50 dark:bg-amber-950/60 border-2 border-black rounded-xl p-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                <strong>Situation Brief:</strong> {scenario.situation}
              </div>
            )}
          </div>

          <div className="bg-slate-100 dark:bg-slate-800/80 border-3 border-black rounded-2xl p-5 space-y-4">
            <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-600" />
              <span>{stage.prompt}</span>
            </h3>

            <div className="space-y-3 pt-2">
              {stage.options.map((opt, idx) => {
                const isSelected = selectedOptionIndex === idx;
                let btnStyle = 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-black';

                if (isStageSubmitted) {
                  if (opt.isBest) {
                    btnStyle = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border-emerald-600 ring-2 ring-emerald-500';
                  } else if (isSelected && !opt.isBest) {
                    btnStyle = 'bg-red-100 dark:bg-red-950 text-red-900 dark:text-red-200 border-red-600 ring-2 ring-red-500';
                  } else {
                    btnStyle = 'opacity-50 bg-slate-100 dark:bg-slate-800 border-slate-400';
                  }
                }

                return (
                  <div
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 rounded-xl border-3 font-bold cursor-pointer transition-all shadow-[4px_4px_0_0_#000] ${btnStyle}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span>{opt.text}</span>
                      {isStageSubmitted && opt.isBest && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {isStageSubmitted && isSelected && !opt.isBest && (
                        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                    </div>
                    {isStageSubmitted && isSelected && (
                      <div className="mt-3 pt-3 border-t-2 border-black/20 text-xs font-semibold space-y-1">
                        <div>{opt.outcomeText}</div>
                        <div className="text-indigo-700 dark:text-indigo-300 font-bold">💡 Legal Tip: {opt.legalTip}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {isStageSubmitted && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNextStage}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2"
              >
                <span>{currentStageIndex === scenario.stages.length - 1 ? 'View Audit Results' : 'Next Stage'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0_0_#000] text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-400 border-3 border-black rounded-2xl flex items-center justify-center mx-auto shadow-[4px_4px_0_0_#000]">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black font-serif text-slate-900 dark:text-white uppercase">
              Audit Simulation Complete!
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 font-bold">
              Final Compliance Score: <span className={`text-xl font-black ${complianceScore >= 70 ? 'text-emerald-600' : 'text-red-600'}`}>{complianceScore}%</span>
            </p>
          </div>

          <div className="bg-amber-50 dark:bg-slate-800 border-2 border-black rounded-2xl p-4 max-w-lg mx-auto text-sm font-semibold text-slate-800 dark:text-slate-200">
            {complianceScore >= 70
              ? 'Outstanding performance! You successfully navigated incident response, DPBI reporting, Notice compliance, and child privacy rules under the DPDP Act 2023. (+300 XP earned!)'
              : 'Your compliance score suffered due to lax incident handling or delayed notification. Review the IT Act and DPDP Act chapters and try the simulation again!'}
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={handleRestart}
              className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black px-5 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Restart Simulation</span>
            </button>
            <button
              onClick={onBackToHome}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0_0_#000] flex items-center gap-2"
            >
              <span>Return to Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
