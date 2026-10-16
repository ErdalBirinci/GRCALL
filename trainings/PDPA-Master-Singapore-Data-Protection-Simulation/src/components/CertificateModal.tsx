import React, { useEffect } from 'react';
import { X, Printer, ShieldCheck, Award, QrCode } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/soundEffects';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  companyName: string;
  examScore?: number;
  completedAt?: string;
  certificateId?: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  userName,
  companyName,
  examScore = 100,
  completedAt,
  certificateId = 'PDPA-SG-2026-90412',
}) => {
  useEffect(() => {
    if (isOpen) {
      soundManager.playFanfare();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const displayDate = completedAt || new Date().toLocaleDateString('en-SG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white border-8 border-black rounded-3xl w-full max-w-4xl shadow-[16px_16px_0px_#000] overflow-hidden flex flex-col relative print:border-4 print:shadow-none print:max-w-none print:w-full print:m-0 my-auto">
        {/* Top Control Bar (Hidden during printing) */}
        <div className="bg-yellow-400 border-b-4 border-black p-3 sm:p-4 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 stroke-[2.5]" />
            <h3 className="font-mono font-black text-base sm:text-lg uppercase text-black">
              OFFICIAL CERTIFICATE OF PDPA COMPETENCY
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-3.5 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              onClick={() => {
                soundManager.playPop();
                onClose();
              }}
              className="p-2 bg-red-500 text-white border-2 border-black rounded-xl shadow-[2px_2px_0_#000]"
            >
              <X className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Certificate Printable Canvas */}
        <div className="p-6 sm:p-12 bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-100 border-8 border-amber-300 relative text-center flex flex-col justify-between min-h-[520px]">
          {/* Decorative Corner Seals */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-black pointer-events-none" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-black pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-black pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-black pointer-events-none" />

          {/* Certificate Header */}
          <div className="space-y-2">
            <div className="inline-flex items-center justify-center gap-2 bg-red-600 text-white font-mono font-extrabold text-xs px-4 py-1 rounded-full border-2 border-black shadow-[3px_3px_0_#000] uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4" />
              SINGAPORE STATUTORY COMPLIANCE CREDENTIAL
            </div>

            <h1 className="font-mono font-black text-2xl sm:text-4xl uppercase text-black tracking-tight drop-shadow-[2px_2px_0_#fff]">
              CERTIFICATE OF PDPA MASTERY
            </h1>

            <p className="text-xs sm:text-sm font-bold uppercase text-slate-800 tracking-wider font-sans">
              THIS IS TO OFFICIALLY CERTIFY THAT
            </p>
          </div>

          {/* Trainee Name */}
          <div className="my-5 py-4 border-y-4 border-black bg-white/90 rounded-2xl shadow-[4px_4px_0_#000]">
            <h2 className="font-serif font-bold text-3xl sm:text-5xl text-blue-950 tracking-tight">
              {userName}
            </h2>
            <p className="font-mono font-extrabold text-sm text-slate-700 uppercase mt-1">
              {companyName}
            </p>
          </div>

          {/* Certificate Body */}
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm font-sans font-bold text-slate-900 leading-relaxed">
              has successfully completed all modules of the interactive curriculum and passed the certification exam on the{' '}
              <strong className="font-extrabold text-black">Singapore Personal Data Protection Act (PDPA)</strong>, mastering the 11 Data Protection Obligations, Do Not Call (DNC) Registry directives, NRIC guidelines, and mandatory 72-hour breach notification procedures.
            </p>

            <div className="inline-flex items-center gap-4 bg-yellow-300 border-2 border-black px-4 py-2 rounded-xl shadow-[2px_2px_0_#000] text-xs font-mono font-extrabold">
              <span>EXAM SCORE: {examScore}%</span>
              <span>•</span>
              <span>CREDENTIAL ID: {certificateId}</span>
            </div>
          </div>

          {/* Certificate Footer / Signature Seals & Verification QR */}
          <div className="grid grid-cols-3 items-end gap-4 pt-6 mt-6 border-t-2 border-black/30">
            {/* Signature 1 */}
            <div className="text-center">
              <div className="font-serif italic font-bold text-base sm:text-lg text-blue-900 border-b-2 border-black pb-1 mb-1">
                Commander Shield
              </div>
              <p className="text-[10px] font-mono font-extrabold uppercase text-slate-700">
                Lead PDPA Compliance Mentor
              </p>
            </div>

            {/* Official Badge Seal */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-amber-400 rounded-full border-4 border-black flex flex-col items-center justify-center shadow-[4px_4px_0_#000] rotate-3 transform">
                <Award className="w-8 h-8 text-black" />
                <span className="text-[8px] font-mono font-black text-black uppercase tracking-tighter">
                  PDPA SEAL
                </span>
              </div>
            </div>

            {/* QR Verification & Date */}
            <div className="text-right flex flex-col items-end">
              <div className="bg-white p-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_#000] mb-1">
                <QrCode className="w-10 h-10 text-black" />
              </div>
              <p className="text-[10px] font-mono font-extrabold uppercase text-slate-800">
                VERIFIED: {displayDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
