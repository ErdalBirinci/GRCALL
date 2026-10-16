import React, { useState } from 'react';
import { Calculator, X, AlertTriangle, ShieldAlert, Award } from 'lucide-react';
import { PENALTY_SCHEDULE } from '../data/actData';
import { comicAudio } from '../utils/audio';

interface PenaltyCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PenaltyCalculatorModal: React.FC<PenaltyCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [hasSecuritySafeguardFailure, setHasSecuritySafeguardFailure] = useState(true);
  const [hasBreachNotificationFailure, setHasBreachNotificationFailure] = useState(false);
  const [hasChildrenDataViolation, setHasChildrenDataViolation] = useState(false);
  const [hasSdfViolation, setHasSdfViolation] = useState(false);
  const [hasDataPrincipalDutyBreach, setHasDataPrincipalDutyBreach] = useState(false);
  const [recordsCount, setRecordsCount] = useState<number>(500000);

  if (!isOpen) return null;

  // Calculate estimated total maximum potential statutory penalty cap
  let maxFineCrores = 0;
  const triggeredItems: string[] = [];

  if (hasSecuritySafeguardFailure) {
    maxFineCrores += 250;
    triggeredItems.push('Section 8(5) Security Safeguards Failure: Up to ₹250 Crore');
  }
  if (hasBreachNotificationFailure) {
    maxFineCrores += 200;
    triggeredItems.push('Section 8(6) Breach Notification Failure: Up to ₹200 Crore');
  }
  if (hasChildrenDataViolation) {
    maxFineCrores += 200;
    triggeredItems.push('Section 9 Children Data Violation: Up to ₹200 Crore');
  }
  if (hasSdfViolation) {
    maxFineCrores += 150;
    triggeredItems.push('Section 10 SDF Obligation Failure: Up to ₹150 Crore');
  }
  if (hasDataPrincipalDutyBreach) {
    maxFineCrores += 0.0001; // ₹10,000
    triggeredItems.push('Section 15 Data Principal Duty Breach: Up to ₹10,000');
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-rose-100 border-4 border-black w-full max-w-3xl rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col overflow-hidden max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-rose-500 border-b-4 border-black p-4 flex items-center justify-between text-white shadow-[0_4px_0_0_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-400 text-black font-black flex items-center justify-center border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-lg md:text-xl text-white uppercase tracking-tight">
                Schedule 1 Penalty Risk Calculator
              </h2>
              <p className="text-xs font-bold text-rose-100 uppercase">
                Estimate Statutory Penalty Caps under DPDP Act 2023
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              comicAudio.playPop();
              onClose();
            }}
            className="w-10 h-10 bg-white hover:bg-yellow-200 text-black border-2 border-black rounded-lg font-black flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1 bg-white">
          <p className="text-xs md:text-sm font-semibold text-slate-800">
            Select the non-compliance factors applicable to your scenario to compute the maximum statutory penalty exposure under Schedule 1 of the Digital Personal Data Protection Act 2023.
          </p>

          {/* Checkboxes */}
          <div className="space-y-3">
            <label className="flex items-start gap-3 p-3 rounded-xl border-2 border-black bg-slate-50 hover:bg-yellow-50 cursor-pointer shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <input
                type="checkbox"
                checked={hasSecuritySafeguardFailure}
                onChange={(e) => {
                  comicAudio.playPop();
                  setHasSecuritySafeguardFailure(e.target.checked);
                }}
                className="w-5 h-5 rounded border-2 border-black mt-0.5 accent-black"
              />
              <div className="text-xs md:text-sm font-bold text-black">
                <span className="font-black text-rose-700">Section 8(5)</span>: Failure to take reasonable security safeguards to prevent personal data breach.
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border-2 border-black bg-slate-50 hover:bg-yellow-50 cursor-pointer shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <input
                type="checkbox"
                checked={hasBreachNotificationFailure}
                onChange={(e) => {
                  comicAudio.playPop();
                  setHasBreachNotificationFailure(e.target.checked);
                }}
                className="w-5 h-5 rounded border-2 border-black mt-0.5 accent-black"
              />
              <div className="text-xs md:text-sm font-bold text-black">
                <span className="font-black text-rose-700">Section 8(6)</span>: Failure to notify DPBI and affected Data Principals of breach.
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border-2 border-black bg-slate-50 hover:bg-yellow-50 cursor-pointer shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <input
                type="checkbox"
                checked={hasChildrenDataViolation}
                onChange={(e) => {
                  comicAudio.playPop();
                  setHasChildrenDataViolation(e.target.checked);
                }}
                className="w-5 h-5 rounded border-2 border-black mt-0.5 accent-black"
              />
              <div className="text-xs md:text-sm font-bold text-black">
                <span className="font-black text-rose-700">Section 9</span>: Violation of children data rules (no parental consent / behavioral ads).
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border-2 border-black bg-slate-50 hover:bg-yellow-50 cursor-pointer shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <input
                type="checkbox"
                checked={hasSdfViolation}
                onChange={(e) => {
                  comicAudio.playPop();
                  setHasSdfViolation(e.target.checked);
                }}
                className="w-5 h-5 rounded border-2 border-black mt-0.5 accent-black"
              />
              <div className="text-xs md:text-sm font-bold text-black">
                <span className="font-black text-rose-700">Section 10</span>: Non-compliance with Significant Data Fiduciary (SDF) obligations (DPO/DPIA).
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border-2 border-black bg-slate-50 hover:bg-yellow-50 cursor-pointer shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <input
                type="checkbox"
                checked={hasDataPrincipalDutyBreach}
                onChange={(e) => {
                  comicAudio.playPop();
                  setHasDataPrincipalDutyBreach(e.target.checked);
                }}
                className="w-5 h-5 rounded border-2 border-black mt-0.5 accent-black"
              />
              <div className="text-xs md:text-sm font-bold text-black">
                <span className="font-black text-rose-700">Section 15</span>: Data Principal duty violation (false complaint / impersonation).
              </div>
            </label>
          </div>

          {/* Records Slider */}
          <div className="bg-yellow-50 border-2 border-black p-4 rounded-xl space-y-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
            <div className="flex justify-between items-center text-xs font-black uppercase text-black">
              <span>Affected User Records Volume:</span>
              <span className="bg-yellow-400 border border-black px-2 py-0.5 rounded text-sm font-black">
                {recordsCount.toLocaleString('en-IN')} Users
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="10000000"
              step="50000"
              value={recordsCount}
              onChange={(e) => setRecordsCount(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          {/* Calculation Result Banner */}
          <div className="bg-rose-500 border-3 border-black text-white p-5 rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] space-y-3 text-center">
            <div className="text-xs font-black uppercase tracking-widest text-yellow-300 flex items-center justify-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              Maximum Cumulative Statutory Penalty Exposure
            </div>
            <div className="text-3xl md:text-5xl font-black text-yellow-300 tracking-tight drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
              {maxFineCrores > 0.001 ? `Up to ₹${maxFineCrores} CRORE` : 'Up to ₹10,000'}
            </div>
            <p className="text-xs font-bold text-rose-100">
              *Penalties under Schedule 1 are determined by DPBI based on factors including breach duration, mitigation steps, and gain derived.
            </p>
          </div>

          {/* Triggered Items List */}
          {triggeredItems.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-black uppercase text-black">Breakdown of Statutory Penalty Heads:</div>
              <ul className="space-y-1.5">
                {triggeredItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-rose-100 border border-black text-rose-950 font-bold text-xs p-2 rounded-lg flex items-center gap-2 shadow-[1px_1px_0_0_rgba(0,0,0,1)]"
                  >
                    <ShieldAlert className="w-4 h-4 text-rose-700 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
