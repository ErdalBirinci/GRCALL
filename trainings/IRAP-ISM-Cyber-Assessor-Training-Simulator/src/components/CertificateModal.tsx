import React from 'react';
import { UserProgress } from '../types';
import { Award, Printer, X, Shield, CheckCircle } from 'lucide-react';

interface CertificateModalProps {
  progress: UserProgress;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ progress, onClose }) => {
  const currentDate = new Date().toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-2 relative shadow-2xl">
        {/* Modal Controls Bar */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="font-extrabold text-slate-900 text-sm">Official IRAP Training Certificate</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 py-2 rounded-xl text-xs comic-border flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-900 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Box */}
        <div id="printable-certificate" className="p-8 md:p-12 text-center bg-white comic-border-lg rounded-2xl m-2 bg-halftone-yellow">
          <div className="border-4 border-slate-900 p-6 md:p-8 rounded-xl bg-white relative">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black comic-border shadow-md">
                <Shield className="w-10 h-10" />
              </div>
            </div>

            <span className="bg-slate-900 text-amber-300 font-extrabold text-xs px-3 py-1 rounded uppercase tracking-widest comic-border">
              Australian Information Security Manual (ISM) & IRAP
            </span>

            <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mt-4 mb-1">
              CERTIFICATE OF COMPLETION
            </h1>

            <p className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-widest mb-6">
              Infosec Registered Assessors Program (IRAP) Training Simulation
            </p>

            <p className="text-slate-700 text-sm font-semibold mb-2">This is to certify that</p>
            <h2 className="text-2xl md:text-3xl font-black text-amber-600 underline underline-offset-8 mb-4">
              {progress.userName || 'Candidate Assessor'}
            </h2>

            <p className="text-slate-800 text-xs md:text-sm max-w-lg mx-auto font-medium leading-relaxed mb-6">
              has successfully completed 45+ minutes of interactive comic-style simulation covering Australian Cyber Security Centre (ACSC) Cyber Security Principles, Essential Eight Maturity Levels (ML1-ML3), ISM Control Guidelines, and IRAP Phase 1 & Phase 2 Assessment Tradecraft.
            </p>

            <div className="grid grid-cols-2 gap-4 border-t-2 border-slate-900 pt-6 max-w-md mx-auto text-xs font-bold text-slate-800">
              <div>
                <span className="block text-slate-400 uppercase text-[10px]">Date Issued:</span>
                <span>{currentDate}</span>
              </div>
              <div>
                <span className="block text-slate-400 uppercase text-[10px]">Total Score Earned:</span>
                <span>{progress.totalScore} Points (Exam Score: {progress.examScore || 85}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
