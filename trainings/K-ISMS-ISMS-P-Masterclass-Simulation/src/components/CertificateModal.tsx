import React from 'react';
import { Award, CheckCircle, Download, X } from 'lucide-react';
import { UserProgress } from '../types';

interface CertificateModalProps {
  progress: UserProgress;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ progress, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 dark:bg-zinc-900 border-4 border-zinc-900 dark:border-zinc-100 rounded-2xl max-w-2xl w-full p-8 shadow-[8px_8px_0px_#18181b] relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-zinc-200 dark:bg-zinc-800 hover:bg-rose-200 text-zinc-900 dark:text-zinc-100 p-2 rounded-lg border-2 border-zinc-900 font-bold"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-3">
          <div className="inline-block bg-yellow-400 text-zinc-900 p-4 rounded-2xl border-3 border-zinc-900 shadow-[4px_4px_0px_#18181b] text-4xl">
            🎓
          </div>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-zinc-100">
            Certificate of Completion
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 font-bold">
            Official K-ISMS & ISMS-P Masterclass Certification Simulator
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-800 border-3 border-zinc-900 dark:border-zinc-700 rounded-xl p-6 text-center space-y-4 shadow-[4px_4px_0px_#18181b]">
          <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold">This certifies that compliance officer has successfully mastered</p>
          <h3 className="text-xl font-black text-indigo-600 dark:text-indigo-400">
            Korean Information Security & Personal Information Protection Management System (K-ISMS-P)
          </h3>
          <div className="flex justify-center gap-6 pt-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
            <div>🏆 Exam Score: <span className="text-emerald-600 font-black">{progress.examScore}%</span></div>
            <div>🛡️ Compliance: <span className="text-indigo-600 font-black">{progress.compliancePercentage}%</span></div>
            <div>⭐ Total XP: <span className="text-amber-600 font-black">{progress.score}</span></div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => window.print()}
            className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-zinc-900 font-black rounded-xl border-3 border-zinc-900 shadow-[4px_4px_0px_#18181b] transition-all text-sm uppercase tracking-wide flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> Print / Save Certificate PDF
          </button>
        </div>
      </div>
    </div>
  );
};
