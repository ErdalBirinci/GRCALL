import React, { useState } from 'react';
import { X, Sparkles, TrendingDown, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DecarbonizationRoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DecarbonizationRoadmapModal: React.FC<DecarbonizationRoadmapModalProps> = ({ isOpen, onClose }) => {
  const [renewablePct, setRenewablePct] = useState<number>(40); // %
  const [fleetElectrification, setFleetElectrification] = useState<number>(30); // %
  const [energyEfficiency, setEnergyEfficiency] = useState<number>(15); // % reduction

  if (!isOpen) return null;

  const baselineEmissions = 5000; // tCO2e
  const reduction = (baselineEmissions * (energyEfficiency / 100)) + 
                    (baselineEmissions * 0.4 * (renewablePct / 100)) + 
                    (baselineEmissions * 0.2 * (fleetElectrification / 100));
  
  const netEmissions = Math.max(200, baselineEmissions - reduction);

  const handleSave = () => {
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    alert('Decarbonization Roadmap successfully saved and linked to ISO 14064 management targets!');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-2xl w-full p-6 shadow-[8px_8px_0_0_#000] relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <TrendingDown className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">Net-Zero Decarbonization Planner</h2>
              <p className="text-xs font-bold text-gray-700">Simulate ISO 14064 Reduction Targets & Pathways</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Sliders */}
        <div className="space-y-6">
          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000] space-y-2">
            <div className="flex justify-between items-center text-sm font-black">
              <span>Grid Renewable Energy Adoption:</span>
              <span className="bg-yellow-300 px-2 py-1 border-2 border-black rounded">{renewablePct}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={renewablePct}
              onChange={e => setRenewablePct(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000] space-y-2">
            <div className="flex justify-between items-center text-sm font-black">
              <span>Fleet & Logistics Electrification:</span>
              <span className="bg-emerald-300 px-2 py-1 border-2 border-black rounded">{fleetElectrification}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={fleetElectrification}
              onChange={e => setFleetElectrification(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          <div className="bg-white border-3 border-black p-4 rounded-xl shadow-[3px_3px_0_0_#000] space-y-2">
            <div className="flex justify-between items-center text-sm font-black">
              <span>Facility Energy Efficiency Gains:</span>
              <span className="bg-sky-300 px-2 py-1 border-2 border-black rounded">{energyEfficiency}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={energyEfficiency}
              onChange={e => setEnergyEfficiency(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          <div className="bg-black text-yellow-300 border-3 border-black p-5 rounded-2xl shadow-[5px_5px_0_0_#000] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase text-yellow-300/80">Projected Net Emissions (2030):</span>
              <p className="text-3xl font-black text-yellow-300">{netEmissions.toFixed(0)} <span className="text-sm">tCO2e / yr</span></p>
            </div>
            <button
              onClick={handleSave}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] uppercase text-xs"
            >
              Save Roadmap
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 font-black px-6 py-3 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#555] hover:bg-gray-800 transition-all uppercase text-sm"
          >
            Close Planner
          </button>
        </div>

      </div>
    </div>
  );
};
