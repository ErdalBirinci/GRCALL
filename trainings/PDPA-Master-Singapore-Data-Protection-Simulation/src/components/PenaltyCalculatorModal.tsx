import React, { useState } from 'react';
import {
  X,
  Calculator,
  AlertTriangle,
  Building2,
  Users,
  ShieldAlert,
  FileCheck2,
  DollarSign,
  HelpCircle,
  TrendingUp,
  Scale
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface PenaltyCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PenaltyCalculatorModal: React.FC<PenaltyCalculatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [annualTurnover, setAnnualTurnover] = useState<number>(15); // in S$ Millions
  const [affectedIndividuals, setAffectedIndividuals] = useState<number>(25000);
  const [dataSensitivity, setDataSensitivity] = useState<'standard' | 'financial' | 'nric' | 'health'>('nric');
  const [negligenceLevel, setNegligenceLevel] = useState<'accidental' | 'negligent' | 'reckless' | 'deliberate'>('negligent');
  const [hasPriorBreaches, setHasPriorBreaches] = useState<boolean>(false);
  const [hasRemedialAction, setHasRemedialAction] = useState<boolean>(true);

  if (!isOpen) return null;

  // Calculation Logic under 2022 PDPA Amendments
  // Max statutory fine: up to 10% of annual turnover in Singapore (for turnover > S$10M) or S$1,000,000, whichever is higher.
  const turnoverInDollars = annualTurnover * 1000000;
  const statutoryCap = annualTurnover >= 10 ? Math.max(1000000, turnoverInDollars * 0.1) : 1000000;

  // Sensitivity multiplier
  const sensitivityMultiplier = {
    standard: 0.8,
    financial: 1.4,
    nric: 1.6,
    health: 2.0,
  }[dataSensitivity];

  // Negligence multiplier
  const negligenceMultiplier = {
    accidental: 0.5,
    negligent: 1.0,
    reckless: 1.8,
    deliberate: 2.5,
  }[negligenceLevel];

  // Impact scale from affected individuals
  const basePerIndividual = 12; // S$ base per record
  let rawEstimatedFine = affectedIndividuals * basePerIndividual * sensitivityMultiplier * negligenceMultiplier;

  if (hasPriorBreaches) rawEstimatedFine *= 1.35;
  if (hasRemedialAction) rawEstimatedFine *= 0.7; // 30% reduction for prompt containment & notification

  // Cap fine at statutory limit
  const estimatedFine = Math.min(statutoryCap, Math.round(rawEstimatedFine));
  const estimatedMinFine = Math.round(estimatedFine * 0.65);

  // Determine Risk Tier
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
  let riskBg = 'bg-emerald-500 text-white';
  if (estimatedFine > 50000) {
    riskLevel = 'MEDIUM';
    riskBg = 'bg-yellow-400 text-black';
  }
  if (estimatedFine > 250000) {
    riskLevel = 'HIGH';
    riskBg = 'bg-orange-500 text-white';
  }
  if (estimatedFine > 750000) {
    riskLevel = 'CRITICAL';
    riskBg = 'bg-rose-600 text-white animate-pulse';
  }

  const formatSgd = (val: number) => {
    return new Intl.NumberFormat('en-SG', {
      style: 'currency',
      currency: 'SGD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-[10px_10px_0_#000] relative space-y-6 my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 bg-amber-300 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-amber-300 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base sm:text-lg text-black uppercase leading-tight">
                PDPC STATUTORY FINES & PENALTY ESTIMATOR
              </h3>
              <p className="font-sans text-xs font-bold text-slate-800">
                Singapore Personal Data Protection Act 2022 Amendment Rules
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1.5 bg-white hover:bg-rose-100 border-2 border-black rounded-xl shadow-[2px_2px_0_#000] transition-all"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Input Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Annual Turnover Slider */}
          <div className="bg-amber-50 border-2 border-black p-3.5 rounded-2xl shadow-[2px_2px_0_#000] space-y-2">
            <div className="flex justify-between items-center font-mono text-xs font-extrabold text-black">
              <span className="flex items-center gap-1">
                <Building2 className="w-4 h-4 text-amber-700" />
                ANNUAL SG TURNOVER
              </span>
              <span className="bg-amber-300 px-2 py-0.5 rounded border border-black text-black">
                S${annualTurnover} Million
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              value={annualTurnover}
              onChange={(e) => setAnnualTurnover(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
            <p className="text-[11px] text-slate-600 font-medium">
              Turnover &gt; S$10M triggers the 10% statutory cap maximum under Section 29.
            </p>
          </div>

          {/* Affected Individuals Slider */}
          <div className="bg-amber-50 border-2 border-black p-3.5 rounded-2xl shadow-[2px_2px_0_#000] space-y-2">
            <div className="flex justify-between items-center font-mono text-xs font-extrabold text-black">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4 text-blue-700" />
                AFFECTED INDIVIDUALS
              </span>
              <span className="bg-blue-300 px-2 py-0.5 rounded border border-black text-black">
                {affectedIndividuals.toLocaleString()} records
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={100000}
              step={500}
              value={affectedIndividuals}
              onChange={(e) => setAffectedIndividuals(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
            <p className="text-[11px] text-slate-600 font-medium">
              Breaches affecting &ge; 500 individuals trigger mandatory PDPC notification.
            </p>
          </div>

          {/* Data Sensitivity */}
          <div className="bg-amber-50 border-2 border-black p-3.5 rounded-2xl shadow-[2px_2px_0_#000] space-y-2">
            <label className="font-mono text-xs font-extrabold text-black block">
              SENSITIVITY CATEGORY OF LEAKED DATA
            </label>
            <select
              value={dataSensitivity}
              onChange={(e) => setDataSensitivity(e.target.value as any)}
              className="w-full bg-white border-2 border-black rounded-xl p-2 font-sans font-bold text-xs text-black shadow-[2px_2px_0_#000] focus:outline-none"
            >
              <option value="standard">Standard (Name, Email, General Contact)</option>
              <option value="financial">Financial (Credit Card, Bank Accts, Income)</option>
              <option value="nric">NRIC / FIN / Passport Numbers (High Risk)</option>
              <option value="health">Health / Medical Records (Critical Risk)</option>
            </select>
          </div>

          {/* Negligence / Intent */}
          <div className="bg-amber-50 border-2 border-black p-3.5 rounded-2xl shadow-[2px_2px_0_#000] space-y-2">
            <label className="font-mono text-xs font-extrabold text-black block">
              NEGLIGENCE / CULPABILITY LEVEL
            </label>
            <select
              value={negligenceLevel}
              onChange={(e) => setNegligenceLevel(e.target.value as any)}
              className="w-full bg-white border-2 border-black rounded-xl p-2 font-sans font-bold text-xs text-black shadow-[2px_2px_0_#000] focus:outline-none"
            >
              <option value="accidental">Low / Accidental Human Error</option>
              <option value="negligent">Moderate / Lack of Security Patching</option>
              <option value="reckless">High / Ignored Repeated Security Warnings</option>
              <option value="deliberate">Severe / Intentional / Unlawful Sale of Data</option>
            </select>
          </div>
        </div>

        {/* Toggle Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex items-center gap-3 p-3 bg-slate-100 border-2 border-black rounded-xl cursor-pointer hover:bg-slate-200 transition-all shadow-[2px_2px_0_#000]">
            <input
              type="checkbox"
              checked={hasPriorBreaches}
              onChange={(e) => setHasPriorBreaches(e.target.checked)}
              className="w-4 h-4 accent-black rounded"
            />
            <span className="font-sans font-bold text-xs text-black">
              Prior PDPC Enforcement Orders in past 3 years (+35% Penalty)
            </span>
          </label>

          <label className="flex items-center gap-3 p-3 bg-slate-100 border-2 border-black rounded-xl cursor-pointer hover:bg-slate-200 transition-all shadow-[2px_2px_0_#000]">
            <input
              type="checkbox"
              checked={hasRemedialAction}
              onChange={(e) => setHasRemedialAction(e.target.checked)}
              className="w-4 h-4 accent-black rounded"
            />
            <span className="font-sans font-bold text-xs text-black">
              Prompt Containment & PDPC Notification within 72 hrs (-30% Penalty)
            </span>
          </label>
        </div>

        {/* Estimated Fine Output Card */}
        <div className="bg-slate-900 border-4 border-black text-white p-5 rounded-2xl shadow-[6px_6px_0_#000] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-mono font-extrabold text-xs uppercase text-amber-400 flex items-center gap-1.5">
              <Scale className="w-4 h-4" />
              ESTIMATED PDPC FINANCIAL PENALTY RANGE
            </span>
            <span className={`font-mono font-black text-xs px-2.5 py-0.5 rounded border border-black ${riskBg}`}>
              RISK: {riskLevel}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <div className="font-mono font-black text-2xl sm:text-4xl text-amber-300 tracking-tight">
                {formatSgd(estimatedMinFine)} – {formatSgd(estimatedFine)}
              </div>
              <p className="text-xs text-slate-300 font-medium mt-1">
                Estimated statutory fine under Section 29, PDPA Singapore.
              </p>
            </div>

            <div className="text-right border-t sm:border-t-0 sm:border-l border-slate-700 pt-2 sm:pt-0 sm:pl-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">STATUTORY CAP FOR YOUR TURNOVER</span>
              <span className="font-mono font-bold text-sm text-cyan-400">
                {formatSgd(statutoryCap)}
              </span>
            </div>
          </div>

          {/* Mandatory Directives */}
          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs space-y-1">
            <span className="font-mono font-bold text-amber-400 uppercase text-[10px] block">
              EXPECTED MANDATORY ENFORCEMENT DIRECTIVES:
            </span>
            <ul className="list-disc list-inside text-slate-200 font-medium space-y-0.5">
              <li>Appoint certified Data Protection Officer (DPO) and record details with ACRA.</li>
              <li>Conduct mandatory independent vulnerability assessment & penetration testing (VAPT).</li>
              <li>Submit quarterly PDPA compliance progress reports to PDPC for 12 months.</li>
            </ul>
          </div>
        </div>

        {/* Action Close */}
        <div className="text-right">
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            CLOSE ESTIMATOR
          </button>
        </div>
      </div>
    </div>
  );
};
