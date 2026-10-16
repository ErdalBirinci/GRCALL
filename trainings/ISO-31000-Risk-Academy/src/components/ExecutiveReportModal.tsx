import React from 'react';
import { UserProgress } from '../types';
import { X, Award, Shield, CheckCircle2, Download } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface ExecutiveReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const ExecutiveReportModal: React.FC<ExecutiveReportModalProps> = ({ isOpen, onClose, progress }) => {
  if (!isOpen) return null;

  const completedCount = progress.completedChapters.length;
  const isCertified = progress.examSubmitted && progress.examScore >= 80;

  const handlePrint = () => {
    soundFX.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000 Risk Professional Executive Certificate</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Body */}
        <div className="p-8 overflow-y-auto space-y-6 flex-1 text-center">
          <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[6px_6px_0px_0px_#0f172a] space-y-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-amber-200 border-2 border-slate-900 px-3 py-1 rounded-xl text-xs font-black font-mono shadow-[2px_2px_0px_0px_#0f172a]">
              ISO 31000:2018
            </div>

            <div className="w-20 h-20 bg-amber-400 rounded-2xl border-3 border-slate-900 mx-auto flex items-center justify-center shadow-[3px_3px_0px_0px_#0f172a]">
              <Shield className="w-10 h-10 text-slate-900" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-mono font-black uppercase tracking-widest text-amber-700">Certificate of Professional Achievement</h3>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-mono tracking-tight">
                ISO 31000 RISK MANAGEMENT EXPERT
              </h2>
            </div>

            <p className="text-sm font-medium text-slate-600 max-w-lg mx-auto">
              This official credential is proudly presented to
            </p>

            <div className="text-2xl md:text-3xl font-black text-slate-900 font-mono border-b-4 border-slate-900 pb-2 inline-block px-8">
              {progress.userName || 'Trainee Agent'}
            </div>

            <p className="text-xs font-medium text-slate-700 max-w-md mx-auto leading-relaxed">
              For successfully completing all 6 simulation acts, mastering the 8 Principles, Risk Governance Framework, Risk Assessment Crucible, and Treatment Strategies under ISO 31000:2018.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-slate-900 text-left text-xs font-mono font-bold">
              <div>
                <span className="text-slate-500 block">Total Risk XP Earned:</span>
                <span className="text-slate-900 text-sm font-black">{progress.score} PTS</span>
              </div>
              <div>
                <span className="text-slate-500 block">Status:</span>
                <span className="text-emerald-700 text-sm font-black flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> {isCertified ? 'Fully Certified' : `Completed ${completedCount}/6 Acts`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-between items-center">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] text-xs uppercase"
          >
            <Download className="w-4 h-4" /> Print / Save Certificate
          </button>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};
