import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/soundEffects';
import { Shield, Award, Printer, Download, Sparkles, CheckCircle2 } from 'lucide-react';

interface CertificateViewProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  examScorePercent: number;
  totalScore: number;
  timeSpentSeconds: number;
  onResetApp: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  userName,
  onUpdateUserName,
  examScorePercent,
  totalScore,
  timeSpentSeconds,
  onResetApp,
}) => {
  const [name, setName] = useState(userName || 'OT Security Specialist');
  const [issuedDate] = useState(() => new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  const [certId] = useState(() => 'IEC-62443-' + Math.floor(100000 + Math.random() * 900000));

  useEffect(() => {
    soundFx.playBadgeUnlock();
    // Launch celebratory confetti burst
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }
  }, []);

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  const minutesSpent = Math.max(45, Math.floor(timeSpentSeconds / 60));

  return (
    <div className="max-w-4xl mx-auto my-6 p-4">
      {/* Name Input Bar */}
      <div className="bg-yellow-300 border-4 border-black p-4 rounded-xl mb-6 shadow-[6px_6px_0px_#000] flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2">
          <Award className="w-6 h-6 text-black" />
          <span className="font-black text-sm uppercase text-black">CUSTOMIZE CERTIFICATE NAME:</span>
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            onUpdateUserName(e.target.value);
          }}
          placeholder="Enter your full legal name..."
          className="bg-white border-3 border-black px-4 py-2 rounded-lg font-black text-sm text-black focus:outline-none shadow-[2px_2px_0px_#000] w-full sm:w-72"
        />

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-black hover:bg-slate-800 text-yellow-400 font-black text-xs px-4 py-2.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_#fff] transition-all whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          <span>PRINT / SAVE PDF</span>
        </button>
      </div>

      {/* Official Certificate Container */}
      <div className="bg-yellow-50 border-8 border-black p-8 md:p-12 rounded-3xl shadow-[16px_16px_0px_#000] relative overflow-hidden text-center print:border-4 print:shadow-none print:p-6">
        {/* Corner Accents */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-8 border-l-8 border-black"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-8 border-r-8 border-black"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-8 border-l-8 border-black"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-8 border-r-8 border-black"></div>

        {/* Certificate Emblem */}
        <div className="inline-flex items-center justify-center bg-yellow-400 border-4 border-black p-4 rounded-full shadow-[4px_4px_0px_#000] mb-6">
          <Shield className="w-12 h-12 text-black" />
        </div>

        <h1 className="font-black text-3xl md:text-5xl uppercase tracking-wider text-black mb-2 italic">
          CERTIFICATE OF MASTERY
        </h1>
        <p className="font-extrabold text-xs md:text-sm uppercase tracking-widest text-slate-700 mb-6">
          IEC 62443 INDUSTRIAL AUTOMATION & CONTROL SYSTEMS CYBERSECURITY
        </p>

        <p className="text-sm font-serif italic text-slate-800 mb-2">This official credential certifies that</p>

        <div className="inline-block border-b-4 border-black pb-2 px-8 mb-6">
          <span className="font-black text-2xl md:text-4xl text-black tracking-wide uppercase">{name}</span>
        </div>

        <p className="text-sm md:text-base font-medium text-slate-900 max-w-2xl mx-auto mb-8 leading-relaxed">
          has successfully completed the comprehensive <strong className="font-black">45+ Minute Graphic Novel Simulation</strong> covering all 9 standards of the <strong className="font-black">IEC 62443 Series (Parts 1-1, 2-1, 2-3, 2-4, 3-1, 3-2, 3-3, 4-1, 4-2)</strong>, demonstrating advanced expertise in Zone & Conduit Architecture, Target Security Levels (SL-1 to SL-4), Foundational Requirements (FR1-FR7), and OT Incident Command.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-8 text-center font-mono">
          <div className="bg-white border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-bold text-slate-600 uppercase">EXAM SCORE</span>
            <span className="font-black text-lg text-emerald-700">{examScorePercent}%</span>
          </div>
          <div className="bg-white border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-bold text-slate-600 uppercase">TOTAL POINTS</span>
            <span className="font-black text-lg text-black">{totalScore} PTS</span>
          </div>
          <div className="bg-white border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-bold text-slate-600 uppercase">TIME ENGAGED</span>
            <span className="font-black text-lg text-purple-900">{minutesSpent} MIN</span>
          </div>
          <div className="bg-white border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-bold text-slate-600 uppercase">STATUS</span>
            <span className="font-black text-xs text-black bg-yellow-300 px-1 rounded">VERIFIED</span>
          </div>
        </div>

        {/* Certificate Signatures & Seal */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t-4 border-black pt-6 gap-6 max-w-2xl mx-auto">
          <div className="text-center sm:text-left">
            <div className="font-serif italic font-extrabold text-base text-black border-b-2 border-black pb-1 mb-1">
              Dr. Evelyn Cross
            </div>
            <p className="text-[10px] font-black uppercase text-slate-700">IEC 62443 Standards Committee Member</p>
          </div>

          {/* Gold Badge Stamp */}
          <div className="bg-yellow-400 border-4 border-black w-20 h-20 rounded-full flex flex-col items-center justify-center p-1 shadow-[4px_4px_0px_#000] rotate-6">
            <Sparkles className="w-5 h-5 text-black" />
            <span className="font-black text-[9px] uppercase text-black text-center leading-tight">OT CYBER GUARDIAN</span>
          </div>

          <div className="text-center sm:text-right">
            <p className="font-black text-xs text-black border-b-2 border-black pb-1 mb-1">{issuedDate}</p>
            <p className="text-[10px] font-mono text-slate-700">CREDENTIAL ID: {certId}</p>
          </div>
        </div>
      </div>

      {/* Restart Button */}
      <div className="mt-8 text-center print:hidden">
        <button
          onClick={() => {
            soundFx.playClick();
            onResetApp();
          }}
          className="bg-black hover:bg-slate-800 text-yellow-400 border-2 border-black font-black text-sm px-6 py-3 rounded-lg shadow-[4px_4px_0px_#fff] transition-all"
        >
          🔄 RETAKE SIMULATION & EXAM
        </button>
      </div>
    </div>
  );
};
