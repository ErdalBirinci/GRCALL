import React from 'react';
import { Award, ShieldCheck, Printer, Download, X, Sparkles, CheckCircle, Crown } from 'lucide-react';

interface Props {
  playerName: string;
  organization: string;
  score: number;
  total: number;
  date: string;
  hash: string;
  onClose?: () => void;
}

export const CertificateModal: React.FC<Props> = ({
  playerName,
  organization,
  score,
  total,
  date,
  hash,
  onClose,
}) => {
  const percentage = Math.round((score / total) * 100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white p-2 rounded-3xl max-w-4xl w-full app-panel border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative my-8">
        {/* Close Button */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 app-btn bg-rose-500 text-white p-2 rounded-xl z-20 print:hidden"
          >
            <X className="w-6 h-6" />
          </button>
        )}

        {/* Print / Download Bar */}
        <div className="flex justify-between items-center bg-yellow-300 p-4 rounded-2xl border-3 border-black mb-4 print:hidden">
          <div className="flex items-center gap-2 font-app-header text-xl text-black">
            <Award className="w-7 h-7 fill-black" />
            OFFICIAL NESA CERTIFICATE OF COMPLIANCE
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="app-btn bg-black text-yellow-300 px-5 py-2 rounded-xl text-base flex items-center gap-2 font-bold"
            >
              <Printer className="w-5 h-5" /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* Certificate Frame Area */}
        <div
          id="nesa-certificate-frame"
          className="bg-gradient-to-br from-amber-50 via-white to-cyan-50 p-8 rounded-2xl border-4 border-black relative overflow-hidden text-center space-y-6 bg-halftone-dots"
        >
          {/* Top Crest / Banner */}
          <div className="flex items-center justify-between border-b-3 border-black pb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-amber-400 rounded-2xl border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <Crown className="w-8 h-8 text-black" />
              </div>
              <div className="text-left">
                <h1 className="font-app-header text-2xl text-black tracking-wide">
                  UNITED ARAB EMIRATES
                </h1>
                <p className="font-app-header text-sm text-yellow-700 tracking-wider">
                  NATIONAL ELECTRONIC SECURITY AUTHORITY (NESA)
                </p>
              </div>
            </div>

            <div className="bg-black text-yellow-300 font-app-header px-4 py-1.5 rounded-xl border-2 border-yellow-400 text-sm shadow">
              OFFICIAL CERTIFIED GUARDIAN
            </div>
          </div>

          {/* Certificate Title */}
          <div className="space-y-2 py-2">
            <p className="font-app-header text-lg text-gray-700 tracking-widest uppercase">
              THIS CERTIFIES THAT
            </p>
            <h2 className="font-app-header text-4xl sm:text-5xl text-black underline decoration-yellow-400 decoration-4">
              {playerName || 'CYBER GUARDIAN'}
            </h2>
            <p className="font-sans-ui text-sm font-bold text-gray-700">
              {organization || 'Emirates Critical National Infrastructure Entity'}
            </p>
          </div>

          {/* Body Text */}
          <p className="font-sans-ui text-base text-gray-800 font-medium max-w-2xl mx-auto leading-relaxed">
            has successfully completed the comprehensive <strong className="text-black">NESA UAE Information Assurance Standards (IAS) Training Simulation</strong>, demonstrating high proficiency in Management Controls (M1-M6), Technical Controls (T1-T8), Risk Treatment Plans, and Emergency CNI Incident Response protocols.
          </p>

          {/* Score & Tier Badge */}
          <div className="flex flex-wrap justify-center items-center gap-4 py-3">
            <div className="app-panel bg-yellow-100 px-5 py-2 rounded-xl border-2 border-black font-app-header text-lg text-black">
              EXAM SCORE: {score} / {total} ({percentage}%)
            </div>
            <div className="app-panel bg-cyan-100 px-5 py-2 rounded-xl border-2 border-black font-app-header text-lg text-black">
              NESA COMPLIANCE TIER: TIER 1 (CNI)
            </div>
          </div>

          {/* Signatures & Seal */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-3 border-black items-center">
            {/* Signature 1 */}
            <div className="text-center space-y-1">
              <div className="font-app-header text-xl text-black italic">Captain Saeed</div>
              <div className="h-0.5 bg-black w-32 mx-auto" />
              <div className="font-sans-ui text-xs font-bold text-gray-600">
                Lead Cyber Guardian, CSO
              </div>
            </div>

            {/* Gold Seal Badge */}
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-yellow-300 rounded-full border-4 border-black flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-6 app-pop">
                <ShieldCheck className="w-8 h-8 text-black" />
                <span className="font-app-header text-[10px] text-black">VERIFIED</span>
              </div>
            </div>

            {/* Signature 2 */}
            <div className="text-center space-y-1">
              <div className="font-app-header text-xl text-black italic">Agent Maya</div>
              <div className="h-0.5 bg-black w-32 mx-auto" />
              <div className="font-sans-ui text-xs font-bold text-gray-600">
                Compliance & Risk Architect
              </div>
            </div>
          </div>

          {/* Verification Footer Hash */}
          <div className="flex justify-between items-center pt-2 text-[10px] font-sans-ui font-bold text-gray-500 border-t border-black/10">
            <span>ISSUED DATE: {date}</span>
            <span>VERIFICATION HASH: {hash}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
