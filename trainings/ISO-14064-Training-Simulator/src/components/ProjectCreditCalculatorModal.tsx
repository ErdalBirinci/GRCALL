import React, { useState } from 'react';
import { X, Compass, Zap, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectCreditCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectCreditCalculatorModal: React.FC<ProjectCreditCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [baselineEmissionFactor, setBaselineEmissionFactor] = useState<number>(0.85); // kg CO2e/kWh (Coal grid)
  const [projectGeneration, setProjectGeneration] = useState<number>(100000); // kWh / year (Solar farm)
  const [projectEmissions, setProjectEmissions] = useState<number>(5000); // kg CO2e / year (manufacturing panels)

  if (!isOpen) return null;

  const baselineEmissionsTotal = (baselineEmissionFactor * projectGeneration) / 1000; // tCO2e
  const projectEmissionsTotal = projectEmissions / 1000; // tCO2e
  const netReductions = Math.max(0, baselineEmissionsTotal - projectEmissionsTotal);

  const handleClaim = () => {
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    alert(`Successfully quantified ${netReductions.toFixed(1)} VCUs (Verified Carbon Units) ready for ISO 14064-2 project validation!`);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <Compass className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">ISO 14064-2 Project Carbon Estimator</h2>
              <p className="text-xs font-bold text-gray-700">Baseline vs. Project Scenario & VCU Quantification</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-xs font-black uppercase text-gray-700 mb-1">Baseline Emission Factor (kg CO2e / kWh)</label>
            <input
              type="number"
              step="0.01"
              value={baselineEmissionFactor}
              onChange={e => setBaselineEmissionFactor(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold bg-amber-50"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-xs font-black uppercase text-gray-700 mb-1">Annual Clean Energy Generation (kWh / yr)</label>
            <input
              type="number"
              value={projectGeneration}
              onChange={e => setProjectGeneration(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold bg-amber-50"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000]">
            <label className="block text-xs font-black uppercase text-gray-700 mb-1">Project Lifecycle Emissions (kg CO2e / yr)</label>
            <input
              type="number"
              value={projectEmissions}
              onChange={e => setProjectEmissions(Number(e.target.value))}
              className="w-full p-3 border-2 border-black rounded-lg font-bold bg-amber-50"
            />
          </div>

          <div className="bg-emerald-300 border-3 border-black p-5 rounded-2xl shadow-[5px_5px_0_0_#000] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase text-black">Net Verified Reductions:</span>
              <p className="text-3xl font-black text-black">{netReductions.toFixed(2)} <span className="text-lg">tCO2e / yr</span></p>
            </div>
            <button
              onClick={handleClaim}
              className="bg-black hover:bg-gray-800 text-emerald-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] uppercase text-xs flex items-center gap-2"
            >
              Issue VCUs <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all uppercase text-sm"
          >
            Close Estimator
          </button>
        </div>

      </div>
    </div>
  );
};
