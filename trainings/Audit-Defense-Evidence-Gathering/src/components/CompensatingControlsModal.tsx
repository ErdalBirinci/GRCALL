import React, { useState } from 'react';
import { X, Calculator, ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface CompensatingControlsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CompensatingControlsModal: React.FC<CompensatingControlsModalProps> = ({ isOpen, onClose }) => {
  const [missingPrimaryControl, setMissingPrimaryControl] = useState<string>('access_review');
  const [secondaryControl1, setSecondaryControl1] = useState<boolean>(true);
  const [secondaryControl2, setSecondaryControl2] = useState<boolean>(false);
  const [secondaryControl3, setSecondaryControl3] = useState<boolean>(true);

  if (!isOpen) return null;

  // Calculate compensating effectiveness score
  const calculateDefenseValidity = () => {
    let count = 0;
    if (secondaryControl1) count++;
    if (secondaryControl2) count++;
    if (secondaryControl3) count++;

    if (count === 3) {
      return {
        status: 'STRONG COMPENSATING DEFENSE',
        color: 'bg-emerald-400 text-slate-950',
        finding: 'CONFORMITY WITH OFI',
        description: 'Auditor Vance will accept your secondary controls as mitigating the primary control gap without issuing a Major Non-Conformity.',
      };
    } else if (count >= 1) {
      return {
        status: 'PARTIAL DEFENSE (WEAK)',
        color: 'bg-amber-400 text-slate-950',
        finding: 'MINOR NON-CONFORMITY',
        description: 'Secondary controls provide partial coverage, but a residual risk gap remains. Auditor Vance will issue a Minor Non-Conformity.',
      };
    } else {
      return {
        status: 'UNPROTECTED CONTROL GAP',
        color: 'bg-rose-500 text-white',
        finding: 'MAJOR NON-CONFORMITY',
        description: 'No effective compensating controls detected! Auditor Vance will issue a Major Non-Conformity.',
      };
    }
  };

  const validity = calculateDefenseValidity();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-purple-100 rounded-3xl border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-slate-950 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Calculator className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-purple-900 tracking-wider">COMPLIANCE TOOLKIT</span>
              <h3 className="text-xl font-black text-slate-950 uppercase tracking-tight">
                Compensating Controls Calculator
              </h3>
            </div>
          </div>
          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="p-2 bg-rose-500 text-white rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Step 1: Select Missing Primary Control */}
          <div className="bg-white p-4 rounded-2xl border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <label className="block text-xs font-black uppercase text-slate-600 mb-2">
              1. SELECT MISSING PRIMARY CONTROL:
            </label>
            <select
              value={missingPrimaryControl}
              onChange={(e) => setMissingPrimaryControl(e.target.value)}
              className="w-full bg-yellow-100 border-2 border-slate-950 rounded-xl p-2.5 font-bold text-sm text-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] focus:outline-none"
            >
              <option value="access_review">Control A.5.18 - Missing Quarterly Access Review Sign-Off</option>
              <option value="change_mgmt">Control A.8.25 - Emergency Friday Code Deploy Without Prior Ticket</option>
              <option value="vendor_soc2">Control A.5.19 - Vendor SOC 2 Expired / Missing Signed DPA</option>
              <option value="incident_forensic">Control A.5.28 - Wiped Compromised Pod Without Memory Snapshot</option>
            </select>
          </div>

          {/* Step 2: Toggle Available Secondary Compensating Controls */}
          <div className="bg-white p-4 rounded-2xl border-3 border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-3">
            <span className="block text-xs font-black uppercase text-slate-600 mb-1">
              2. EVALUATE SECONDARY COMPENSATING CONTROLS:
            </span>

            <label className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border-2 border-slate-950 cursor-pointer hover:bg-purple-100 transition-colors">
              <input
                type="checkbox"
                checked={secondaryControl1}
                onChange={(e) => setSecondaryControl1(e.target.checked)}
                className="w-5 h-5 accent-purple-600 rounded border-2 border-slate-950"
              />
              <div className="text-xs font-bold text-slate-900">
                <span className="font-black uppercase block">Automated GuardDuty / SSO Deprovisioning Rule</span>
                <span>Proves automated technical revocation or threat blocking was enforced independently.</span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border-2 border-slate-950 cursor-pointer hover:bg-purple-100 transition-colors">
              <input
                type="checkbox"
                checked={secondaryControl2}
                onChange={(e) => setSecondaryControl2(e.target.checked)}
                className="w-5 h-5 accent-purple-600 rounded border-2 border-slate-950"
              />
              <div className="text-xs font-bold text-slate-900">
                <span className="font-black uppercase block">Client-Side Anonymization / Pre-Filtering Proxy</span>
                <span>Ensures zero direct PII or unencrypted payload reaches external endpoints.</span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border-2 border-slate-950 cursor-pointer hover:bg-purple-100 transition-colors">
              <input
                type="checkbox"
                checked={secondaryControl3}
                onChange={(e) => setSecondaryControl3(e.target.checked)}
                className="w-5 h-5 accent-purple-600 rounded border-2 border-slate-950"
              />
              <div className="text-xs font-bold text-slate-900">
                <span className="font-black uppercase block">Automated CI/CD SAST Scans & Retrospective SLA</span>
                <span>Guarantees post-event verification and documentation within 72 hours.</span>
              </div>
            </label>
          </div>

          {/* Result Card */}
          <div className="bg-slate-950 p-4 rounded-2xl border-3 border-slate-950 text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-purple-300">CALCULATED AUDIT OUTCOME:</span>
              <span className={`px-2.5 py-0.5 rounded font-black text-xs uppercase border border-slate-950 ${validity.color}`}>
                {validity.finding}
              </span>
            </div>
            <h4 className="text-lg font-black uppercase text-amber-300 mb-1">{validity.status}</h4>
            <p className="text-xs font-bold text-slate-200 leading-relaxed">{validity.description}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t-3 border-slate-950 flex justify-end">
          <button
            onClick={() => {
              onClose();
              soundFx.playPop();
            }}
            className="px-6 py-2.5 bg-purple-400 text-slate-950 font-black text-xs uppercase rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-purple-500 transition-colors"
          >
            CLOSE CALCULATOR
          </button>
        </div>
      </div>
    </div>
  );
};
