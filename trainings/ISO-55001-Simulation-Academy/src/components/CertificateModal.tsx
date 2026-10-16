import React, { useEffect, useState } from 'react';
import { X, Award, Download, CheckCircle, Share2, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/sound';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalXp: number;
  completedChaptersCount: number;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  totalXp,
  completedChaptersCount
}) => {
  const [userName, setUserName] = useState('Asset Management Professional');
  const [isEditingName, setIsEditingName] = useState(false);

  useEffect(() => {
    if (isOpen) {
      soundManager.playSuccess();
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isEligible = completedChaptersCount >= 6;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#fffdfa] border-4 border-black w-full max-w-3xl rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-emerald-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-300 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Award className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="font-black text-xl tracking-wide uppercase font-mono">ISO 55001 Certification</h2>
              <p className="text-xs font-bold text-gray-800">Official Asset Management Practitioner Credential</p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="bg-red-400 hover:bg-red-500 border-2 border-black p-2 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-y-0.5 cursor-pointer"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Certificate Body */}
        <div className="p-8 bg-amber-50/50 flex flex-col items-center text-center">
          
          {!isEligible ? (
            <div className="bg-yellow-100 border-3 border-black p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] my-6 max-w-lg">
              <span className="text-3xl mb-3 block">🔒</span>
              <h3 className="font-black text-lg mb-2 uppercase font-mono">Certificate Locked</h3>
              <p className="text-sm font-medium text-gray-800 mb-4">
                You have completed <strong className="font-black">{completedChaptersCount}/6</strong> chapters. Complete all 6 chapters to unlock your official ISO 55001 Professional Certificate!
              </p>
              <div className="w-full bg-gray-200 border-2 border-black h-4 rounded-full overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <div 
                  className="bg-emerald-400 h-full transition-all duration-500 border-r-2 border-black"
                  style={{ width: `${(completedChaptersCount / 6) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="w-full bg-white border-4 border-black p-8 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden my-4 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]">
              
              {/* Corner Stamps */}
              <div className="absolute top-4 left-4 w-16 h-16 border-2 border-dashed border-black rounded-full flex items-center justify-center transform -rotate-12 bg-yellow-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-[10px] uppercase text-center leading-tight">ISO 55001 COMPLIANT</span>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 border-2 border-dashed border-black rounded-full flex items-center justify-center transform rotate-12 bg-emerald-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-[10px] uppercase text-center leading-tight">VERIFIED MASTER</span>
              </div>

              <div className="mt-4">
                <span className="font-mono text-xs uppercase tracking-widest bg-yellow-300 border-2 border-black px-3 py-1 rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-black">
                  Certificate of Achievement
                </span>
                <h1 className="font-black text-3xl md:text-4xl text-black mt-4 font-serif uppercase tracking-wider">
                  ISO 55001 Asset Management Professional
                </h1>
                <p className="text-sm font-medium text-gray-700 mt-2">
                  This certifies that successfully completed the rigorous simulation masterclass covering Clauses 4 through 10.
                </p>
              </div>

              {/* Recipient Name */}
              <div className="my-8">
                <span className="text-xs font-bold uppercase text-gray-500 block mb-1">Awarded To</span>
                {isEditingName ? (
                  <div className="flex items-center justify-center gap-2">
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="border-2 border-black px-4 py-2 rounded-lg font-black text-xl text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none"
                    />
                    <button
                      onClick={() => setIsEditingName(false)}
                      className="bg-black text-white px-3 py-2 rounded-lg font-black text-xs border-2 border-black cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div 
                    onClick={() => setIsEditingName(true)}
                    className="inline-block border-b-4 border-black px-6 py-1 cursor-pointer hover:bg-yellow-50 transition-colors"
                    title="Click to edit name"
                  >
                    <span className="font-black text-2xl md:text-3xl text-black font-serif underline decoration-dashed decoration-2 underline-offset-4">
                      {userName} ✏️
                    </span>
                  </div>
                )}
              </div>

              {/* Stats Footer */}
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6 bg-yellow-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <div>
                  <span className="text-xs font-bold uppercase text-gray-600 block">Total XP Earned</span>
                  <span className="font-black text-xl text-black">⚡ {totalXp} XP</span>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-gray-600 block">Mastery Level</span>
                  <span className="font-black text-xl text-emerald-700">🏆 Expert</span>
                </div>
              </div>

              {/* Signatures */}
              <div className="flex justify-between items-end mt-12 pt-6 border-t-2 border-black px-8">
                <div className="text-center">
                  <div className="font-serif italic font-bold text-lg text-gray-800">Alex Rivera</div>
                  <div className="w-32 h-0.5 bg-black my-1 mx-auto" />
                  <span className="font-mono text-[10px] uppercase font-bold text-gray-600">Head of Asset Management</span>
                </div>
                <div className="text-center">
                  <div className="font-serif italic font-bold text-lg text-gray-800">Maya Lin</div>
                  <div className="w-32 h-0.5 bg-black my-1 mx-auto" />
                  <span className="font-mono text-[10px] uppercase font-bold text-gray-600">Lead ISO 55001 Auditor</span>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="bg-gray-100 border-t-4 border-black p-4 flex justify-between items-center">
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="bg-black text-white hover:bg-gray-800 border-2 border-black px-5 py-2 rounded-lg font-black text-sm shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] cursor-pointer"
          >
            Close
          </button>

          {isEligible && (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  soundManager.playClick();
                  window.print();
                }}
                className="bg-yellow-300 hover:bg-yellow-400 border-2 border-black px-4 py-2 rounded-lg font-black text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 cursor-pointer transition-transform active:translate-y-0.5"
              >
                <Printer className="w-4 h-4" />
                <span>Print Certificate</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
