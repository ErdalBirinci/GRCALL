import React, { useState } from 'react';
import { soundManager } from '../../utils/audioUtils';

interface DataRecord {
  id: string;
  user: string;
  dataType: string;
  lastActiveYear: number;
  statutoryRule: string;
  correctAction: 'retain' | 'purge';
  explanation: string;
}

const RECORDS: DataRecord[] = [
  {
    id: 'r1',
    user: 'Record #1092 - John Doe',
    dataType: 'Inactive free trial account & credit card token',
    lastActiveYear: 2017,
    statutoryRule: 'Retention policy limit: 24 months for inactive free accounts without transactions.',
    correctAction: 'purge',
    explanation: 'Retention limit exceeded by 7 years. Mandatory secure erasure required under Clause 8.1.',
  },
  {
    id: 'r2',
    user: 'Record #4021 - Acme Corp Invoice',
    dataType: 'Corporate tax invoice & financial transaction log',
    lastActiveYear: 2022,
    statutoryRule: 'Tax law mandate: Keep accounting records for 7 statutory years.',
    correctAction: 'retain',
    explanation: 'Must be retained due to statutory tax compliance obligations.',
  },
  {
    id: 'r3',
    user: 'Record #8821 - Candidate Resume & SSN',
    dataType: 'Job applicant resume and background check file (Not hired)',
    lastActiveYear: 2018,
    statutoryRule: 'Recruitment data retention limit: 12 months unless explicit consent renewed.',
    correctAction: 'purge',
    explanation: 'Job applicant PII must be purged once recruitment cycle closes and 12-month window expires.',
  },
  {
    id: 'r4',
    user: 'Record #9910 - Active VIP Subscriber',
    dataType: 'Active subscription account & monthly billing logs',
    lastActiveYear: 2026,
    statutoryRule: 'Active contract processing basis.',
    correctAction: 'retain',
    explanation: 'Active subscription service requires ongoing billing PII processing.',
  },
];

export const DataPurgeGame: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const [decisions, setDecisions] = useState<Record<string, 'retain' | 'purge'>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleDecision = (id: string, action: 'retain' | 'purge') => {
    if (submitted) return;
    soundManager.playPop();
    setDecisions(prev => ({ ...prev, [id]: action }));
  };

  const handleSubmit = () => {
    soundManager.playSwoosh();
    let correct = 0;
    RECORDS.forEach(r => {
      if (decisions[r.id] === r.correctAction) correct++;
    });
    const finalScore = Math.round((correct / RECORDS.length) * 100);
    setScore(finalScore);
    setSubmitted(true);
    if (finalScore >= 75) soundManager.playSuccess();
    else soundManager.playAlert();
  };

  return (
    <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="bg-cyan-300 text-black text-xs font-black px-2.5 py-1 rounded border border-black uppercase">
            ISO 29151 Minigame 3
          </span>
          <h3 className="text-xl font-black mt-1 text-black">Data Retention Lifecycle Purge</h3>
        </div>
        <span className="text-sm font-bold text-gray-600">
          Evaluated: {Object.keys(decisions).length} / {RECORDS.length}
        </span>
      </div>

      <p className="text-sm font-bold text-gray-700 mb-6">
        Review Nova Corp’s legacy database records. Apply ISO 29151 Clause 8.1 rules to decide whether to RETAIN or SECURELY PURGE:
      </p>

      <div className="space-y-4">
        {RECORDS.map((rec) => {
          const choice = decisions[rec.id];
          const isCorrect = submitted && choice === rec.correctAction;

          return (
            <div
              key={rec.id}
              className={`p-4 rounded-xl border-2 transition-all ${
                submitted
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-500'
                    : 'bg-red-50 border-red-500'
                  : 'bg-cyan-50/50 border-black'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h5 className="font-black text-base text-black">{rec.user}</h5>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">{rec.dataType}</p>
                  <p className="text-xs font-bold text-purple-800 mt-1">Rule: {rec.statutoryRule}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    disabled={submitted}
                    onClick={() => handleDecision(rec.id, 'retain')}
                    className={`px-4 py-2 text-xs font-black rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] ${
                      choice === 'retain' ? 'bg-blue-400 text-black scale-105' : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    RETAIN
                  </button>

                  <button
                    disabled={submitted}
                    onClick={() => handleDecision(rec.id, 'purge')}
                    className={`px-4 py-2 text-xs font-black rounded-lg border border-black shadow-[2px_2px_0px_0px_#000] ${
                      choice === 'purge' ? 'bg-red-400 text-black scale-105' : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    SECURELY PURGE
                  </button>
                </div>
              </div>

              {submitted && (
                <div className="mt-3 pt-2 border-t border-gray-200 text-xs font-bold">
                  {isCorrect ? (
                    <span className="text-emerald-700 font-black">✓ Correct! {rec.explanation}</span>
                  ) : (
                    <span className="text-red-700 font-black">
                      ✗ Wrong. Should be <span className="uppercase">{rec.correctAction}</span>. {rec.explanation}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        {!submitted ? (
          <button
            disabled={Object.keys(decisions).length < RECORDS.length}
            onClick={handleSubmit}
            className={`w-full py-3.5 rounded-xl font-black text-base border-3 border-black shadow-[4px_4px_0px_0px_#000] transition-all ${
              Object.keys(decisions).length === RECORDS.length
                ? 'bg-emerald-400 hover:bg-emerald-500 text-black cursor-pointer'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            EXECUTE DATA PURGE AUDIT
          </button>
        ) : (
          <div className="bg-yellow-100 p-4 rounded-xl border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-black text-lg text-black">Retention Score: {score}%</p>
              <p className="text-xs font-bold text-gray-700">Data lifecycle sanitized under ISO 29151 Clause 8.1.</p>
            </div>
            <button
              onClick={() => onComplete(score)}
              className="bg-black text-white hover:bg-gray-800 font-black px-6 py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#FFE600] cursor-pointer"
            >
              CONTINUE CHAPTER →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
