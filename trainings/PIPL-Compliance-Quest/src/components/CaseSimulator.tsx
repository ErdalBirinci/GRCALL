import React, { useState } from 'react';
import { CASE_SCENARIOS } from '../data/caseScenarios';
import { CaseScenario, UserProgress } from '../types';
import { soundFx } from '../utils/audio';
import { Briefcase, AlertTriangle, CheckCircle2, ShieldAlert, Award, Building2, Users, Globe, Lock } from 'lucide-react';

interface CaseSimulatorProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const CaseSimulator: React.FC<CaseSimulatorProps> = ({
  progress,
  onUpdateProgress,
}) => {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASE_SCENARIOS[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<Record<string, string>>({});

  const activeCase = CASE_SCENARIOS.find((c) => c.id === activeCaseId) || CASE_SCENARIOS[0];
  const currentSelection = selectedOptionId[activeCase.id];
  const selectedOption = activeCase.options.find((o) => o.id === currentSelection);

  const handleSelectOption = (option: typeof activeCase.options[0]) => {
    if (selectedOptionId[activeCase.id]) return;

    setSelectedOptionId((prev) => ({ ...prev, [activeCase.id]: option.id }));

    if (option.isCorrect) {
      soundFx.playCorrect();
    } else {
      soundFx.playWrong();
    }

    onUpdateProgress((prev) => {
      const completedScenarios = new Set(prev.completedScenarios);
      if (option.isCorrect) {
        completedScenarios.add(activeCase.id);
      }
      return {
        ...prev,
        xp: prev.xp + option.xpReward,
        complianceScore: option.isCorrect
          ? Math.min(100, prev.complianceScore + 10)
          : Math.max(0, prev.complianceScore - 15),
        completedScenarios: Array.from(completedScenarios),
      };
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Title */}
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-orange-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <Briefcase className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-orange-100 text-orange-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              REAL-WORLD CORPORATE CASES
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              PIPL Industry Compliance Case Simulator
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Solve complex real-world compliance dilemmas across 8 major industry sectors.
            </p>
          </div>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
        {CASE_SCENARIOS.map((cs, idx) => {
          const isDone = progress.completedScenarios.includes(cs.id);
          const isActive = cs.id === activeCaseId;
          return (
            <button
              key={cs.id}
              onClick={() => {
                soundFx.playPageTurn();
                setActiveCaseId(cs.id);
              }}
              className={`p-2 rounded-xl border-2 border-black text-left font-black transition-all ${
                isActive
                  ? 'bg-orange-500 text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] -translate-y-0.5'
                  : isDone
                  ? 'bg-emerald-100 text-emerald-950 border-emerald-700'
                  : 'bg-white text-slate-800 hover:bg-amber-100'
              }`}
            >
              <div className="flex items-center justify-between text-[9px] uppercase">
                <span>CASE {idx + 1}</span>
                {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
              </div>
              <div className="text-xs truncate">{cs.industry}</div>
            </button>
          );
        })}
      </div>

      {/* Active Case Card */}
      <div className="bg-amber-50/70 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/20 pb-3 mb-4">
          <div>
            <span className="bg-black text-amber-300 font-black text-xs px-2 py-0.5 rounded border border-black uppercase">
              {activeCase.industry} — DIFFICULTY: {activeCase.difficulty}
            </span>
            <h2 className="text-xl font-black text-slate-900 tracking-tight mt-1">
              {activeCase.title}
            </h2>
          </div>

          {progress.completedScenarios.includes(activeCase.id) && (
            <div className="flex items-center gap-1.5 bg-emerald-500 text-white px-3 py-1 rounded-full border border-black text-xs font-black">
              <CheckCircle2 className="w-4 h-4" />
              <span>SOLVED</span>
            </div>
          )}
        </div>

        {/* Corporate Profile & Context Metadata */}
        <div className="bg-white border-2 border-black p-4 rounded-xl mb-4 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
          <h3 className="font-black text-xs uppercase text-slate-900 mb-1">COMPANY PROFILE & DILEMMA:</h3>
          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed mb-3">
            {activeCase.companyProfile} {activeCase.dilemma}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-200 text-xs font-bold text-slate-700">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">USER COUNT:</span>
              <span>{activeCase.context.userCount}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">CROSS-BORDER TRANSFER:</span>
              <span className={activeCase.context.crossBorder ? 'text-purple-700 font-black' : 'text-slate-700'}>
                {activeCase.context.crossBorder ? 'YES (OVERSEAS)' : 'LOCAL NO EXPORT'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">PRIMARY PURPOSE:</span>
              <span className="truncate block">{activeCase.context.processingPurpose}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">DATA TYPES HANDLED:</span>
              <span className="truncate block">{activeCase.context.dataTypes.join(', ')}</span>
            </div>
          </div>
        </div>

        {/* Case Decision Options */}
        <div className="space-y-3">
          <h4 className="font-black text-xs uppercase text-slate-900">
            CHOOSE YOUR EXECUTIVE COMPLIANCE ACTION:
          </h4>

          {activeCase.options.map((opt) => {
            const isSelected = currentSelection === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt)}
                className={`w-full text-left p-4 rounded-xl border-3 border-black font-extrabold transition-all ${
                  isSelected
                    ? opt.isCorrect
                      ? 'bg-emerald-100 border-emerald-700 shadow-[4px_4px_0_0_rgba(4,120,87,1)]'
                      : 'bg-red-100 border-red-700 shadow-[4px_4px_0_0_rgba(185,28,28,1)]'
                    : 'bg-white hover:bg-yellow-100 shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm text-slate-900 font-black">{opt.title}</div>
                    <p className="text-xs text-slate-700 font-semibold mt-1">{opt.description}</p>
                  </div>
                  {isSelected && (
                    <span className="shrink-0">
                      {opt.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <ShieldAlert className="w-6 h-6 text-red-600" />
                      )}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legal Feedback Card */}
        {selectedOption && (
          <div className="mt-5 bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] animate-fadeIn">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2.5 py-0.5 rounded font-black text-xs border border-black uppercase ${selectedOption.isCorrect ? 'bg-emerald-500 text-white' : 'bg-red-600 text-white'}`}>
                {selectedOption.isCorrect ? '✨ COMPLIANT CHOICE (+150 XP)' : '💥 VIOLATION RISK'}
              </span>
              {selectedOption.articleViolation && (
                <span className="bg-red-100 text-red-900 font-black text-xs px-2 py-0.5 rounded border border-red-800 uppercase">
                  VIOLATES: {selectedOption.articleViolation}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
              {selectedOption.legalConsequences}
            </p>

            {selectedOption.penaltyRiskRmb && (
              <div className="mt-2 text-xs font-black text-red-600 bg-red-50 p-2 rounded border border-red-300">
                ⚠️ POTENTIAL STATUTORY PENALTY: {selectedOption.penaltyRiskRmb}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
