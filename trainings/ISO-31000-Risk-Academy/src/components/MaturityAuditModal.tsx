import React, { useState } from 'react';
import { CheckSquare, X, CheckCircle2, AlertCircle, Shield, Award } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface MaturityAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AuditQuestion {
  id: number;
  category: string;
  question: string;
  clause: string;
}

const AUDIT_QUESTIONS: AuditQuestion[] = [
  { id: 1, category: 'Leadership & Commitment', question: 'Does top management actively demonstrate leadership and commitment to risk management integration?', clause: 'Clause 5.2' },
  { id: 2, category: 'Integration', question: 'Is risk management an integral part of all organizational governance, strategic planning, and decision-making?', clause: 'Clause 5.3' },
  { id: 3, category: 'Design & Mandate', question: 'Has the organization established a formal risk management policy, mandate, and resource allocation?', clause: 'Clause 5.4' },
  { id: 4, category: 'Context & Criteria', question: 'Are external and internal parameters established, along with clear organizational risk criteria?', clause: 'Clause 6.2 & 6.3' },
  { id: 5, category: 'Risk Assessment', question: 'Does the organization systematically identify, analyze (likelihood & impact), and evaluate risks?', clause: 'Clause 6.4' },
  { id: 6, category: 'Risk Treatment', question: 'Are appropriate risk treatment options selected, action plans implemented, and residual risks evaluated?', clause: 'Clause 6.5' },
  { id: 7, category: 'Monitoring & Review', question: 'Are continuous monitoring and review mechanisms in place to capture evolving threat landscapes?', clause: 'Clause 6.6' },
  { id: 8, category: 'Reporting & Culture', question: 'Is risk information transparently reported to stakeholders and embedded into organizational culture?', clause: 'Clause 5 & 6.7' }
];

export const MaturityAuditModal: React.FC<MaturityAuditModalProps> = ({ isOpen, onClose }) => {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  if (!isOpen) return null;

  const handleToggle = (id: number, val: boolean) => {
    soundFX.playClick();
    setAnswers(prev => ({ ...prev, [id]: val }));
  };

  const answeredCount = Object.keys(answers).length;
  const yesCount = Object.values(answers).filter(Boolean).length;
  const maturityScore = Math.round((yesCount / AUDIT_QUESTIONS.length) * 100);

  const getMaturityLevel = (score: number) => {
    if (score >= 85) return { title: 'Level 5 - Optimizing & Integrated', color: 'bg-emerald-200 text-emerald-900 border-emerald-900' };
    if (score >= 65) return { title: 'Level 4 - Managed & Structured', color: 'bg-amber-200 text-amber-900 border-amber-900' };
    if (score >= 40) return { title: 'Level 3 - Defined & Repeatable', color: 'bg-yellow-100 text-yellow-900 border-yellow-900' };
    if (score >= 20) return { title: 'Level 2 - Initial & Ad-hoc', color: 'bg-orange-200 text-orange-900 border-orange-900' };
    return { title: 'Level 1 - Uninitialized', color: 'bg-rose-200 text-rose-900 border-rose-900' };
  };

  const levelInfo = getMaturityLevel(maturityScore);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <CheckSquare className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000 Self-Assessment & Maturity Audit</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Summary Box */}
          <div className="bg-white border-3 border-slate-900 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a] flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-black text-slate-500 uppercase">Audit Progress</div>
              <div className="text-xl font-black text-slate-900 font-mono mt-0.5">{answeredCount} of {AUDIT_QUESTIONS.length} Criteria Evaluated</div>
            </div>

            <div className="text-center">
              <div className="text-xs font-mono font-black text-slate-500 uppercase">Maturity Score</div>
              <div className="text-3xl font-black text-slate-900 font-mono">{maturityScore}%</div>
            </div>

            <div>
              <div className="text-xs font-mono font-black text-slate-500 uppercase">Compliance Level</div>
              <span className={`inline-block mt-1 px-3 py-1 rounded-xl border-2 font-black font-mono text-xs uppercase ${levelInfo.color}`}>
                {levelInfo.title}
              </span>
            </div>
          </div>

          {/* Checklist Questions */}
          <div className="space-y-4">
            {AUDIT_QUESTIONS.map((q) => {
              const isYes = answers[q.id] === true;
              const isNo = answers[q.id] === false;

              return (
                <div key={q.id} className="bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[3px_3px_0px_0px_#0f172a] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-black uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-slate-900">
                      {q.clause} • {q.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm mt-1">{q.question}</h4>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleToggle(q.id, true)}
                      className={`px-4 py-2 rounded-xl border-2 border-slate-900 font-black text-xs uppercase transition-all ${
                        isYes ? 'bg-emerald-400 text-slate-900 shadow-[2px_2px_0px_0px_#0f172a]' : 'bg-white hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      ✓ Yes (Compliant)
                    </button>
                    <button
                      onClick={() => handleToggle(q.id, false)}
                      className={`px-4 py-2 rounded-xl border-2 border-slate-900 font-black text-xs uppercase transition-all ${
                        isNo ? 'bg-rose-300 text-slate-900 shadow-[2px_2px_0px_0px_#0f172a]' : 'bg-white hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      ✗ No (Gap)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Save & Close Audit
          </button>
        </div>
      </div>
    </div>
  );
};
