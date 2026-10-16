import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';

interface RiskMatrixWorkshopProps {
  onComplete: () => void;
}

export const RiskMatrixWorkshop: React.FC<RiskMatrixWorkshopProps> = ({ onComplete }) => {
  const [selectedLikelihood, setSelectedLikelihood] = useState<number | null>(null);
  const [selectedConsequence, setSelectedConsequence] = useState<number | null>(null);
  const [treatmentChoice, setTreatmentChoice] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const calculateScore = (l: number, c: number) => l * c;

  const getRiskLevel = (score: number) => {
    if (score >= 15) return { label: 'CRITICAL RISK (Red Zone)', color: 'bg-rose-500 text-white' };
    if (score >= 8) return { label: 'HIGH RISK (Orange Zone)', color: 'bg-amber-500 text-slate-900' };
    if (score >= 4) return { label: 'MEDIUM RISK (Yellow Zone)', color: 'bg-yellow-300 text-slate-900' };
    return { label: 'LOW RISK (Green Zone)', color: 'bg-emerald-400 text-slate-900' };
  };

  const handleTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedLikelihood && selectedConsequence && treatmentChoice) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelectedLikelihood(null);
    setSelectedConsequence(null);
    setTreatmentChoice(null);
    setIsSubmitted(false);
  };

  const score = selectedLikelihood && selectedConsequence ? calculateScore(selectedLikelihood, selectedConsequence) : 0;
  const riskInfo = getRiskLevel(score);

  return (
    <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_0px_#0f172a] space-y-6 my-6 animate-fadeIn">
      <div className="flex items-center gap-3 border-b-3 border-slate-900 pb-4">
        <div className="p-3 bg-amber-400 border-3 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_#0f172a]">
          <ShieldAlert className="w-7 h-7 text-slate-900" />
        </div>
        <div>
          <span className="text-xs font-black uppercase text-amber-600 bg-amber-100 px-2.5 py-0.5 rounded font-mono">
            Interactive Workshop
          </span>
          <h3 className="text-2xl font-black text-slate-900 font-mono">ISO 31000 Risk Heatmap & Matrix Lab</h3>
        </div>
      </div>

      {!isSubmitted ? (
        <form onSubmit={handleTestSubmit} className="space-y-6">
          <p className="text-slate-700 font-medium text-sm">
            Evaluate a cyber-attack risk on NeoCorp's cloud database. Select Likelihood (1 = Rare, 5 = Almost Certain) and Consequence (1 = Insignificant, 5 = Catastrophic), then choose your ISO 31000 treatment strategy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Likelihood Selector */}
            <div className="bg-amber-50 border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
              <label className="block text-sm font-black text-slate-900 font-mono mb-2">
                1. Select Likelihood (1 - 5):
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setSelectedLikelihood(val)}
                    className={`py-3 rounded-xl border-3 border-slate-900 font-black text-sm font-mono transition-transform ${
                      selectedLikelihood === val
                        ? 'bg-slate-900 text-amber-400 scale-105 shadow-[2px_2px_0px_0px_#f59e0b]'
                        : 'bg-white text-slate-900 hover:bg-amber-100 shadow-[3px_3px_0px_0px_#0f172a]'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-2 font-medium">
                {selectedLikelihood === 1 && 'Rare: May occur only in exceptional circumstances.'}
                {selectedLikelihood === 2 && 'Unlikely: Could occur at some time.'}
                {selectedLikelihood === 3 && 'Possible: Might occur at some time.'}
                {selectedLikelihood === 4 && 'Likely: Will probably occur in most circumstances.'}
                {selectedLikelihood === 5 && 'Almost Certain: Expected to occur in most circumstances.'}
                {!selectedLikelihood && 'Select a likelihood rating above.'}
              </p>
            </div>

            {/* Consequence Selector */}
            <div className="bg-amber-50 border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
              <label className="block text-sm font-black text-slate-900 font-mono mb-2">
                2. Select Consequence (1 - 5):
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => setSelectedConsequence(val)}
                    className={`py-3 rounded-xl border-3 border-slate-900 font-black text-sm font-mono transition-transform ${
                      selectedConsequence === val
                        ? 'bg-slate-900 text-amber-400 scale-105 shadow-[2px_2px_0px_0px_#f59e0b]'
                        : 'bg-white text-slate-900 hover:bg-amber-100 shadow-[3px_3px_0px_0px_#0f172a]'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-2 font-medium">
                {selectedConsequence === 1 && 'Insignificant: Minimal financial or operational impact.'}
                {selectedConsequence === 2 && 'Minor: Low financial loss, easy recovery.'}
                {selectedConsequence === 3 && 'Moderate: Noticeable service disruption, financial dent.'}
                {selectedConsequence === 4 && 'Major: Severe regulatory penalty, client trust loss.'}
                {selectedConsequence === 5 && 'Catastrophic: Business collapse, catastrophic liability.'}
                {!selectedConsequence && 'Select a consequence rating above.'}
              </p>
            </div>
          </div>

          {/* Treatment Option */}
          {selectedLikelihood && selectedConsequence && (
            <div className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black font-mono">CALCULATED INHERENT RISK SCORE:</span>
                <span className={`px-4 py-1.5 rounded-xl border-2 border-slate-900 font-black font-mono text-sm shadow-[2px_2px_0px_0px_#0f172a] ${riskInfo.color}`}>
                  {score} - {riskInfo.label}
                </span>
              </div>

              <label className="block text-sm font-black text-slate-900 font-mono pt-2">
                3. Choose ISO 31000 Treatment Strategy (Clause 6.5):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'avoid', label: 'Avoidance: Stop the risky cloud database activity entirely.' },
                  { id: 'modify', label: 'Modify/Reduce: Implement Multi-Factor Auth & encryption.' },
                  { id: 'share', label: 'Share: Purchase comprehensive cyber insurance policy.' },
                  { id: 'retain', label: 'Retain: Accept risk knowingly based on budget limits.' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setTreatmentChoice(opt.id)}
                    className={`p-3 text-left rounded-xl border-3 border-slate-900 font-bold text-xs transition-all ${
                      treatmentChoice === opt.id
                        ? 'bg-amber-400 text-slate-900 shadow-[3px_3px_0px_0px_#0f172a] translate-x-1'
                        : 'bg-white text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!selectedLikelihood || !selectedConsequence || !treatmentChoice}
              className={`px-8 py-3.5 rounded-2xl font-black uppercase text-sm border-4 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] transition-transform ${
                selectedLikelihood && selectedConsequence && treatmentChoice
                  ? 'bg-amber-400 text-slate-900 hover:bg-amber-300 hover:scale-105 cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Analyze & Submit Risk Treatment
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-emerald-50 border-3 border-slate-900 p-6 rounded-2xl shadow-[6px_6px_0px_0px_#0f172a] space-y-4 animate-fadeIn text-center">
          <div className="w-16 h-16 bg-emerald-300 border-3 border-slate-900 rounded-2xl mx-auto flex items-center justify-center shadow-[3px_3px_0px_0px_#0f172a]">
            <CheckCircle2 className="w-10 h-10 text-emerald-900" />
          </div>
          <h4 className="text-2xl font-black text-slate-900 font-mono">Risk Workshop Successfully Completed!</h4>
          <p className="text-slate-700 text-sm font-medium max-w-lg mx-auto">
            You successfully calculated an inherent risk score of <span className="font-bold underline">{score}</span> and applied ISO 31000 compliant risk treatment strategies. Residual risk has been successfully mitigated!
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-900 border-3 border-slate-900 rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_0px_#0f172a] hover:bg-slate-100"
            >
              <RefreshCw className="w-4 h-4" /> Try Another Scenario
            </button>
            <button
              onClick={onComplete}
              className="px-6 py-2.5 bg-amber-400 text-slate-900 border-3 border-slate-900 rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_0px_#0f172a] hover:bg-amber-300"
            >
              Continue Mission 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
