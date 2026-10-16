import React, { useState } from 'react';
import { sampleAuditItemsData } from '../../data/simulationData';
import { ArrowLeft, CheckCircle2, ShieldAlert, RefreshCw } from 'lucide-react';

interface InternalAuditGameProps {
  onBack: () => void;
  onAddPoints: (pts: number) => void;
  onComplete?: () => void;
}

export const InternalAuditGame: React.FC<InternalAuditGameProps> = ({ onBack, onAddPoints, onComplete }) => {
  const [items, setItems] = useState(sampleAuditItemsData);
  const [userAnswers, setUserAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleToggleNCR = (id: string, isNcr: boolean) => {
    if (submitted) return;
    setUserAnswers(prev => ({ ...prev, [id]: isNcr }));
  };

  const handleSubmit = () => {
    let correct = 0;
    items.forEach(item => {
      if (userAnswers[item.id] === item.isNonConformance) {
        correct++;
      }
    });
    const pts = correct * 60;
    setScore(pts);
    setSubmitted(true);
    onAddPoints(pts);
    if (onComplete) onComplete();
  };

  const handleReset = () => {
    setUserAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_#000]">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 border-2 border-black rounded-xl font-bold text-sm shadow-[2px_2px_0_0_#000]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </button>
        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-widest bg-purple-200 px-3 py-1 border border-black rounded-full">
            Clause 9.2 & 10.1 Mini-Game
          </span>
          <h2 className="text-xl font-black text-neutral-900 mt-1">Internal Audit Detective</h2>
        </div>
        <button
          onClick={handleReset}
          className="p-2 bg-amber-200 hover:bg-amber-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000]"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Instructions */}
      <div className="bg-purple-50 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] space-y-2">
        <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
          <span>🕵️‍♂️</span> Objective: Spot Non-Conformities (NCRs)
        </h3>
        <p className="text-neutral-700 text-sm leading-relaxed">
          Examine audit findings from various departments. Determine whether each finding constitutes a Non-Conformity (NCR) violating ISO 14001 or if the process is Conforming.
        </p>
      </div>

      {/* Findings List */}
      <div className="space-y-4">
        {items.map((item) => {
          const userVal = userAnswers[item.id];
          const isCorrect = userVal === item.isNonConformance;

          return (
            <div key={item.id} className="bg-white border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0_0_#000] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase bg-yellow-200 px-3 py-1 rounded-full border border-black">
                  Department: {item.department}
                </span>
                <span className="text-xs font-bold text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-300">
                  {item.relatedClause}
                </span>
              </div>

              <div>
                <h4 className="font-black text-base text-neutral-900 mb-1">{item.finding}</h4>
                <p className="text-sm text-neutral-700 leading-relaxed">{item.description}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between pt-4 border-t-2 border-dashed border-neutral-300 gap-4">
                <span className="text-xs font-black uppercase">Auditor Verdict:</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggleNCR(item.id, true)}
                    disabled={submitted}
                    className={`px-4 py-2 rounded-xl border-2 border-black font-black text-xs transition-all shadow-[2px_2px_0_0_#000] ${
                      userVal === true ? 'bg-rose-300 text-neutral-900' : 'bg-white hover:bg-neutral-100'
                    }`}
                  >
                    🚨 Non-Conformity (NCR)
                  </button>
                  <button
                    onClick={() => handleToggleNCR(item.id, false)}
                    disabled={submitted}
                    className={`px-4 py-2 rounded-xl border-2 border-black font-black text-xs transition-all shadow-[2px_2px_0_0_#000] ${
                      userVal === false ? 'bg-emerald-300 text-neutral-900' : 'bg-white hover:bg-neutral-100'
                    }`}
                  >
                    ✅ Conforming
                  </button>
                </div>
              </div>

              {submitted && (
                <div className={`p-4 rounded-xl border-2 border-black space-y-1 text-xs font-medium ${
                  isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                }`}>
                  <div className="font-black flex items-center gap-1.5">
                    {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-800" /> : <ShieldAlert className="w-4 h-4 text-rose-800" />}
                    <span>{isCorrect ? 'Correct audit verdict!' : `Incorrect. Correct verdict was: ${item.isNonConformance ? 'Non-Conformity' : 'Conforming'}`}</span>
                  </div>
                  <p><strong className="font-bold">Corrective Action / Note:</strong> {item.correctiveActionHint}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit button */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(userAnswers).length < items.length}
            className="w-full sm:w-auto px-8 py-3.5 bg-purple-500 hover:bg-purple-600 text-white disabled:opacity-40 disabled:cursor-not-allowed border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000]"
          >
            Submit Audit Findings 🕵️‍♂️
          </button>
        ) : (
          <div className="w-full bg-yellow-200 border-3 border-black p-4 rounded-xl flex items-center justify-between shadow-[4px_4px_0_0_#000]">
            <div className="font-black text-lg">
              🎯 Audit Evaluated! You earned +{score} Points!
            </div>
            <button
              onClick={onBack}
              className="px-6 py-2.5 bg-emerald-400 hover:bg-emerald-500 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0_0_#000]"
            >
              Return to Hub →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
