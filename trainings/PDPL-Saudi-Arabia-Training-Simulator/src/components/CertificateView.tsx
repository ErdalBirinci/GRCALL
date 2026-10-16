import React, { useRef, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Download, Printer, ShieldCheck, Award, ArrowLeft, RefreshCw } from 'lucide-react';

interface CertificateViewProps {
  score: number;
  userName?: string;
  userOrganization?: string;
  onBackToCourse: () => void;
  onUpdateName: (name: string, org: string) => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  score,
  userName = 'Data Privacy Officer',
  userOrganization = 'Saudi Enterprise Inc.',
  onBackToCourse,
  onUpdateName,
}) => {
  const [nameInput, setNameInput] = useState(userName);
  const [orgInput, setOrgInput] = useState(userOrganization);
  const [certId] = useState(`SDAIA-PDPL-${Math.floor(100000 + Math.random() * 900000)}`);
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Launch celebratory confetti upon loading certificate
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#006C35', '#F59E0B', '#06B6D4', '#10B981'],
    });
  }, []);

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateName(nameInput, orgInput);
  };

  const handlePrint = () => {
    window.print();
  };

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 animate-pop">
      
      {/* Top Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-slate-900 text-white p-4 rounded-2xl app-border app-shadow-sm">
        <button
          onClick={onBackToCourse}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-2 rounded-xl app-border-sm flex items-center space-x-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Modules</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl app-border-sm app-shadow-sm flex items-center space-x-2 uppercase"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate</span>
          </button>
        </div>
      </div>

      {/* Customizable Name Bar */}
      <form onSubmit={handleSaveInfo} className="mb-6 bg-amber-50 app-border p-4 rounded-2xl flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-black text-slate-600 uppercase mb-1">Recipient Name</label>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full bg-white app-border-sm px-3 py-1.5 rounded-lg text-xs font-bold text-slate-900 focus:outline-none"
            placeholder="Enter your full name"
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-black text-slate-600 uppercase mb-1">Organization / Employer</label>
          <input
            type="text"
            value={orgInput}
            onChange={(e) => setOrgInput(e.target.value)}
            className="w-full bg-white app-border-sm px-3 py-1.5 rounded-lg text-xs font-bold text-slate-900 focus:outline-none"
            placeholder="Enter company name"
          />
        </div>

        <button
          type="submit"
          className="bg-slate-900 hover:bg-slate-800 text-amber-300 font-black text-xs px-4 py-2 rounded-xl app-border-sm self-end"
        >
          Update Name
        </button>
      </form>

      {/* Official Certificate Card (Printable Layout) */}
      <div
        ref={certRef}
        id="printable-certificate"
        className="bg-amber-50 app-border-lg rounded-3xl p-8 sm:p-12 relative overflow-hidden border-8 border-slate-950 halftone-bg shadow-2xl text-slate-900 text-center"
      >
        {/* Certificate Outer Frame */}
        <div className="border-4 border-slate-950 p-6 sm:p-10 rounded-2xl bg-white relative">
          
          {/* Top Badge Stamp */}
          <div className="w-20 h-20 bg-emerald-600 text-slate-950 app-border rounded-full flex items-center justify-center text-4xl mx-auto mb-4 app-shadow-sm rotate-[-3deg]">
            🛡️
          </div>

          <span className="bg-slate-950 text-amber-400 font-extrabold text-xs px-3 py-1 rounded app-border-sm uppercase tracking-widest font-mono">
            OFFICIAL CERTIFICATE OF MASTERY
          </span>

          <h1 className="font-black text-2xl sm:text-4xl text-slate-900 mt-4 tracking-tight uppercase">
            PDPL SAUDI ARABIA CERTIFIED SPECIALIST
          </h1>

          <p className="text-xs sm:text-sm font-extrabold text-slate-600 mt-2 uppercase font-mono">
            PERSONAL DATA PROTECTION LAW • ROYAL DECREE NO. M/19 & M/148
          </p>

          <div className="my-8">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-extrabold">This is to officially certify that</p>
            <h2 className="text-2xl sm:text-4xl font-black text-emerald-800 my-2 font-serif border-b-2 border-emerald-800 inline-block px-6 py-1">
              {nameInput || 'Data Privacy Specialist'}
            </h2>
            <p className="text-xs font-extrabold text-slate-700 mt-1">
              Representing <span className="text-slate-950 underline">{orgInput || 'Saudi Arabia Enterprise'}</span>
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed font-medium">
            has successfully completed 45+ minutes of comprehensive interactive training, demonstrating practical mastery over KSA Personal Data Protection Law (PDPL), SDAIA Executive Regulations, Data Subject Rights, 72-Hour Breach Crisis Management, RoPA & DPIAs, and Cross-Border Transfer Mechanisms.
          </p>

          {/* Score & Certificate Details */}
          <div className="mt-8 pt-6 border-t-2 border-slate-900 flex flex-wrap items-center justify-between gap-4 text-left">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase">Examination Score</span>
              <span className="text-xl font-black text-emerald-600 font-mono">{score}% PASS RATE</span>
            </div>

            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase">Issue Date</span>
              <span className="text-xs font-extrabold text-slate-900">{today}</span>
            </div>

            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase">Verification Code</span>
              <span className="text-xs font-black text-slate-900 font-mono">{certId}</span>
            </div>

            <div className="text-center">
              <div className="w-24 h-10 border-b-2 border-slate-900 font-serif italic text-sm text-slate-800 flex items-end justify-center pb-1">
                Tariq Al-Mansoor
              </div>
              <span className="text-[9px] font-extrabold text-slate-500 uppercase block mt-1">Chief Privacy Examiner</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
