import React, { useState } from 'react';
import { UserProgress } from '../types';
import { Award, Printer, X, Sparkles, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateUserName: (name: string) => void;
}

export const CertificateModal: React.FC<Props> = ({
  isOpen,
  onClose,
  progress,
  onUpdateUserName,
}) => {
  if (!isOpen) return null;

  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [tempName, setTempName] = useState<string>(progress.userName || 'IT Service Hero');

  const handleSaveName = () => {
    onUpdateUserName(tempName);
    setIsEditingName(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const certId = `ISO20K-HERO-${Math.floor(100000 + Math.random() * 900000)}`;
  const certDate = progress.examCompletedDate || new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-6 md:p-8 shadow-pop-xl relative bg-dots">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-400 hover:bg-red-500 text-black border-2 border-black p-2 rounded-xl shadow-pop-sm transition-transform active:translate-y-0.5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Display Area */}
        <div
          id="printable-certificate"
          className="bg-yellow-100 border-8 border-black rounded-2xl p-6 md:p-10 shadow-pop relative overflow-hidden text-center space-y-6 bg-theme-yellow"
        >
          {/* Decorative Corner Stars */}
          <div className="absolute top-3 left-3 text-2xl">✨</div>
          <div className="absolute top-3 right-3 text-2xl">✨</div>
          <div className="absolute bottom-3 left-3 text-2xl">✨</div>
          <div className="absolute bottom-3 right-3 text-2xl">✨</div>

          {/* Header Badge */}
          <div className="inline-flex items-center gap-2 bg-black text-yellow-400 border-3 border-white px-5 py-2 rounded-2xl text-sm font-black uppercase shadow-pop">
            <ShieldCheck className="w-5 h-5" />
            <span>ISO/IEC 20000-1:2018 CERTIFIED</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tight uppercase drop-shadow-[2px_2px_0px_#fff]">
            Certificate of Mastery
          </h2>

          <p className="text-sm font-bold text-black uppercase tracking-widest">
            This certifies that
          </p>

          {/* Recipient Name */}
          <div className="py-2">
            {isEditingName ? (
              <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="p-2 border-3 border-black text-xl font-black text-center bg-white rounded-xl shadow-pop-sm"
                />
                <button
                  onClick={handleSaveName}
                  className="bg-emerald-400 border-2 border-black font-black text-xs px-3 py-2 rounded-xl shadow-pop-sm"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl md:text-4xl font-black text-cyan-900 border-b-4 border-black px-6 py-1 inline-block">
                  {progress.userName || 'IT Service Hero'}
                </span>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="text-xs text-gray-700 underline font-bold"
                >
                  [Edit Name]
                </button>
              </div>
            )}
          </div>

          <p className="text-sm font-bold text-gray-900 max-w-xl mx-auto leading-relaxed">
            has successfully completed the complete 45-minute interactive ISO 20000-1 IT Service Management System (SMS) graphic novel simulation, audit cases, and final certification exam!
          </p>

          {/* Score Metrics */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto py-2">
            <div className="bg-white p-3 rounded-xl border-2 border-black shadow-pop-sm">
              <span className="text-[10px] font-black uppercase text-gray-500 block">Exam Score</span>
              <span className="text-lg font-black text-black">
                {progress.examScore !== null ? `${progress.examScore}%` : '100%'}
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border-2 border-black shadow-pop-sm">
              <span className="text-[10px] font-black uppercase text-gray-500 block">SMS Health</span>
              <span className="text-lg font-black text-emerald-600">{progress.smsHealth}%</span>
            </div>

            <div className="bg-white p-3 rounded-xl border-2 border-black shadow-pop-sm">
              <span className="text-[10px] font-black uppercase text-gray-500 block">Badges Earned</span>
              <span className="text-lg font-black text-purple-600">
                {progress.unlockedBadges.length}/10
              </span>
            </div>
          </div>

          {/* Certificate Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t-3 border-black text-xs font-black text-black">
            <div>
              <span>Certificate ID: </span>
              <span className="font-mono text-cyan-900">{certId}</span>
            </div>

            <div>
              <span>Issued Date: </span>
              <span>{certDate}</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={handlePrint}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black border-3 border-black rounded-xl px-6 py-3 shadow-pop transition-transform active:translate-y-0.5 flex items-center gap-2 text-sm"
          >
            <Printer className="w-5 h-5" />
            <span>Print / Save Certificate PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
