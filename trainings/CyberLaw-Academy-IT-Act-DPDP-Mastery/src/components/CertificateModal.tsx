import React from 'react';
import { Award, Shield, X, CheckCircle2, Sparkles, Printer } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalXP: number;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ isOpen, onClose, totalXP }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 dark:bg-slate-900 border-6 border-black rounded-3xl w-full max-w-4xl p-6 md:p-10 shadow-[12px_12px_0_0_#000] relative space-y-6">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-white hover:bg-red-100 text-slate-900 rounded-xl border-2 border-black flex items-center justify-center shadow-[2px_2px_0_0_#000]"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Certificate Border Frame */}
        <div className="border-4 border-dashed border-black dark:border-amber-400 p-6 md:p-10 rounded-2xl bg-white dark:bg-slate-950 space-y-8 text-center relative">
          
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-6 py-2 rounded-xl border-3 border-black font-black uppercase tracking-widest text-sm shadow-[3px_3px_0_0_#000] flex items-center gap-2">
            <Sparkles className="w-4 h-4 fill-black" />
            <span>Official Certificate of Mastery</span>
          </div>

          <div className="space-y-3 pt-4">
            <div className="w-16 h-16 bg-yellow-400 border-3 border-black rounded-2xl flex items-center justify-center mx-auto shadow-[4px_4px_0_0_#000]">
              <Shield className="w-9 h-9 text-black" />
            </div>
            <h2 className="text-xs uppercase tracking-widest font-black text-amber-700 dark:text-amber-400">
              CyberLaw Comic & Training Academy
            </h2>
            <h1 className="text-3xl md:text-5xl font-black font-serif text-slate-900 dark:text-white uppercase tracking-tight">
              Certificate of Completion
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              This prestigious certificate is proudly awarded to
            </p>
          </div>

          <div className="py-2 border-b-4 border-black dark:border-amber-400 max-w-xl mx-auto">
            <span className="text-2xl md:text-4xl font-black font-serif text-amber-600 dark:text-yellow-400">
              Cyber Law & DPDP Expert
            </span>
          </div>

          <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
            For successfully completing all 6 graphic novel issues, mastering the Information Technology Act, 2000 (Sections 43, 66, 79, etc.), and the Digital Personal Data Protection Act, 2023 with a total of <span className="font-black text-slate-900 dark:text-white">{totalXP} XP</span>.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t-2 border-slate-200 dark:border-slate-800 text-left">
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase">Date Issued</div>
              <div className="font-black text-slate-900 dark:text-white text-sm">{new Date().toLocaleDateString()}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase">Total XP Earned</div>
              <div className="font-black text-amber-600 dark:text-yellow-400 text-sm">{totalXP} XP</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-xs font-bold text-slate-500 uppercase">Verification ID</div>
              <div className="font-black text-slate-900 dark:text-white text-sm font-mono">CYBERLAW-2026-DPDP</div>
            </div>
          </div>

          <div className="pt-6 flex justify-center gap-4">
            <button
              onClick={handlePrint}
              className="bg-black text-yellow-400 hover:bg-slate-800 font-black px-6 py-3 rounded-xl border-2 border-black shadow-[4px_4px_0_0_#fff] flex items-center gap-2"
            >
              <Printer className="w-5 h-5" />
              <span>Print / Save Certificate</span>
            </button>
            <button
              onClick={onClose}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-xl border-2 border-black shadow-[4px_4px_0_0_#000]"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
