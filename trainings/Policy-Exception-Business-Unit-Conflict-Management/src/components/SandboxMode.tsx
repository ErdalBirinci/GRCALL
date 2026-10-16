import React, { useState } from 'react';
import { COMPENSATING_CONTROLS_CATALOG } from '../data/controlsCatalog';
import { soundFX } from '../utils/soundEffects';
import { Sliders, Play, ShieldAlert, Cpu, Sparkles, Scale, Gauge, Flame } from 'lucide-react';
import { RiskAppetiteProfile } from '../types';
import { RiskHeatmap } from './RiskHeatmap';

interface SandboxModeProps {
  riskAppetite?: RiskAppetiteProfile;
  onChangeRiskAppetite?: (profile: RiskAppetiteProfile) => void;
}

export const SandboxMode: React.FC<SandboxModeProps> = ({
  riskAppetite: externalRiskAppetite,
  onChangeRiskAppetite
}) => {
  const [internalRiskAppetite, setInternalRiskAppetite] = useState<RiskAppetiteProfile>('moderate');
  const currentAppetite = externalRiskAppetite || internalRiskAppetite;

  const handleSelectAppetite = (profile: RiskAppetiteProfile) => {
    soundFX.playSound('CLICK');
    setInternalRiskAppetite(profile);
    if (onChangeRiskAppetite) {
      onChangeRiskAppetite(profile);
    }
  };

  const [scenarioTitle, setScenarioTitle] = useState('Generative AI Customer Support Bot Bypass');
  const [businessUnit, setBusinessUnit] = useState('Customer Experience & Growth');
  const [revenueAtRisk, setRevenueAtRisk] = useState<number>(5000000); // $5M
  const [threatSeverity, setThreatSeverity] = useState<number>(80); // High
  const [riskTreatment, setRiskTreatment] = useState<'mitigate' | 'accept' | 'avoid' | 'transfer'>('mitigate');
  const [selectedControls, setSelectedControls] = useState<string[]>([
    'ctrl-net-seg',
    'ctrl-canary-siem'
  ]);
  const [simulationResult, setSimulationResult] = useState<{
    projectedLoss: number;
    valueCaptured: number;
    complianceRating: string;
    advisorVerdict: string;
  } | null>(null);

  const toggleControl = (id: string) => {
    soundFX.playSound('CLICK');
    if (selectedControls.includes(id)) {
      setSelectedControls(selectedControls.filter((c) => c !== id));
    } else {
      setSelectedControls([...selectedControls, id]);
    }
  };

  const handleRunSimulation = () => {
    soundFX.playSound('APPROVED!');

    let mitigationFactor = selectedControls.length * 0.2;
    if (riskTreatment === 'avoid') mitigationFactor = 1.0;
    if (riskTreatment === 'accept') mitigationFactor = 0.05;

    let appetiteMultiplier = 1.0;
    if (currentAppetite === 'conservative') appetiteMultiplier = 0.85;
    if (currentAppetite === 'aggressive') appetiteMultiplier = 1.35;

    const projectedLoss = Math.round(revenueAtRisk * (threatSeverity / 100) * (1 - mitigationFactor) * appetiteMultiplier);
    const valueCaptured = Math.round(revenueAtRisk - projectedLoss);

    let rating = 'ISO 27001 CONFORMANT';
    let verdict = `Balanced Risk Advisory Strategy under ${currentAppetite.toUpperCase()} Risk Appetite`;

    if (riskTreatment === 'accept' && threatSeverity > 70) {
      rating = 'MAJOR NON-CONFORMITY RISK';
      verdict = `Unmitigated acceptance of high threat severity exceeds the ${currentAppetite.toUpperCase()} risk appetite threshold.`;
    } else if (riskTreatment === 'avoid') {
      rating = 'RISK AVOIDANCE (BUSINESS OPPORTUNITY COST)';
      verdict = 'Zero security risk, but 100% revenue growth opportunity forfeited.';
    } else if (selectedControls.length >= 2) {
      rating = 'NIST SP 800-39 OPTIMAL ALIGNMENT';
      verdict = `Compensating controls effectively offset threat severity while aligning with ${currentAppetite.toUpperCase()} corporate risk posture.`;
    }

    setSimulationResult({
      projectedLoss,
      valueCaptured,
      complianceRating: rating,
      advisorVerdict: verdict
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 select-none">
      {/* Header Banner */}
      <div className="bg-cyan-400 border-4 border-black p-4 shadow-[6px_6px_0px_#000] mb-6 flex flex-wrap items-center justify-between gap-3 transform -rotate-0.5">
        <div>
          <div className="bg-black text-cyan-300 font-black px-2.5 py-0.5 text-xs uppercase inline-block border border-cyan-300 mb-1">
            GRC SANDBOX & DECISION LAB
          </div>
          <h2 className="font-black text-xl text-black uppercase tracking-tight">
            Custom Policy Exception & Monte-Carlo Risk Engine
          </h2>
        </div>
        <Sliders className="w-8 h-8 text-black" />
      </div>

      {/* Enterprise Risk Appetite Governance Profile Panel */}
      <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000] mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black mb-4">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-red-600" />
            <div>
              <h3 className="font-black text-sm uppercase text-black">
                ENTERPRISE RISK APPETITE GOVERNANCE PROFILE
              </h3>
              <p className="text-[11px] font-bold text-zinc-600">
                Dynamically scales choice impact multipliers & score volatility across all scenario modules.
              </p>
            </div>
          </div>
          <span className="bg-yellow-300 text-black border border-black font-black text-xs px-2.5 py-1 uppercase shadow-[2px_2px_0px_#000]">
            ACTIVE APPETITE: {currentAppetite.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Profile 1: Conservative */}
          <div
            onClick={() => handleSelectAppetite('conservative')}
            className={`p-4 border-3 border-black cursor-pointer transition-all shadow-[4px_4px_0px_#000] relative ${
              currentAppetite === 'conservative'
                ? 'bg-cyan-100 border-black ring-2 ring-black font-extrabold'
                : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-black text-xs uppercase flex items-center gap-1.5 text-cyan-950">
                <ShieldAlert className="w-4 h-4 text-cyan-700" />
                <span>CONSERVATIVE</span>
              </span>
              {currentAppetite === 'conservative' && (
                <span className="bg-cyan-800 text-white font-black text-[9px] px-1.5 py-0.5 border border-black">
                  ACTIVE
                </span>
              )}
            </div>
            <p className="text-[11px] font-bold text-zinc-800 mb-2 leading-tight">
              Low risk tolerance. Zero-trust guardrails & strict policy enforcement.
            </p>
            <div className="bg-white/80 p-2 border border-black text-[10px] space-y-1 font-extrabold">
              <div className="text-red-700">🔴 Security / Audit Penalties: +40% Harsher</div>
              <div className="text-amber-800">🟡 Commercial Growth Gains: -20% Dampened</div>
              <div className="text-emerald-800">🟢 Security/Audit Gains: +20% Boosted</div>
            </div>
          </div>

          {/* Profile 2: Moderate */}
          <div
            onClick={() => handleSelectAppetite('moderate')}
            className={`p-4 border-3 border-black cursor-pointer transition-all shadow-[4px_4px_0px_#000] relative ${
              currentAppetite === 'moderate'
                ? 'bg-yellow-200 border-black ring-2 ring-black font-extrabold'
                : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-black text-xs uppercase flex items-center gap-1.5 text-amber-950">
                <Scale className="w-4 h-4 text-amber-800" />
                <span>MODERATE</span>
              </span>
              {currentAppetite === 'moderate' && (
                <span className="bg-black text-yellow-300 font-black text-[9px] px-1.5 py-0.5 border border-black">
                  ACTIVE
                </span>
              )}
            </div>
            <p className="text-[11px] font-bold text-zinc-800 mb-2 leading-tight">
              Balanced ISO 27005 risk-reward calibration across all divisions.
            </p>
            <div className="bg-white/80 p-2 border border-black text-[10px] space-y-1 font-extrabold">
              <div className="text-zinc-800">⚖️ Standard 1.0x Impact Multipliers</div>
              <div className="text-zinc-600">Equally balances business speed and compliance.</div>
              <div className="text-zinc-600">Default scenario baseline settings.</div>
            </div>
          </div>

          {/* Profile 3: Aggressive */}
          <div
            onClick={() => handleSelectAppetite('aggressive')}
            className={`p-4 border-3 border-black cursor-pointer transition-all shadow-[4px_4px_0px_#000] relative ${
              currentAppetite === 'aggressive'
                ? 'bg-red-100 border-black ring-2 ring-black font-extrabold'
                : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-black text-xs uppercase flex items-center gap-1.5 text-red-950">
                <Flame className="w-4 h-4 text-red-600" />
                <span>AGGRESSIVE</span>
              </span>
              {currentAppetite === 'aggressive' && (
                <span className="bg-red-700 text-white font-black text-[9px] px-1.5 py-0.5 border border-black">
                  ACTIVE
                </span>
              )}
            </div>
            <p className="text-[11px] font-bold text-zinc-800 mb-2 leading-tight">
              High risk tolerance. Hyper-growth & speed prioritized over strict policy.
            </p>
            <div className="bg-white/80 p-2 border border-black text-[10px] space-y-1 font-extrabold">
              <div className="text-emerald-700">🟢 Commercial Growth Gains: +40% Amplified</div>
              <div className="text-red-700">🔴 Security / Audit Penalties: +40% Damage</div>
              <div className="text-amber-800">⚡ High Volatility Outcome Engine</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Enterprise Risk Heatmap Overlay */}
      <RiskHeatmap
        scenarioTitle={scenarioTitle}
        revenueAtRisk={revenueAtRisk}
        threatSeverity={threatSeverity}
        riskTreatment={riskTreatment}
        selectedControls={selectedControls}
        riskAppetite={currentAppetite}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-7 bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000] space-y-5">
          <div>
            <label className="font-black text-xs uppercase text-black block mb-1">
              1. CUSTOM EXCEPTION SCENARIO NAME
            </label>
            <input
              type="text"
              value={scenarioTitle}
              onChange={(e) => setScenarioTitle(e.target.value)}
              className="w-full bg-zinc-50 border-2 border-black p-2 font-bold text-xs text-black focus:outline-none focus:bg-yellow-50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-black text-xs uppercase text-black block mb-1">
                2. REVENUE / VALUE AT RISK ($)
              </label>
              <input
                type="number"
                value={revenueAtRisk}
                onChange={(e) => setRevenueAtRisk(Number(e.target.value))}
                className="w-full bg-zinc-50 border-2 border-black p-2 font-bold text-xs text-black focus:outline-none focus:bg-yellow-50"
              />
            </div>

            <div>
              <label className="font-black text-xs uppercase text-black block mb-1">
                3. INHERENT THREAT SEVERITY (1 - 100)
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={threatSeverity}
                onChange={(e) => setThreatSeverity(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />
              <div className="text-right text-xs font-black text-red-600">{threatSeverity}/100</div>
            </div>
          </div>

          <div>
            <label className="font-black text-xs uppercase text-black block mb-2">
              4. RISK TREATMENT STRATEGY (ISO 27001)
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-black">
              {[
                { id: 'mitigate', label: 'Risk Mitigation (Compensating Controls)' },
                { id: 'accept', label: 'Risk Acceptance (Executive Sign-Off)' },
                { id: 'avoid', label: 'Risk Avoidance (Categorical Block)' },
                { id: 'transfer', label: 'Risk Transfer (Cyber Insurance / SLA)' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    soundFX.playSound('CLICK');
                    setRiskTreatment(opt.id as any);
                  }}
                  className={`p-2 border-2 border-black text-left shadow-[2px_2px_0px_#000] ${
                    riskTreatment === opt.id ? 'bg-yellow-300 text-black border-3' : 'bg-zinc-50 text-zinc-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-black text-xs uppercase text-black block mb-2">
              5. ATTACH COMPENSATING CONTROLS
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMPENSATING_CONTROLS_CATALOG.slice(0, 4).map((ctrl) => {
                const isSelected = selectedControls.includes(ctrl.id);
                return (
                  <button
                    key={ctrl.id}
                    type="button"
                    onClick={() => toggleControl(ctrl.id)}
                    className={`p-2 text-left border-2 border-black font-extrabold text-[11px] transition-all shadow-[1px_1px_0px_#000] ${
                      isSelected ? 'bg-emerald-300 text-black' : 'bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    {ctrl.name}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleRunSimulation}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-sm uppercase py-3 border-3 border-black shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-transform flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 text-yellow-300 fill-yellow-300" />
            <span>RUN DETERMINISTIC RISK SIMULATION</span>
          </button>
        </div>

        {/* Right Column: Simulation Output Dashboard */}
        <div className="lg:col-span-5 bg-zinc-900 text-white border-4 border-black p-5 shadow-[6px_6px_0px_#000] flex flex-col justify-between">
          <div>
            <h3 className="font-black text-sm uppercase text-yellow-300 mb-4 pb-2 border-b border-zinc-700 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>SIMULATION ANALYSIS OUTPUT</span>
            </h3>

            {simulationResult ? (
              <div className="space-y-4 text-xs font-extrabold">
                <div className="bg-zinc-800 p-3 border border-zinc-700">
                  <span className="text-zinc-400 uppercase block mb-1">Value Captured:</span>
                  <span className="text-emerald-400 text-xl font-black">
                    ${(simulationResult.valueCaptured / 1000000).toFixed(2)}M
                  </span>
                </div>

                <div className="bg-zinc-800 p-3 border border-zinc-700">
                  <span className="text-zinc-400 uppercase block mb-1">Projected Residual Loss Exposure:</span>
                  <span className="text-red-400 text-xl font-black">
                    ${(simulationResult.projectedLoss / 1000000).toFixed(2)}M
                  </span>
                </div>

                <div className="bg-yellow-400 text-black p-3 border border-black">
                  <span className="uppercase font-black block mb-1">ISO 27001 Status:</span>
                  <span className="font-black text-xs">{simulationResult.complianceRating}</span>
                </div>

                <div className="bg-zinc-800 p-3 border border-zinc-700">
                  <span className="text-zinc-400 uppercase block mb-1">GRC Advisor Assessment:</span>
                  <p className="text-zinc-200">{simulationResult.advisorVerdict}</p>
                </div>
              </div>
            ) : (
              <div className="text-center text-zinc-500 py-12 italic text-xs">
                Configure scenario inputs and click "RUN DETERMINISTIC RISK SIMULATION"
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

