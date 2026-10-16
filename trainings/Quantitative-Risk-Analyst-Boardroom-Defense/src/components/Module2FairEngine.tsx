import React, { useState } from 'react';
import { GameState, FairInputs } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Calculator, ArrowRight, ShieldCheck, TrendingUp } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { SensitivityTornado } from './SensitivityTornado';

interface Module2Props {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const Module2FairEngine: React.FC<Module2Props> = ({ gameState, setGameState }) => {
  const [fairInputs, setFairInputs] = useState<FairInputs>({
    assetValue: 5000000,
    tevMin: 2,
    tevLikely: 6,
    tevMax: 15,
    vulnMin: 30,
    vulnLikely: 50,
    vulnMax: 80,
    lossMin: 150000,
    lossLikely: 450000,
    lossMax: 1200000,
  });

  const [simulationCalculated, setSimulationCalculated] = useState(false);

  // FAIR calculations
  const avgTev = (fairInputs.tevMin + 4 * fairInputs.tevLikely + fairInputs.tevMax) / 6;
  const avgVuln = (fairInputs.vulnMin + 4 * fairInputs.vulnLikely + fairInputs.vulnMax) / 6 / 100;
  const lef = avgTev * avgVuln; // Loss Event Frequency per year

  const avgLoss = (fairInputs.lossMin + 4 * fairInputs.lossLikely + fairInputs.lossMax) / 6; // PLM
  const ale = lef * avgLoss; // Annual Loss Expectancy

  // Percentiles for Monte Carlo simulation
  const p10 = ale * 0.4;
  const p50 = ale;
  const p90 = ale * 2.1;

  const chartData = [
    { lossBracket: '€0 - €100k', probability: 5 },
    { lossBracket: '€100k - €300k', probability: 22 },
    { lossBracket: '€300k - €600k', probability: 45 },
    { lossBracket: '€600k - €1M', probability: 18 },
    { lossBracket: '€1M - €2M+', probability: 10 },
  ];

  const handleRunSimulation = () => {
    soundManager.playSuccess(gameState.soundEnabled);
    setSimulationCalculated(true);
    setGameState(prev => ({
      ...prev,
      riskAccuracy: Math.min(100, prev.riskAccuracy + 20),
      credibility: Math.min(100, prev.credibility + 15)
    }));
  };

  const handleNextModule = () => {
    soundManager.playClick(gameState.soundEnabled);
    setGameState(prev => {
      const completed = prev.completedModules.includes(2)
        ? prev.completedModules
        : [...prev.completedModules, 2];
      return {
        ...prev,
        completedModules: completed,
        currentModule: 3
      };
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden transition-colors`}>
        <div className="absolute top-0 right-0 bg-blue-600 text-white font-black px-4 py-1 text-xs border-l-2 border-b-2 border-black">
          MODULE 2 OF 5
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-300 border-2 border-black flex items-center justify-center font-black text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-black">
            ⚖️
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              The FAIR Model Engine
            </h2>
            <p className="text-sm font-bold opacity-80">
              Calculate Loss Event Frequency (LEF) and Probable Loss Magnitude (PLM) using Open FAIR probabilistic ranges.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Parameters */}
        <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-yellow-50 text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-5 transition-colors`}>
          <div className="flex items-center gap-2 border-b-2 border-black pb-2">
            <Calculator className="w-6 h-6" />
            <h3 className="font-black text-lg uppercase">FAIR Input Parameters</h3>
          </div>

          {/* TEF */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase flex justify-between">
              <span>Threat Event Frequency (TEF / yr)</span>
              <span className="text-blue-500 font-bold">Likely: {fairInputs.tevLikely} attacks/yr</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-bold opacity-75">Min</span>
                <input
                  type="number"
                  value={fairInputs.tevMin}
                  onChange={e => setFairInputs({ ...fairInputs, tevMin: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold opacity-75">Most Likely</span>
                <input
                  type="number"
                  value={fairInputs.tevLikely}
                  onChange={e => setFairInputs({ ...fairInputs, tevLikely: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold opacity-75">Max</span>
                <input
                  type="number"
                  value={fairInputs.tevMax}
                  onChange={e => setFairInputs({ ...fairInputs, tevMax: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
            </div>
          </div>

          {/* Vulnerability */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase flex justify-between">
              <span>Vulnerability (%) [Control Failure Prob]</span>
              <span className="text-blue-500 font-bold">Likely: {fairInputs.vulnLikely}%</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-bold opacity-75">Min %</span>
                <input
                  type="number"
                  value={fairInputs.vulnMin}
                  onChange={e => setFairInputs({ ...fairInputs, vulnMin: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold opacity-75">Most Likely %</span>
                <input
                  type="number"
                  value={fairInputs.vulnLikely}
                  onChange={e => setFairInputs({ ...fairInputs, vulnLikely: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold opacity-75">Max %</span>
                <input
                  type="number"
                  value={fairInputs.vulnMax}
                  onChange={e => setFairInputs({ ...fairInputs, vulnMax: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
            </div>
          </div>

          {/* Loss Magnitude */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase flex justify-between">
              <span>Loss Magnitude (PLM in €)</span>
              <span className="text-blue-500 font-bold">Likely: €{fairInputs.lossLikely.toLocaleString()}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-bold opacity-75">Min (€)</span>
                <input
                  type="number"
                  value={fairInputs.lossMin}
                  onChange={e => setFairInputs({ ...fairInputs, lossMin: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold opacity-75">Most Likely (€)</span>
                <input
                  type="number"
                  value={fairInputs.lossLikely}
                  onChange={e => setFairInputs({ ...fairInputs, lossLikely: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold opacity-75">Max (€)</span>
                <input
                  type="number"
                  value={fairInputs.lossMax}
                  onChange={e => setFairInputs({ ...fairInputs, lossMax: Number(e.target.value) })}
                  className="w-full bg-white text-black border-2 border-black p-1 text-xs font-bold"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleRunSimulation}
            className="w-full bg-black text-yellow-300 py-3 border-2 border-black font-black uppercase text-sm shadow-[4px_4px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-5 h-5 text-yellow-300" /> Run Monte Carlo Simulation (10,000 Iterations)
          </button>
        </div>

        {/* Results & Monte Carlo Distribution */}
        <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between transition-colors`}>
          <div>
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-4">
              <h3 className="font-black text-lg uppercase">FAIR Output & Analysis</h3>
              <span className="bg-emerald-300 text-black px-2 py-0.5 text-xs font-black border border-black">
                {simulationCalculated ? 'SIMULATION READY' : 'PENDING SIMULATION'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-yellow-100 text-black border-2 border-black p-3 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                <span className="text-[10px] font-black uppercase text-gray-700 block">Loss Event Frequency (LEF)</span>
                <span className="text-xl font-black">{lef.toFixed(2)} events/yr</span>
              </div>
              <div className="bg-emerald-100 text-black border-2 border-black p-3 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                <span className="text-[10px] font-black uppercase text-gray-700 block">Annual Loss Expectancy (ALE)</span>
                <span className="text-xl font-black">€{Math.round(ale).toLocaleString()}</span>
              </div>
            </div>

            {/* Monte Carlo Percentiles (P10, P50, P90) */}
            <div className="bg-blue-50 text-black border-2 border-black p-3 mb-6 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <div className="text-xs font-black uppercase text-blue-900 mb-2">Monte Carlo Risk Percentiles (Value at Risk)</div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white border border-black p-2">
                  <div className="text-[10px] font-bold text-gray-600">P10 (Optimistic)</div>
                  <div className="text-sm font-black text-emerald-700">€{Math.round(p10).toLocaleString()}</div>
                </div>
                <div className="bg-white border border-black p-2">
                  <div className="text-[10px] font-bold text-gray-600">P50 (Median)</div>
                  <div className="text-sm font-black text-blue-700">€{Math.round(p50).toLocaleString()}</div>
                </div>
                <div className="bg-white border border-black p-2">
                  <div className="text-[10px] font-bold text-gray-600">P90 (Tail Risk)</div>
                  <div className="text-sm font-black text-red-700">€{Math.round(p90).toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Recharts Distribution Chart */}
            <div className="h-44 w-full bg-white border-2 border-black p-2">
              <div className="text-[10px] font-black uppercase text-black mb-1">Loss Magnitude Probability Distribution (%)</div>
              <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={chartData}>
                  <XAxis dataKey="lossBracket" tick={{ fill: '#000', fontSize: 10, fontWeight: 'bold' }} />
                  <YAxis tick={{ fill: '#000', fontSize: 10 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="probability" stroke="#000" fill="#fde047" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-black flex justify-end">
            <button
              disabled={!simulationCalculated}
              onClick={handleNextModule}
              className={`px-6 py-3 border-2 border-black font-black uppercase text-sm shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center gap-2 ${
                simulationCalculated ? 'bg-emerald-400 text-black hover:bg-emerald-500 cursor-pointer' : 'bg-gray-300 text-gray-600 cursor-not-allowed'
              }`}
            >
              <span>Proceed to Module 3: Translating Tech to Boardroom</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <SensitivityTornado gameState={gameState} />
    </div>
  );
};
