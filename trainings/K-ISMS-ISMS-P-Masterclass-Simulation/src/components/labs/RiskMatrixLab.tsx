import React, { useState } from 'react';
import { StoryPanel } from '../StoryPanel';
import { Sliders, AlertTriangle, ShieldCheck } from 'lucide-react';

export const RiskMatrixLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [likelihood, setLikelihood] = useState<number>(3); // 1 to 5
  const [impact, setImpact] = useState<number>(4); // 1 to 5

  const score = likelihood * impact;

  let riskLevel = 'Low (낮음)';
  let colorClass = 'bg-emerald-100 text-emerald-800 border-emerald-600';
  if (score >= 15) {
    riskLevel = 'Critical (매우 높음) - Immediate RTP Required';
    colorClass = 'bg-rose-100 text-rose-800 border-rose-600 animate-pulse';
  } else if (score >= 10) {
    riskLevel = 'High (높음) - Mitigation Plan Required';
    colorClass = 'bg-amber-100 text-amber-800 border-amber-600';
  } else if (score >= 6) {
    riskLevel = 'Medium (보통) - Monitor & Review';
    colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-600';
  }

  const handleSaveRisk = () => {
    onComplete();
    alert('Risk assessment matrix item successfully recorded and logged into the ISMS Risk Treatment Plan (RTP)!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <StoryPanel title="Lab 2: K-ISMS Risk Assessment Matrix (위험평가 매트릭스 실습)" soundEffect="*RISK-CALC*">
        <div className="space-y-4 text-zinc-800 dark:text-zinc-200">
          <p className="text-sm leading-relaxed">
            Under K-ISMS Criteria 1.4, organizations must evaluate risks by multiplying <strong>Likelihood (발생가능성)</strong> by <strong>Impact (영향도)</strong> on a 1-5 scale. High and Critical risks require a formal Risk Treatment Plan (RTP) approved by the CISO.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Sliders */}
            <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 rounded-xl p-5 shadow-[4px_4px_0px_#18181b] space-y-6">
              <div>
                <label className="block font-black text-xs uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Likelihood (발생 가능성): {likelihood} / 5</span>
                  <span className="text-indigo-600 font-bold">{likelihood === 1 ? 'Rare' : likelihood === 5 ? 'Almost Certain' : 'Moderate'}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={likelihood}
                  onChange={(e) => setLikelihood(parseInt(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div>
                <label className="block font-black text-xs uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Impact (비즈니스 영향도): {impact} / 5</span>
                  <span className="text-rose-600 font-bold">{impact === 1 ? 'Negligible' : impact === 5 ? 'Catastrophic' : 'Moderate'}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={impact}
                  onChange={(e) => setImpact(parseInt(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <button
                onClick={handleSaveRisk}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-lg border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center justify-center gap-2"
              >
                <Sliders className="w-4 h-4" /> Save Risk Evaluation & Treatment Plan
              </button>
            </div>

            {/* Score Result Card */}
            <div className="bg-zinc-50 dark:bg-zinc-900/60 border-2 border-zinc-900 dark:border-zinc-700 rounded-xl p-5 shadow-[4px_4px_0px_#18181b] flex flex-col justify-between items-center text-center">
              <div className="space-y-2">
                <span className="text-xs uppercase font-black text-zinc-500 tracking-wider">Calculated Risk Score (종합 위험도)</span>
                <div className="text-5xl font-black text-zinc-900 dark:text-zinc-100 bg-amber-200 dark:bg-amber-900 p-4 rounded-xl border-2 border-zinc-900 inline-block shadow-[3px_3px_0px_#18181b]">
                  {score} <span className="text-xs text-zinc-700 dark:text-zinc-300">/ 25</span>
                </div>
              </div>

              <div className={`w-full p-4 rounded-xl border-2 border-zinc-900 font-bold text-sm shadow-[2px_2px_0px_#18181b] ${colorClass}`}>
                <div className="flex items-center justify-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>{riskLevel}</span>
                </div>
              </div>

              <p className="text-xs text-zinc-500 font-medium">
                K-ISMS threshold: Scores ≥ 12 mandate immediate mitigation or executive exception sign-off.
              </p>
            </div>
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};
