import React, { useState } from 'react';
import { Calculator, X, Play, RefreshCw, BarChart2, Shield } from 'lucide-react';
import { soundFX } from '../utils/sound';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface MonteCarloModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MonteCarloModal: React.FC<MonteCarloModalProps> = ({ isOpen, onClose }) => {
  const [minLoss, setMinLoss] = useState(50000);
  const [mostLikelyLoss, setMostLikelyLoss] = useState(250000);
  const [maxLoss, setMaxLoss] = useState(1200000);
  const [probabilityPct, setProbabilityPct] = useState(30);
  const [simulationsCount, setSimulationsCount] = useState(1000);
  const [results, setResults] = useState<{ p50: number; p90: number; var95: number; chartData: { range: string; count: number }[] } | null>(null);

  if (!isOpen) return null;

  const runSimulation = () => {
    soundFX.playSuccess();
    const losses: number[] = [];

    for (let i = 0; i < simulationsCount; i++) {
      // Check if risk event occurs
      const occurs = Math.random() * 100 < probabilityPct;
      if (!occurs) {
        losses.push(0);
      } else {
        // Triangular distribution approximation
        const u = Math.random();
        let loss = 0;
        const c = (mostLikelyLoss - minLoss) / (maxLoss - minLoss);
        if (u < c) {
          loss = minLoss + Math.sqrt(u * (maxLoss - minLoss) * (mostLikelyLoss - minLoss));
        } else {
          loss = maxLoss - Math.sqrt((1 - u) * (maxLoss - minLoss) * (maxLoss - mostLikelyLoss));
        }
        losses.push(Math.round(loss));
      }
    }

    losses.sort((a, b) => a - b);
    const p50 = losses[Math.floor(simulationsCount * 0.5)];
    const p90 = losses[Math.floor(simulationsCount * 0.9)];
    const var95 = losses[Math.floor(simulationsCount * 0.95)];

    // Bucket into 8 bins for chart
    const maxVal = losses[losses.length - 1] || 100000;
    const binSize = Math.max(1000, Math.ceil(maxVal / 8));
    const bins: Record<string, number> = {};

    for (let i = 0; i < 8; i++) {
      const low = i * binSize;
      const high = (i + 1) * binSize;
      bins[`$${(low/1000).toFixed(0)}k-$${(high/1000).toFixed(0)}k`] = 0;
    }

    losses.forEach(l => {
      const binIdx = Math.min(7, Math.floor(l / binSize));
      const low = binIdx * binSize;
      const high = (binIdx + 1) * binSize;
      const key = `$${(low/1000).toFixed(0)}k-$${(high/1000).toFixed(0)}k`;
      if (bins[key] !== undefined) {
        bins[key]++;
      }
    });

    const chartData = Object.keys(bins).map(range => ({ range, count: bins[range] }));
    setResults({ p50, p90, var95, chartData });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <Calculator className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000 Quantitative Monte Carlo Risk Estimator</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Form */}
            <div className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-4">
              <h3 className="font-black text-slate-900 font-mono text-sm uppercase flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-600" /> Risk Loss Parameters
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Min Potential Loss ($)</label>
                  <input
                    type="number"
                    value={minLoss}
                    onChange={e => setMinLoss(Number(e.target.value))}
                    className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Most Likely Loss ($)</label>
                  <input
                    type="number"
                    value={mostLikelyLoss}
                    onChange={e => setMostLikelyLoss(Number(e.target.value))}
                    className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Max Potential Loss ($)</label>
                  <input
                    type="number"
                    value={maxLoss}
                    onChange={e => setMaxLoss(Number(e.target.value))}
                    className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Probability of Occurrence (%)</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={probabilityPct}
                    onChange={e => setProbabilityPct(Number(e.target.value))}
                    className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase font-mono text-slate-700 mb-1">Simulation Iterations</label>
                  <select
                    value={simulationsCount}
                    onChange={e => setSimulationsCount(Number(e.target.value))}
                    className="w-full p-2.5 bg-amber-50/50 border-2 border-slate-900 rounded-xl text-sm font-bold"
                  >
                    <option value={500}>500 Runs</option>
                    <option value={1000}>1,000 Runs (Recommended)</option>
                    <option value={5000}>5,000 Runs (High Precision)</option>
                  </select>
                </div>

                <button
                  onClick={runSimulation}
                  className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] text-sm uppercase flex items-center justify-center gap-2 mt-2"
                >
                  <Play className="w-4 h-4 fill-slate-900" /> Run Monte Carlo Simulation
                </button>
              </div>
            </div>

            {/* Results Display */}
            <div className="space-y-4">
              <div className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-4">
                <h3 className="font-black text-slate-900 font-mono text-sm uppercase flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-amber-600" /> Probabilistic Risk Metrics (VaR)
                </h3>

                {results ? (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-amber-50 p-3 rounded-xl border-2 border-slate-900 text-center">
                      <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Median (P50)</div>
                      <div className="text-base font-black text-slate-900 font-mono mt-1">${results.p50.toLocaleString()}</div>
                    </div>
                    <div className="bg-amber-100 p-3 rounded-xl border-2 border-slate-900 text-center">
                      <div className="text-[10px] font-mono font-bold text-slate-600 uppercase">Severe (P90)</div>
                      <div className="text-base font-black text-slate-900 font-mono mt-1">${results.p90.toLocaleString()}</div>
                    </div>
                    <div className="bg-rose-100 p-3 rounded-xl border-2 border-slate-900 text-center">
                      <div className="text-[10px] font-mono font-bold text-rose-800 uppercase">VaR (95%)</div>
                      <div className="text-base font-black text-rose-900 font-mono mt-1">${results.var95.toLocaleString()}</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-slate-500 text-sm font-medium bg-amber-50/50 rounded-xl border-2 border-dashed border-slate-300">
                    Click "Run Monte Carlo Simulation" to generate stochastic financial risk distributions.
                  </div>
                )}
              </div>

              {results && (
                <div className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] space-y-3">
                  <h4 className="font-black text-slate-900 font-mono text-xs uppercase">Loss Distribution Histogram</h4>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={results.chartData}>
                        <XAxis dataKey="range" tick={{ fill: '#0f172a', fontSize: 9, fontWeight: 'bold' }} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Close Estimator
          </button>
        </div>
      </div>
    </div>
  );
};
