import React, { useState } from 'react';
import { sampleAspectsData } from '../../data/simulationData';
import { ArrowLeft, CheckCircle2, AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';

interface AspectMatrixGameProps {
  onBack: () => void;
  onAddPoints: (pts: number) => void;
  onComplete?: () => void;
}

export const AspectMatrixGame: React.FC<AspectMatrixGameProps> = ({ onBack, onAddPoints, onComplete }) => {
  const [items, setItems] = useState(sampleAspectsData);
  const [userAnswers, setUserAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleToggleSignificance = (id: string, isSig: boolean) => {
    if (submitted) return;
    setUserAnswers(prev => ({ ...prev, [id]: isSig }));
  };

  const handleCheckAnswers = () => {
    let correct = 0;
    items.forEach(item => {
      if (userAnswers[item.id] === item.isSignificantCorrect) {
        correct++;
      }
    });
    const pts = correct * 50;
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
          <span className="text-xs font-black uppercase tracking-widest bg-emerald-200 px-3 py-1 border border-black rounded-full">
            Clause 6.1.2 Mini-Game
          </span>
          <h2 className="text-xl font-black text-neutral-900 mt-1">Environmental Aspect & Impact Significance Matrix</h2>
        </div>
        <button
          onClick={handleReset}
          className="p-2 bg-amber-200 hover:bg-amber-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000]"
          title="Reset"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Instructions */}
      <div className="bg-emerald-50 border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] space-y-2">
        <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
          <span>🌱</span> Objective: Determine Significant Environmental Aspects
        </h3>
        <p className="text-neutral-700 text-sm leading-relaxed">
          Review each factory activity, its environmental aspect (cause), and potential impact (effect). Evaluate based on Severity and Probability to decide whether it is a <strong className="text-emerald-800">Significant Environmental Aspect</strong> requiring strict operational controls and objectives.
        </p>
      </div>

      {/* Matrix Items */}
      <div className="space-y-4">
        {items.map((item) => {
          const userVal = userAnswers[item.id];
          const isCorrect = userVal === item.isSignificantCorrect;

          return (
            <div key={item.id} className="bg-white border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0_0_#000] space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-black uppercase bg-yellow-200 px-2.5 py-1 rounded border border-black">Activity</span>
                  <p className="font-bold text-base text-neutral-900">{item.activity}</p>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-black uppercase bg-sky-200 px-2.5 py-1 rounded border border-black">Aspect & Impact</span>
                  <p className="text-sm font-medium text-neutral-800"><strong className="text-neutral-900">Aspect:</strong> {item.aspect}</p>
                  <p className="text-sm font-medium text-neutral-800"><strong className="text-neutral-900">Impact:</strong> {item.impact}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between pt-4 border-t-2 border-dashed border-neutral-300 gap-4">
                <div className="flex items-center gap-3 text-xs font-bold text-neutral-700">
                  <span className="px-3 py-1 bg-neutral-100 border border-black rounded-lg">Severity: {item.severity}/5</span>
                  <span className="px-3 py-1 bg-neutral-100 border border-black rounded-lg">Probability: {item.probability}/5</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-black uppercase">Is this Significant?</span>
                  <button
                    onClick={() => handleToggleSignificance(item.id, true)}
                    disabled={submitted}
                    className={`px-4 py-2 rounded-xl border-2 border-black font-black text-xs transition-all shadow-[2px_2px_0_0_#000] ${
                      userVal === true ? 'bg-emerald-400 text-neutral-900' : 'bg-white hover:bg-neutral-100'
                    }`}
                  >
                    Yes (Significant)
                  </button>
                  <button
                    onClick={() => handleToggleSignificance(item.id, false)}
                    disabled={submitted}
                    className={`px-4 py-2 rounded-xl border-2 border-black font-black text-xs transition-all shadow-[2px_2px_0_0_#000] ${
                      userVal === false ? 'bg-rose-300 text-neutral-900' : 'bg-white hover:bg-neutral-100'
                    }`}
                  >
                    No (Not Significant)
                  </button>
                </div>
              </div>

              {submitted && (
                <div className={`p-3 rounded-xl border-2 border-black text-xs font-bold flex items-center gap-2 ${
                  isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                }`}>
                  {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-800" /> : <AlertTriangle className="w-5 h-5 text-rose-800" />}
                  <span>
                    {isCorrect ? 'Correct evaluation!' : `Incorrect. Correct answer was: ${item.isSignificantCorrect ? 'Significant' : 'Not Significant'}`}
                  </span>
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
            onClick={handleCheckAnswers}
            disabled={Object.keys(userAnswers).length < items.length}
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000]"
          >
            Evaluate Matrix 📊
          </button>
        ) : (
          <div className="w-full bg-yellow-200 border-3 border-black p-4 rounded-xl flex items-center justify-between shadow-[4px_4px_0_0_#000]">
            <div className="font-black text-lg">
              🎯 Matrix Evaluated! You earned +{score} Points!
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
