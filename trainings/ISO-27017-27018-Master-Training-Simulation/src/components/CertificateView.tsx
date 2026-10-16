import React, { useState } from 'react';
import { soundFx } from '../utils/audioSynth';

interface CertificateViewProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  examScore?: number;
  completedAt?: string;
  onClose: () => void;
  onOpenSocialCard?: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  userName,
  onUpdateUserName,
  examScore = 92,
  completedAt,
  onClose,
  onOpenSocialCard,
}) => {
  const [nameInput, setNameInput] = useState(userName || 'Cyber Security Guardian');
  const dateStr = completedAt || new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const certId = `ISO-MASTER-${Math.abs(
    nameInput.split('').reduce((acc, char) => acc + char.charCodeAt(0), 101)
  )}-2026`;

  const handlePrint = () => {
    soundFx.playPop();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="flex flex-col items-center max-w-4xl w-full">
        {/* Action Controls Bar (Hidden in Print) */}
        <div className="w-full flex items-center justify-between mb-4 print:hidden bg-amber-400 border-3 border-black p-3 rounded-xl shadow-bold-sm">
          <div className="flex items-center gap-2">
            <span className="font-bangers text-xl text-black">📜 Official ISO Certificate</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenSocialCard && (
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenSocialCard();
                }}
                className="bg-cyan-300 hover:bg-cyan-200 text-black border-2 border-black font-bangers text-lg px-3.5 py-1.5 rounded-lg shadow-bold-sm transition-transform active:scale-95 flex items-center gap-1 cursor-pointer"
              >
                📱 Social Media Card (PNG)
              </button>
            )}

            <button
              onClick={handlePrint}
              className="bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black font-bangers text-lg px-4 py-1.5 rounded-lg shadow-bold-sm transition-transform active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              🖨️ Print / Save PDF
            </button>

            <button
              onClick={onClose}
              className="bg-rose-500 hover:bg-rose-600 text-white border-2 border-black font-bangers text-lg h-9 w-9 rounded-lg shadow-bold-sm flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* PRINTABLE CERTIFICATE CARD */}
        <div className="bg-amber-50 border-[8px] border-black rounded-3xl p-6 md:p-12 w-full shadow-bold-xl relative overflow-hidden bg-halftone print:shadow-none print:border-4 print:my-0">
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-4 left-4 font-bangers text-3xl text-rose-600">
            ⚡
          </div>
          <div className="absolute top-4 right-4 font-bangers text-3xl text-rose-600">
            🛡️
          </div>
          <div className="absolute bottom-4 left-4 font-bangers text-3xl text-rose-600">
            🔒
          </div>
          <div className="absolute bottom-4 right-4 font-bangers text-3xl text-rose-600">
            🏆
          </div>

          <div className="border-4 border-dashed border-black rounded-2xl p-6 md:p-10 text-center bg-white shadow-bold-sm">
            {/* Header Badge */}
            <div className="inline-block bg-yellow-300 border-3 border-black px-6 py-1.5 rounded-full font-bebas text-lg text-black font-bold shadow-bold-sm mb-4">
              INTERNATIONAL CLOUD SECURITY & PRIVACY ACCREDITATION
            </div>

            <h1 className="font-bangers text-3xl md:text-5xl text-black tracking-wider uppercase mb-2">
              CERTIFICATE OF MASTERY
            </h1>

            <p className="font-body font-bold text-sm md:text-base text-slate-700 uppercase tracking-widest mb-6">
              ISO/IEC 27017:2015 & ISO/IEC 27018:2019
            </p>

            <p className="font-body text-xs md:text-sm text-slate-600 italic mb-2">
              This official certification is proudly awarded to:
            </p>

            {/* Editable Name Field */}
            <div className="my-4 inline-block max-w-md w-full">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  onUpdateUserName(e.target.value);
                }}
                className="font-bangers text-3xl md:text-4xl text-rose-600 text-center bg-yellow-50 border-b-4 border-black focus:outline-none w-full py-1 uppercase tracking-wide print:border-none print:bg-transparent"
                title="Click to edit recipient name"
              />
            </div>

            <p className="font-body text-xs md:text-sm text-slate-800 max-w-2xl mx-auto mb-8 leading-relaxed">
              having successfully completed 45+ minutes of intense graphic novel simulations, case file audits, technical hypervisor hardening challenges, and achieved a master examination score of{' '}
              <strong className="text-emerald-700 underline font-extrabold">{examScore}%</strong>.
            </p>

            {/* Badge Icons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <div className="bg-cyan-100 border-2 border-black px-4 py-2 rounded-xl text-center shadow-bold-sm">
                <span className="text-2xl block">⚡</span>
                <span className="font-bebas text-xs font-bold text-black">
                  ISO 27017 CLOUD CONTROLS
                </span>
              </div>
              <div className="bg-emerald-100 border-2 border-black px-4 py-2 rounded-xl text-center shadow-bold-sm">
                <span className="text-2xl block">🛡️</span>
                <span className="font-bebas text-xs font-bold text-black">
                  ISO 27018 PII PROTECTION
                </span>
              </div>
              <div className="bg-yellow-200 border-2 border-black px-4 py-2 rounded-xl text-center shadow-bold-sm">
                <span className="text-2xl block">🔍</span>
                <span className="font-bebas text-xs font-bold text-black">
                  LEAD AUDITOR VERIFIED
                </span>
              </div>
            </div>

            {/* Signatures & Verification Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t-3 border-black pt-6 items-end">
              {/* Captain Cloud Signature */}
              <div className="text-center">
                <div className="font-body italic text-lg text-slate-800 mb-1 border-b border-black inline-block px-4">
                  Captain Cloud (Commander Maya)
                </div>
                <p className="font-bebas text-xs text-slate-600 font-bold">
                  Lead Cloud Security Architect
                </p>
              </div>

              {/* Unique ID & Stamp */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-rose-500 border-3 border-black flex items-center justify-center text-white font-bangers text-xl shadow-bold-sm mb-1">
                  SEAL
                </div>
                <span className="font-mono text-[11px] font-bold text-slate-700">
                  ID: {certId}
                </span>
                <span className="font-body text-[10px] text-slate-500">
                  Issued: {dateStr}
                </span>
              </div>

              {/* Aegis Signature */}
              <div className="text-center">
                <div className="font-body italic text-lg text-slate-800 mb-1 border-b border-black inline-block px-4">
                  Aegis (Data Guardian Lex)
                </div>
                <p className="font-bebas text-xs text-slate-600 font-bold">
                  Chief Privacy Officer & PII Shield
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
