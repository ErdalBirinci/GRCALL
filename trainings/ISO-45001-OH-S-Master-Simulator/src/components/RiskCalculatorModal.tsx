import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle } from 'lucide-react';

interface RiskCalculatorModalProps {
  onClose: () => void;
}

export const RiskCalculatorModal: React.FC<RiskCalculatorModalProps> = ({ onClose }) => {
  const [likelihood, setLikelihood] = useState<number>(3); // 1 to 5
  const [severity, setSeverity] = useState<number>(3); // 1 to 5

  const score = likelihood * severity;

  const getRiskLevel = (s: number) => {
    if (s >= 15) return { label: 'CRITICAL RISK (Stop Work Immediately)', color: 'bg-rose-500 text-white' };
    if (s >= 10) return { label: 'HIGH RISK (Action Required within 24h)', color: 'bg-amber-500 text-black' };
    if (s >= 5) return { label: 'MEDIUM RISK (Plan Corrective Action)', color: 'bg-yellow-300 text-black' };
    return { label: 'LOW RISK (Monitor & Maintain)', color: 'bg-emerald-300 text-black' };
  };

  const riskInfo = getRiskLevel(score);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-2xl w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
          <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl">
            📊
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">Interactive Risk Matrix Calculator</h3>
            <p className="text-xs font-bold text-gray-600">ISO 45001 Clause 6 Risk Evaluation Tool</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block font-black text-sm uppercase mb-2">
              Likelihood (Probability of Occurrence): <span className="text-amber-600 font-black text-lg">{likelihood} / 5</span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={likelihood}
              onChange={(e) => setLikelihood(Number(e.target.value))}
              className="w-full accent-amber-400 h-3 bg-gray-200 rounded-lg cursor-pointer border-2 border-black"
            />
            <div className="flex justify-between text-xs font-bold text-gray-500 mt-1">
              <span>1 - Rare</span>
              <span>3 - Possible</span>
              <span>5 - Almost Certain</span>
            </div>
          </div>

          <div>
            <label className="block font-black text-sm uppercase mb-2">
              Severity (Potential Harm / Injury): <span className="text-amber-600 font-black text-lg">{severity} / 5</span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="w-full accent-amber-400 h-3 bg-gray-200 rounded-lg cursor-pointer border-2 border-black"
            />
            <div className="flex justify-between text-xs font-bold text-gray-500 mt-1">
              <span>1 - First Aid</span>
              <span>3 - Lost Time Injury</span>
              <span>5 - Fatality / Permanent Disability</span>
            </div>
          </div>

          {/* Result Box */}
          <div className="p-6 bg-amber-50 border-4 border-black rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-1">Calculated Risk Score</p>
            <div className="text-5xl font-black text-black mb-3">
              {likelihood} × {severity} = <span className="text-amber-600">{score}</span>
            </div>
            <div className={`inline-block px-4 py-2 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${riskInfo.color}`}>
              {riskInfo.label}
            </div>
          </div>

          <div className="p-4 bg-sky-50 border-3 border-black rounded-xl text-xs md:text-sm font-bold text-gray-800">
            💡 <strong>ISO Guidance:</strong> Under Clause 6.1.2, risks scoring 10 or higher mandate immediate application of the Hierarchy of Controls (Elimination, Substitution, Engineering) to reduce risk to As Low As Reasonably Practicable (ALARP).
          </div>
        </div>

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800"
          >
            Close Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
