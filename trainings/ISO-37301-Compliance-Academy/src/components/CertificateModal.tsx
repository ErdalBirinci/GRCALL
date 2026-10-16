import React, { useState } from 'react';
import { UserProgress } from '../types';
import { Award, Shield, CheckCircle2, Download, Printer, ArrowLeft } from 'lucide-react';

interface CertificateModalProps {
  progress: UserProgress;
  onUpdateUserName: (name: string) => void;
  onReturnToDashboard: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  progress,
  onUpdateUserName,
  onReturnToDashboard
}) => {
  const [nameInput, setNameInput] = useState(progress.userName || 'Compliance Professional');
  const [isEditing, setIsEditing] = useState(!progress.userName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateUserName(nameInput.trim());
      setIsEditing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Action Bar */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <button
          onClick={onReturnToDashboard}
          className="flex items-center gap-2 px-4 py-2 font-black uppercase text-xs bg-white border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Hub
        </button>

        <div className="flex items-center gap-3">
          {isEditing ? (
            <form onSubmit={handleSaveName} className="flex items-center gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter Full Name"
                className="px-3 py-1.5 text-xs font-bold border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]"
                required
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-black uppercase bg-emerald-400 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]"
              >
                Save Name
              </button>
            </form>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 text-xs font-black uppercase bg-yellow-300 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]"
            >
              Edit Name
            </button>
          )}

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 font-black uppercase text-xs bg-emerald-400 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] hover:bg-emerald-300"
          >
            <Printer className="w-4 h-4" /> Print / PDF
          </button>
        </div>
      </div>

      {/* Official Certificate Paper */}
      <div className="bg-amber-50 border-4 border-black rounded-3xl p-8 md:p-12 shadow-[8px_8px_0_0_#000] text-center relative overflow-hidden print:shadow-none print:border-8 print:p-6">
        {/* Decorative Watermark Shield */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Shield className="w-96 h-96 text-black" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-14 h-14 bg-yellow-400 border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
            <Award className="w-8 h-8 text-black" />
          </div>
        </div>

        <span className="bg-black text-yellow-300 font-black text-xs px-3 py-1 rounded uppercase tracking-widest">
          ISO 37301 Compliance Comic Academy
        </span>

        <h1 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tight mt-4 mb-2 font-sans">
          Certificate of Completion
        </h1>
        <p className="text-sm font-bold text-gray-700 uppercase tracking-widest">
          Compliance Management System (CMS) Master Professional
        </p>

        {/* Recipient */}
        <div className="my-8">
          <p className="text-xs font-black uppercase text-gray-600 tracking-wider mb-2">This is proudly presented to</p>
          <h2 className="text-2xl md:text-4xl font-black text-black underline decoration-yellow-400 decoration-4 underline-offset-8">
            {progress.userName || nameInput}
          </h2>
        </div>

        <p className="text-sm font-medium text-gray-800 max-w-2xl mx-auto leading-relaxed">
          For successfully completing the comprehensive 45+ minute ISO 37301 training simulation, mastering Clauses 4 through 10 (Context, Leadership, Planning, Support, Operation, Performance Evaluation, and Improvement), and passing the rigorous certification exam with a score of <span className="font-black">{progress.examScore} / 25</span>.
        </p>

        {/* Footer Signatures & Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t-2 border-black items-center text-center">
          <div>
            <p className="font-black text-xs uppercase text-gray-600">Standard Ref</p>
            <p className="font-black text-sm text-black mt-1">ISO 37301:2021</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-emerald-300 border-2 border-black rounded-full mx-auto flex items-center justify-center shadow-[2px_2px_0_0_#000] rotate-6">
              <CheckCircle2 className="w-8 h-8 text-black" />
            </div>
            <p className="font-black text-xs uppercase text-emerald-800 mt-1">Verified Credential</p>
          </div>
          <div>
            <p className="font-black text-xs uppercase text-gray-600">Date Issued</p>
            <p className="font-black text-sm text-black mt-1">
              {progress.completedAt || new Date().toISOString().split('T')[0]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
