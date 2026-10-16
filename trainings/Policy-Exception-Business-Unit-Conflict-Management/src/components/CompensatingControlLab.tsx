import React, { useState } from 'react';
import { COMPENSATING_CONTROLS_CATALOG } from '../data/controlsCatalog';
import { CompensatingControl } from '../types';
import { soundFX } from '../utils/soundEffects';
import { Sliders, ShieldCheck, Cpu, Play, CheckCircle2, AlertTriangle, Scale, RefreshCw } from 'lucide-react';

interface CompensatingControlLabProps {
  onCompleteModule3?: (scoreImpact: { business: number; security: number; audit: number; trust: number }) => void;
}

export const CompensatingControlLab: React.FC<CompensatingControlLabProps> = ({ onCompleteModule3 }) => {
  const [selectedControlIds, setSelectedControlIds] = useState<string[]>([
    'ctrl-net-seg',
    'ctrl-kms-cmk'
  ]);
  const [inherentRiskScenario, setInherentRiskScenario] = useState<'mega_deal_logs' | 'staging_build' | 'shadow_saas'>('mega_deal_logs');
  const [testResult, setTestResult] = useState<{
    status: 'passed' | 'warning' | 'failed';
    residualRiskScore: number;
    frictionScore: number;
    auditComplianceScore: number;
    feedbackText: string;
  } | null>(null);

  const scenarioConfigs = {
    mega_deal_logs: {
      title: 'Scenario A: Unencrypted Multi-Tenant Log Access (Titan Corp $12M Deal)',
      inherentRiskScore: 92,
      targetResidualMax: 30,
      description: 'Customer demands unencrypted tenant logs to bypass standard retention rules in EU datacenter.'
    },
    staging_build: {
      title: 'Scenario B: Unmonitored C++ Build Cluster (Project Titan TechSummit)',
      inherentRiskScore: 88,
      targetResidualMax: 35,
      description: 'Engineering demands disabling EDR security agents on 50 high-speed compilation build nodes.'
    },
    shadow_saas: {
      title: 'Scenario C: Unvetted Third-Party Generative AI Plugin Integration',
      inherentRiskScore: 95,
      targetResidualMax: 25,
      description: 'Product team integrated a third-party AI translation API without vendor security assessment.'
    }
  };

  const currentScenario = scenarioConfigs[inherentRiskScenario];

  const selectedControls = COMPENSATING_CONTROLS_CATALOG.filter((c) =>
    selectedControlIds.includes(c.id)
  );

  const toggleControl = (id: string) => {
    soundFX.playSound('CLICK');
    if (selectedControlIds.includes(id)) {
      setSelectedControlIds(selectedControlIds.filter((item) => item !== id));
    } else {
      setSelectedControlIds([...selectedControlIds, id]);
    }
    setTestResult(null);
  };

  // Calculate Metrics
  const totalMitigationScore = selectedControls.reduce((sum, c) => sum + c.riskMitigationScore, 0);
  const totalFrictionScore = selectedControls.reduce((sum, c) => sum + c.costFrictionScore, 0);
  const totalAuditWeight = selectedControls.reduce((sum, c) => sum + c.auditWeight, 0);

  // Residual Risk = Inherent Risk - (Mitigation * 12)
  const calculatedResidualRisk = Math.max(10, Math.round(currentScenario.inherentRiskScore - totalMitigationScore * 11));
  const isAcceptable = calculatedResidualRisk <= currentScenario.targetResidualMax;

  const handleRunSimulation = () => {
    soundFX.playSound('COMPLIANCE CLEAR!');

    let status: 'passed' | 'warning' | 'failed' = 'failed';
    let feedback = '';

    if (calculatedResidualRisk <= currentScenario.targetResidualMax && totalFrictionScore <= 12) {
      status = 'passed';
      feedback = 'EXCELLENT COMPENSATING CONTROL PACKAGE! You achieved optimal risk mitigation without creating excessive developer/business friction!';
    } else if (calculatedResidualRisk <= currentScenario.targetResidualMax) {
      status = 'warning';
      feedback = 'ACCEPTED RISK REDUCTION, but implementation friction is high. Business teams may experience operational delay.';
    } else {
      status = 'failed';
      feedback = 'INSUFFICIENT SAFEGUARDS! Residual risk exceeds risk appetite threshold. Add higher mitigation controls (e.g. KMS BYOK or Network Micro-Segmentation).';
    }

    setTestResult({
      status,
      residualRiskScore: calculatedResidualRisk,
      frictionScore: totalFrictionScore,
      auditComplianceScore: Math.min(100, totalAuditWeight * 12),
      feedbackText: feedback
    });
  };

  const handleAdvanceModule3 = () => {
    if (onCompleteModule3) {
      soundFX.playSound('APPROVED!');
      onCompleteModule3({
        business: +20,
        security: +25,
        audit: +25,
        trust: +20
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-2 sm:p-4 md:p-6 select-none">
      {/* Header Banner */}
      <div className="bg-cyan-400 border-3 sm:border-4 border-black p-3 sm:p-4 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3 transform -rotate-0.5">
        <div>
          <div className="bg-black text-cyan-300 font-black px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-xs uppercase inline-block border border-cyan-300 mb-1">
            MODULE 3: COMPENSATING CONTROL LABORATORY
          </div>
          <h2 className="font-black text-lg sm:text-xl text-black uppercase tracking-tight">
            NIST SP 800-30 & ISO 27001 Risk Trade-Off Engine
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 sm:w-6 sm:h-6 text-black shrink-0" />
        </div>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="bg-white border-2 sm:border-3 border-black p-3 sm:p-4 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] mb-4 sm:mb-6">
        <label className="font-black text-[11px] sm:text-xs uppercase text-black block mb-2">
          1. SELECT INHERENT RISK SCENARIO:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {(['mega_deal_logs', 'staging_build', 'shadow_saas'] as const).map((key) => {
            const sc = scenarioConfigs[key];
            const isSelected = inherentRiskScenario === key;
            return (
              <button
                key={key}
                onClick={() => {
                  soundFX.playSound('PAGE_FLIP');
                  setInherentRiskScenario(key);
                  setTestResult(null);
                }}
                className={`p-2.5 sm:p-3 text-left border-2 border-black font-extrabold text-xs transition-all shadow-[2px_2px_0px_#000] cursor-pointer ${
                  isSelected ? 'bg-yellow-300 text-black border-3 sm:border-4 -translate-y-0.5' : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <div className="text-[9px] sm:text-[10px] uppercase font-black text-red-600 mb-0.5 sm:mb-1">
                  Inherent Risk: {sc.inherentRiskScore}/100
                </div>
                <div className="font-black text-xs sm:text-sm">{sc.title}</div>
              </button>
            );
          })}
        </div>
        <p className="text-[11px] sm:text-xs font-bold text-zinc-700 mt-2.5 sm:mt-3 italic border-l-3 border-yellow-400 pl-2">
          {currentScenario.description}
        </p>
      </div>

      {/* Control Selection & Risk Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mb-6">
        {/* Left Column: Control Catalog Selector */}
        <div className="lg:col-span-7 bg-white border-2 sm:border-3 border-black p-3 sm:p-4 shadow-[3px_3px_0px_#000] sm:shadow-[5px_5px_0px_#000]">
          <h3 className="font-black text-xs sm:text-sm uppercase text-black mb-3 pb-2 border-b-2 border-black flex flex-wrap items-center justify-between gap-2">
            <span>2. SELECT COMPENSATING CONTROLS PACKAGE</span>
            <span className="text-[10px] sm:text-xs font-extrabold bg-black text-white px-2 py-0.5">
              {selectedControlIds.length} Selected
            </span>
          </h3>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {COMPENSATING_CONTROLS_CATALOG.map((ctrl) => {
              const isChecked = selectedControlIds.includes(ctrl.id);
              return (
                <div
                  key={ctrl.id}
                  onClick={() => toggleControl(ctrl.id)}
                  className={`p-2.5 sm:p-3 border-2 border-black cursor-pointer transition-all shadow-[2px_2px_0px_#000] ${
                    isChecked ? 'bg-emerald-100 border-emerald-900 border-2 sm:border-3' : 'bg-zinc-50 hover:bg-zinc-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="w-4 h-4 accent-emerald-600 cursor-pointer shrink-0"
                      />
                      <span className="font-black text-xs text-black">{ctrl.name}</span>
                    </div>
                    <span className="text-[8px] sm:text-[9px] font-black uppercase px-1.5 py-0.5 bg-black text-white rounded shrink-0">
                      {ctrl.category}
                    </span>
                  </div>

                  <p className="text-[10px] sm:text-[11px] font-semibold text-zinc-700 mt-1 pl-6 leading-tight">
                    {ctrl.description}
                  </p>

                  <div className="mt-2 pl-6 flex flex-wrap gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] font-extrabold">
                    <span className="text-emerald-800 bg-emerald-200 px-1.5 py-0.5 border border-emerald-400">
                      Mitigation: +{ctrl.riskMitigationScore}/5
                    </span>
                    <span className="text-amber-800 bg-amber-200 px-1.5 py-0.5 border border-amber-400">
                      Friction: {ctrl.costFrictionScore}/5
                    </span>
                    <span className="text-indigo-800 bg-indigo-100 px-1.5 py-0.5 border border-indigo-300">
                      {ctrl.isoReference}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Real-Time Risk Trade-off Gauge */}
        <div className="lg:col-span-5 bg-zinc-900 text-white border-2 sm:border-3 border-black p-4 sm:p-5 shadow-[3px_3px_0px_#000] sm:shadow-[5px_5px_0px_#000] flex flex-col justify-between">
          <div>
            <h3 className="font-black text-xs sm:text-sm uppercase text-yellow-300 mb-3 sm:mb-4 pb-2 border-b border-zinc-700 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>NIST RISK FORMULATION MATRIX</span>
            </h3>

            {/* Inherent Risk Meter */}
            <div className="mb-3 sm:mb-4">
              <div className="flex justify-between text-[11px] sm:text-xs font-black uppercase text-red-400 mb-1">
                <span>Inherent Threat Exposure:</span>
                <span>{currentScenario.inherentRiskScore} / 100</span>
              </div>
              <div className="w-full bg-zinc-800 h-2.5 sm:h-3 border border-zinc-600 rounded-full overflow-hidden">
                <div
                  className="bg-red-500 h-full rounded-full"
                  style={{ width: `${currentScenario.inherentRiskScore}%` }}
                />
              </div>
            </div>

            {/* Calculated Residual Risk Meter */}
            <div className="mb-3 sm:mb-4">
              <div className="flex flex-wrap justify-between text-[11px] sm:text-xs font-black uppercase mb-1">
                <span className={isAcceptable ? 'text-emerald-400' : 'text-amber-400'}>
                  Residual Risk:
                </span>
                <span className={isAcceptable ? 'text-emerald-400' : 'text-amber-400'}>
                  {calculatedResidualRisk}/100 (Target &le; {currentScenario.targetResidualMax})
                </span>
              </div>
              <div className="w-full bg-zinc-800 h-2.5 sm:h-3 border border-zinc-600 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isAcceptable ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
                  }`}
                  style={{ width: `${calculatedResidualRisk}%` }}
                />
              </div>
            </div>

            {/* Operational Friction Bar */}
            <div className="mb-4 sm:mb-6">
              <div className="flex justify-between text-[11px] sm:text-xs font-black uppercase text-cyan-300 mb-1">
                <span>Business Operational Friction:</span>
                <span>{totalFrictionScore} / 20</span>
              </div>
              <div className="w-full bg-zinc-800 h-2.5 sm:h-3 border border-zinc-600 rounded-full overflow-hidden">
                <div
                  className="bg-cyan-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(totalFrictionScore / 20) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div>
            <button
              onClick={handleRunSimulation}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm uppercase py-2.5 sm:py-3 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition-all flex items-center justify-center gap-2 mb-3 cursor-pointer"
            >
              <Play className="w-4 h-4 text-black fill-black shrink-0" />
              <span>RUN CONTROL VERIFICATION SIMULATION</span>
            </button>

            {onCompleteModule3 && testResult?.status === 'passed' && (
              <button
                onClick={handleAdvanceModule3}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs sm:text-sm uppercase py-2.5 sm:py-3 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>COMPLETE MODULE 3 & ADVANCE TO MODULE 4</span>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Verification Simulation Test Results Modal Card */}
      {testResult && (
        <div className="bg-white border-3 sm:border-4 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:10px_10px]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-black">
            <span className="font-black text-xs sm:text-sm uppercase text-black flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
              CONTROL COMPLIANCE VERIFICATION REPORT
            </span>
            <span
              className={`font-black text-[10px] sm:text-xs uppercase px-2.5 py-1 border border-black shadow-[2px_2px_0px_#000] ${
                testResult.status === 'passed'
                  ? 'bg-emerald-400 text-black'
                  : testResult.status === 'warning'
                  ? 'bg-yellow-400 text-black'
                  : 'bg-red-500 text-white'
              }`}
            >
              {testResult.status.toUpperCase()}
            </span>
          </div>

          <p className="font-extrabold text-xs sm:text-sm text-black mb-4">
            {testResult.feedbackText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs font-black">
            <div className="bg-zinc-100 p-2 border border-black">
              Residual Risk Score: {testResult.residualRiskScore}
            </div>
            <div className="bg-zinc-100 p-2 border border-black">
              Business Friction Score: {testResult.frictionScore}
            </div>
            <div className="bg-zinc-100 p-2 border border-black">
              Audit Telemetry Weight: {testResult.auditComplianceScore}%
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
