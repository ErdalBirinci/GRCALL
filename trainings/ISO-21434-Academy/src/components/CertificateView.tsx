import React from 'react';
import { ArrowLeft, Award, Printer, Shield, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface CertificateViewProps {
  onBack: () => void;
  examScore?: number;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  onBack,
  examScore = 95
}) => {
  const handlePrint = () => {
    soundFX.playClick();
    window.print();
  };

  const certId = `ISO21434-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6 print:hidden">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 font-black bg-yellow-300 hover:bg-yellow-400 border-3 border-slate-900 px-6 py-2.5 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <Printer className="w-5 h-5" />
          <span>Print / Save PDF Certificate</span>
        </button>
      </div>

      {/* Certificate Box */}
      <div className="bg-amber-50 border-8 border-slate-900 rounded-3xl p-8 md:p-14 shadow-[12px_12px_0_0_#0f172a] relative overflow-hidden text-center">
        {/* Background Decorative Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Shield className="w-96 h-96 text-slate-900" />
        </div>

        {/* Top Header Badge */}
        <div className="w-20 h-20 bg-yellow-400 border-4 border-slate-900 rounded-2xl mx-auto flex items-center justify-center shadow-[4px_4px_0_0_#0f172a] mb-6 transform rotate-3">
          <Award className="w-10 h-10 text-slate-900" />
        </div>

        <div className="text-xs font-black uppercase tracking-widest bg-slate-900 text-yellow-300 px-4 py-1.5 rounded-full inline-block border-2 border-slate-900 mb-4 shadow-[2px_2px_0_0_#fff]">
          ISO 21434 Masterclass Story Academy
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight font-sans mb-2">
          Certificate of Automotive Cybersecurity Mastery
        </h2>

        <p className="text-slate-700 font-semibold text-base md:text-lg mb-8">
          This official credential is proudly presented to
        </p>

        <div className="text-2xl md:text-4xl font-black text-slate-900 border-b-4 border-slate-900 pb-2 inline-block px-12 mb-8 font-serif italic">
          Automotive Cybersecurity Practitioner
        </div>

        <p className="text-slate-700 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium mb-10">
          For successfully completing the comprehensive 6-chapter ISO 21434 simulation curriculum, mastering CSMS governance, Item Definition, TARA threat assessment, Cybersecurity Goals, Secure Coding, and Verification with a final exam score of <strong className="text-slate-900 font-black">{examScore}%</strong>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-4 border-slate-900 max-w-2xl mx-auto text-left">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Credential ID</div>
            <div className="font-black text-slate-900 text-sm font-mono">{certId}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Standard</div>
            <div className="font-black text-slate-900 text-sm">ISO 21434 : 2020</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Issue Date</div>
            <div className="font-black text-slate-900 text-sm">{new Date().toLocaleDateString()}</div>
          </div>
        </div>

        {/* Seal */}
        <div className="mt-10 flex items-center justify-center gap-2 text-xs font-black text-slate-500 uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Verified Zero-AI Dependency • 100% Interactive Engineering Simulation</span>
        </div>
      </div>
    </div>
  );
};
