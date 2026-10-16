import React from 'react';
import { Award, Printer, X, ShieldCheck, CheckCircle, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audioUtils';

interface CertificateModalProps {
  userName: string;
  score: number;
  completedAt: string;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  userName,
  score,
  completedAt,
  onClose,
}) => {
  const handlePrint = () => {
    soundManager.playPop();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-10 max-w-3xl w-full shadow-[8px_8px_0px_0px_#FFE600] relative animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={() => {
            soundManager.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 bg-yellow-300 hover:bg-yellow-400 p-2 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer"
        >
          <X className="w-5 h-5 text-black" />
        </button>

        {/* PRINTABLE CERTIFICATE CONTAINER */}
        <div className="border-8 border-double border-black p-8 rounded-2xl bg-gradient-to-b from-amber-50 to-white text-center space-y-6 relative overflow-hidden">
          {/* Decorative Corner Seals */}
          <div className="absolute top-2 left-2 text-yellow-500">
            <Sparkles className="w-8 h-8 fill-yellow-400" />
          </div>
          <div className="absolute top-2 right-2 text-yellow-500">
            <Sparkles className="w-8 h-8 fill-yellow-400" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex p-3 rounded-full bg-yellow-300 border-3 border-black shadow-[3px_3px_0px_0px_#000]">
              <ShieldCheck className="w-12 h-12 text-black" />
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-purple-900">
              INTERNATIONAL CODE OF PRACTICE FOR PII PROTECTION
            </p>
            <h1 className="text-3xl md:text-4xl font-black text-black tracking-tight">
              CERTIFICATE OF MASTERY
            </h1>
            <p className="text-sm font-bold text-gray-700">
              ISO/IEC 29151:2026 PII PROTECTION LEAD CHAMPION
            </p>
          </div>

          <div className="py-4 border-y-2 border-black/20 my-4 space-y-2">
            <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">This is to certify that</p>
            <h2 className="text-3xl font-black text-purple-900 underline decoration-yellow-400 decoration-4">
              {userName || 'Privacy Champion'}
            </h2>
            <p className="text-sm font-bold text-gray-800 max-w-lg mx-auto pt-2">
              has successfully completed 45+ minutes of immersive comic scenario simulations, audit challenges, and passed the Grand Certification Examination with a score of:
            </p>
            <p className="text-3xl font-black text-emerald-600">{score}%</p>
          </div>

          {/* Certificate Metadata & Signature */}
          <div className="grid grid-cols-2 gap-4 text-left pt-2 text-xs font-bold text-gray-700">
            <div>
              <p className="text-[10px] uppercase font-black text-gray-500">Standard Code</p>
              <p className="font-black text-black">ISO/IEC 29151:2026</p>
              <p className="text-[10px] uppercase font-black text-gray-500 mt-2">Issued Date</p>
              <p className="font-black text-black">{completedAt}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-black text-gray-500">Verification Seal</p>
              <p className="font-black text-purple-900">Nova Corp Privacy Board</p>
              <p className="text-[10px] uppercase font-black text-gray-500 mt-2">Authorized DPO</p>
              <p className="font-black text-black">Agent Lexi, CPO</p>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-xs font-bold text-gray-600 flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            Verified & Stored locally
          </p>
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="bg-yellow-300 hover:bg-yellow-400 text-black font-black px-6 py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] cursor-pointer flex items-center gap-2 text-sm"
            >
              <Printer className="w-4 h-4" />
              <span>PRINT CERTIFICATE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
