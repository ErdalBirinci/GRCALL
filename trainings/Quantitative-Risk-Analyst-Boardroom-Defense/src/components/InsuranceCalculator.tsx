import React, { useState } from 'react';
import { GameState } from '../types';
import { Shield, Calculator, Check } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface InsuranceCalculatorProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const InsuranceCalculator: React.FC<InsuranceCalculatorProps> = ({ gameState, setGameState }) => {
  const [coverageLimit, setCoverageLimit] = useState(500000);
  const [premium, setPremium] = useState(25000);

  const hasInsurance = gameState.inventory.insuranceSelected;

  const handleToggleInsurance = () => {
    soundManager.playClick(gameState.soundEnabled);
    setGameState(prev => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        insuranceSelected: !prev.inventory.insuranceSelected
      }
    }));
  };

  return (
    <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-5 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4`}>
      <div className="flex items-center justify-between border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-600" />
          <h3 className="font-black text-sm uppercase">Cyber Insurance vs. Remediation Cost Calculator</h3>
        </div>
        <span className="bg-emerald-200 text-black px-2 py-0.5 text-[10px] font-black border border-black uppercase">
          CFO Arsenal
        </span>
      </div>

      <p className="text-xs font-semibold opacity-90">
        CFO Marcus Sterling often advocates cyber insurance instead of expensive engineering controls. Balance insurance premiums with direct risk mitigation.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-yellow-50 text-black border-2 border-black p-4 space-y-3">
          <div className="text-xs font-black uppercase">Policy Parameters</div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span>Coverage Limit:</span>
              <span className="text-blue-700">€{coverageLimit.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={100000}
              max={2000000}
              step={100000}
              value={coverageLimit}
              onChange={e => {
                soundManager.playClick(gameState.soundEnabled);
                const val = Number(e.target.value);
                setCoverageLimit(val);
                setPremium(Math.round(val * 0.05));
              }}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          <div className="text-xs font-bold flex justify-between pt-2 border-t border-black">
            <span>Annual Premium:</span>
            <span className="text-red-700 font-black">€{premium.toLocaleString()}/yr</span>
          </div>
        </div>

        <div className="bg-emerald-50 text-black border-2 border-black p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs font-black uppercase text-emerald-900">Transfer vs. Mitigate Strategy</div>
            <p className="text-xs font-semibold text-gray-800 mt-2">
              Insurance transfers financial risk but does not prevent downtime, brand reputational damage, or NIS2 regulatory liability.
            </p>
          </div>

          <button
            onClick={handleToggleInsurance}
            className={`w-full mt-4 py-3 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center justify-center gap-2 ${
              hasInsurance ? 'bg-emerald-600 text-white' : 'bg-black text-yellow-300'
            }`}
          >
            <Shield className="w-4 h-4" />
            {hasInsurance ? 'Cyber Insurance Policy Active' : 'Acquire Cyber Insurance (€' + premium.toLocaleString() + ')'}
          </button>
        </div>
      </div>
    </div>
  );
};
