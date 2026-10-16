import React, { useState } from 'react';
import { AUDIT_CASES } from '../data/simulationData';
import { ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AuditMiniGameProps {
  onPassGame: () => void;
  onBackToDashboard: () => void;
}

export const AuditMiniGame: React.FC<AuditMiniGameProps> = ({
  onPassGame,
  onBackToDashboard
}) => {
  const [userDecisions, setUserDecisions] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleDecision = (caseId: string, isNonConformity: boolean) => {
    if (submitted) return;
    setUserDecisions(prev => ({ ...prev, [caseId]: isNonConformity }));
  };

  const allAnswered = AUDIT_CASES.every(c => userDecisions[c.id] !== undefined);

  const handleSubmit = () => {
    setSubmitted(true);
    const correctCount = AUDIT_CASES.filter(c => userDecisions[c.id] === c.isNonConformity).length;
    if (correctCount >= AUDIT_CASES.length - 1) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      onPassGame();
    }
  };

  const handleReset = () => {
    setUserDecisions({});
    setSubmitted(false);
  };

  const correctCount = AUDIT_CASES.filter(c => userDecisions[c.id] === c.isNonConformity).length;
  const isPassed = correctCount >= AUDIT_CASES.length - 1;

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 font-sans">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-[8px_8px_0_0_#000] p-6 sm:p-8 relative">
        
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-purple-600 text-white border-2 border-black px-3 py-0.5 text-xs font-black uppercase">
                ISO 14064-3 Simulation
              </span>
              <span className="bg-yellow-400 text-black border-2 border-black px-3 py-0.5 text-xs font-black uppercase">
                Verification Detective
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-black">
              GHG Audit Non-Conformity Inspector
            </h2>
          </div>
          <button
            onClick={onBackToDashboard}
            className="bg-white hover:bg-gray-100 text-black font-black px-4 py-2 border-2 border-black rounded-lg shadow-[3px_3px_0_0_#000] text-sm uppercase"
          >
            ← Back to Curriculum
          </button>
        </div>

        <p className="text-gray-800 font-bold mb-6 text-base">
          🕵️‍♀️ <strong>Mission:</strong> As Lead GHG Verifier under ISO 14064-3, inspect the audit snippets below from EcoCorp's draft GHG report. Determine whether each case represents a valid <strong>Non-Conformity (Issue found)</strong> or is fully <strong>Compliant</strong>.
        </p>

        {/* Audit Cases List */}
        <div className="space-y-6 mb-8">
          {AUDIT_CASES.map((ac, idx) => {
            const userChoice = userDecisions[ac.id];
            const isCorrect = submitted && userChoice === ac.isNonConformity;
            const isWrong = submitted && userChoice !== undefined && userChoice !== ac.isNonConformity;

            return (
              <div 
                key={ac.id} 
                className={`p-5 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] bg-white transition-all ${
                  isCorrect ? 'border-l-8 border-l-emerald-600 bg-emerald-50/50' : isWrong ? 'border-l-8 border-l-rose-600 bg-rose-50/50' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black bg-black text-yellow-300 px-2.5 py-0.5 rounded uppercase">
                    Audit Case #{idx + 1} • {ac.section}
                  </span>
                  <span className="text-xs font-bold text-gray-600 uppercase">
                    Ref: {ac.isoClause}
                  </span>
                </div>

                <div className="p-4 bg-amber-100/60 border-2 border-black rounded-lg mb-4 font-mono text-xs sm:text-sm text-gray-900">
                  📄 "{ac.documentSnippet}"
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex gap-2">
                    <button
                      disabled={submitted}
                      onClick={() => handleDecision(ac.id, true)}
                      className={`px-4 py-2 border-2 border-black rounded-lg font-black text-xs uppercase shadow-[2px_2px_0_0_#000] transition-all ${
                        userChoice === true 
                          ? 'bg-rose-500 text-white translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' 
                          : 'bg-white hover:bg-rose-50 text-gray-800'
                      }`}
                    >
                      ⚠️ Non-Conformity Found
                    </button>
                    <button
                      disabled={submitted}
                      onClick={() => handleDecision(ac.id, false)}
                      className={`px-4 py-2 border-2 border-black rounded-lg font-black text-xs uppercase shadow-[2px_2px_0_0_#000] transition-all ${
                        userChoice === false 
                          ? 'bg-emerald-500 text-white translate-x-[-1px] translate-y-[-1px] shadow-[3px_3px_0_0_#000]' 
                          : 'bg-white hover:bg-emerald-50 text-gray-800'
                      }`}
                    >
                      ✅ Fully Compliant
                    </button>
                  </div>
                </div>

                {submitted && (
                  <div className="mt-4 p-3 bg-white border-2 border-black rounded-lg text-xs font-semibold">
                    {isCorrect ? (
                      <div className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Correct Audit Finding! {ac.explanation}
                      </div>
                    ) : (
                      <div className="text-rose-700 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4" /> Incorrect. This case was a <span className="underline">{ac.isNonConformity ? 'Non-Conformity' : 'Compliant'}</span>. {ac.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-3 border-black">
          <div className="font-black text-sm">
            Inspected: {Object.keys(userDecisions).length} / {AUDIT_CASES.length} cases
          </div>

          <div className="flex items-center gap-3">
            {submitted && (
              <button
                onClick={handleReset}
                className="bg-gray-200 hover:bg-gray-300 text-black font-black px-5 py-3 border-3 border-black rounded-xl shadow-[3px_3px_0_0_#000] flex items-center gap-2 uppercase text-sm"
              >
                <RefreshCw className="w-4 h-4" /> Re-inspect
              </button>
            )}

            {!submitted ? (
              <button
                disabled={!allAnswered}
                onClick={handleSubmit}
                className={`font-black px-8 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase tracking-wider text-sm flex items-center gap-2 ${
                  allAnswered 
                    ? 'bg-yellow-400 hover:bg-yellow-500 cursor-pointer hover:translate-x-[-2px] hover:translate-y-[-2px]' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Issue Audit Opinion <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className={`p-4 border-3 border-black rounded-xl font-black text-sm ${
                isPassed ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
              }`}>
                {isPassed ? `🏆 Audit Passed! Score: ${correctCount}/${AUDIT_CASES.length}. Verification statement approved!` : `❌ Score: ${correctCount}/${AUDIT_CASES.length}. Review ISO 14064-3 rules and retry.`}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
