import React, { useState } from 'react';
import { Calculator, Clock, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const CalculatorLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sla' | 'reliability' | 'changeRisk'>('sla');

  // SLA Uptime Calculator State
  const [slaTargetPercent, setSlaTargetPercent] = useState<number>(99.9);
  const [actualDowntimeMins, setActualDowntimeMins] = useState<number>(25);

  // SLA Math
  const totalMinsMonth = 30 * 24 * 60; // 43,200 mins
  const maxAllowedDowntimeMinsMonth = totalMinsMonth * (1 - slaTargetPercent / 100);
  const achievedAvailability = Math.max(0, ((totalMinsMonth - actualDowntimeMins) / totalMinsMonth) * 100);
  const isSlaMet = actualDowntimeMins <= maxAllowedDowntimeMinsMonth;

  // Reliability Calculator State
  const [totalOperatingHours, setTotalOperatingHours] = useState<number>(720);
  const [numberOfFailures, setNumberOfFailures] = useState<number>(3);
  const [totalOutageMins, setTotalOutageMins] = useState<number>(90);

  // MTTR & MTBF Math
  const mttrMins = numberOfFailures > 0 ? totalOutageMins / numberOfFailures : 0;
  const mtbfHours = numberOfFailures > 0 ? (totalOperatingHours - totalOutageMins / 60) / numberOfFailures : totalOperatingHours;

  // Change Risk Calculator State
  const [ciCriticality, setCiCriticality] = useState<number>(3); // 1-5
  const [testingLevel, setTestingLevel] = useState<number>(2); // 1-3 (3 = full automated test)
  const [rollbackPlan, setRollbackPlan] = useState<number>(2); // 1-3 (3 = automated rollback)

  const changeRiskScore = ciCriticality * (4 - testingLevel) * (4 - rollbackPlan);
  const changeRiskLevel = changeRiskScore > 18 ? 'CRITICAL (CAB Review Required)' : changeRiskScore > 10 ? 'HIGH' : changeRiskScore > 5 ? 'MEDIUM' : 'LOW';

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-purple-200 border-4 border-black rounded-2xl p-6 shadow-pop bg-dots">
        <div className="flex items-center gap-3">
          <div className="bg-black text-purple-300 p-3 rounded-2xl border-2 border-white shadow-[2px_2px_0px_0px_#000]">
            <Calculator className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-black">ISO 20000-1 ITSM Calculation Lab</h2>
            <p className="text-sm font-bold text-purple-950 mt-1">
              Interactive tools for SLA Uptime %, Allowed Downtime, MTTR/MTBF Reliability, and CAB Change Risk Rating!
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b-4 border-black pb-3">
        <button
          onClick={() => setActiveTab('sla')}
          className={`px-5 py-2.5 rounded-xl border-3 font-black text-xs md:text-sm transition-all shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 ${
            activeTab === 'sla' ? 'bg-black text-yellow-400 border-black' : 'bg-white text-black border-black hover:bg-yellow-100'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>SLA & Uptime %</span>
        </button>

        <button
          onClick={() => setActiveTab('reliability')}
          className={`px-5 py-2.5 rounded-xl border-3 font-black text-xs md:text-sm transition-all shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 ${
            activeTab === 'reliability' ? 'bg-black text-yellow-400 border-black' : 'bg-white text-black border-black hover:bg-yellow-100'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>MTTR & MTBF Calculator</span>
        </button>

        <button
          onClick={() => setActiveTab('changeRisk')}
          className={`px-5 py-2.5 rounded-xl border-3 font-black text-xs md:text-sm transition-all shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 ${
            activeTab === 'changeRisk' ? 'bg-black text-yellow-400 border-black' : 'bg-white text-black border-black hover:bg-yellow-100'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>CAB Change Risk Scorecard</span>
        </button>
      </div>

      {/* SLA Tab */}
      {activeTab === 'sla' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop space-y-6">
          <h3 className="text-xl font-black text-black uppercase flex items-center gap-2">
            ⏱️ SLA Availability & Maximum Allowed Downtime
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 bg-yellow-50 p-4 rounded-2xl border-3 border-black">
              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">
                  Target SLA Availability (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="90"
                  max="100"
                  value={slaTargetPercent}
                  onChange={(e) => setSlaTargetPercent(parseFloat(e.target.value) || 99.0)}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-lg font-black text-black shadow-pop-sm"
                />
              </div>

              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">
                  Actual Outage Downtime This Month (Minutes)
                </label>
                <input
                  type="number"
                  min="0"
                  value={actualDowntimeMins}
                  onChange={(e) => setActualDowntimeMins(parseInt(e.target.value) || 0)}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-lg font-black text-black shadow-pop-sm"
                />
              </div>
            </div>

            {/* SLA Output Results */}
            <div className="bg-cyan-100 p-5 rounded-2xl border-3 border-black space-y-4 shadow-pop-sm">
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <span className="text-xs font-black uppercase text-cyan-900">SLA Performance Result</span>
                <span
                  className={`text-xs font-black px-3 py-1 rounded-full border-2 border-black ${
                    isSlaMet ? 'bg-emerald-400 text-black' : 'bg-red-500 text-white'
                  }`}
                >
                  {isSlaMet ? '✅ SLA MET' : '❌ SLA BREACHED'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white p-3 rounded-xl border-2 border-black">
                  <span className="text-[10px] font-black uppercase text-gray-600 block">Max Allowed Downtime/Mo</span>
                  <span className="text-lg font-black text-black">{maxAllowedDowntimeMinsMonth.toFixed(1)} Mins</span>
                </div>

                <div className="bg-white p-3 rounded-xl border-2 border-black">
                  <span className="text-[10px] font-black uppercase text-gray-600 block">Achieved Availability %</span>
                  <span className="text-lg font-black text-black">{achievedAvailability.toFixed(3)}%</span>
                </div>
              </div>

              <p className="text-xs font-bold text-black leading-relaxed bg-white/80 p-3 rounded-xl border-2 border-black">
                💡 Clause 8.3.2 Note: If actual downtime ({actualDowntimeMins} min) exceeds maximum allowed downtime ({maxAllowedDowntimeMinsMonth.toFixed(1)} min), an SLA breach report and Corrective Action must be logged under Clause 10.1!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Reliability Tab */}
      {activeTab === 'reliability' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop space-y-6">
          <h3 className="text-xl font-black text-black uppercase flex items-center gap-2">
            📊 MTTR (Mean Time To Repair) & MTBF (Mean Time Between Failures)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 bg-purple-50 p-4 rounded-2xl border-3 border-black">
              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">Total Operating Period (Hours)</label>
                <input
                  type="number"
                  value={totalOperatingHours}
                  onChange={(e) => setTotalOperatingHours(parseInt(e.target.value) || 1)}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-lg font-black text-black shadow-pop-sm"
                />
              </div>

              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">Number of Service Outages / Incidents</label>
                <input
                  type="number"
                  value={numberOfFailures}
                  onChange={(e) => setNumberOfFailures(parseInt(e.target.value) || 0)}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-lg font-black text-black shadow-pop-sm"
                />
              </div>

              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">Total Repair Outage Time (Minutes)</label>
                <input
                  type="number"
                  value={totalOutageMins}
                  onChange={(e) => setTotalOutageMins(parseInt(e.target.value) || 0)}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-lg font-black text-black shadow-pop-sm"
                />
              </div>
            </div>

            {/* Results */}
            <div className="bg-yellow-200 p-5 rounded-2xl border-3 border-black space-y-4 shadow-pop-sm">
              <h4 className="text-xs font-black uppercase text-black border-b-2 border-black pb-2">
                Service Reliability Metrics
              </h4>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white p-3 rounded-xl border-2 border-black">
                  <span className="text-[10px] font-black uppercase text-gray-600 block">MTTR (Mean Time to Repair)</span>
                  <span className="text-xl font-black text-black">{mttrMins.toFixed(1)} Mins</span>
                </div>

                <div className="bg-white p-3 rounded-xl border-2 border-black">
                  <span className="text-[10px] font-black uppercase text-gray-600 block">MTBF (Mean Time Between Failures)</span>
                  <span className="text-xl font-black text-black">{mtbfHours.toFixed(1)} Hours</span>
                </div>
              </div>

              <p className="text-xs font-bold text-black leading-relaxed bg-white/80 p-3 rounded-xl border-2 border-black">
                💡 ISO 20000-1 Clause 8.7.1 requirement: A lower MTTR demonstrates efficient Incident Management (8.6.1), while a higher MTBF proves strong Problem Management (8.6.3) and proactive maintenance!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Change Risk Tab */}
      {activeTab === 'changeRisk' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop space-y-6">
          <h3 className="text-xl font-black text-black uppercase flex items-center gap-2">
            🛡️ Change Advisory Board (CAB) Risk Scorecard
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 bg-emerald-50 p-4 rounded-2xl border-3 border-black">
              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">
                  CI Asset Criticality (1 = Low, 5 = Core Production DB)
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={ciCriticality}
                  onChange={(e) => setCiCriticality(parseInt(e.target.value))}
                  className="w-full accent-black"
                />
                <span className="text-sm font-black text-black">Rating: {ciCriticality}/5</span>
              </div>

              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">Testing Completeness in Staging</label>
                <select
                  value={testingLevel}
                  onChange={(e) => setTestingLevel(parseInt(e.target.value))}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-sm font-black text-black shadow-pop-sm"
                >
                  <option value={1}>1 - Untested / Barely Tested</option>
                  <option value={2}>2 - Manual Testing Completed</option>
                  <option value={3}>3 - Automated CI/CD Regression Passed</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-black text-black uppercase block mb-1">Rollback Plan Readiness</label>
                <select
                  value={rollbackPlan}
                  onChange={(e) => setRollbackPlan(parseInt(e.target.value))}
                  className="w-full p-3 bg-white border-3 border-black rounded-xl text-sm font-black text-black shadow-pop-sm"
                >
                  <option value={1}>1 - No Rollback Plan</option>
                  <option value={2}>2 - Manual Rollback Script</option>
                  <option value={3}>3 - Automated Instant Rollback</option>
                </select>
              </div>
            </div>

            {/* CAB Risk Output */}
            <div className="bg-red-100 p-5 rounded-2xl border-3 border-black space-y-4 shadow-pop-sm">
              <span className="text-xs font-black uppercase text-red-950 block border-b-2 border-black pb-2">
                CAB Change Risk Rating
              </span>

              <div className="bg-white p-4 rounded-xl border-3 border-black text-center space-y-1">
                <span className="text-xs font-black uppercase text-gray-600 block">Risk Rating Level</span>
                <span className="text-2xl font-black text-red-600 block">{changeRiskLevel}</span>
                <span className="text-xs font-bold text-black">Calculated Score: {changeRiskScore}</span>
              </div>

              <p className="text-xs font-bold text-black leading-relaxed bg-white/80 p-3 rounded-xl border-2 border-black">
                💡 Clause 8.5.1 Rule: Changes rated HIGH or CRITICAL require formal Change Advisory Board (CAB) review, scheduled maintenance window, and executive sign-off!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
