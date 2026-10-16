import React, { useState } from 'react';
import { FileSpreadsheet, CheckCircle2, AlertTriangle, ShieldCheck, Download, RefreshCw, FileText } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const PipiaBuilder: React.FC = () => {
  const [featureName, setFeatureName] = useState('Global User Profiling & Cross-Border Push Engine');
  const [hasSensitivePi, setHasSensitivePi] = useState<boolean>(true);
  const [isAutomatedDecision, setIsAutomatedDecision] = useState<boolean>(true);
  const [isEntrustedSharing, setIsEntrustedSharing] = useState<boolean>(true);
  const [isCrossBorder, setIsCrossBorder] = useState<boolean>(true);
  const [hasEncryption, setHasEncryption] = useState<boolean>(true);
  const [hasAccessControl, setHasAccessControl] = useState<boolean>(true);
  const [retentionYears, setRetentionYears] = useState<number>(3);
  const [auditCompleted, setAuditCompleted] = useState<boolean>(false);

  // Risk Score Calculation
  const calculateRisk = () => {
    let highRiskTriggers = 0;
    if (hasSensitivePi) highRiskTriggers++;
    if (isAutomatedDecision) highRiskTriggers++;
    if (isEntrustedSharing) highRiskTriggers++;
    if (isCrossBorder) highRiskTriggers++;

    let mitigationPoints = 0;
    if (hasEncryption) mitigationPoints += 25;
    if (hasAccessControl) mitigationPoints += 25;
    if (retentionYears >= 3) mitigationPoints += 25; // PIPL Art 55 requires retaining PIPIA records for >= 3 years

    const overallScore = Math.max(0, 100 - highRiskTriggers * 15 + (mitigationPoints - 75) / 2);

    return {
      highRiskTriggers,
      mitigationPoints,
      overallScore: Math.round(overallScore),
      isMandatory: highRiskTriggers > 0,
      passed: overallScore >= 70 && retentionYears >= 3,
    };
  };

  const risk = calculateRisk();

  const handleRunAudit = () => {
    soundFx.playFanfare();
    setAuditCompleted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Header Banner */}
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <FileSpreadsheet className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-blue-100 text-blue-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              PIPL ARTICLE 55 MANDATE
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              Interactive PIPIA Impact Assessment Builder
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Conduct a formal Personal Information Protection Impact Assessment before deploying high-risk features.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Wizard Input Panel */}
        <div className="lg:col-span-7 bg-amber-50/70 border-3 border-black rounded-2xl p-5 sm:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-5">
          {/* Feature Name Input */}
          <div className="bg-white border-2 border-black p-4 rounded-xl">
            <label className="block font-black text-xs uppercase text-slate-800 mb-1">
              1. FEATURE / SYSTEM NAME TO AUDIT:
            </label>
            <input
              type="text"
              value={featureName}
              onChange={(e) => setFeatureName(e.target.value)}
              className="w-full bg-slate-50 border-2 border-black rounded-lg p-2.5 text-xs font-bold text-slate-900 focus:bg-white outline-none"
            />
          </div>

          {/* High-Risk Trigger Checklist under Art 55 */}
          <div className="bg-white border-2 border-black p-4 rounded-xl space-y-3">
            <span className="font-black text-xs uppercase text-slate-900 block border-b pb-1">
              2. HIGH-RISK PROCESSING TRIGGERS (PIPL ART. 55):
            </span>

            {[
              { state: hasSensitivePi, set: setHasSensitivePi, label: 'Processes Sensitive PI (Biometrics, Location, Minors < 14, Financial)' },
              { state: isAutomatedDecision, set: setIsAutomatedDecision, label: 'Uses AI Automated Decision-Making / Dynamic Pricing Profiling' },
              { state: isEntrustedSharing, set: setIsEntrustedSharing, label: 'Entrusts processing to third-party vendors or shares data with partners' },
              { state: isCrossBorder, set: setIsCrossBorder, label: 'Transfers personal data outside Mainland China' },
            ].map((trig, idx) => (
              <label key={idx} className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-slate-50 border border-slate-300">
                <span className="font-bold text-xs text-slate-800">{trig.label}</span>
                <input
                  type="checkbox"
                  checked={trig.state}
                  onChange={(e) => {
                    soundFx.playPageTurn();
                    trig.set(e.target.checked);
                  }}
                  className="w-5 h-5 accent-blue-600 border-2 border-black rounded"
                />
              </label>
            ))}
          </div>

          {/* Security Safeguards & Log Retention */}
          <div className="bg-white border-2 border-black p-4 rounded-xl space-y-3">
            <span className="font-black text-xs uppercase text-slate-900 block border-b pb-1">
              3. SECURITY SAFEGUARDS & LOG RETENTION:
            </span>

            <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-slate-50 border border-slate-300">
              <span className="font-bold text-xs text-slate-800">End-to-End Encryption & De-identification Active?</span>
              <input
                type="checkbox"
                checked={hasEncryption}
                onChange={(e) => setHasEncryption(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 border-2 border-black rounded"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-slate-50 border border-slate-300">
              <span className="font-bold text-xs text-slate-800">Role-Based Access Control (RBAC) & Audit Logs Active?</span>
              <input
                type="checkbox"
                checked={hasAccessControl}
                onChange={(e) => setHasAccessControl(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 border-2 border-black rounded"
              />
            </label>

            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-300">
              <span className="font-bold text-xs text-slate-800">PIPIA Log Retention Period (Art. 55 requires ≥ 3 Yrs):</span>
              <select
                value={retentionYears}
                onChange={(e) => setRetentionYears(Number(e.target.value))}
                className="bg-white border border-black rounded p-1 font-black text-xs"
              >
                <option value={1}>1 Year (Non-compliant)</option>
                <option value={2}>2 Years (Non-compliant)</option>
                <option value={3}>3 Years (Statutory Minimum)</option>
                <option value={5}>5 Years (Recommended)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleRunAudit}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-y-0.5"
          >
            GENERATE OFFICIAL PIPIA AUDIT REPORT
          </button>
        </div>

        {/* PIPIA Audit Report Output Card */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-black/20 pb-3 mb-4">
                <span className="font-black text-xs uppercase tracking-wider text-slate-700">
                  PIPIA AUDIT ASSESSMENT REPORT
                </span>
                <span className={`px-2.5 py-0.5 rounded font-black text-xs border border-black uppercase ${risk.passed ? 'bg-emerald-500 text-white' : 'bg-red-600 text-white'}`}>
                  {risk.passed ? 'APPROVED' : 'ACTION REQUIRED'}
                </span>
              </div>

              <div className="mb-4">
                <h2 className="text-base font-black text-slate-900 truncate">
                  {featureName || 'Untitled Feature'}
                </h2>
                <div className="text-xs font-bold text-slate-500">PIPL Chapter 5 Article 55 Impact Assessment</div>
              </div>

              {/* Score Gauge */}
              <div className="bg-amber-50 border-2 border-black p-4 rounded-xl mb-4 text-center">
                <div className="text-3xl font-black text-slate-900">
                  {risk.overallScore} / 100
                </div>
                <div className="text-xs font-black uppercase text-slate-600 mt-1">
                  COMPLIANCE RISK INDEX
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full border border-black mt-2 overflow-hidden">
                  <div
                    className={`h-full ${risk.overallScore >= 70 ? 'bg-emerald-500' : 'bg-red-500'}`}
                    style={{ width: `${risk.overallScore}%` }}
                  />
                </div>
              </div>

              {/* Audit Summary Details */}
              <div className="space-y-2 text-xs font-semibold text-slate-700">
                <div className="flex items-center justify-between">
                  <span>Mandatory PIPIA Prerequisite:</span>
                  <span className="font-black text-purple-700">{risk.isMandatory ? 'YES (MANDATORY)' : 'NO'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>High-Risk Triggers Triggered:</span>
                  <span className="font-black">{risk.highRiskTriggers} of 4</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Log Retention Period:</span>
                  <span className={`font-black ${retentionYears >= 3 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {retentionYears} Years {retentionYears < 3 && '(Illegal < 3 yrs)'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-black">
              <p className="text-[11px] text-slate-500 font-bold mb-3">
                Article 55 requires saving this PIPIA assessment report and processing logs for at least 3 years.
              </p>
              <button
                onClick={() => soundFx.playCorrect()}
                className="w-full py-2.5 bg-slate-900 hover:bg-black text-amber-300 font-black text-xs uppercase rounded-xl border-2 border-black flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>SAVE PIPIA COMPLIANCE LOG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
