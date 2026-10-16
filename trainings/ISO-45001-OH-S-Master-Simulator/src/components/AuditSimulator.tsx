import React, { useState } from 'react';
import { CheckCircle2, XCircle, Award } from 'lucide-react';

interface AuditSimulatorProps {
  onComplete: () => void;
}

interface AuditStatement {
  id: string;
  statement: string;
  clause: string;
  isConformant: boolean;
  explanation: string;
}

const STATEMENTS: AuditStatement[] = [
  {
    id: 'a1',
    statement: 'Workers were actively consulted on the selection of new welding PPE and their feedback was documented.',
    clause: 'Clause 5.4',
    isConformant: true,
    explanation: 'Conformant! ISO 45001 requires active worker consultation and participation in OH&S decisions.',
  },
  {
    id: 'a2',
    statement: 'The forklift inspection checklist was not filled out for 3 weeks, but the supervisor verbally said everything was fine.',
    clause: 'Clause 7.5 / 9.1',
    isConformant: false,
    explanation: 'Non-Conformant! Documented information must be retained as evidence of monitoring and operational control.',
  },
  {
    id: 'a3',
    statement: 'Management review meeting was conducted with minutes recording decisions, resource allocations, and policy updates.',
    clause: 'Clause 9.3',
    isConformant: true,
    explanation: 'Conformant! Top management must review the OH&SMS at planned intervals and retain documented information as evidence.',
  },
  {
    id: 'a4',
    statement: 'A worker reported a severe near-miss hazard, but the safety manager told them to keep quiet to avoid ruining safety statistics.',
    clause: 'Clause 5.4 / 10.2',
    isConformant: false,
    explanation: 'Non-Conformant! Suppressing hazard reports violates worker protection against reprisal and incident investigation requirements.',
  },
];

export const AuditSimulator: React.FC<AuditSimulatorProps> = ({ onComplete }) => {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (id: string, isConformant: boolean) => {
    setAnswers({ ...answers, [id]: isConformant });
  };

  const allAnswered = STATEMENTS.every((s) => answers[s.id] !== undefined);
  const correctCount = STATEMENTS.filter((s) => answers[s.id] === s.isConformant).length;

  return (
    <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 my-6">
      <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-3">
        <div>
          <span className="bg-amber-400 text-black font-black px-3 py-1 border-2 border-black rounded-md text-xs uppercase tracking-wider">
            ISO 45001 CLAUSE 9 EXERCISE
          </span>
          <h3 className="text-xl font-black mt-2">Internal Audit Conformance Simulator</h3>
          <p className="text-sm text-gray-600">
            Act as Lead Auditor Inspector Bolt! Evaluate whether each facility observation conforms or non-conforms to ISO 45001.
          </p>
        </div>
      </div>

      <div className="space-y-4 my-4">
        {STATEMENTS.map((stmt, i) => {
          const userAns = answers[stmt.id];
          const isAnswered = userAns !== undefined;
          const isCorrect = userAns === stmt.isConformant;

          return (
            <div
              key={stmt.id}
              className={`p-4 border-3 border-black rounded-xl bg-amber-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}
            >
              <div className="flex justify-between items-start gap-2 mb-2">
                <span className="bg-black text-white px-2 py-0.5 rounded text-xs font-black">
                  {stmt.clause}
                </span>
                <span className="font-bold text-xs text-gray-500">Observation #{i + 1}</span>
              </div>
              <p className="font-bold text-gray-900 mb-3 text-base">"{stmt.statement}"</p>

              <div className="flex gap-4 items-center">
                <button
                  onClick={() => handleAnswer(stmt.id, true)}
                  className={`px-4 py-2 font-black border-2 border-black rounded-xl text-sm flex items-center gap-2 ${
                    userAns === true
                      ? 'bg-emerald-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" /> CONFORMANT
                </button>
                <button
                  onClick={() => handleAnswer(stmt.id, false)}
                  className={`px-4 py-2 font-black border-2 border-black rounded-xl text-sm flex items-center gap-2 ${
                    userAns === false
                      ? 'bg-rose-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <XCircle className="w-4 h-4" /> NON-CONFORMANT
                </button>
              </div>

              {submitted && isAnswered && (
                <div
                  className={`mt-3 p-3 border-2 border-black rounded-lg text-xs font-bold ${
                    isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                  }`}
                >
                  {isCorrect ? '✓ Correct Audit Judgment!' : '✗ Incorrect Audit Judgment.'} {stmt.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          disabled={!allAnswered}
          className={`w-full py-3 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${
            allAnswered
              ? 'bg-amber-400 hover:bg-amber-500 text-black active:translate-x-1 active:translate-y-1'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
        >
          SUBMIT AUDIT FINDINGS
        </button>
      ) : (
        <div className="mt-6 p-4 bg-emerald-200 border-3 border-black rounded-xl text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-center gap-2 font-black text-xl text-emerald-900 mb-2">
            <Award className="w-6 h-6" /> Audit Score: {correctCount} / {STATEMENTS.length} Correct
          </div>
          <button
            onClick={onComplete}
            className="mt-4 px-8 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all text-lg"
          >
            PROCEED TO QUIZ & THEORY →
          </button>
        </div>
      )}
    </div>
  );
};
