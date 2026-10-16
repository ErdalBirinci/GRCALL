import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface RiskMatrixMiniGameProps {
  onSuccess: () => void;
}

export const RiskMatrixMiniGame: React.FC<RiskMatrixMiniGameProps> = ({ onSuccess }) => {
  const [selectedLikelihood, setSelectedLikelihood] = useState<number | null>(null);
  const [selectedConsequence, setSelectedConsequence] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);

  const handleEvaluate = () => {
    if (selectedLikelihood === null || selectedConsequence === null) return;
    soundManager.playClick();
    setSubmitted(true);

    const isCorrectRisk = selectedLikelihood >= 3 && selectedConsequence >= 4;
    setCorrect(isCorrectRisk);

    if (isCorrectRisk) {
      soundManager.playSuccess();
      onSuccess();
    } else {
      soundManager.playError();
    }
  };

  return (
    <div className="bg-amber-50 border-3 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-red-400 border-2 border-black rounded-lg flex items-center justify-center text-white font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-black text-lg text-black font-mono">ISO 55001 Clause 6.1: Interactive Risk Matrix</h3>
          <p className="text-xs font-bold text-gray-700">Evaluate the risk of Main Substation Transformer #3 failing without redundancy.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <label className="font-black text-xs uppercase block mb-2">1. Likelihood of Failure (1-5)</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedLikelihood(lvl);
                }}
                className={`flex-1 py-2 rounded-lg font-black text-sm border-2 border-black cursor-pointer transition-all ${
                  selectedLikelihood === lvl ? 'bg-yellow-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="font-black text-xs uppercase block mb-2">2. Consequence Impact (1-5)</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedConsequence(lvl);
                }}
                className={`flex-1 py-2 rounded-lg font-black text-sm border-2 border-black cursor-pointer transition-all ${
                  selectedConsequence === lvl ? 'bg-red-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!submitted ? (
        <button
          onClick={handleEvaluate}
          disabled={selectedLikelihood === null || selectedConsequence === null}
          className={`w-full py-3 rounded-xl font-black text-sm border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 ${
            selectedLikelihood === null || selectedConsequence === null
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed shadow-none'
              : 'bg-yellow-300 hover:bg-yellow-400 text-black cursor-pointer'
          }`}
        >
          <span>Evaluate Risk Level (Clause 6.1)</span>
        </button>
      ) : (
        <div className={`p-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
          correct ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
        }`}>
          <div className="flex items-start gap-3">
            {correct ? <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" /> : <ShieldAlert className="w-6 h-6 text-red-700 shrink-0" />}
            <div>
              <h4 className="font-black text-sm font-mono uppercase mb-1">
                {correct ? 'Risk Correctly Classified as High / Critical!' : 'Incorrect Risk Assessment'}
              </h4>
              <p className="text-xs font-medium">
                {correct 
                  ? 'Great job! A high consequence asset failure with moderate/high likelihood requires mandatory risk mitigation action under ISO 55001 Clause 6.1.' 
                  : 'Consider the severe financial and operational downtime ($50k/hr) of a substation transformer. Consequence is high (4-5) and likelihood is moderate (3). Try again!'}
              </p>
              {!correct && (
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 bg-black text-white px-4 py-1.5 rounded-lg font-black text-xs border-2 border-black cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Evaluation</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
