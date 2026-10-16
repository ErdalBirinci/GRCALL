import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, GitMerge, ShieldCheck, AlertOctagon, FileCheck, Scale, ArrowRight } from 'lucide-react';

interface PipedaMindmapModalProps {
  onClose: () => void;
}

export const PipedaMindmapModal: React.FC<PipedaMindmapModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'principles' | 'breach' | 'sar'>('principles');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white border-6 border-black rounded-3xl max-w-4xl w-full p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative max-h-[90vh] flex flex-col">
        
        {/* Close */}
        <button
          onClick={() => {
            soundEffects.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 border-2 border-black p-2 rounded-full text-black"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-400 text-black p-2.5 rounded-xl border-2 border-black text-2xl font-black">
              🗺️
            </div>
            <div>
              <h2 className="text-2xl font-black text-black">
                Interactive PIPEDA Statutory Flowchart
              </h2>
              <p className="text-xs font-bold text-gray-700">
                Visual logic tree mapping principles, breach notification paths, and access requests.
              </p>
            </div>
          </div>

          <div className="flex items-center bg-gray-100 border-2 border-black rounded-xl p-1">
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('principles'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'principles' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Schedule 1 Principles
            </button>
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('breach'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'breach' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Breach Flow (Sec 10.1)
            </button>
            <button
              onClick={() => { soundEffects.playPop(); setActiveTab('sar'); }}
              className={`px-3 py-1.5 rounded-lg font-black text-xs transition-all ${
                activeTab === 'sar' ? 'bg-yellow-300 text-black border border-black' : 'text-gray-700'
              }`}
            >
              Access Request (Sec 9)
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2">
          
          {activeTab === 'principles' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-bold">
                <div className="bg-amber-100 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <span className="bg-yellow-300 border border-black px-2 py-0.5 rounded text-[10px] font-black uppercase text-black block mb-2 w-max">
                    1. FOUNDATION
                  </span>
                  <h4 className="font-black text-sm text-black mb-1">Accountability (P 4.1)</h4>
                  <p className="text-gray-800 font-medium text-[11px] leading-snug">
                    Designate CPO & sign binding DPAs for all cloud processors.
                  </p>
                </div>

                <div className="bg-cyan-100 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <span className="bg-cyan-300 border border-black px-2 py-0.5 rounded text-[10px] font-black uppercase text-black block mb-2 w-max">
                    2. DATA COLLECTION
                  </span>
                  <h4 className="font-black text-sm text-black mb-1">Purposes & Consent (P 4.2 & 4.3)</h4>
                  <p className="text-gray-800 font-medium text-[11px] leading-snug">
                    Specify purpose prior to collection. Express consent for sensitive data.
                  </p>
                </div>

                <div className="bg-pink-100 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <span className="bg-pink-300 border border-black px-2 py-0.5 rounded text-[10px] font-black uppercase text-black block mb-2 w-max">
                    3. SAFEGUARDS
                  </span>
                  <h4 className="font-black text-sm text-black mb-1">Security & Retention (P 4.5 & 4.7)</h4>
                  <p className="text-gray-800 font-medium text-[11px] leading-snug">
                    Encryption at rest/transit. Secure erasure after retention expiry.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 border-2 border-black p-4 rounded-2xl space-y-2">
                <h4 className="font-black text-xs uppercase tracking-wider text-black">
                  ENFORCEMENT & TRANSPARENCY PIPELINE
                </h4>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-black">
                  <div className="bg-white border border-black p-2 rounded-xl">Openness (P 4.8)</div>
                  <ArrowRight className="w-4 h-4 text-gray-500 hidden sm:block" />
                  <div className="bg-white border border-black p-2 rounded-xl">Individual Access (P 4.9)</div>
                  <ArrowRight className="w-4 h-4 text-gray-500 hidden sm:block" />
                  <div className="bg-white border border-black p-2 rounded-xl">Challenging Compliance (P 4.10)</div>
                  <ArrowRight className="w-4 h-4 text-gray-500 hidden sm:block" />
                  <div className="bg-yellow-300 border border-black p-2 rounded-xl">OPC Case Finding</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'breach' && (
            <div className="space-y-4 text-xs font-bold">
              <div className="bg-rose-50 border-3 border-black p-4 rounded-2xl space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-sm uppercase text-rose-950 flex items-center gap-2">
                  <AlertOctagon className="w-5 h-5 text-rose-600" />
                  <span>SECTION 10.1 SAFEGUARD BREACH DECISION TREE</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                  <div className="bg-white p-3 rounded-xl border border-black">
                    <strong className="block text-black font-black uppercase mb-1">Step 1: Security Incident</strong>
                    Safeguard breached (unauthorized access, loss, theft).
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-black">
                    <strong className="block text-black font-black uppercase mb-1">Step 2: RROSH Assessment</strong>
                    Evaluate Sensitivity × Misuse Likelihood.
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-black">
                    <strong className="block text-black font-black uppercase mb-1">Step 3: Dual Mandate</strong>
                    Log in 24-month register. Notify OPC & users if RROSH met.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sar' && (
            <div className="space-y-4 text-xs font-bold">
              <div className="bg-emerald-50 border-3 border-black p-4 rounded-2xl space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-sm uppercase text-emerald-950 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-emerald-700" />
                  <span>SECTION 9 SUBJECT ACCESS REQUEST (SAR) TIMELINE</span>
                </h4>

                <div className="space-y-2 text-[11px]">
                  <div className="bg-white p-2.5 rounded-xl border border-black flex items-center justify-between">
                    <span>1. Request Intake & Identity Verification</span>
                    <span className="bg-yellow-300 text-black px-2 py-0.5 rounded border border-black text-[10px] font-mono">Day 1</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-black flex items-center justify-between">
                    <span>2. Search Data Stores & Apply Statutory Redactions (Sec 9)</span>
                    <span className="bg-yellow-300 text-black px-2 py-0.5 rounded border border-black text-[10px] font-mono">Day 2-20</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-black flex items-center justify-between font-black text-black">
                    <span>3. Release Redacted File to Individual</span>
                    <span className="bg-emerald-400 text-black px-2 py-0.5 rounded border border-black text-[10px] font-mono">Max Day 30</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
