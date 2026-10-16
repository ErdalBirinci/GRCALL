import React, { useState } from 'react';
import { ChoiceOption, ChoiceImpact } from '../types';
import { CheckCircle2, AlertCircle, Scale, ShieldAlert, ArrowRight } from 'lucide-react';

interface DecisionPanelProps {
  choices: ChoiceOption[];
  onSelectChoice: (choice: ChoiceOption) => void;
  selectedChoiceId?: string;
}

export const DecisionPanel: React.FC<DecisionPanelProps> = ({
  choices,
  onSelectChoice,
  selectedChoiceId,
}) => {
  const [activeChoice, setActiveChoice] = useState<ChoiceOption | null>(
    choices.find(c => c.id === selectedChoiceId) || null
  );

  const handleChoiceClick = (choice: ChoiceOption) => {
    setActiveChoice(choice);
    onSelectChoice(choice);
  };

  return (
    <div className="app-border app-shadow-lg rounded-2xl p-5 sm:p-6 mb-6 bg-slate-900 text-white border-4 border-slate-950">
      
      {/* Decision Header Banner */}
      <div className="flex items-center space-x-2 mb-4 pb-3 border-b-2 border-slate-700">
        <div className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded app-border-sm uppercase">
          ⚖️ CPO DECISION POINT
        </div>
        <h4 className="font-extrabold text-sm sm:text-base text-amber-300">
          How should Chief Privacy Officer Tariq respond under KSA PDPL?
        </h4>
      </div>

      {/* Choice Options List */}
      <div className="space-y-3 mb-4">
        {choices.map((choice) => {
          const isSelected = activeChoice?.id === choice.id;

          return (
            <button
              key={choice.id}
              onClick={() => handleChoiceClick(choice)}
              className={`w-full text-left p-4 rounded-xl app-border-sm transition-all duration-200 relative ${
                isSelected
                  ? choice.isCompliant
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-[4px_4px_0px_0px_#10b981]'
                    : 'bg-rose-950/90 border-rose-400 text-rose-100 shadow-[4px_4px_0px_0px_#f43f5e]'
                  : 'bg-slate-800 hover:bg-slate-750 border-slate-600 text-slate-200 hover:border-amber-400'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5 app-border-sm ${
                      isSelected
                        ? choice.isCompliant
                          ? 'bg-emerald-400 text-slate-950'
                          : 'bg-rose-500 text-white'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {choice.id.slice(-1).toUpperCase()}
                  </div>
                  <div>
                    <h5 className="font-extrabold text-sm sm:text-base text-white">
                      {choice.label}
                    </h5>
                    <p className="text-xs text-slate-300 mt-1 leading-normal">
                      {choice.description}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <div className="flex-shrink-0">
                    {choice.isCompliant ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-rose-400" />
                    )}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Choice Feedback Modal / Box */}
      {activeChoice && (
        <div
          className={`p-4 rounded-xl app-border border-2 animate-pop ${
            activeChoice.isCompliant
              ? 'bg-emerald-900/80 border-emerald-400 text-emerald-100'
              : 'bg-rose-900/80 border-rose-400 text-rose-100'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-2">
            <span className="font-black text-xs uppercase tracking-wider flex items-center space-x-1.5">
              {activeChoice.isCompliant ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span className="text-emerald-300">{activeChoice.feedbackTitle}</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-300">{activeChoice.feedbackTitle}</span>
                </>
              )}
            </span>
            <span className="bg-slate-950 text-amber-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-amber-400">
              {activeChoice.pdplArticleReference}
            </span>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed mb-3 font-medium">
            {activeChoice.feedbackText}
          </p>

          {/* Impact Indicators */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs font-bold">
            <span
              className={`px-2 py-0.5 rounded app-border-sm ${
                activeChoice.impact.scoreChange >= 0
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-rose-500 text-white'
              }`}
            >
              Score: {activeChoice.impact.scoreChange >= 0 ? '+' : ''}
              {activeChoice.impact.scoreChange}%
            </span>

            <span
              className={`px-2 py-0.5 rounded app-border-sm ${
                activeChoice.impact.fineRiskChangeSAR <= 0
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-rose-500 text-white'
              }`}
            >
              Fine Risk: {activeChoice.impact.fineRiskChangeSAR > 0 ? '+' : ''}
              {new Intl.NumberFormat('en-US').format(activeChoice.impact.fineRiskChangeSAR)} SAR
            </span>

            <span
              className={`px-2 py-0.5 rounded app-border-sm ${
                activeChoice.impact.trustChange >= 0
                  ? 'bg-sky-400 text-slate-950'
                  : 'bg-amber-500 text-slate-950'
              }`}
            >
              Public Trust: {activeChoice.impact.trustChange >= 0 ? '+' : ''}
              {activeChoice.impact.trustChange}%
            </span>

            {activeChoice.impact.badgeUnlock && (
              <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded app-border-sm font-black flex items-center space-x-1">
                <span>🏆 BADGE UNLOCKED!</span>
              </span>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
