import React, { useState } from 'react';
import { SECURITY_LEVELS, FOUNDATIONAL_REQUIREMENTS } from '../data/iecCoreData';
import { soundFx } from '../utils/soundEffects';
import { Calculator, ShieldAlert, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

export const RiskSLCalculator: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [selectedAsset, setSelectedAsset] = useState<'water' | 'gas' | 'assembly' | 'historian'>('water');
  const [threatCapability, setThreatCapability] = useState<number>(3); // 1..4
  const [consequenceSeverity, setConsequenceSeverity] = useState<number>(4); // 1..4

  const assetsInfo = {
    water: { name: 'Main Water Filtration Chlorination PLC', defaultThreat: 3, defaultConsequence: 4, desc: 'Controls chlorine gas dosing. Over-dosing poisons public municipal water supply.' },
    gas: { name: 'High-Pressure Natural Gas Pipeline ESD Valve', defaultThreat: 4, defaultConsequence: 4, desc: 'Controls pressure release emergency shutdown. Over-pressure risks catastrophic explosion.' },
    assembly: { name: 'Automotive Welding Cell Robot Arm', defaultThreat: 2, defaultConsequence: 2, desc: 'Controls robot arm positioning. Misconfiguration causes line stoppage and physical damage.' },
    historian: { name: 'Corporate Level 4 Plant Data Historian', defaultThreat: 2, defaultConsequence: 1, desc: 'Stores long-term telemetry metrics for business financial reporting.' }
  };

  const calculateTargetSL = (): number => {
    // Risk formula: Combines threat actor capability & physical consequence severity
    const score = threatCapability + consequenceSeverity;
    if (score >= 7) return 4;
    if (score >= 5) return 3;
    if (score >= 3) return 2;
    return 1;
  };

  const calculatedSL = calculateTargetSL();
  const currentSLObj = SECURITY_LEVELS.find(sl => sl.level === `SL ${calculatedSL}`) || SECURITY_LEVELS[0];

  return (
    <div className="bg-yellow-50 border-4 border-black rounded-xl p-5 md:p-6 shadow-[8px_8px_0px_#000] my-6">
      <div className="border-b-4 border-black pb-4 mb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-black text-yellow-400 font-black text-xs px-2.5 py-1 rounded">IEC 62443-3-2 RISK CALCULATOR</span>
          <span className="bg-purple-300 text-purple-950 font-extrabold text-xs px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
            TARGET SECURITY LEVEL (SL-T)
          </span>
        </div>
        <h3 className="font-black text-xl md:text-2xl text-black">TARGET SL-T CALCULATOR</h3>
      </div>

      {/* Asset Selector */}
      <div className="mb-6">
        <label className="block text-xs font-black uppercase text-black mb-2">1. SELECT TARGET OT ASSET ZONE:</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(Object.keys(assetsInfo) as Array<keyof typeof assetsInfo>).map((key) => {
            const asset = assetsInfo[key];
            const isSelected = selectedAsset === key;
            return (
              <button
                key={key}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedAsset(key);
                  setThreatCapability(asset.defaultThreat);
                  setConsequenceSeverity(asset.defaultConsequence);
                }}
                className={`p-3.5 border-3 border-black rounded-lg text-left font-bold text-xs md:text-sm transition-all shadow-[3px_3px_0px_#000] ${
                  isSelected ? 'bg-yellow-300 text-black border-black' : 'bg-white hover:bg-yellow-100 text-black'
                }`}
              >
                <div className="font-black text-sm mb-1">{asset.name}</div>
                <div className="text-[11px] font-normal text-slate-700">{asset.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Threat Capability Slider */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
          <label className="block text-xs font-black uppercase text-black mb-1">
            2. THREAT ACTOR CAPABILITY (1 to 4):
          </label>
          <p className="text-xs text-slate-600 mb-3">Define the expected capability of adversaries targeting this zone.</p>

          <input
            type="range"
            min="1"
            max="4"
            step="1"
            value={threatCapability}
            onChange={(e) => {
              soundFx.playClick();
              setThreatCapability(parseInt(e.target.value));
            }}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black mb-3"
          />

          <div className="bg-yellow-100 border-2 border-black p-2.5 rounded text-xs font-bold text-black">
            {threatCapability === 1 && 'SL-1: Casual human mistake / untrained insider.'}
            {threatCapability === 2 && 'SL-2: Low-resource intruder with basic tools & public exploits.'}
            {threatCapability === 3 && 'SL-3: Sophisticated adversary with specialized OT skills & tools.'}
            {threatCapability === 4 && 'SL-4: Nation-state APT with zero-day exploits & unlimited resources.'}
          </div>
        </div>

        {/* Physical Consequence Impact */}
        <div className="bg-white border-3 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000]">
          <label className="block text-xs font-black uppercase text-black mb-1">
            3. PHYSICAL CONSEQUENCE SEVERITY (1 to 4):
          </label>
          <p className="text-xs text-slate-600 mb-3">Assess physical impact if safety controls are breached.</p>

          <input
            type="range"
            min="1"
            max="4"
            step="1"
            value={consequenceSeverity}
            onChange={(e) => {
              soundFx.playClick();
              setConsequenceSeverity(parseInt(e.target.value));
            }}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black mb-3"
          />

          <div className="bg-yellow-100 border-2 border-black p-2.5 rounded text-xs font-bold text-black">
            {consequenceSeverity === 1 && 'SEVERITY 1: Minor operational downtime / low financial impact.'}
            {consequenceSeverity === 2 && 'SEVERITY 2: Significant production stoppage / moderate repair cost.'}
            {consequenceSeverity === 3 && 'SEVERITY 3: Major environmental contamination / severe financial loss.'}
            {consequenceSeverity === 4 && 'SEVERITY 4: CATASTROPHIC! Potential loss of human life / grid blackout.'}
          </div>
        </div>
      </div>

      {/* Calculated SL-T Output Box */}
      <div className="bg-purple-300 border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_#000] mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-2 border-black pb-3 mb-3">
          <div>
            <span className="text-xs font-black uppercase text-purple-950">CALCULATED TARGET SECURITY LEVEL:</span>
            <div className="text-3xl font-black text-black">{currentSLObj.level}</div>
          </div>
          <div className="bg-black text-yellow-300 font-extrabold text-xs px-3 py-1.5 rounded border border-black uppercase">
            REQUIRED DEFENSE DEPTH
          </div>
        </div>

        <p className="font-extrabold text-sm text-purple-950 mb-2">{currentSLObj.name}</p>
        <p className="text-xs font-medium text-slate-900 mb-3">Target Vector: {currentSLObj.vector}</p>
        <div className="bg-white border-2 border-black p-3 rounded font-serif italic text-xs text-black">
          "Real-World Scenario: {currentSLObj.example}"
        </div>
      </div>

      {/* Recommended Foundational Controls for this SL-T */}
      <div className="bg-white border-3 border-black p-4 rounded-lg mb-6 shadow-[3px_3px_0px_#000]">
        <h4 className="font-black text-sm text-black uppercase mb-3">
          MANDATORY SECURITY CONTROLS FOR {currentSLObj.level}:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {FOUNDATIONAL_REQUIREMENTS.map((fr) => {
            let reqText = fr.sl1Requirements;
            if (calculatedSL === 2) reqText = fr.sl2Requirements;
            if (calculatedSL === 3) reqText = fr.sl3Requirements;
            if (calculatedSL === 4) reqText = fr.sl4Requirements;

            return (
              <div key={fr.id} className="bg-yellow-50 border border-black p-2.5 rounded">
                <div className="font-extrabold text-black mb-0.5">{fr.id}: {fr.name.split('(')[0]}</div>
                <div className="text-slate-800 font-medium">{reqText}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Completion Button */}
      <div className="text-right">
        <button
          onClick={() => {
            soundFx.playSuccess();
            onComplete();
          }}
          className="bg-black hover:bg-slate-800 text-yellow-400 border-2 border-black font-black text-sm px-6 py-3 rounded-lg shadow-[4px_4px_0px_#fff] active:translate-x-1 active:translate-y-1 transition-all"
        >
          SAVE RISK ASSESSMENT & CONTINUE ➔
        </button>
      </div>
    </div>
  );
};
