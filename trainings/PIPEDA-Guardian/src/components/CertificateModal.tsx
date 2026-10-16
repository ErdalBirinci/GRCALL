import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, Printer, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  onClose: () => void;
  examScore?: {
    correct: number;
    total: number;
    percentage: number;
    passed: boolean;
    date: string;
  };
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  userName,
  onUpdateUserName,
  onClose,
  examScore
}) => {
  const [nameInput, setNameInput] = useState(userName || 'Privacy Professional');
  const [isEditingName, setIsEditingName] = useState(!userName);

  const handlePrint = () => {
    soundEffects.playPop();
    window.print();
  };

  const handleSaveName = () => {
    soundEffects.playPop();
    onUpdateUserName(nameInput);
    setIsEditingName(false);
  };

  const verifyCode = `PIPEDA-2026-${Math.floor(100000 + Math.random() * 900000)}`;
  const dateStr = examScore?.date || new Date().toLocaleDateString('en-CA');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-white border-8 border-black rounded-3xl max-w-3xl w-full p-8 md:p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative print:shadow-none print:border-4 print:max-w-none print:w-full">
        
        {/* Close Button (Hidden during print) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 border-2 border-black p-2 rounded-full text-black print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Outer Comic Border Frame */}
        <div className="border-4 border-dashed border-amber-400 p-6 rounded-2xl bg-gradient-to-b from-amber-50/50 to-yellow-50/30 text-center space-y-6 relative overflow-hidden">
          
          {/* Halftone Pattern Background */}
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
              backgroundSize: '12px 12px'
            }}
          />

          {/* Certificate Header */}
          <div className="space-y-2">
            <div className="inline-block bg-black text-yellow-300 font-mono text-xs px-3 py-1 rounded font-black tracking-widest border border-white">
              OFFICIAL COMPLIANCE CERTIFICATION
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-black tracking-tight uppercase">
              CERTIFICATE OF PIPEDA MASTERY
            </h1>
            <p className="text-xs font-bold text-gray-700 uppercase tracking-widest">
              OFFICE OF THE PRIVACY COMMISSIONER OF CANADA — COMPLIANCE TRAINING
            </p>
          </div>

          <div className="w-24 h-1 bg-black mx-auto" />

          {/* Recipient Section */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
              THIS CERTIFIES THAT
            </p>

            {isEditingName ? (
              <div className="flex items-center justify-center gap-2 max-w-md mx-auto print:hidden">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter your full legal name"
                  className="bg-white border-2 border-black px-4 py-2 rounded-xl text-center font-black text-lg text-black outline-none w-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                />
                <button
                  onClick={handleSaveName}
                  className="bg-yellow-400 border-2 border-black px-4 py-2 rounded-xl font-black text-xs text-black shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  SAVE
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <h2 className="text-2xl md:text-3xl font-black text-black border-b-2 border-black pb-1 inline-block">
                  {nameInput}
                </h2>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="text-xs text-gray-500 underline font-bold print:hidden"
                >
                  Edit
                </button>
              </div>
            )}

            <p className="text-xs md:text-sm font-semibold text-gray-800 max-w-lg mx-auto leading-relaxed pt-2">
              has successfully completed 45+ minutes of intensive training simulation covering the 10 Fair Information Principles under Schedule 1 of the Personal Information Protection and Electronic Documents Act (PIPEDA), Section 10.1 mandatory breach reporting, and OPC audit standards.
            </p>
          </div>

          {/* Certificate Badge Seal & Signature Grid */}
          <div className="grid grid-cols-2 gap-4 items-center pt-4 border-t-2 border-black max-w-lg mx-auto">
            
            {/* Inspector Sterling Signature */}
            <div className="text-left space-y-1">
              <div className="font-serif italic font-extrabold text-lg text-black">
                Inspector Sterling
              </div>
              <p className="text-[10px] font-black uppercase text-gray-700">
                Senior OPC Audit Commissioner
              </p>
              <p className="text-[10px] font-mono text-gray-500">
                Issued: {dateStr}
              </p>
            </div>

            {/* OPC Official Stamp */}
            <div className="flex justify-end">
              <div className="w-20 h-20 bg-yellow-300 border-3 border-black rounded-full flex flex-col items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform rotate-6">
                <ShieldCheck className="w-8 h-8 text-black" />
                <span className="text-[8px] font-black uppercase text-black">OFFICIAL SEAL</span>
              </div>
            </div>

          </div>

          {/* Verification Code */}
          <div className="pt-2 text-[10px] font-mono font-bold text-gray-500">
            Verification ID: {verifyCode}
          </div>

        </div>

        {/* Print & Action Controls (Hidden when printing) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 border-2 border-black px-4 py-2 rounded-xl text-xs font-black text-black"
          >
            Close Window
          </button>

          <button
            onClick={handlePrint}
            className="bg-yellow-400 hover:bg-yellow-300 text-black border-3 border-black px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>PRINT / SAVE AS PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
