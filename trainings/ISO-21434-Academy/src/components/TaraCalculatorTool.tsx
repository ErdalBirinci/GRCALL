import React, { useState } from 'react';
import { ArrowLeft, Shield, Sliders, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface TaraCalculatorProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

export const TaraCalculatorTool: React.FC<TaraCalculatorProps> = ({ onBack, onAddXp }) => {
  const [asset, setAsset] = useState('Gateway ECU / Telematics');
  const [threat, setThreat] = useState('Remote Code Execution via Cellular Modem');
  const [safetyImpact, setSafetyImpact] = useState<'Negligible' | 'Moderate' | 'Serious' | 'Critical'>('Critical');
  const [financialImpact, setFinancialImpact] = useState<'Low' | 'Medium' | 'High' | 'Severe'>('High');
  const [operationalImpact, setOperationalImpact] = useState<'Low' | 'Medium' | 'High' | 'Severe'>('High');
  const [privacyImpact, setPrivacyImpact] = useState<'Low' | 'Medium' | 'High' | 'Severe'>('Medium');
  const [attackPotential, setAttackPotential] = useState<'Basic' | 'Enhanced-Basic' | 'Moderate' | 'High' | 'Beyond-High'>('Moderate');
  const [calculated, setCalculated] = useState(false);

  const getImpactScore = (imp: string) => {
    switch (imp) {
      case 'Critical': case 'Severe': return 4;
      case 'Serious': case 'High': return 3;
      case 'Moderate': case 'Medium': return 2;
      default: return 1;
    }
  };

  const getFeasibilityScore = (fp: string) => {
    switch (fp) {
      case 'Beyond-High': return 1;
      case 'High': return 2;
      case 'Moderate': return 3;
      case 'Enhanced-Basic': return 4;
      default: return 5;
    }
  };

  const handleCalculate = () => {
    soundFX.playClick();
    setCalculated(true);
    onAddXp(50);
  };

  const sScore = getImpactScore(safetyImpact);
  const fScore = getImpactScore(financialImpact);
  const oScore = getImpactScore(operationalImpact);
  const pScore = getImpactScore(privacyImpact);
  const maxImpact = Math.max(sScore, fScore, oScore, pScore);

  const fpScore = getFeasibilityScore(attackPotential);

  // Risk Level matrix calculation
  let riskLevel = 'QM (Quality Management)';
  let csal = 'CSAL 1';
  let badgeColor = 'bg-emerald-200 border-emerald-900 text-emerald-900';

  const totalSeverity = maxImpact + (5 - fpScore);
  if (totalSeverity >= 7 || sScore >= 4) {
    riskLevel = 'Major / Critical Risk (Mitigation Mandatory)';
    csal = 'CSAL 4';
    badgeColor = 'bg-rose-200 border-rose-900 text-rose-950';
  } else if (totalSeverity >= 5) {
    riskLevel = 'Moderate Risk (Mitigation Recommended)';
    csal = 'CSAL 2 - 3';
    badgeColor = 'bg-amber-200 border-amber-900 text-amber-950';
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-yellow-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <Sliders className="w-5 h-5" />
          <span>ISO 21434 TARA & Risk Calculator (Clause 15)</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a] space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 mb-1">Interactive Threat Analysis & Risk Assessment (TARA) Tool</h2>
          <p className="text-slate-600 text-sm">Configure asset properties, impact levels (SFOP), and attack feasibility to compute ISO 21434 risk level and required Cybersecurity Assurance Level (CSAL).</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Target Asset / Item</label>
              <input
                type="text"
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-medium text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Threat Scenario</label>
              <input
                type="text"
                value={threat}
                onChange={(e) => setThreat(e.target.value)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-medium text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Safety Impact (S)</label>
              <select
                value={safetyImpact}
                onChange={(e) => setSafetyImpact(e.target.value as any)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-bold text-sm bg-amber-50 focus:outline-none"
              >
                <option value="Negligible">Negligible (No injury)</option>
                <option value="Moderate">Moderate (Light injury)</option>
                <option value="Serious">Serious (Severe injury)</option>
                <option value="Critical">Critical (Life-threatening / Fatal)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Financial Impact (F)</label>
              <select
                value={financialImpact}
                onChange={(e) => setFinancialImpact(e.target.value as any)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-bold text-sm bg-amber-50 focus:outline-none"
              >
                <option value="Low">Low Cost</option>
                <option value="Medium">Medium Cost</option>
                <option value="High">High Cost (Recall / Fleet liability)</option>
                <option value="Severe">Severe (Catastrophic financial loss)</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Operational Impact (O)</label>
              <select
                value={operationalImpact}
                onChange={(e) => setOperationalImpact(e.target.value as any)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-bold text-sm bg-amber-50 focus:outline-none"
              >
                <option value="Low">Low (Minor inconvenience)</option>
                <option value="Medium">Medium (System degraded)</option>
                <option value="High">High (Core driving functions lost)</option>
                <option value="Severe">Severe (Total vehicle immobilization)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Privacy Impact (P)</label>
              <select
                value={privacyImpact}
                onChange={(e) => setPrivacyImpact(e.target.value as any)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-bold text-sm bg-amber-50 focus:outline-none"
              >
                <option value="Low">Low (No PII leaked)</option>
                <option value="Medium">Medium (Contact list / GPS history leaked)</option>
                <option value="High">High (Sensitive biometric / financial PII leaked)</option>
                <option value="Severe">Severe (Mass surveillance breach)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-1">Attack Feasibility (Attack Potential)</label>
              <select
                value={attackPotential}
                onChange={(e) => setAttackPotential(e.target.value as any)}
                className="w-full p-3 border-3 border-slate-900 rounded-xl font-bold text-sm bg-amber-50 focus:outline-none"
              >
                <option value="Beyond-High">Beyond-High (Requires state-level resources)</option>
                <option value="High">High (Specialized expert team)</option>
                <option value="Moderate">Moderate (Skilled attacker with standard tools)</option>
                <option value="Enhanced-Basic">Enhanced-Basic (Motivated amateur)</option>
                <option value="Basic">Basic (Script kiddie / trivial physical access)</option>
              </select>
            </div>

            <div className="pt-4">
              <button
                onClick={handleCalculate}
                className="w-full py-3.5 bg-yellow-300 hover:bg-yellow-400 border-3 border-slate-900 rounded-xl font-black shadow-[4px_4px_0_0_#0f172a] text-slate-900 flex items-center justify-center gap-2 transform active:translate-y-0.5"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Calculate Risk & CSAL Level</span>
              </button>
            </div>
          </div>
        </div>

        {calculated && (
          <div className="mt-8 p-6 bg-slate-900 text-white rounded-2xl border-3 border-slate-900 shadow-[6px_6px_0_0_#fde047] space-y-4 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-yellow-300" />
                <h3 className="text-xl font-black text-yellow-300">TARA Assessment Result</h3>
              </div>
              <span className="text-xs font-black bg-yellow-300 text-slate-900 px-3 py-1 rounded-lg border border-slate-900">
                ISO 21434 Clause 15 Compliant
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-200">
              <div className="bg-slate-800 p-4 rounded-xl border-2 border-slate-700">
                <div className="text-xs font-bold uppercase text-slate-400">Asset & Threat</div>
                <div className="font-bold text-white text-sm mt-1">{asset}</div>
                <div className="text-xs text-yellow-300 mt-1">{threat}</div>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl border-2 border-slate-700">
                <div className="text-xs font-bold uppercase text-slate-400">Max SFOP Impact</div>
                <div className="font-black text-white text-lg mt-1">{maxImpact} / 4 ({maxImpact === 4 ? 'Critical' : maxImpact === 3 ? 'High' : 'Moderate'})</div>
                <div className="text-xs text-slate-300 mt-1">Safety: {safetyImpact}</div>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl border-2 border-slate-700">
                <div className="text-xs font-bold uppercase text-slate-400">Assigned CSAL</div>
                <div className="font-black text-yellow-300 text-xl mt-1">{csal}</div>
                <div className="text-xs text-slate-300 mt-1">Rigor required</div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border-2 font-black text-slate-900 flex items-center justify-between ${badgeColor}`}>
              <div>
                <div className="text-xs uppercase">Calculated Risk Verdict</div>
                <div className="text-lg font-black">{riskLevel}</div>
              </div>
              <CheckCircle2 className="w-8 h-8 shrink-0" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
