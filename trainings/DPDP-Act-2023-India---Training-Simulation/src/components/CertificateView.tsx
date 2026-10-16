import React from 'react';
import confetti from 'canvas-confetti';
import { Shield, Award, Printer, Download, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { comicAudio } from '../utils/audio';

interface CertificateViewProps {
  candidateName: string;
  scorePct: number;
  certificateId: string;
  issueDate: string;
  onRetake: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  candidateName,
  scorePct,
  certificateId,
  issueDate,
  onRetake,
}) => {
  React.useEffect(() => {
    // Fire festive victory confetti
    comicAudio.playSuccessFanfare();
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  }, []);

  const handlePrint = () => {
    comicAudio.playPop();
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Print Action Bar (Hidden during printing) */}
      <div className="print:hidden bg-yellow-300 border-4 border-black p-4 rounded-2xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-black text-lg md:text-xl text-black uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-black fill-current" />
            DPDP ACT 2023 CERTIFICATE UNLOCKED!
          </h2>
          <p className="text-xs font-bold text-slate-800">
            Print or save your official certificate as a PDF for your professional portfolio.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="bg-black text-yellow-300 hover:bg-slate-900 font-black text-xs uppercase px-5 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2 active:translate-y-0.5"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>

          <button
            onClick={onRetake}
            className="bg-white hover:bg-slate-100 text-black font-black text-xs uppercase px-4 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> Retake
          </button>
        </div>
      </div>

      {/* Official Certificate Paper Document Frame */}
      <div className="bg-amber-50 border-8 border-black p-8 md:p-12 rounded-2xl shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative overflow-hidden text-center space-y-6 font-serif">
        {/* Decorative Corner Ornaments */}
        <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-black" />
        <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-black" />
        <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-black" />
        <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-black" />

        {/* Header Emblem */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-2xl bg-yellow-400 border-4 border-black flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <Shield className="w-12 h-12 text-black fill-current" />
          </div>
        </div>

        {/* Certificate Title */}
        <div className="space-y-1">
          <div className="font-sans font-black text-xs uppercase tracking-widest text-amber-900 bg-yellow-200 border border-black px-3 py-1 rounded-full w-fit mx-auto shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
            VERIFIED STATUTORY ACCOMPLISHMENT
          </div>
          <h1 className="font-sans font-black text-2xl md:text-4xl text-black uppercase tracking-tight">
            CERTIFICATE OF MASTERY
          </h1>
          <p className="font-sans font-bold text-xs md:text-sm text-slate-800 uppercase tracking-wider">
            DIGITAL PERSONAL DATA PROTECTION ACT, 2023 (INDIA)
          </p>
        </div>

        {/* Award Sentence */}
        <div className="space-y-3 py-2">
          <p className="text-xs md:text-sm italic font-medium text-slate-700">
            This is to officially certify that
          </p>
          <div className="font-sans font-black text-2xl md:text-4xl text-black border-b-4 border-black pb-2 max-w-lg mx-auto uppercase">
            {candidateName || 'Certified Data Privacy Practitioner'}
          </div>
          <p className="text-xs md:text-sm font-medium text-slate-800 max-w-xl mx-auto leading-relaxed">
            has successfully completed the comprehensive 45-minute interactive simulation and passed the statutory mastery examination with a score of <strong className="font-black text-black font-sans">{scorePct}%</strong>, demonstrating profound knowledge of Data Principal rights, Data Fiduciary obligations, children's data safeguards, breach reporting protocols, SDF compliance, and DPBI tribunal procedures.
          </p>
        </div>

        {/* Stamps & Verification Footer */}
        <div className="pt-6 border-t-3 border-black grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center font-sans">
          {/* Certificate ID */}
          <div className="text-left space-y-1">
            <span className="text-[10px] font-black uppercase text-slate-600 block">Certificate Ref ID:</span>
            <span className="font-mono font-bold text-xs bg-white border border-black px-2 py-1 rounded shadow-[1px_1px_0_0_rgba(0,0,0,1)] block text-center md:text-left">
              {certificateId}
            </span>
            <span className="text-[10px] font-bold text-slate-500 block">Issued On: {issueDate}</span>
          </div>

          {/* Official Seal Graphic */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-yellow-400 border-4 border-black flex flex-col items-center justify-center font-black text-[10px] uppercase text-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] rotate-6">
              <CheckCircle2 className="w-6 h-6 text-black" />
              <span>DPDP 2023</span>
              <span className="text-[8px]">VERIFIED</span>
            </div>
          </div>

          {/* Authority Sign-off */}
          <div className="text-right space-y-1">
            <div className="font-black text-xs uppercase text-black border-b-2 border-black pb-1 italic">
              Advocate Priya & Board Tribunal
            </div>
            <span className="text-[10px] font-bold text-slate-600 block uppercase">
              DPDP Act 2023 Simulation Authority
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
