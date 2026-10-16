import React, { useState } from 'react';
import { UserCheck, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

const QUESTIONS = [
  { q: "Auditor Clara: 'How do you ensure top management demonstrates leadership under Clause 5?'", answer: "We allocate dedicated compliance resources, lead by example, and review metrics quarterly." },
  { q: "Auditor Clara: 'Show me how you maintain the Compliance Obligations Register under Clause 6.1.3.'", answer: "We track all applicable laws and regulations in our centralized digital compliance register." },
  { q: "Auditor Clara: 'How do you handle confidential whistleblowing reports without retaliation (Clause 7.3)?'", answer: "We use encrypted channels, independent investigators, and strict zero-retaliation policies." }
];

export const AuditChecklistSimulator: React.FC = () => {
  const [activeQ, setActiveQ] = useState(0);
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-rose-50 rounded-lg text-rose-600">
          <UserCheck className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Internal Audit Interview Simulator (ISO 37301 Clause 9.2)</h3>
          <p className="text-sm text-slate-600">Practice answering auditor interview questions successfully.</p>
        </div>
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-4">
        <p className="font-bold text-slate-900 text-sm mb-2">{QUESTIONS[activeQ].q}</p>
        {revealed ? (
          <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-900 text-sm flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block mb-0.5">Correct Audit Response:</span>
              {QUESTIONS[activeQ].answer}
            </div>
          </div>
        ) : (
          <button
            onClick={() => setRevealed(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition"
          >
            Reveal Compliant Answer
          </button>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => { setActiveQ((activeQ - 1 + QUESTIONS.length) % QUESTIONS.length); setRevealed(false); }}
          className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 rounded text-slate-700"
        >
          Previous Question
        </button>
        <span className="text-xs text-slate-500">Question {activeQ + 1} of {QUESTIONS.length}</span>
        <button
          onClick={() => { setActiveQ((activeQ + 1) % QUESTIONS.length); setRevealed(false); }}
          className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 rounded text-slate-700"
        >
          Next Question
        </button>
      </div>
    </div>
  );
};
