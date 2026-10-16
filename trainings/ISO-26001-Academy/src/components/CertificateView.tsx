import React from 'react';
import { UserProfile } from '../types';
import { Award, CheckCircle2, Download, ArrowLeft, Shield } from 'lucide-react';

interface CertificateViewProps {
  user: UserProfile;
  onBackToDashboard: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ user, onBackToDashboard }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6 print:hidden">
        <button
          onClick={onBackToDashboard}
          className="flex items-center space-x-2 px-6 py-2.5 bg-white hover:bg-gray-50 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 px-6 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          <Download className="w-5 h-5" />
          <span>Print / Save Certificate</span>
        </button>
      </div>

      {/* Certificate Card */}
      <div className="bg-white p-8 md:p-12 rounded-3xl border-8 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        {/* Decorative corner elements */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-black"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-black"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-black"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-black"></div>

        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-yellow-300 border-4 border-black rounded-full mx-auto flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Award className="w-12 h-12 text-black" />
          </div>

          <div>
            <span className="bg-black text-white font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest">
              Official Credential
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-4 tracking-tight">
              ISO 26001 Master Expert
            </h1>
            <p className="text-gray-600 font-bold text-lg mt-1">Certificate of Completion & Professional Competency</p>
          </div>

          <div className="py-6 border-y-3 border-dashed border-black/20 my-6 max-w-2xl mx-auto space-y-2">
            <p className="text-gray-600 font-bold">This certifies that</p>
            <h2 className="text-3xl font-black text-gray-900 underline decoration-yellow-400 decoration-4 underline-offset-8">
              {user.name}
            </h2>
            <p className="text-gray-700 font-bold pt-2">
              has successfully completed the 45-minute ISO 26001 Academy simulation, mastering organizational governance, human rights due diligence, environmental stewardship, fair operating practices, and compliance auditing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto pt-4">
            <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-black">
              <span className="text-xs font-bold text-gray-600 uppercase">Ethical Index</span>
              <div className="text-2xl font-black text-emerald-600">{user.ethicalScore} / 100</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-black">
              <span className="text-xs font-bold text-gray-600 uppercase">Modules Passed</span>
              <div className="text-2xl font-black text-blue-600">7 / 7 Chapters</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-black">
              <span className="text-xs font-bold text-gray-600 uppercase">Issue Date</span>
              <div className="text-sm font-black text-gray-900 mt-1">{currentDate}</div>
            </div>
          </div>

          <div className="pt-8 flex items-center justify-center space-x-4">
            <div className="flex items-center space-x-2 bg-emerald-100 border-2 border-black px-4 py-2 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span className="font-black text-sm text-emerald-900">Verified ISO 26001 Competency</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
