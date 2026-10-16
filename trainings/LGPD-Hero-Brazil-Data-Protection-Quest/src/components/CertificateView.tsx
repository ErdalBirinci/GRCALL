import React from 'react';
import { ArrowLeft, Award, Shield, CheckCircle2, Download, Printer } from 'lucide-react';
import { UserProfile } from '../types';
import { soundFX } from '../utils/sound';

interface CertificateViewProps {
  user: UserProfile;
  onBack: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ user, onBack }) => {
  const handlePrint = () => {
    soundFX.playClick();
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top bar */}
      <div className="flex items-center justify-between print:hidden">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 bg-white hover:bg-amber-100 text-black font-black px-4 py-2 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm uppercase cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[3]" />
          <span>Back to Hub</span>
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-black px-6 py-2.5 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm uppercase cursor-pointer"
        >
          <Printer className="w-5 h-5" />
          <span>Print Certificate</span>
        </button>
      </div>

      {/* Official Certificate Paper */}
      <div className="bg-amber-50/90 border-8 border-black rounded-3xl p-8 md:p-12 shadow-[12px_12px_0_0_rgba(0,0,0,1)] text-center space-y-8 relative overflow-hidden">
        
        {/* Decorative corner seals */}
        <div className="absolute top-4 left-4 w-12 h-12 border-4 border-black rounded-full flex items-center justify-center bg-yellow-300 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
          <Shield className="w-6 h-6 text-black" />
        </div>
        <div className="absolute top-4 right-4 w-12 h-12 border-4 border-black rounded-full flex items-center justify-center bg-yellow-300 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
          <Award className="w-6 h-6 text-black" />
        </div>

        <div className="space-y-3">
          <div className="inline-block bg-black text-yellow-300 font-mono font-bold px-4 py-1 rounded text-xs uppercase tracking-widest">
            Republica Federativa do Brasil • LGPD Law 13.709/2018
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-mono tracking-tight text-black uppercase">
            Certificate of Compliance Mastery
          </h1>
          <p className="text-sm font-bold text-gray-700 uppercase tracking-wider">
            Official Data Protection Officer (DPO) Qualification
          </p>
        </div>

        <div className="py-6 space-y-4 max-w-2xl mx-auto border-y-4 border-black border-dashed">
          <p className="text-base font-bold text-gray-800">This official credential is proudly presented to</p>
          <div className="text-3xl md:text-4xl font-black text-black font-mono underline decoration-yellow-400 decoration-wavy underline-offset-8">
            {user.name}
          </div>
          <p className="text-sm font-bold text-gray-700">
            For successfully completing all compliance episodes, crisis simulations, and passing the DPO Certification Exam with an exceptional score of <span className="text-indigo-700 font-black">{user.examScore || 95}%</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 pt-4 max-w-2xl mx-auto text-left">
          <div className="space-y-1">
            <div className="text-xs font-bold text-gray-500 uppercase">Credential ID</div>
            <div className="font-mono font-black text-sm text-black">LGPD-DPO-2026-BR-{Math.floor(100000 + Math.random() * 900000)}</div>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-gray-500 uppercase">Issuing Authority</div>
            <div className="font-mono font-black text-sm text-black">LGPD Hero Quest Academy</div>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-gray-500 uppercase">Date of Issue</div>
            <div className="font-mono font-black text-sm text-black">{new Date().toLocaleDateString('pt-BR')}</div>
          </div>
        </div>

        <div className="pt-6 flex justify-center">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-amber-500 border-4 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-12">
            <span className="text-xs font-black text-black text-center leading-tight">OFFICIAL<br/>GOLD SEAL</span>
          </div>
        </div>

      </div>

    </div>
  );
};
