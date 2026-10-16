import React, { useState } from 'react';
import { AlertTriangle, Shield, CheckCircle, RefreshCw } from 'lucide-react';

export const RiskHeatmapCalculator: React.FC = () => {
  const [likelihood, setLikelihood] = useState<number>(3);
  const [impact, setImpact] = useState<number>(4);
  const [riskName, setRiskName] = useState<string>('Third-Party Agent Bribery Risk');

  const score = likelihood * impact;
  let riskLevel = 'Low';
  let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
  if (score >= 15) {
    riskLevel = 'Critical / High (Requires Immediate Treatment)';
    badgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
  } else if (score >= 8) {
    riskLevel = 'Medium (Requires Mitigation Controls)';
    badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">ISO 37301 Risk Assessment Matrix (Clause 6.1)</h3>
          <p className="text-sm text-slate-600">Calculate compliance risk severity and treatment priorities interactively.</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Risk Description</label>
          <input
            type="text"
            value={riskName}
            onChange={(e) => setRiskName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Likelihood (1 = Rare, 5 = Almost Certain): <span className="text-indigo-600 font-bold">{likelihood}</span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={likelihood}
              onChange={(e) => setLikelihood(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Impact (1 = Negligible, 5 = Catastrophic / Legal Penalty): <span className="text-indigo-600 font-bold">{impact}</span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={impact}
              onChange={(e) => setImpact(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className={`p-4 rounded-xl border ${badgeColor} flex items-center justify-between`}>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider block mb-1">Risk Score ({likelihood} × {impact} = {score})</span>
          <span className="text-base font-bold">{riskLevel}</span>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold uppercase tracking-wider block mb-1">ISO Action Required</span>
          <span className="text-sm font-medium">{score >= 15 ? 'Mandatory Risk Treatment Plan (Clause 6.1.4)' : 'Monitor & Maintain Controls'}</span>
        </div>
      </div>
    </div>
  );
};
