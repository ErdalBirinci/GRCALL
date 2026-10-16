import React, { useState } from 'react';
import { Award, X, Printer, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  completedCount: number;
  totalChapters: number;
  totalPoints: number;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  completedCount,
  totalChapters,
  totalPoints,
  onClose
}) => {
  const [studentName, setStudentName] = useState('Alex Eco-Manager');
  const [isEditingName, setIsEditingName] = useState(false);
  const [printSuccess, setPrintSuccess] = useState(false);

  const isEligible = completedCount === totalChapters;

  const handlePrint = () => {
    setPrintSuccess(true);
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-6 md:p-10 shadow-[10px_10px_0_0_#000] relative space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-yellow-300 border-2 border-black px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-[2px_2px_0_0_#000]">
            <Award className="w-4 h-4 text-amber-900" /> ISO 14001:2015 Official Credential
          </div>
          <h2 className="text-3xl font-black text-neutral-900">Certificate of Completion</h2>
        </div>

        {isEligible ? (
          <div className="space-y-6">
            {/* Printable Certificate Box */}
            <div className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-emerald-50 border-8 border-double border-neutral-900 rounded-2xl p-8 text-center space-y-6 shadow-inner">
              <div className="absolute top-4 left-4 text-3xl">🌱</div>
              <div className="absolute top-4 right-4 text-3xl">🏆</div>

              <div className="space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-emerald-800">ISO 14001 Interactive Academy hereby certifies that</p>
                
                {isEditingName ? (
                  <div className="flex items-center justify-center gap-2">
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="px-4 py-2 border-2 border-black rounded-xl font-black text-xl text-center bg-white shadow-[2px_2px_0_0_#000]"
                    />
                    <button
                      onClick={() => setIsEditingName(false)}
                      className="px-4 py-2 bg-emerald-400 hover:bg-emerald-500 border-2 border-black rounded-xl font-black text-sm shadow-[2px_2px_0_0_#000]"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => setIsEditingName(true)}
                    className="text-3xl md:text-4xl font-black text-neutral-900 underline decoration-wavy decoration-emerald-500 cursor-pointer hover:text-emerald-700 transition-colors"
                    title="Click to edit name"
                  >
                    {studentName} ✏️
                  </div>
                )}
              </div>

              <p className="text-neutral-700 text-sm md:text-base font-medium max-w-xl mx-auto leading-relaxed">
                has successfully completed the comprehensive 45+ minute simulation mastering all clauses of the <strong>ISO 14001:2015 Environmental Management System</strong>, including Context, Leadership, Aspects & Impacts, Operational Controls, Internal Audit, and Continual Improvement.
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-4 border-t-2 border-dashed border-neutral-400 text-xs font-bold text-neutral-700">
                <div>
                  <p className="text-neutral-500">Total Score</p>
                  <p className="text-base font-black text-neutral-900">⭐ {totalPoints} Points</p>
                </div>
                <div>
                  <p className="text-neutral-500">Verification ID</p>
                  <p className="text-base font-black text-emerald-800">ISO-14001-2026-ECO</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 text-xs font-bold text-neutral-600">
                <div>Date: {new Date().toLocaleDateString()}</div>
                <div className="font-black text-emerald-900">Dr. Alex Eco-Officer, Lead Instructor</div>
              </div>
            </div>

            {printSuccess && (
              <div className="bg-emerald-100 border-2 border-black p-3 rounded-xl text-xs font-bold text-emerald-900 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-800" /> Certificate ready for printing / download!
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 border-3 border-black rounded-xl font-black text-base shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all text-neutral-900"
              >
                <Printer className="w-5 h-5" /> Print / Save PDF Certificate
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 border-3 border-black rounded-2xl p-8 text-center space-y-4">
            <div className="text-4xl">🔒</div>
            <h3 className="text-xl font-black text-neutral-900">Certificate Locked</h3>
            <p className="text-neutral-700 text-sm font-medium max-w-md mx-auto">
              You have completed <strong className="text-neutral-900">{completedCount} of {totalChapters}</strong> chapters. Finish all remaining chapters and pass their quizzes to unlock and claim your official ISO 14001 Master Certificate!
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-3 bg-emerald-400 hover:bg-emerald-500 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0_0_#000]"
              >
                Continue Simulation →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
