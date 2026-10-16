import React, { useState } from 'react';
import { Award, Printer, X, CheckCircle, ShieldCheck } from 'lucide-react';

interface CertificateModalProps {
  userName: string;
  totalTimeSeconds: number;
  onUpdateName: (name: string) => void;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  userName,
  totalTimeSeconds,
  onUpdateName,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(userName || 'Safety Champion');
  const [isEditing, setIsEditing] = useState(!userName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateName(nameInput.trim());
      setIsEditing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const certId = `ISO45001-ACADEMY-${Math.floor(100000 + Math.random() * 900000)}`;
  const totalMins = Math.floor(totalTimeSeconds / 60);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-4xl w-full p-6 md:p-10 relative overflow-hidden my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600 z-10"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        {/* Name Input Bar if editing */}
        {isEditing && (
          <form onSubmit={handleSaveName} className="mb-6 bg-amber-100 p-4 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <label className="block font-black text-sm uppercase mb-2">Enter Full Name for Official Certificate:</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Alex Morgan, NEBOSH / OH&S Specialist"
                className="flex-1 px-4 py-2 bg-white border-3 border-black rounded-xl font-bold"
                required
              />
              <button
                type="submit"
                className="px-6 py-2 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-800"
              >
                Generate Certificate
              </button>
            </div>
          </form>
        )}

        {/* Certificate Paper */}
        <div className="border-8 border-black p-8 md:p-12 rounded-2xl bg-amber-50/55 relative text-center shadow-inner">
          {/* Decorative Comic Corner Badges */}
          <div className="absolute top-4 left-4 text-3xl">🛡️</div>
          <div className="absolute top-4 right-4 text-3xl">⭐</div>

          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-amber-400 border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-4xl">
              🏆
            </div>
          </div>

          <span className="bg-black text-amber-400 font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest border-2 border-black inline-block mb-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            OFFICIAL PROFESSIONAL COMPETENCE CERTIFICATE
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tight mb-2 uppercase">
            ISO 45001:2018 Master
          </h2>
          <p className="text-sm font-bold text-gray-700 uppercase tracking-widest mb-6">
            Occupational Health & Safety Management Systems
          </p>

          <p className="text-gray-600 font-medium text-sm mb-2">This is proudly presented to</p>

          <div className="my-4 py-3 px-6 bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-block min-w-[320px]">
            <h3 className="text-2xl md:text-3xl font-black text-amber-600 uppercase tracking-wide">
              {userName || nameInput}
            </h3>
          </div>

          <p className="text-gray-700 text-sm md:text-base font-medium max-w-2xl mx-auto mb-8 leading-relaxed">
            For successfully completing all 7 comprehensive clauses, interactive hazard spotters, root-cause analyzers, and rigorous evaluations in the ISO 45001 Comic Academy simulation ({totalMins} minutes invested).
          </p>

          {/* Signatures & Seals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t-2 border-dashed border-black items-center text-center">
            <div>
              <p className="font-black text-base border-b-2 border-black pb-1 mb-1 font-serif italic">Safety Sam</p>
              <p className="text-xs font-bold text-gray-600 uppercase">Lead OH&S Instructor</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-red-500 text-white border-3 border-black rounded-full flex items-center justify-center font-black text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform rotate-12">
                VERIFIED SEAL
              </div>
              <span className="text-[10px] font-bold text-gray-500 mt-1">{certId}</span>
            </div>

            <div>
              <p className="font-black text-base border-b-2 border-black pb-1 mb-1">{formattedDate}</p>
              <p className="text-xs font-bold text-gray-600 uppercase">Issuance Date</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-between items-center gap-4 mt-6">
          <button
            onClick={() => setIsEditing(true)}
            className="px-6 py-3 font-black bg-gray-100 hover:bg-gray-200 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-sm"
          >
            ✏️ Edit Name
          </button>

          <button
            onClick={handlePrint}
            className="px-8 py-3 font-black bg-emerald-400 hover:bg-emerald-500 text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 text-base active:translate-x-1 active:translate-y-1 transition-all"
          >
            <Printer className="w-5 h-5 stroke-[2.5]" /> PRINT / SAVE PDF CERTIFICATE
          </button>
        </div>
      </div>
    </div>
  );
};
