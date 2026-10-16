import React, { useState } from 'react';
import { Award, Printer, X, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  score: number;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  score,
  onClose
}) => {
  const [userName, setUserName] = useState('Eco-Detective Hero');
  const [isEditingName, setIsEditingName] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-[10px_10px_0_0_#000] max-w-4xl w-full p-6 sm:p-10 relative">
        
        {/* Close Button */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-black font-black px-4 py-2 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] text-xs uppercase"
          >
            <Printer className="w-4 h-4" /> Print / PDF
          </button>
          <button
            onClick={onClose}
            className="p-2 bg-white hover:bg-gray-100 border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Certificate Card Container */}
        <div className="bg-white border-6 border-black p-8 sm:p-12 rounded-2xl shadow-[8px_8px_0_0_#000] text-center relative overflow-hidden mt-6">
          
          {/* Watermark/Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />

          {/* Top Emblem */}
          <div className="w-20 h-20 bg-yellow-400 border-3 border-black rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-[4px_4px_0_0_#000] transform rotate-3">
            <Award className="w-10 h-10 text-black stroke-[2.5]" />
          </div>

          <span className="bg-black text-yellow-300 font-black text-xs px-3 py-1 uppercase tracking-widest border border-black">
            INTERNATIONAL CERTIFICATION OF COMPLETION
          </span>

          <h1 className="text-3xl sm:text-5xl font-black font-sans uppercase tracking-tight text-black mt-4 mb-2">
            ISO 14064 Master Certificate
          </h1>

          <p className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-6">
            Greenhouse Gases — Organization & Project Quantification, Reporting & Verification
          </p>

          <p className="text-base font-semibold text-gray-600 mb-2">
            This certifies that
          </p>

          {/* Editable Name */}
          <div className="my-3 inline-block">
            {isEditingName ? (
              <div className="flex items-center gap-2 justify-center">
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="px-4 py-2 border-3 border-black rounded-xl font-black text-2xl text-center bg-yellow-100 shadow-[3px_3px_0_0_#000]"
                />
                <button
                  onClick={() => setIsEditingName(false)}
                  className="bg-emerald-500 text-white font-black px-4 py-2 border-2 border-black rounded-lg text-xs uppercase"
                >
                  Save
                </button>
              </div>
            ) : (
              <div 
                onClick={() => setIsEditingName(true)}
                className="text-3xl sm:text-4xl font-black text-emerald-700 border-b-4 border-black pb-1 cursor-pointer hover:text-emerald-800 transition-all flex items-center justify-center gap-2"
              >
                {userName} <span className="text-xs bg-black text-white px-2 py-0.5 rounded font-bold">✏️ Edit</span>
              </div>
            )}
          </div>

          <p className="text-sm font-semibold text-gray-700 max-w-2xl mx-auto leading-relaxed mt-4">
            has successfully completed the comprehensive 45+ minute ISO 14064 Comic Training Simulator, mastering organizational carbon boundaries, Scope 1/2/3 quantification, uncertainty analysis, GHG reporting, ISO 14064-2 project additionality, and ISO 14064-3 verification standards with an exam score of <strong className="text-black">{score}%</strong>.
          </p>

          {/* Footer Seals & Signatures */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t-3 border-black text-left">
            <div>
              <p className="text-xs font-black uppercase text-gray-500">Credential ID</p>
              <p className="font-mono font-bold text-sm text-black">ISO14064-HERO-2026-X</p>
            </div>
            <div>
              <p className="text-xs font-black uppercase text-gray-500">Issuing Authority</p>
              <p className="font-bold text-sm text-black">Carbon Hero Academy Simulation</p>
            </div>
            <div>
              <p className="text-xs font-black uppercase text-gray-500">Verification Status</p>
              <p className="font-bold text-sm text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Fully Verified & Valid
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
