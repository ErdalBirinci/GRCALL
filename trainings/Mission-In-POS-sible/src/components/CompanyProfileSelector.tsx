import React from 'react';
import { Shield, Server } from 'lucide-react';
import { SAQType } from '../lib/pciDb';

export function CompanyProfileSelector({ onSelect }: { onSelect: (saqType: SAQType) => void }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000]">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black text-black mb-2 uppercase tracking-wide">Select Company Profile</h2>
        <p className="text-xl font-bold text-slate-600">Choose your SAQ path to determine the scope and difficulty.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl">
        <button 
          onClick={() => onSelect('A')}
          className="flex-1 bg-green-300 p-8 rounded-2xl border-4 border-black hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#000] shadow-[6px_6px_0px_0px_#000] transition-all text-left group rotate-[-2deg]"
        >
          <div className="w-16 h-16 bg-white border-4 border-black text-black rounded-xl flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000]">
            <Shield size={32} />
          </div>
          <h3 className="text-3xl font-black text-black mb-2 uppercase">SAQ A</h3>
          <p className="text-sm font-bold text-black uppercase tracking-widest mb-4 bg-white px-2 py-1 inline-block border-2 border-black">Easy Mode • Outsourced</p>
          <p className="text-lg font-bold text-slate-800 leading-relaxed bg-white/50 p-3 border-2 border-black rounded-xl">
            The company uses an external iFrame/Redirect for payments. Focus heavily on Requirement 8 (MFA) and Requirement 11 (External Scans). Backend segmentation puzzles are simplified.
          </p>
        </button>

        <button 
          onClick={() => onSelect('D')}
          className="flex-1 bg-rose-400 p-8 rounded-2xl border-4 border-black hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#000] shadow-[6px_6px_0px_0px_#000] transition-all text-left group rotate-[2deg]"
        >
          <div className="w-16 h-16 bg-white border-4 border-black text-black rounded-xl flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000]">
            <Server size={32} />
          </div>
          <h3 className="text-3xl font-black text-black mb-2 uppercase">SAQ D</h3>
          <p className="text-sm font-bold text-black uppercase tracking-widest mb-4 bg-white px-2 py-1 inline-block border-2 border-black">Hard Mode • Full Stack</p>
          <p className="text-lg font-bold text-black leading-relaxed bg-white/50 p-3 border-2 border-black rounded-xl">
            The company stores, processes, and transmits PAN data on internal servers. All 12 Requirements are strictly enforced. Prepare for complex network scoping and encryption tasks.
          </p>
        </button>
      </div>
    </div>
  );
}
