import React, { useState } from 'react';
import { X, ShieldCheck, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AuditorRoleplayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AuditFinding {
  id: number;
  title: string;
  description: string;
  isNonConformity: boolean;
  explanation: string;
}

const AUDIT_CASES: AuditFinding[] = [
  {
    id: 1,
    title: 'Uncalibrated Boiler Flow Meter',
    description: 'The natural gas flow meter at the main plant has not been calibrated by an accredited laboratory for over 3 years.',
    isNonConformity: true,
    explanation: 'Correct! ISO 14064-3 requires measuring equipment to be calibrated regularly to ensure data accuracy.'
  },
  {
    id: 2,
    title: 'Included 100% of Wholly Owned Subsidiary',
    description: 'EcoCorp applied the Operational Control boundary and included 100% of emissions from a subsidiary where it holds full operating authority.',
    isNonConformity: false,
    explanation: 'Correct! Under Operational Control, including 100% of emissions from controlled operations is fully compliant.'
  },
  {
    id: 3,
    title: 'Missing Scope 3 Commuting Data with No Justification',
    description: 'Employee commuting was completely omitted from the GHG report without any documentation or significance justification.',
    isNonConformity: true,
    explanation: 'Correct! Completeness is mandatory. Omitting significant categories without documented justification is a non-conformity.'
  }
];

export const AuditorRoleplayModal: React.FC<AuditorRoleplayModalProps> = ({ isOpen, onClose }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);

  if (!isOpen) return null;

  const item = AUDIT_CASES[currentIdx];

  const handleAnswer = (choice: boolean) => {
    setAnswered(true);
    const correct = choice === item.isNonConformity;
    if (correct) {
      setScore(s => s + 1);
      setFeedback(`✅ Correct! ${item.explanation}`);
    } else {
      setFeedback(`❌ Incorrect. ${item.explanation}`);
    }
  };

  const handleNext = () => {
    setAnswered(false);
    setFeedback(null);
    if (currentIdx + 1 < AUDIT_CASES.length) {
      setCurrentIdx(i => i + 1);
    } else {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    }
  };

  const isCompleted = currentIdx >= AUDIT_CASES.length - 1 && answered;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-xl w-full p-6 shadow-[8px_8px_0_0_#000] relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <ShieldCheck className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">ISO 14064-3 Auditor Roleplay</h2>
              <p className="text-xs font-bold text-gray-700">Case {currentIdx + 1} of {AUDIT_CASES.length}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {!isCompleted ? (
          <div className="space-y-6">
            <div className="bg-white border-3 border-black p-5 rounded-xl shadow-[4px_4px_0_0_#000] space-y-3">
              <span className="bg-black text-yellow-300 text-xs font-black px-2.5 py-1 uppercase rounded">
                Audit Finding #{item.id}
              </span>
              <h3 className="text-lg font-black text-black">{item.title}</h3>
              <p className="text-sm font-semibold text-gray-700 leading-relaxed">{item.description}</p>
            </div>

            {!answered ? (
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleAnswer(true)}
                  className="bg-rose-200 hover:bg-rose-300 border-3 border-black p-4 rounded-xl font-black uppercase text-sm shadow-[4px_4px_0_0_#000] transition-all hover:translate-x-[-2px] hover:translate-y-[-2px]"
                >
                  ⚠️ Issue Non-Conformity (CAR)
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="bg-emerald-200 hover:bg-emerald-300 border-3 border-black p-4 rounded-xl font-black uppercase text-sm shadow-[4px_4px_0_0_#000] transition-all hover:translate-x-[-2px] hover:translate-y-[-2px]"
                >
                  ✅ Compliant / Acceptable
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-yellow-100 border-3 border-black p-4 rounded-xl text-sm font-bold text-black shadow-[3px_3px_0_0_#000]">
                  {feedback}
                </div>
                <button
                  onClick={handleNext}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 border-3 border-black py-3 rounded-xl font-black uppercase text-sm shadow-[4px_4px_0_0_#000] flex items-center justify-center gap-2"
                >
                  Next Audit Case <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center space-y-4 py-6">
            <div className="w-16 h-16 bg-emerald-400 border-3 border-black rounded-2xl mx-auto flex items-center justify-center shadow-[4px_4px_0_0_#000]">
              <CheckCircle2 className="w-10 h-10 text-black" />
            </div>
            <h3 className="text-2xl font-black uppercase text-black">Audit Simulation Complete!</h3>
            <p className="text-sm font-bold text-gray-700">You scored {score} out of {AUDIT_CASES.length} correct verifications.</p>
            <button
              onClick={onClose}
              className="bg-black text-yellow-300 font-black px-8 py-3 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#555] uppercase text-sm"
            >
              Finish Audit
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
