import React from 'react';
import { UserProgress } from '../types';
import { X, Award, ShieldCheck, Printer, Sparkles } from 'lucide-react';

interface CertificateModalProps {
  progress: UserProgress;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  progress,
  onClose,
}) => {
  const studentName = progress.userName || "ISO 30415 Practitioner";
  const score = progress.examScore || 95;
  const dateStr = progress.completionDate || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const verificationId = "ISO-30415-" + Math.floor(100000 + Math.random() * 900000);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-12 max-w-4xl w-full shadow-[10px_10px_0_0_rgba(0,0,0,1)] relative space-y-8 my-auto print:shadow-none print:border-none print:p-0">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-xl shadow-[3px_3px_0_0_rgba(0,0,0,1)] print:hidden"
        >
          <X className="w-6 h-6 text-black" />
        </button>

        {/* Certificate Border & Content */}
        <div className="relative border-8 border-amber-400 p-6 sm:p-10 rounded-2xl bg-amber-50/40 text-center space-y-6">
          
          {/* Header Badge */}
          <div className="w-20 h-20 bg-amber-400 border-3 border-black rounded-full mx-auto flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-3">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-black tracking-widest text-purple-700 uppercase">
              International Organization for Standardization
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-black uppercase font-sans tracking-tight">
              Certificate of Completion
            </h1>
            <p className="text-sm font-bold text-slate-600 uppercase">
              ISO 30415:2021 Diversity and Inclusion (D&I) Management System Practitioner
            </p>
          </div>

          <div className="py-4 space-y-2">
            <div className="text-xs font-black uppercase text-slate-500">This is proudly presented to</div>
            <div className="text-3xl sm:text-4xl font-black text-rose-600 underline decoration-amber-400 decoration-wavy underline-offset-8">
              {studentName}
            </div>
            <p className="text-sm font-bold text-slate-700 max-w-xl mx-auto pt-2 leading-relaxed">
              For successfully completing the 45+ minute immersive ISO 30415 storybook training simulation, mastering core clauses (Leadership, Planning, Operation, Evaluation, Improvement), and passing the mastery exam with a score of <span className="font-black text-black">{score}%</span>.
            </p>
          </div>

          {/* Signatures & Verification footer */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-black/20 items-center text-center">
            <div>
              <div className="font-serif italic text-lg font-black text-slate-800">Dr. Maya Audit</div>
              <div className="text-[11px] font-black uppercase text-slate-500">Lead ISO 30415 Auditor</div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-emerald-400 border-2 border-black rounded-full flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                <ShieldCheck className="w-8 h-8 text-black" />
              </div>
              <span className="text-[10px] font-black uppercase text-emerald-700 mt-1">Verified Certified</span>
            </div>

            <div>
              <div className="font-mono text-xs font-black text-slate-800">{verificationId}</div>
              <div className="text-[11px] font-black uppercase text-slate-500">{dateStr}</div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 print:hidden">
          <button
            onClick={handlePrint}
            className="px-8 py-4 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-2xl font-black text-black text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center space-x-2"
          >
            <Printer className="w-5 h-5" />
            <span>Print or Save PDF Certificate</span>
          </button>
          
          <button
            onClick={onClose}
            className="px-8 py-4 bg-white hover:bg-slate-50 border-3 border-black rounded-2xl font-black text-black text-base shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
