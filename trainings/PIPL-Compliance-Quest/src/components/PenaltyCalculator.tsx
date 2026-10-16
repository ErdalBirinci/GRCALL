import React, { useState } from 'react';
import { Scale, AlertTriangle, ShieldAlert, DollarSign, Building, FileText } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const PenaltyCalculator: React.FC = () => {
  const [annualTurnoverRMB, setAnnualTurnoverRMB] = useState<number>(50000000); // 50M RMB default
  const [infractionSeverity, setInfractionSeverity] = useState<'minor' | 'serious' | 'severe'>('serious');
  const [hasRefusedCorrection, setHasRefusedCorrection] = useState<boolean>(true);

  // PIPL Article 66 calculation logic
  const calculateFine = () => {
    let baseFineRmb = 0;
    let maxTurnoverPct = 0.05; // 5% of previous year's turnover

    if (infractionSeverity === 'minor') {
      baseFineRmb = 1000000; // 1M RMB
      maxTurnoverPct = 0.01;
    } else if (infractionSeverity === 'serious') {
      baseFineRmb = 50000000; // 50M RMB
      maxTurnoverPct = 0.05;
    } else {
      baseFineRmb = 100000000; // 100M+ RMB or 5% turnover
      maxTurnoverPct = 0.05;
    }

    const turnoverBasedFine = annualTurnoverRMB * maxTurnoverPct;
    const estimatedFine = Math.max(baseFineRmb, turnoverBasedFine);
    const personInChargeFineMin = 10000; // 10k RMB
    const personInChargeFineMax = 100000; // 100k RMB

    return {
      estimatedFineRmb: Math.round(estimatedFine),
      turnoverBasedFine: Math.round(turnoverBasedFine),
      personInChargeFineMin,
      personInChargeFineMax,
      isSevere: infractionSeverity === 'severe' || hasRefusedCorrection,
    };
  };

  const penalty = calculateFine();

  const formatRmb = (val: number) => {
    if (val >= 100000000) {
      return `${(val / 100000000).toFixed(1)} Billion RMB`;
    }
    if (val >= 10000) {
      return `${(val / 10000).toFixed(0)} Ten-Thousand (wan) RMB`;
    }
    return `${val.toLocaleString()} RMB`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="bg-white border-3 border-black rounded-2xl p-6 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-600 border-2 border-black flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <DollarSign className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="bg-red-100 text-red-900 font-black text-xs px-2.5 py-0.5 rounded border border-black uppercase">
              PIPL ARTICLE 66 STATUTORY FINES
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
              Statutory Penalty & Fine Estimator Calculator
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Calculate CAC (Cyberspace Administration of China) fines up to 50 Million RMB or 5% of annual turnover.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Parameters */}
        <div className="lg:col-span-7 bg-amber-50/70 border-3 border-black rounded-2xl p-5 sm:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-5">
          <div className="bg-white border-2 border-black p-4 rounded-xl">
            <label className="block font-black text-xs uppercase text-slate-800 mb-1">
              1. PREVIOUS YEAR ANNUAL TURNOVER (RMB):
            </label>
            <input
              type="number"
              step={10000000}
              value={annualTurnoverRMB}
              onChange={(e) => setAnnualTurnoverRMB(Number(e.target.value))}
              className="w-full bg-slate-50 border-2 border-black rounded-lg p-2.5 text-xs font-bold text-slate-900 focus:bg-white outline-none"
            />
            <div className="text-[11px] font-bold text-slate-500 mt-1">
              Current Setting: {formatRmb(annualTurnoverRMB)}
            </div>
          </div>

          <div className="bg-white border-2 border-black p-4 rounded-xl space-y-2">
            <label className="block font-black text-xs uppercase text-slate-800 mb-2">
              2. INFRACTION SEVERITY CATEGORY:
            </label>

            {[
              { id: 'minor', label: 'Minor Violation (Warning, order to rectify, minor illegal gains confiscation)' },
              { id: 'serious', label: 'Serious Violation (Up to 50M RMB or 5% turnover, business suspension)' },
              { id: 'severe', label: 'Severe / Repeated Breach with Refusal to Rectify (Max statutory penalties)' },
            ].map((sev) => (
              <button
                key={sev.id}
                onClick={() => {
                  soundFx.playPageTurn();
                  setInfractionSeverity(sev.id as any);
                }}
                className={`w-full text-left p-3 rounded-xl border-2 border-black font-bold text-xs transition-all ${
                  infractionSeverity === sev.id
                    ? 'bg-red-600 text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                {sev.label}
              </button>
            ))}
          </div>

          <div className="bg-white border-2 border-black p-4 rounded-xl">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-bold text-xs text-slate-800">
                Refusal to rectify or concealment of violation data from CAC inspectors?
              </span>
              <input
                type="checkbox"
                checked={hasRefusedCorrection}
                onChange={(e) => setHasRefusedCorrection(e.target.checked)}
                className="w-5 h-5 accent-red-600 border-2 border-black rounded"
              />
            </label>
          </div>
        </div>

        {/* Penalty Output Card */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-black/20 pb-3 mb-4">
                <span className="font-black text-xs uppercase text-slate-700">
                  CAC STATUTORY FINE ASSESSMENT
                </span>
                <span className="px-2.5 py-0.5 rounded font-black text-xs bg-red-600 text-white border border-black uppercase animate-pulse">
                  ART. 66 PENALTY
                </span>
              </div>

              <div className="bg-red-50 border-3 border-red-700 p-5 rounded-2xl mb-4 text-center">
                <div className="text-[11px] font-black uppercase text-red-900 mb-1">
                  ESTIMATED STATUTORY FINE RANGE
                </div>
                <div className="text-2xl sm:text-3xl font-black text-red-700">
                  {formatRmb(penalty.estimatedFineRmb)}
                </div>
                <div className="text-xs font-bold text-slate-700 mt-1">
                  (Up to 5% annual turnover or 50,000,000 RMB)
                </div>
              </div>

              <div className="space-y-2.5 text-xs font-bold text-slate-800">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-300">
                  <span>Person-in-Charge Fine:</span>
                  <span className="font-black text-red-600">
                    {formatRmb(penalty.personInChargeFineMin)} - {formatRmb(penalty.personInChargeFineMax)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-300">
                  <span>Business License Revocation Risk:</span>
                  <span className="font-black text-red-600">{penalty.isSevere ? 'VERY HIGH' : 'MODERATE'}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-300">
                  <span>Credit Blacklisting (Social Credit System):</span>
                  <span className="font-black text-red-600">APPLICABLE</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-black">
              <button
                onClick={() => soundFx.playCorrect()}
                className="w-full py-3 bg-slate-900 hover:bg-black text-yellow-300 font-black text-xs uppercase rounded-xl border-2 border-black flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>DOWNLOAD CAC DEFENSE REPORT</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
