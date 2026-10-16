import React, { useState } from 'react';
import {
  X,
  FileCheck,
  Download,
  Printer,
  Sparkles,
  ShieldAlert,
  Building,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface DpiaGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  companyName: string;
}

export const DpiaGeneratorModal: React.FC<DpiaGeneratorModalProps> = ({
  isOpen,
  onClose,
  userName,
  companyName,
}) => {
  const [projectName, setProjectName] = useState('New Generative AI Chatbot Portal');
  const [dataTypes, setDataTypes] = useState<string[]>(['Customer Email & Phone', 'User Search Queries']);
  const [hasCloudVendor, setHasCloudVendor] = useState(true);
  const [hasOverseasTransfer, setHasOverseasTransfer] = useState(true);
  const [step, setStep] = useState<1 | 2>(1);

  if (!isOpen) return null;

  const handlePrint = () => {
    soundManager.playPop();
    window.print();
  };

  const dpiaDocDate = new Date().toLocaleDateString('en-SG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-[10px_10px_0_#000] relative space-y-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 bg-indigo-300 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-indigo-300 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base sm:text-lg text-black uppercase leading-tight">
                DATA PROTECTION IMPACT ASSESSMENT (DPIA) WIZARD
              </h3>
              <p className="font-sans text-xs font-bold text-slate-800">
                Official PDPC Accountability Obligation Compliance Document
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1.5 bg-white hover:bg-slate-100 border-2 border-black rounded-xl shadow-[2px_2px_0_#000] transition-all"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {step === 1 ? (
          /* Step 1: Project Metadata Form */
          <div className="space-y-4">
            <div className="bg-amber-50 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0_#000] space-y-3">
              <div>
                <label className="font-mono text-xs font-extrabold text-black uppercase block mb-1">
                  PROJECT / INITIATIVE TITLE:
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full bg-white border-2 border-black rounded-xl p-2.5 font-mono font-bold text-xs text-black shadow-[2px_2px_0_#000]"
                />
              </div>

              <div>
                <label className="font-mono text-xs font-extrabold text-black uppercase block mb-1">
                  DATA TYPES PROCESSED IN THIS PROJECT:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans font-bold">
                  {[
                    'Customer Email & Phone',
                    'NRIC / FIN Identifiers',
                    'Credit Card / Payment Info',
                    'Employee HR Records',
                    'User Search Queries & Logs',
                    'Location / Geolocation Data',
                  ].map((dt) => {
                    const selected = dataTypes.includes(dt);
                    return (
                      <button
                        key={dt}
                        onClick={() => {
                          soundManager.playPop();
                          setDataTypes((prev) =>
                            selected ? prev.filter((item) => item !== dt) : [...prev, dt]
                          );
                        }}
                        className={`p-2 rounded-xl border-2 border-black text-left font-mono text-[11px] transition-all ${
                          selected
                            ? 'bg-indigo-300 text-black shadow-[2px_2px_0_#000]'
                            : 'bg-white text-slate-700'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '} {dt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <label className="flex items-center gap-2 bg-white p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasCloudVendor}
                    onChange={(e) => setHasCloudVendor(e.target.checked)}
                    className="w-4 h-4 accent-black"
                  />
                  <span className="font-sans font-bold text-xs text-black">
                    Uses Third-Party Cloud Data Intermediary
                  </span>
                </label>

                <label className="flex items-center gap-2 bg-white p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasOverseasTransfer}
                    onChange={(e) => setHasOverseasTransfer(e.target.checked)}
                    className="w-4 h-4 accent-black"
                  />
                  <span className="font-sans font-bold text-xs text-black">
                    Transfers Data Outside Singapore (Transfer Limitation)
                  </span>
                </label>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playFanfare();
                setStep(2);
              }}
              className="w-full bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs py-3 rounded-xl border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center gap-2"
            >
              <span>COMPILE & PREVIEW OFFICIAL DPIA REPORT</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* Step 2: Generated Formal DPIA Report */
          <div className="space-y-4">
            <div className="bg-amber-50 border-4 border-black p-5 rounded-2xl shadow-[6px_6px_0_#000] space-y-4 font-mono text-xs text-black">
              <div className="border-b-2 border-black pb-2 flex justify-between items-center">
                <div>
                  <span className="font-black text-sm uppercase block">DATA PROTECTION IMPACT ASSESSMENT (DPIA)</span>
                  <span className="text-[10px] text-slate-600 font-bold">REGULATORY FORM - PDPA ACCOUNTABILITY OBLIGATION</span>
                </div>
                <span className="bg-black text-yellow-300 px-2 py-1 rounded text-[10px] font-bold">
                  STATUS: APPROVED BY DPO
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border-2 border-black">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold block">ORGANIZATION:</span>
                  <span className="font-bold">{companyName || 'Lion City Enterprise'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold block">ASSESSOR / DPO:</span>
                  <span className="font-bold">{userName || 'Maya Tan'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold block">PROJECT NAME:</span>
                  <span className="font-bold">{projectName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold block">ASSESSMENT DATE:</span>
                  <span className="font-bold">{dpiaDocDate}</span>
                </div>
              </div>

              <div>
                <span className="font-black uppercase block mb-1">1. IDENTIFIED PERSONAL DATA CATEGORIES:</span>
                <div className="flex flex-wrap gap-1">
                  {dataTypes.map((dt) => (
                    <span key={dt} className="bg-indigo-100 border border-black px-2 py-0.5 rounded text-[10px] font-bold">
                      {dt}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-black uppercase block mb-1">2. RISK EVALUATION & MANDATORY CONTROLS:</span>
                <ul className="list-disc list-inside space-y-1 font-sans text-xs">
                  {hasCloudVendor && (
                    <li>
                      <strong>Cloud Vendor Risk (Section 21/24):</strong> Require binding Data Intermediary Addendum with end-to-end encryption at rest & transit.
                    </li>
                  )}
                  {hasOverseasTransfer && (
                    <li>
                      <strong>Transfer Limitation (Section 26):</strong> Enforce standard contractual clauses ensuring comparable Singapore PDPA protection standard overseas.
                    </li>
                  )}
                  <li>
                    <strong>Retention Limitation (Section 25):</strong> Automatic purge schedule set to 24 months post-account closure.
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => setStep(1)}
                className="bg-slate-200 hover:bg-slate-300 text-black font-mono font-extrabold text-xs px-4 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
              >
                EDIT PARAMETERS
              </button>

              <button
                onClick={handlePrint}
                className="bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>PRINT / SAVE AS PDF</span>
              </button>
            </div>
          </div>
        )}

        {/* Action Close */}
        <div className="text-right border-t-2 border-black/10 pt-3">
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            CLOSE DPIA WIZARD
          </button>
        </div>
      </div>
    </div>
  );
};
