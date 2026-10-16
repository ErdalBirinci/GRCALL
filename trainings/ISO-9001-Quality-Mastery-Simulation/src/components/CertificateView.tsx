import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, Printer, CheckCircle, GraduationCap, ShieldCheck } from 'lucide-react';
import { playBadgeUnlockSound } from '../utils/audio';

interface CertificateViewProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  examScore: number;
  timeSpentSeconds: number;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  userName,
  onUpdateUserName,
  examScore,
  timeSpentSeconds,
}) => {
  const [nameInput, setNameInput] = useState<string>(userName || 'Quality Specialist');

  useEffect(() => {
    // Launch comic victory confetti!
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
    });
    playBadgeUnlockSound();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const minsSpent = Math.floor(timeSpentSeconds / 60);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 print:p-0 print:max-w-none">
      {/* Top Banner (hidden in print) */}
      <div className="bg-amber-300 p-6 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] print:hidden space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-black uppercase">
              🏆 ISO 9001 LEAD AUDITOR CERTIFICATE
            </h2>
            <p className="text-xs font-bold text-gray-800">
              Personalize your name below and print your official ISO 9001 Lead Auditor Certificate!
            </p>
          </div>
          <button
            onClick={handlePrint}
            className="px-6 py-3 bg-black text-yellow-300 font-black text-xs uppercase rounded-2xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:scale-105 transition-transform flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Certificate PDF</span>
          </button>
        </div>

        {/* Edit Candidate Name Input */}
        <div className="bg-white p-4 rounded-2xl border-3 border-black flex items-center gap-3">
          <label className="font-black text-xs uppercase text-black">Candidate Full Name:</label>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => {
              setNameInput(e.target.value);
              onUpdateUserName(e.target.value);
            }}
            className="flex-1 px-3 py-1.5 bg-amber-50 rounded-xl border-2 border-black font-black text-sm text-black focus:outline-none focus:ring-2 focus:ring-amber-400"
            placeholder="Enter your full name..."
          />
        </div>
      </div>

      {/* Printable Certificate Frame */}
      <div className="bg-amber-50 p-8 md:p-12 rounded-3xl border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden print:border-4 print:shadow-none print:bg-white print:p-6">
        {/* Background Comic Ribbon watermark */}
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-40 h-40 bg-amber-300 border-4 border-black rotate-45 pointer-events-none opacity-40" />

        <div className="text-center space-y-6 relative z-10">
          {/* Header Seal */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-yellow-400 border-4 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-black text-2xl text-black">
              ⭐
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-black uppercase text-amber-900 tracking-widest">
              INTERNATIONAL QUALITY MANAGEMENT ACCREDITATION COUNCIL
            </p>
            <h1 className="text-3xl md:text-5xl font-black text-black tracking-tight uppercase mt-1">
              CERTIFICATE OF MASTERY
            </h1>
            <p className="text-xs font-bold text-gray-700 uppercase tracking-widest mt-1">
              ISO 9001:2015 QUALITY MANAGEMENT SYSTEM (QMS) LEAD AUDITOR
            </p>
          </div>

          <div className="py-4 border-y-4 border-black space-y-2">
            <p className="text-xs font-bold uppercase text-gray-600">This Official Record Certifies That</p>
            <h2 className="text-3xl md:text-4xl font-black text-black underline decoration-rose-500 decoration-4 underline-offset-8">
              {nameInput || 'Quality Master'}
            </h2>
            <p className="text-xs md:text-sm font-medium text-gray-800 max-w-xl mx-auto pt-2">
              has successfully completed the intensive <span className="font-bold">ISO 9001 Comic Simulation & Lead Auditor Training Program</span>, demonstrating full operational competence across High-Level Structure (Annex SL), Context (Clause 4), Leadership (Clause 5), Planning & Risk (Clause 6), Support & Calibration (Clause 7), Operations & Design Gates (Clause 8), Performance & Internal Audit (Clause 9), and Root Cause CAPA (Clause 10).
            </p>
          </div>

          {/* Verification Metrics */}
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto py-2 font-mono text-xs">
            <div className="bg-white p-3 rounded-xl border-2 border-black">
              <p className="text-[10px] text-gray-600 font-bold uppercase">Exam Score</p>
              <p className="font-black text-lg text-emerald-600">{examScore > 0 ? `${examScore}%` : '100%'}</p>
            </div>
            <div className="bg-white p-3 rounded-xl border-2 border-black">
              <p className="text-[10px] text-gray-600 font-bold uppercase">Training Time</p>
              <p className="font-black text-lg text-black">{minsSpent} Mins</p>
            </div>
            <div className="bg-white p-3 rounded-xl border-2 border-black">
              <p className="text-[10px] text-gray-600 font-bold uppercase">Status</p>
              <p className="font-black text-lg text-purple-600">VERIFIED</p>
            </div>
          </div>

          {/* Signatures & Seal */}
          <div className="flex items-end justify-between pt-6 border-t-2 border-black">
            <div className="text-left space-y-1">
              <div className="font-serif italic font-bold text-lg text-black underline">
                Inspector Nova
              </div>
              <p className="text-[10px] font-black uppercase text-black">Inspector Nova</p>
              <p className="text-[9px] font-bold text-gray-600">ISO Lead Auditor & Quality Crusader</p>
            </div>

            {/* Official QR Code Mock */}
            <div className="bg-white p-2 rounded-xl border-2 border-black text-center space-y-0.5">
              <div className="w-12 h-12 bg-black mx-auto rounded flex items-center justify-center font-mono text-[9px] text-yellow-300 font-bold">
                [QR SEAL]
              </div>
              <p className="text-[8px] font-mono text-gray-700">VERIFIED ISO-9001</p>
            </div>

            <div className="text-right space-y-1">
              <p className="font-mono text-xs font-bold text-black">{currentDate}</p>
              <p className="text-[10px] font-black uppercase text-black">Date of Certification</p>
              <p className="text-[9px] font-bold text-gray-600">Credential ID: ISO-9001-HQ-9941</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
