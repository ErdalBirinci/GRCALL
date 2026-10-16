import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/casesData';
import { Shield, Building2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CasesSimulatorProps {
  onAddScore: (points: number) => void;
}

export const CasesSimulator: React.FC<CasesSimulatorProps> = ({ onAddScore }) => {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASE_STUDIES[0].id);
  const [phaseIndex, setPhaseIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const activeCase = CASE_STUDIES.find(c => c.id === activeCaseId) || CASE_STUDIES[0];
  const activePhase = activeCase.phases[phaseIndex];

  const handleOptionSelect = (optionId: string, isCorrect: boolean, score: number) => {
    setSelectedOptionId(optionId);
    if (isCorrect) {
      onAddScore(score);
    }
  };

  const handleNextPhase = () => {
    if (phaseIndex < activeCase.phases.length - 1) {
      setPhaseIndex(prev => prev + 1);
      setSelectedOptionId(null);
    }
  };

  const selectedOption = activePhase.options.find(o => o.id === selectedOptionId);

  return (
    <div className="max-w-5xl mx-auto py-6 px-4">
      {/* Title Header */}
      <div className="bg-slate-900 text-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl bg-halftone-yellow">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black comic-border">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-amber-400">
              Australian Government IRAP Mission Simulator
            </h2>
            <p className="text-slate-300 text-xs md:text-sm font-medium">
              Step into real-world Australian agency audit engagements. Navigate complex governance and technical audit decisions!
            </p>
          </div>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {CASE_STUDIES.map((cs) => {
          const isActive = cs.id === activeCaseId;

          return (
            <button
              key={cs.id}
              onClick={() => {
                setActiveCaseId(cs.id);
                setPhaseIndex(0);
                setSelectedOptionId(null);
              }}
              className={`p-4 rounded-2xl border-3 text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-400 border-slate-900 text-slate-950 font-black comic-border shadow-md'
                  : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                <span>{cs.agencyName}</span>
                <span className="bg-slate-900 text-amber-300 text-[10px] px-2 py-0.5 rounded uppercase">
                  {cs.targetClassification}
                </span>
              </div>
              <div className="text-base font-black truncate">{cs.title}</div>
            </button>
          );
        })}
      </div>

      {/* Mission Dossier Card */}
      <div className="bg-white comic-border-lg rounded-2xl p-6 mb-6 shadow-xl">
        <div className="border-b-2 border-slate-200 pb-4 mb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-cyan-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded uppercase comic-border">
              Mission Context
            </span>
            <span className="text-xs font-bold text-slate-500">{activeCase.agencyName}</span>
          </div>
          <h3 className="text-xl font-black text-slate-900">{activeCase.title}</h3>
          <p className="text-slate-700 text-xs md:text-sm font-medium mt-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
            {activeCase.background}
          </p>
        </div>

        {/* System Architecture summary */}
        <div className="mb-6">
          <h4 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider mb-2">
            Target System Architecture:
          </h4>
          <div className="bg-slate-900 text-amber-300 p-3 rounded-xl font-mono text-xs border-2 border-slate-900">
            {activeCase.systemArchitecture}
          </div>
        </div>

        {/* Phase Simulation */}
        <div className="border-t-2 border-slate-200 pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider">
              {activePhase.phaseTitle}
            </span>
            <span className="text-xs font-bold text-slate-400">
              Phase {phaseIndex + 1} of {activeCase.phases.length}
            </span>
          </div>

          <p className="text-sm font-semibold text-slate-800 mb-4 bg-amber-50 p-3 rounded-xl border border-amber-200">
            {activePhase.description}
          </p>

          <h4 className="font-extrabold text-slate-900 text-base mb-3">
            ❓ Assessor Decision Question: {activePhase.question}
          </h4>

          {/* Options */}
          <div className="space-y-3 mb-4">
            {activePhase.options.map((option) => {
              const isSelected = selectedOptionId === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id, option.isCorrect, option.score)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer font-medium text-sm flex items-start gap-3 ${
                    isSelected
                      ? option.isCorrect
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-950 shadow-[3px_3px_0px_#059669]'
                        : 'bg-rose-50 border-rose-600 text-rose-950 shadow-[3px_3px_0px_#e11d48]'
                      : 'bg-white border-slate-900 hover:bg-slate-50 text-slate-800 shadow-[2px_2px_0px_#0f172a]'
                  }`}
                >
                  <div className="mt-0.5">
                    {isSelected ? (
                      option.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                      )
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-900 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">
                        ?
                      </div>
                    )}
                  </div>
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback Display */}
          {selectedOption && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-4 rounded-xl border-2 mb-4 text-sm ${
                selectedOption.isCorrect
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                  : 'bg-rose-100 border-rose-600 text-rose-950'
              }`}
            >
              <div className="font-black text-base mb-1">
                {selectedOption.isCorrect ? '✅ EXCELLENT IRAP ASSESSOR DECISION!' : '❌ COMPLIANCE DEFECT!'}
              </div>
              <p className="font-medium text-xs md:text-sm">{selectedOption.irapFeedback}</p>
            </motion.div>
          )}

          {/* Next Phase Button */}
          {phaseIndex < activeCase.phases.length - 1 && selectedOption && (
            <button
              onClick={handleNextPhase}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Proceed to Phase {phaseIndex + 2}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
