import React, { useState } from 'react';
import { Award, Printer, Download, X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface CertificateModalProps {
  score: number;
  completedAt: string;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  score,
  completedAt,
  onClose,
}) => {
  const [candidateName, setCandidateName] = useState('Alex Morgan');

  const formattedDate = new Date(completedAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const certificateHash = `PIPL-MASTER-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

  const handlePrint = () => {
    soundFx.playPageTurn();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-[10px_10px_0_0_rgba(0,0,0,1)] my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 border-2 border-black"
        >
          <X className="w-5 h-5 text-slate-800" />
        </button>

        {/* Name Customizer Input */}
        <div className="mb-6 bg-amber-50 border-2 border-black p-3 rounded-xl print:hidden">
          <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">
            ENTER CANDIDATE NAME FOR CERTIFICATE:
          </label>
          <input
            type="text"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-lg p-2 font-black text-sm text-slate-900 outline-none"
          />
        </div>

        {/* Printable Certificate Canvas Frame */}
        <div className="relative border-8 border-slate-900 p-6 sm:p-10 rounded-2xl bg-gradient-to-b from-amber-50 to-orange-50 text-slate-900 shadow-inner">
          {/* Retro Border Accents */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-4 border-l-4 border-black" />
          <div className="absolute top-2 right-2 w-8 h-8 border-t-4 border-r-4 border-black" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-4 border-l-4 border-black" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-4 border-r-4 border-black" />

          {/* Header Seal */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-600 border-3 border-black flex items-center justify-center text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] mb-3">
              <ShieldCheck className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="font-black text-xs uppercase tracking-widest text-red-600">
              OFFICIAL CERTIFICATE OF COMPLIANCE MASTERY
            </div>

            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-900 mt-1">
              PIPL COMPLIANCE MASTER
            </h1>

            <div className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-0.5">
              Personal Information Protection Law — People's Republic of China
            </div>
          </div>

          {/* Body Statement */}
          <div className="text-center my-6 space-y-2">
            <p className="text-xs uppercase font-bold text-slate-500">THIS CERTIFIES THAT</p>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 border-b-2 border-black pb-1 inline-block px-6">
              {candidateName || 'Valued Candidate'}
            </div>
            <p className="text-xs font-semibold text-slate-700 max-w-xl mx-auto pt-2 leading-relaxed">
              has successfully completed the 45+ minute immersive PIPL Interactive Simulation and demonstrated master-level competency across Extraterritorial Jurisdiction (Art. 3), Consent & Legal Bases (Art. 13-14), Sensitive PI & Minors (Art. 28-31), CAC Cross-Border Security Assessments & SCCs (Art. 38-40), Data Subject Rights (Art. 45), and Legal Liabilities (Art. 66).
            </p>
          </div>

          {/* Verification Footer */}
          <div className="flex flex-wrap items-end justify-between border-t-2 border-black/30 pt-4 text-xs font-bold text-slate-800">
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-black">CERTIFICATE ID:</div>
              <div className="font-mono font-black text-slate-900">{certificateHash}</div>
              <div className="text-[10px] text-slate-500 font-bold mt-0.5">ISSUED: {formattedDate}</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-12 bg-amber-300 border-2 border-black rounded flex items-center justify-center font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)] rotate-[-6deg]">
                PASSED {score}%
              </div>
              <div className="text-[9px] font-black uppercase mt-1 text-slate-600">OFFICIAL PIPL SEAL</div>
            </div>
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="flex items-center justify-end gap-3 mt-6 print:hidden">
          <button
            onClick={handlePrint}
            className="px-6 py-2.5 rounded-xl border-3 border-black font-black text-xs uppercase bg-yellow-300 hover:bg-yellow-400 text-slate-900 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>PRINT / SAVE CERTIFICATE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
