import React, { useState } from 'react';
import { Calculator, X, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const POAMCalculatorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [cvssScore, setCvssScore] = useState<number>(7.5);
  const [vendorDependent, setVendorDependent] = useState<boolean>(false);
  const [exploitAvailable, setExploitAvailable] = useState<boolean>(false);

  if (!isOpen) return null;

  let severity: 'High' | 'Moderate' | 'Low' = 'Low';
  let slaDays = 180;
  let slaColor = 'bg-emerald-200 text-emerald-950 border-emerald-800';

  if (cvssScore >= 7.0 || exploitAvailable) {
    severity = 'High';
    slaDays = 30;
    slaColor = 'bg-rose-200 text-rose-950 border-rose-800';
  } else if (cvssScore >= 4.0) {
    severity = 'Moderate';
    slaDays = 90;
    slaColor = 'bg-amber-200 text-amber-950 border-amber-800';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm font-sans">
      <div className="bg-white w-full max-w-lg rounded-2xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="bg-emerald-300 border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-lg border-2 border-black">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-comic text-2xl text-slate-900 tracking-wide">
                POA&M SEVERITY & SLA CALCULATOR
              </h3>
              <p className="text-xs font-bold text-slate-800">
                Calculate FedRAMP remediation deadlines based on CVSS scores.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-rose-500 hover:bg-rose-400 text-white rounded-lg border-2 border-black font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* INPUT FORM */}
        <div className="p-6 space-y-5">
          {/* CVSS Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-bold text-sm text-slate-900">
              <span>CVSS v3.1 Base Score:</span>
              <span className="font-mono text-lg bg-black text-yellow-300 px-3 py-0.5 rounded border border-black">
                {cvssScore.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={cvssScore}
              onChange={e => setCvssScore(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 h-3 bg-slate-200 rounded-lg border-2 border-black cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-500 font-mono">
              <span>0.0 (None)</span>
              <span>3.9 (Low)</span>
              <span>6.9 (Moderate)</span>
              <span>10.0 (Critical)</span>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <label className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-black rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={exploitAvailable}
                onChange={e => setExploitAvailable(e.target.checked)}
                className="w-5 h-5 accent-rose-600 border-2 border-black rounded"
              />
              <div>
                <span className="font-bold text-xs sm:text-sm text-slate-900 block">
                  Public Exploit Code / Zero-Day Weaponized?
                </span>
                <span className="text-[11px] text-slate-600 leading-tight block">
                  FedRAMP automatically escalates weaponized vulnerabilities to HIGH severity regardless of base CVSS!
                </span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-black rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={vendorDependent}
                onChange={e => setVendorDependent(e.target.checked)}
                className="w-5 h-5 accent-amber-600 border-2 border-black rounded"
              />
              <div>
                <span className="font-bold text-xs sm:text-sm text-slate-900 block">
                  Vendor Dependency (Upstream Vendor Fix Pending)?
                </span>
                <span className="text-[11px] text-slate-600 leading-tight block">
                  Requires formal Deviation Request submission to Authorizing Official with vendor ticket reference.
                </span>
              </div>
            </label>
          </div>

          {/* SLA OUTPUT BOX */}
          <div className={`p-5 rounded-xl border-3 ${slaColor} space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg tracking-wide uppercase">
                FEDRAMP SEVERITY: {severity}
              </span>
              <span className="font-mono text-xs font-bold bg-black text-white px-2 py-0.5 rounded">
                CVSS {cvssScore.toFixed(1)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 shrink-0" />
              <div>
                <div className="font-comic text-2xl font-extrabold">
                  {slaDays} CALENDAR DAYS
                </div>
                <p className="text-xs font-semibold">
                  Mandatory remediation deadline from initial discovery date.
                </p>
              </div>
            </div>

            {vendorDependent && (
              <div className="bg-amber-100 border border-black p-2.5 rounded text-xs text-amber-950 font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-800" />
                <span>Vendor Dependency active! Prepare formal Deviation Package for AO sign-off.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
