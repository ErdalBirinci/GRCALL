import React, { useState } from 'react';
import { UserProgress } from '../types';
import { Award, Shield, ArrowLeft, Printer, Sparkles } from 'lucide-react';

interface CertificateViewProps {
  progress: UserProgress;
  onBackToList: () => void;
  onUpdateUserName: (name: string) => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  progress,
  onBackToList,
  onUpdateUserName
}) => {
  const [nameInput, setNameInput] = useState(progress.userName || 'Compliance Professional');
  const [isEditingName, setIsEditingName] = useState(!progress.userName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateUserName(nameInput.trim());
      setIsEditingName(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const verificationCode = `ISO37001-APEX-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 halftone-bg min-h-screen">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBackToList}
          className="flex items-center gap-1.5 font-black text-sm bg-white hover:bg-slate-100 px-4 py-2 rounded-xl story-border-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Chapter Map
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 font-black text-sm bg-yellow-400 hover:bg-yellow-500 px-5 py-2.5 rounded-xl story-button cursor-pointer"
        >
          <Printer className="w-4 h-4" /> Print / Save Certificate
        </button>
      </div>

      {/* Name Input Bar if not set */}
      {isEditingName && (
        <div className="bg-amber-100 story-border rounded-2xl p-6 mb-6">
          <form onSubmit={handleSaveName} className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <label className="block text-xs font-black text-slate-900 uppercase mb-1">
                Enter Your Full Name for the Certificate:
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                placeholder="e.g. Sarah Jenkins"
                className="w-full bg-white px-4 py-3 rounded-xl story-border-sm font-bold text-slate-900 outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-slate-900 text-amber-300 font-black px-6 py-3 rounded-xl story-button uppercase text-sm mt-5 sm:mt-0 cursor-pointer"
            >
              Generate Certificate
            </button>
          </form>
        </div>
      )}

      {/* Certificate Box */}
      <div className="bg-white story-border rounded-3xl p-8 md:p-14 shadow-2xl relative overflow-hidden border-8 border-amber-400">
        
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Shield className="w-[500px] h-[500px] text-slate-900" />
        </div>

        <div className="text-center relative z-10 mb-8">
          <div className="inline-flex items-center gap-2 bg-red-600 text-yellow-300 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider story-border-sm mb-4">
            <Sparkles className="w-4 h-4" /> Official ISO 37001 Certification
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight uppercase mb-2 font-serif">
            Certificate of Mastery
          </h1>
          <p className="text-sm font-bold text-slate-600 uppercase tracking-widest">
            Anti-Bribery Management Systems (ABMS) Professional
          </p>
        </div>

        <div className="text-center relative z-10 my-8">
          <p className="text-slate-600 text-sm font-medium uppercase tracking-widest mb-3">
            This is proudly presented to
          </p>
          <div className="inline-block border-b-4 border-slate-900 pb-2 px-8 mb-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-serif">
              {progress.userName || nameInput}
            </h2>
          </div>
          <p className="text-slate-700 max-w-xl mx-auto text-base font-medium leading-relaxed">
            For successfully completing all 7 interactive chapters, mastering Clause 4 through Clause 10 requirements, resolving high-stakes bribery scenarios, and passing rigorous ABMS knowledge exams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10 pt-8 border-t-2 border-slate-200 relative z-10">
          <div className="text-center bg-slate-50 p-4 rounded-xl story-border-sm">
            <span className="text-xs font-bold text-slate-500 uppercase">Total Score</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{progress.totalComplianceScore} pts</div>
          </div>
          <div className="text-center bg-slate-50 p-4 rounded-xl story-border-sm">
            <span className="text-xs font-bold text-slate-500 uppercase">Badges Earned</span>
            <div className="text-2xl font-black text-emerald-600 mt-1">{progress.earnedBadges.length} / 7 Badges</div>
          </div>
          <div className="text-center bg-slate-50 p-4 rounded-xl story-border-sm">
            <span className="text-xs font-bold text-slate-500 uppercase">Verification ID</span>
            <div className="text-sm font-black text-indigo-700 mt-1">{verificationCode}</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t-2 border-slate-200 relative z-10 text-center sm:text-left gap-4">
          <div>
            <div className="font-serif font-black text-lg text-slate-950">Dr. Clara Sterling</div>
            <div className="text-xs font-bold text-slate-500 uppercase">Chief Compliance Officer, Apex Global</div>
          </div>
          <div className="bg-yellow-400 w-16 h-16 rounded-2xl story-border flex items-center justify-center shadow-md">
            <Award className="w-8 h-8 text-slate-900" />
          </div>
        </div>

      </div>

    </div>
  );
};
