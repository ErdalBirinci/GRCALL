import React, { useState } from 'react';
import { UserProgress } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { CharacterId } from '../types';
import { soundFx } from '../utils/sound';
import { Award, ShieldCheck, Printer, ArrowLeft, CheckCircle2, Download } from 'lucide-react';

interface CertificateViewProps {
  userProgress: UserProgress;
  setUserProgress: React.Dispatch<React.SetStateAction<UserProgress>>;
  onBack: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  userProgress,
  setUserProgress,
  onBack,
}) => {
  const [nameInput, setNameInput] = useState(userProgress.userName || 'Alex Mercer');
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setUserProgress((prev) => ({ ...prev, userName: nameInput.trim() }));
    setIsEditing(false);
    soundFx.pop();
  };

  const handlePrint = () => {
    soundFx.pop();
    window.print();
  };

  const issueDate = userProgress.examCompletedAt || new Date().toLocaleDateString();
  const certId = `ISO-22301-${userProgress.totalPoints}-${Math.floor(1000 + Math.random() * 9000)}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 font-sans">
      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white hover:bg-slate-100 text-black font-bangers text-base rounded-xl border-2 border-black shadow-md flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" /> BACK TO TRAINER
        </button>

        <div className="flex items-center gap-3">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3.5 py-1.5 bg-yellow-300 hover:bg-yellow-200 text-black font-bold text-xs rounded-lg border-2 border-black shadow-md"
            >
              ✏️ Edit Name on Certificate
            </button>
          ) : (
            <form onSubmit={handleSaveName} className="flex items-center gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="px-2 py-1 bg-white border-2 border-black rounded font-bold text-xs shadow-md text-black"
                placeholder="Enter Full Name"
              />
              <button
                type="submit"
                className="px-2.5 py-1 bg-emerald-400 text-black font-bold text-xs rounded border border-black shadow-md"
              >
                Save Name
              </button>
            </form>
          )}

          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-bangers text-base rounded-xl border-2 border-black shadow-md flex items-center gap-2"
          >
            <Printer className="w-5 h-5" /> PRINT / SAVE CERTIFICATE PDF
          </button>
        </div>
      </div>

      {/* Official Certificate Box */}
      <div className="bg-amber-50 border-8 border-black p-6 sm:p-12 rounded-3xl shadow-2xl relative overflow-hidden text-center text-slate-900 border-double">
        {/* Halftone Overlay Background */}
        <div className="absolute inset-0 bg-halftone-yellow opacity-40 pointer-events-none" />

        {/* Decorative Corner Seals */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-black pointer-events-none" />
        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-black pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-black pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-black pointer-events-none" />

        {/* Certificate Header Emblem */}
        <div className="relative z-10 space-y-4">
          <div className="w-20 h-20 bg-yellow-400 border-4 border-black rounded-full mx-auto flex items-center justify-center text-black shadow-md transform rotate-3">
            <ShieldCheck className="w-12 h-12 stroke-[2.5]" />
          </div>

          <span className="inline-block bg-black text-yellow-300 font-bangers text-sm px-4 py-1 rounded-full uppercase tracking-widest shadow-md">
            INTERNATIONAL STANDARD COMPLIANCE ACCREDITATION
          </span>

          <h1 className="font-bangers text-4xl sm:text-6xl text-black tracking-wider uppercase leading-none drop-shadow">
            CERTIFICATE OF COMPLETION
          </h1>

          <p className="font-sans font-bold text-sm sm:text-base text-slate-700 tracking-wider uppercase">
            THIS OFFICIAL OFFICIAL DIPLOMA CERTIFIES THAT
          </p>

          {/* User Name Banner */}
          <div className="my-6 py-3 px-8 bg-yellow-300 border-4 border-black inline-block rounded-2xl shadow-xl transform -rotate-1 max-w-full">
            <h2 className="font-bangers text-3xl sm:text-5xl text-black uppercase tracking-wide">
              {userProgress.userName || 'Alex Mercer'}
            </h2>
          </div>

          <p className="font-sans font-bold text-sm sm:text-base text-slate-800 max-w-2xl mx-auto leading-relaxed">
            has successfully completed the 45+ minute comprehensive interactive training simulation and passed the Lead Auditor Examination for:
          </p>

          <h3 className="font-bangers text-2xl sm:text-3xl text-sky-800 uppercase tracking-wide">
            ISO 22301:2019 BUSINESS CONTINUITY MANAGEMENT SYSTEM (BCMS)
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 font-semibold max-w-xl mx-auto">
            Demonstrating mastery in Clause 4 Context, Clause 5 Leadership, Clause 6 Planning, Clause 7 Support, Clause 8 BIA/RTO/RPO Operations, Clause 9 Performance Evaluation, and Clause 10 Continual Improvement.
          </p>

          {/* Metrics & Badges Strip */}
          <div className="my-8 pt-6 border-t-3 border-b-3 border-black grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
            <div className="bg-white border-2 border-black p-2.5 rounded-xl shadow-md">
              <span className="text-slate-500 uppercase">EXAM SCORE</span>
              <div className="font-bangers text-xl text-emerald-600">{userProgress.examScore} / 25 (Passed)</div>
            </div>
            <div className="bg-white border-2 border-black p-2.5 rounded-xl shadow-md">
              <span className="text-slate-500 uppercase">TOTAL POINTS</span>
              <div className="font-bangers text-xl text-amber-600">{userProgress.totalPoints} PTS</div>
            </div>
            <div className="bg-white border-2 border-black p-2.5 rounded-xl shadow-md">
              <span className="text-slate-500 uppercase">CREDENTIAL ID</span>
              <div className="font-mono text-xs text-slate-900 mt-1">{certId}</div>
            </div>
            <div className="bg-white border-2 border-black p-2.5 rounded-xl shadow-md">
              <span className="text-slate-500 uppercase">ISSUE DATE</span>
              <div className="font-mono text-xs text-slate-900 mt-1">{issueDate}</div>
            </div>
          </div>

          {/* Signatures & Gold Stamp Seal */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-3xl mx-auto text-center">
            {/* Captain Continuity Signature */}
            <div className="flex flex-col items-center">
              <CharacterAvatar characterId={CharacterId.CAPTAIN_CONTINUITY} size="sm" />
              <div className="font-bangers text-lg text-black mt-1">Captain Claire Vance</div>
              <div className="w-36 h-0.5 bg-black my-0.5" />
              <div className="text-[11px] font-bold text-slate-600">ISO 22301 Lead Mentor</div>
            </div>

            {/* Official Gold Stamp Seal */}
            <div className="w-24 h-24 bg-yellow-400 border-4 border-black rounded-full flex flex-col items-center justify-center shadow-md transform rotate-6 shrink-0">
              <Award className="w-8 h-8 text-amber-900" />
              <span className="font-bangers text-[10px] text-black uppercase tracking-wider">OFFICIAL</span>
              <span className="font-bangers text-xs text-black uppercase">SEAL</span>
            </div>

            {/* Auditor Alice Signature */}
            <div className="flex flex-col items-center">
              <CharacterAvatar characterId={CharacterId.AUDITOR_ALICE} size="sm" />
              <div className="font-bangers text-lg text-black mt-1">Auditor Alice</div>
              <div className="w-36 h-0.5 bg-black my-0.5" />
              <div className="text-[11px] font-bold text-slate-600">Lead Registrar Auditor</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
