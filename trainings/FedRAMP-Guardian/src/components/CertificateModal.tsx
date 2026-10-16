import React, { useEffect } from 'react';
import { UserProgress } from '../types';
import confetti from 'canvas-confetti';
import { Shield, Award, Printer, X, CheckCircle2, Star } from 'lucide-react';

interface Props {
  isOpen: boolean;
  progress: UserProgress;
  onClose: () => void;
}

export const CertificateModal: React.FC<Props> = ({ isOpen, progress, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-2xl border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden my-8">
        {/* MODAL CONTROL BAR (NO PRINT) */}
        <div className="no-print bg-yellow-300 border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-slate-900" />
            <h3 className="font-comic text-2xl text-slate-900">
              OFFICIAL FEDRAMP GUARDIAN DIPLOMA
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="comic-btn bg-cyan-400 hover:bg-cyan-300 text-black px-4 py-2 rounded-lg text-sm flex items-center gap-1.5 font-bold"
            >
              <Printer className="w-4 h-4" /> PRINT / DOWNLOAD PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-rose-500 hover:bg-rose-400 text-white rounded-lg border-2 border-black font-bold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE DIPLOMA FRAME */}
        <div className="p-8 md:p-12 bg-amber-50 relative border-8 border-double border-slate-900 m-4 rounded-xl space-y-6 text-center">
          {/* Halftone Overlay Background */}
          <div className="absolute inset-0 bg-halftone opacity-10 pointer-events-none rounded-xl" />

          {/* Official Seal Badge Header */}
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-yellow-400 border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center relative">
              <Shield className="w-10 h-10 text-slate-900" />
              <span className="font-display font-bold text-[10px] uppercase text-black">
                GSA / PMO
              </span>
            </div>
          </div>

          {/* Certificate Title */}
          <div className="space-y-2">
            <p className="font-display text-lg tracking-widest text-slate-600 uppercase font-bold">
              UNITED STATES FEDERAL CLOUD COMPLIANCE COUNCIL
            </p>
            <h1 className="font-comic text-4xl md:text-5xl text-slate-900 tracking-wide">
              CERTIFICATE OF MASTERCLASS MASTERY
            </h1>
            <p className="font-sans text-sm font-semibold text-slate-700">
              This official diploma certifies that
            </p>
          </div>

          {/* Recipient Name */}
          <div className="py-2 border-b-4 border-black inline-block px-8">
            <h2 className="font-comic text-3xl md:text-4xl text-cyan-800">
              {progress.userName || 'Special Agent CISO'}
            </h2>
            <p className="text-xs font-bold font-mono text-slate-600 mt-1">
              Organization: {progress.agencyName || 'Federal Cloud Services Team'}
            </p>
          </div>

          {/* Citation Text */}
          <p className="font-sans text-sm md:text-base text-slate-800 leading-relaxed max-w-2xl mx-auto font-medium">
            has successfully completed the 45-Minute Intensive Masterclass & Comic Simulation on <strong>FedRAMP Authorization</strong>. Demonstrating expert proficiency in FIPS 199 Categorization, NIST SP 800-53 Rev 5 Controls, JAB & Agency Pathways, Authorization Boundaries, FIPS Cryptography, SSP & POA&M Management, 3PAO Audits, and 24/7 Continuous Monitoring.
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto pt-2">
            <div className="bg-white p-3 rounded-lg border-2 border-black">
              <span className="text-[10px] font-bold text-slate-500 block">SECURITY SCORE</span>
              <span className="font-mono text-lg font-extrabold text-black">{progress.securityScore} PTS</span>
            </div>
            <div className="bg-white p-3 rounded-lg border-2 border-black">
              <span className="text-[10px] font-bold text-slate-500 block">EXAM SCORE</span>
              <span className="font-mono text-lg font-extrabold text-emerald-600">{progress.examScore || 100}%</span>
            </div>
            <div className="bg-white p-3 rounded-lg border-2 border-black">
              <span className="text-[10px] font-bold text-slate-500 block">BADGES EARNED</span>
              <span className="font-mono text-lg font-extrabold text-amber-600">{progress.badges.length} / 8</span>
            </div>
            <div className="bg-white p-3 rounded-lg border-2 border-black">
              <span className="text-[10px] font-bold text-slate-500 block">ISSUE DATE</span>
              <span className="font-mono text-xs font-extrabold text-slate-800">{formattedDate}</span>
            </div>
          </div>

          {/* Signatures Row */}
          <div className="pt-8 border-t-2 border-slate-300 flex flex-wrap items-center justify-between gap-6 font-sans">
            <div className="text-left space-y-1">
              <div className="font-comic text-xl text-slate-900 border-b-2 border-black pb-1">
                Commander Vance
              </div>
              <p className="text-[11px] font-bold text-slate-600">
                Director, FedRAMP Program Management Office
              </p>
            </div>

            <div className="text-right space-y-1">
              <div className="font-comic text-xl text-slate-900 border-b-2 border-black pb-1">
                Agent Alex
              </div>
              <p className="text-[11px] font-bold text-slate-600">
                Chief Information Security Officer Council
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
